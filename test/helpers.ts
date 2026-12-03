// Test helpers: load fixtures (plain or gzipped JSON) and replay recorded ledgers.

import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { redactUrl, type CallRecord, type Deps } from "../src/ledger.ts";

export const FIX = join(import.meta.dir, "fixtures");
export const RESEARCH = join(import.meta.dir, "..", "research");

export function loadJson<T = unknown>(path: string): T {
  const buf = readFileSync(path);
  const text = path.endsWith(".gz") ? new TextDecoder().decode(Bun.gunzipSync(buf)) : buf.toString("utf8");
  return JSON.parse(text) as T;
}

export function files(dir: string, re: RegExp): string[] {
  return readdirSync(dir)
    .filter((f) => re.test(f))
    .sort()
    .map((f) => join(dir, f));
}

/**
 * Serves recorded responses in order. The clock reads the recorded fetch time of the next call,
 * so a replayed ledger has the same timestamps as the live one. Any request that differs from the
 * recorded one (URL or JSON-RPC body) is collected in `mismatches`.
 */
export function replayDeps(calls: CallRecord[]): Deps & { served: () => number; mismatches: string[] } {
  let i = 0;
  const mismatches: string[] = [];
  return {
    mismatches,
    served: () => i,
    fetch: (async (url: string, init?: RequestInit) => {
      const rec = calls[i++];
      if (!rec) {
        mismatches.push(`unrecorded request ${url}`);
        throw new Error("more requests than were recorded");
      }
      const got = redactUrl(String(url), { maskPath: rec.kind === "solana-rpc" });
      if (got !== rec.url) mismatches.push(`call ${rec.id}: requested ${got}, recorded ${rec.url}`);
      if (rec.request !== undefined && JSON.stringify(JSON.parse(String(init?.body))) !== JSON.stringify(rec.request)) {
        mismatches.push(`call ${rec.id}: body differs`);
      }
      return new Response(JSON.stringify(rec.response), { status: rec.status });
    }) as unknown as typeof fetch,
    now: () => new Date(calls[Math.min(i, calls.length - 1)]!.fetchedAt),
    sleep: async () => {},
  };
}

/** A fake clock: sleep advances it. Used to prove pacing without waiting. */
export function fakeClock(startMs = Date.parse("2026-12-03T00:00:00Z")) {
  let t = startMs;
  const sleeps: number[] = [];
  return {
    sleeps,
    now: () => new Date(t),
    sleep: async (ms: number) => {
      sleeps.push(ms);
      t += ms;
    },
    advance: (ms: number) => {
      t += ms;
    },
  };
}

/** The sha256 in footnotes is of the raw body, which a replay cannot reproduce byte for byte. */
export function normalizeSha(md: string): string {
  return md.replace(/sha256 [0-9a-f]{12}/g, "sha256 <sha>");
}

/**
 * Checks that every number in a report body (before "## Sources") is followed by a footnote marker.
 * Literal text from APIs is exempt: inline code spans, blockquote lines and <autolinks>.
 * Returns the offending tokens.
 */
export function unfootnotedNumbers(md: string): string[] {
  const body = md.split("\n## Sources")[0]!;
  const stripped = body
    .split("\n")
    .filter((l) => !l.startsWith(">"))
    .join("\n")
    .replace(/``.*?``|`[^`\n]*`/g, "Q")
    .replace(/<https?:\/\/[^>]+>/g, "Q")
    .replace(/\[\^\d+\]/g, "¤");
  const bad: string[] = [];
  for (const m of stripped.matchAll(/[-+]?\$?\d[\d,.:TZ-]*(?: (?:s|min|h|days|bytes))?/g)) {
    const next = stripped[m.index! + m[0].length];
    if (next !== "¤") bad.push(m[0]);
  }
  return bad;
}

export function footnoteIntegrity(md: string): { undefinedMarks: string[]; unusedDefs: string[] } {
  const [body, sources = ""] = md.split("\n## Sources");
  const used = new Set([...body!.matchAll(/\[\^(\d+)\]/g)].map((m) => m[1]!));
  const defs = new Set([...sources.matchAll(/^\[\^(\d+)\]: /gm)].map((m) => m[1]!));
  return {
    undefinedMarks: [...used].filter((u) => !defs.has(u)),
    unusedDefs: [...defs].filter((d) => !used.has(d)),
  };
}
