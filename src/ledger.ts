// The call ledger: every outbound data request, with the exact request,
// a UTC fetch timestamp, HTTP status, a sha256 of the raw body, and the parsed response.
// Adapted from treasury-watch/src/ledger.ts. Adds per-source pacing so keyless
// rate limits are respected, using the injected clock so tests can prove it.

import { createHash } from "node:crypto";

export type CallKind = "jupiter" | "solana-rpc" | "coinbase" | "kraken";

export interface CallRecord {
  id: number;
  kind: CallKind;
  label: string;
  method: "GET" | "POST";
  /** Request URL with any secret-looking query value redacted. For RPC: origin + path only. */
  url: string;
  /** JSON-RPC body for RPC calls (contains no secrets). */
  request?: unknown;
  auth: "none";
  fetchedAt: string;
  durationMs: number;
  status: number;
  ok: boolean;
  responseSha256: string;
  response: unknown;
}

export interface Deps {
  fetch: typeof fetch;
  now: () => Date;
  sleep: (ms: number) => Promise<void>;
}

export const realDeps: Deps = {
  fetch: (...a) => fetch(...a),
  now: () => new Date(),
  sleep: (ms) => new Promise((r) => setTimeout(r, ms)),
};

export const USER_AGENT = "resolution-desk/0.1";

/**
 * Minimum gap between the starts of two requests to the same source.
 * Jupiter's keyless limit is 0.5 requests per second; 2.1 s leaves a margin.
 * The public Solana RPC is limited per IP; 0.5 s keeps a card or check well under it.
 */
export const MIN_INTERVAL_MS: Record<CallKind, number> = {
  jupiter: 2100,
  "solana-rpc": 500,
  coinbase: 400,
  kraken: 1100,
};

const SECRET_PARAM = /key|token|secret|auth|sig/i;

/** Redact secret-looking query values; mask very long path segments (some RPC vendors put keys in the path). */
export function redactUrl(raw: string, opts: { maskPath?: boolean } = {}): string {
  const u = new URL(raw);
  if (opts.maskPath) {
    u.pathname = u.pathname
      .split("/")
      .map((s) => (s.length >= 20 ? "…" : s))
      .join("/");
  }
  for (const k of [...u.searchParams.keys()]) {
    if (SECRET_PARAM.test(k)) u.searchParams.set(k, "REDACTED");
  }
  return u.toString().replace(/%E2%80%A6/g, "…");
}

export class Ledger {
  calls: CallRecord[] = [];
  private lastStart = new Map<CallKind, number>();
  constructor(
    private deps: Deps,
    private intervals: Record<CallKind, number> = MIN_INTERVAL_MS,
  ) {}

  /** Wait until the per-source minimum interval has passed since the previous request to that source. */
  private async pace(kind: CallKind): Promise<void> {
    const last = this.lastStart.get(kind);
    if (last === undefined) return;
    const wait = last + this.intervals[kind] - this.deps.now().getTime();
    if (wait > 0) await this.deps.sleep(wait);
  }

  /** Perform a request, record it (including failures), retry on 429 with bounded attempts. Returns the final record. */
  async request(spec: {
    kind: CallKind;
    label: string;
    method: "GET" | "POST";
    url: string;
    maskPath?: boolean;
    body?: unknown;
    maxAttempts?: number;
    backoffMs?: number;
  }): Promise<CallRecord> {
    const max = spec.maxAttempts ?? 4;
    const backoff = spec.backoffMs ?? 5_000;
    let rec!: CallRecord;
    for (let attempt = 1; attempt <= max; attempt++) {
      await this.pace(spec.kind);
      const started = this.deps.now();
      this.lastStart.set(spec.kind, started.getTime());
      const t0 = performance.now();
      let status = 0;
      let text = "";
      let retryAfter = 0;
      try {
        const res = await this.deps.fetch(spec.url, {
          method: spec.method,
          headers: {
            "user-agent": USER_AGENT,
            accept: "application/json",
            ...(spec.body !== undefined ? { "content-type": "application/json" } : {}),
          },
          body: spec.body !== undefined ? JSON.stringify(spec.body) : undefined,
          signal: AbortSignal.timeout(30_000),
        });
        status = res.status;
        text = await res.text();
        retryAfter = Number(res.headers.get("retry-after") ?? 0) * 1000;
      } catch (e) {
        text = JSON.stringify({ network_error: String((e as Error).message ?? e) });
      }
      let response: unknown;
      try {
        response = JSON.parse(text);
      } catch {
        response = { non_json_body: text.slice(0, 500) };
      }
      rec = {
        id: this.calls.length + 1,
        kind: spec.kind,
        label: spec.label,
        method: spec.method,
        url: redactUrl(spec.url, { maskPath: spec.maskPath }),
        request: spec.body,
        auth: "none",
        fetchedAt: started.toISOString(),
        durationMs: Math.round(performance.now() - t0),
        status,
        ok: status >= 200 && status < 300,
        responseSha256: createHash("sha256").update(text).digest("hex"),
        response,
      };
      this.calls.push(rec);
      if (status !== 429 || attempt === max) break;
      await this.deps.sleep(Math.max(Number.isFinite(retryAfter) ? retryAfter : 0, backoff * attempt));
    }
    return rec;
  }
}

/** Short reason for a failed call, for error messages. */
export function failure(rec: CallRecord): string {
  const r = rec.response as { message?: string; error?: { message?: string } | string | string[]; network_error?: string };
  const e = r?.error;
  const fromError = typeof e === "string" ? e : Array.isArray(e) ? (e.length ? e.join("; ") : undefined) : e?.message;
  const msg = r?.network_error ?? fromError ?? r?.message ?? "";
  return `HTTP ${rec.status}${msg ? `: ${msg}` : ""} (call C${rec.id})`;
}
