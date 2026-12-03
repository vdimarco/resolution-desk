// Every number a report prints goes through Footnotes.num(), which throws if the figure has
// no source. Quoted text goes through Footnotes.cite() so it, too, points at the call it came from.
// Adapted from treasury-watch/src/memo.ts.

import { fig, type Fig, type Ref } from "./fig.ts";
import type { CallRecord } from "./ledger.ts";

export class Footnotes {
  private ids = new Map<string, number>();
  private defs: string[] = [];
  constructor(private calls: CallRecord[]) {}

  private keyOf(r: Ref): string {
    if (r.kind === "call") return `c${r.call}|${r.field}`;
    if (r.kind === "ledger") return `l${r.file}|${r.call}|${r.field}`;
    if (r.kind === "file") return `f${r.file}|${r.what}`;
    return `clock|${r.at}`;
  }

  private idFor(r: Ref): number {
    const key = this.keyOf(r);
    let id = this.ids.get(key);
    if (!id) {
      const text = this.describe(r); // throws before the id is taken if the call is unknown
      id = this.ids.size + 1;
      this.ids.set(key, id);
      this.defs.push(`[^${id}]: ${text}`);
    }
    return id;
  }

  private describe(r: Ref): string {
    if (r.kind === "clock") return `Local clock when the run started: ${r.at}.`;
    if (r.kind === "file") return `Count of ${r.what} in \`${r.file}\`, written by this tool.`;
    if (r.kind === "ledger") {
      return `GET ${r.url}, fetched ${r.fetchedAt}, sha256 ${r.sha256.slice(0, 12)} (call C${r.call} in \`${r.file}\`), field \`${r.field}\`.`;
    }
    const c = this.calls.find((x) => x.id === r.call);
    if (!c) throw new Error(`figure cites call ${r.call}, which is not in the ledger`);
    const params = c.kind === "solana-rpc" ? ` ${JSON.stringify((c.request as { method?: string; params?: unknown })?.params)}` : "";
    return `${c.label}: ${c.method} ${c.url}${params}, fetched ${c.fetchedAt}, HTTP ${c.status}, sha256 ${c.responseSha256.slice(0, 12)} (call C${c.id}), field \`${r.field}\`.`;
  }

  /** Footnote markers for a figure. A figure with no source is a bug, so it throws. */
  marks(f: Fig): string {
    if (!f.refs.length) throw new Error(`figure "${f.label}" has no source`);
    const ids = [...new Set(f.refs.map((r) => this.idFor(r)))].sort((a, b) => a - b);
    return ids.map((i) => `[^${i}]`).join("");
  }

  /** The only way a number reaches a report. */
  num(f: Fig, fmt: (v: number) => string): string {
    return `${fmt(f.v)}${this.marks(f)}`;
  }

  /** Footnote markers for quoted text taken from a call. */
  cite(call: number, field: string): string {
    return this.marks(fig("quoted text", 0, [{ kind: "call", call, field }]));
  }

  definitions(): string[] {
    return this.defs;
  }
}

/** Inline code span for literal text from an API (titles, ids, extracted phrases). Safe inside tables. */
export function q(text: string): string {
  const t = text.replace(/\s+/g, " ").trim();
  const fence = t.includes("`") ? "``" : "`";
  const pad = t.startsWith("`") || t.endsWith("`") ? " " : "";
  return `${fence}${pad}${t.replace(/\|/g, "\\|")}${pad}${fence}`;
}

/** Truncate long quoted text for table cells; the full text stays in the snapshot. */
export function clip(text: string, max = 180): string {
  const t = text.replace(/\s+/g, " ").trim();
  return t.length > max ? `${t.slice(0, max - 1)}…` : t;
}

/** A blockquote line: the whole sentence, verbatim, followed by its citation. */
export function quoteLine(text: string, marks: string): string {
  return `> ${text.replace(/\s+/g, " ").trim()} ${marks}`;
}
