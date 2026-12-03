// A "figure" is a number plus the exact data it came from.
// Every number a report prints is a Fig, so nothing can be shown without a source.
// Adapted from treasury-watch/src/fig.ts.

export type Ref =
  /** A call in the ledger that is written next to the report. */
  | { kind: "call"; call: number; field: string }
  /** A call kept in another ledger file (watch keeps one ledger per tick). */
  | { kind: "ledger"; file: string; call: number; fetchedAt: string; url: string; sha256: string; field: string }
  /** The local clock when the run started (used for "time since close"). */
  | { kind: "clock"; at: string }
  /** A count of records in a local file this tool wrote (watch's transition log). */
  | { kind: "file"; file: string; what: string };

export interface Fig {
  label: string;
  v: number;
  refs: Ref[];
  /** Human-readable arithmetic for derived figures. */
  formula?: string;
}

export function refKey(r: Ref): string {
  if (r.kind === "call") return `call:${r.call}:${r.field}`;
  if (r.kind === "ledger") return `ledger:${r.file}:${r.call}:${r.field}`;
  if (r.kind === "file") return `file:${r.file}:${r.what}`;
  return `clock:${r.at}`;
}

function dedupe(refs: Ref[]): Ref[] {
  const seen = new Set<string>();
  const out: Ref[] = [];
  for (const r of refs) {
    const k = refKey(r);
    if (!seen.has(k)) {
      seen.add(k);
      out.push(r);
    }
  }
  return out;
}

export function fig(label: string, v: number, refs: Ref[], formula?: string): Fig {
  if (!Number.isFinite(v)) throw new Error(`figure "${label}" is not a finite number (${v})`);
  return { label, v, refs: dedupe(refs), formula };
}

export function derive(label: string, v: number, inputs: Fig[], formula: string): Fig {
  return fig(label, v, inputs.flatMap((i) => i.refs), formula);
}

export function callRef(call: number, field: string): Ref {
  return { kind: "call", call, field };
}

// ---- formatting (plain text, no sources) ----
// Each formatter yields one numeric token plus at most one unit word,
// so the footnote test can check that a marker follows every number.

export function fmtInt(v: number): string {
  return Math.round(v).toLocaleString("en-US");
}

export function fmtUsd(v: number): string {
  const sign = v < 0 ? "-$" : "$";
  return sign + Math.abs(v).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

/** Signed USD, for moves: "+$12.34" / "-$12.34". */
export function fmtUsdSigned(v: number): string {
  return (v >= 0 ? "+" : "") + fmtUsd(v);
}

/** Unix seconds to an ISO-8601 UTC string without milliseconds. */
export function fmtTime(unixSeconds: number): string {
  return new Date(unixSeconds * 1000).toISOString().replace(".000Z", "Z");
}

/** A duration in seconds, in one unit: s under 2 min, min under 2 h, h under 2 days, else days. */
export function fmtDuration(seconds: number): string {
  const a = Math.abs(seconds);
  const sign = seconds < 0 ? "-" : "";
  if (a < 120) return `${sign}${Math.round(a)} s`;
  if (a < 7200) return `${sign}${(a / 60).toFixed(1)} min`;
  if (a < 172800) return `${sign}${(a / 3600).toFixed(1)} h`;
  return `${sign}${(a / 86400).toFixed(1)} days`;
}

export function fmtBytes(v: number): string {
  return `${fmtInt(v)} bytes`;
}

export function fmtTokens(v: number): string {
  return v.toLocaleString("en-US", { maximumFractionDigits: 6 });
}
