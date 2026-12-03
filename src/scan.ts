// scan: read events and markets from the Jupiter Prediction API, keep a snapshot,
// and report lifecycle counts plus every market that is past its close time and not settled.

import { callRef, derive, fig, fmtDuration, fmtInt, fmtTime, type Fig, type Ref } from "./fig.ts";
import { clip, Footnotes, q } from "./footnotes.ts";
import { fetchAllEvents, lifecycleOf, marketPath, type EventPage, type Lifecycle, type Provider } from "./jupiter.ts";
import type { CallRecord, Ledger } from "./ledger.ts";
import { firstFallback } from "./rules.ts";

export interface ScanRow {
  marketId: string;
  eventId: string;
  provider: string;
  eventTitle: string;
  marketTitle: string;
  status: string;
  lifecycleStatus: string | null;
  lifecycle: Lifecycle;
  lifecycleSource: "api" | "derived";
  result: string | null;
  openTime?: Fig;
  closeTime?: Fig;
  /** Seconds from closeTime to the run's clock; only for markets past close. */
  sinceClose?: Fig;
  fallback?: { text: string; field: string };
  /** Where this market sits in the ledger. */
  call: number;
  path: string;
}

export interface ProviderPages {
  provider: Provider;
  calls: number[];
  events: number;
  markets: number;
  /** True when the API had more events than were read (limit reached). */
  truncated: boolean;
}

export interface ScanReport {
  generatedAt: string;
  clock: Ref;
  runTime: Fig;
  maxEvents: number;
  providers: ProviderPages[];
  rows: ScanRow[];
  calls: CallRecord[];
}

export interface ScanOptions {
  providers: Provider[];
  /** Per provider; 0 means read until the API says there is no next page. */
  maxEvents: number;
  pageSize?: number;
}

export function rowsFromPages(pages: EventPage[], nowSec: number, clock: Ref): ScanRow[] {
  const rows: ScanRow[] = [];
  for (const page of pages) {
    page.events.forEach((ev, ei) => {
      (ev.markets ?? []).forEach((m, mi) => {
        const { lifecycle, source } = lifecycleOf(m);
        const path = marketPath(ei, mi, "");
        const close =
          typeof m.closeTime === "number" ? fig("close time", m.closeTime, [callRef(page.call.id, `${path}closeTime`)]) : undefined;
        const open = typeof m.openTime === "number" ? fig("open time", m.openTime, [callRef(page.call.id, `${path}openTime`)]) : undefined;
        const fb = firstFallback(m.rulesPrimary, m.rulesSecondary);
        rows.push({
          marketId: m.marketId,
          eventId: ev.eventId,
          provider: m.provider,
          eventTitle: ev.metadata?.title ?? "",
          marketTitle: m.title ?? "",
          status: m.status,
          lifecycleStatus: m.lifecycleStatus ?? null,
          lifecycle,
          lifecycleSource: source,
          result: m.result ?? null,
          openTime: open,
          closeTime: close,
          sinceClose:
            close && close.v < nowSec
              ? derive("time since close", nowSec - close.v, [close, fig("run time", nowSec, [clock])], "run time - closeTime")
              : undefined,
          fallback: fb ? { text: fb.text, field: `${path}${fb.field}` } : undefined,
          call: page.call.id,
          path: path.replace(/\.$/, ""),
        });
      });
    });
  }
  return rows;
}

export async function runScan(ledger: Ledger, opts: ScanOptions, now: Date): Promise<ScanReport> {
  const nowSec = Math.floor(now.getTime() / 1000);
  const clock: Ref = { kind: "clock", at: now.toISOString() };
  const providers: ProviderPages[] = [];
  const allPages: EventPage[] = [];
  for (const provider of opts.providers) {
    const pages = await fetchAllEvents(ledger, provider, opts.maxEvents, opts.pageSize);
    allPages.push(...pages);
    const last = pages[pages.length - 1];
    providers.push({
      provider,
      calls: pages.map((p) => p.call.id),
      events: pages.reduce((s, p) => s + p.events.length, 0),
      markets: pages.reduce((s, p) => s + p.events.reduce((t, e) => t + (e.markets?.length ?? 0), 0), 0),
      truncated: !!last?.hasNext,
    });
  }
  return {
    generatedAt: now.toISOString(),
    clock,
    runTime: fig("run time", nowSec, [clock]),
    maxEvents: opts.maxEvents,
    providers,
    rows: rowsFromPages(allPages, nowSec, clock),
    calls: ledger.calls,
  };
}

/** Markets past close that are neither settled nor cancelled, longest wait first. */
export function stuckRows(r: ScanReport): ScanRow[] {
  return r.rows
    .filter((x) => x.sinceClose && x.lifecycle !== "settled" && x.lifecycle !== "cancelled")
    .sort((a, b) => b.sinceClose!.v - a.sinceClose!.v);
}

const LIFECYCLES: Lifecycle[] = ["open", "resolving", "settled", "cancelled"];

function countFig(label: string, n: number, calls: number[], field: string): Fig {
  return fig(label, n, calls.map((c) => callRef(c, field)));
}

export function renderScan(r: ScanReport, tableLimit = 60): string {
  const fn = new Footnotes(r.calls);
  const L: string[] = [];
  L.push("# Jupiter prediction markets: scan");
  L.push("");
  L.push(`Run at ${fn.num(r.runTime, fmtTime)}. Source: Jupiter Prediction API, \`/events\` with markets included, oldest first.`);
  L.push("");

  L.push("## Counts by provider and lifecycle");
  L.push("");
  L.push("| Provider | Events read | Markets | Open | Resolving | Settled | Cancelled | Past close, not settled |");
  L.push("|---|---|---|---|---|---|---|---|");
  for (const p of r.providers) {
    const rows = r.rows.filter((x) => p.calls.includes(x.call));
    const lcField = "data[*].markets[*].lifecycleStatus, or status and result where lifecycleStatus is absent";
    const cells = LIFECYCLES.map((lc) => fn.num(countFig(`${p.provider} ${lc}`, rows.filter((x) => x.lifecycle === lc).length, p.calls, lcField), fmtInt));
    const stuck = rows.filter((x) => x.sinceClose && x.lifecycle !== "settled" && x.lifecycle !== "cancelled").length;
    L.push(
      `| ${q(p.provider)}${p.truncated ? " (limit reached, more exist)" : ""} | ${fn.num(countFig("events", p.events, p.calls, "data[*]"), fmtInt)} | ${fn.num(
        countFig("markets", p.markets, p.calls, "data[*].markets[*]"),
        fmtInt,
      )} | ${cells.join(" | ")} | ${fn.num(countFig("past close", stuck, p.calls, "data[*].markets[*].closeTime"), fmtInt)} |`,
    );
  }
  L.push("");
  L.push(
    "Lifecycle comes from the API's `lifecycleStatus` where the provider sends it (Jupiter Forecast does). For other providers it is derived: `closed` with a result counts as settled, `closed` without one as resolving, `open` as open.",
  );
  L.push("");

  const stuck = stuckRows(r);
  L.push("## Past close and not settled");
  L.push("");
  if (!stuck.length) {
    L.push("None in the events read.");
  } else {
    L.push("Sorted by time since close, longest first. A market can be past its close time and still `open` when the provider has not closed it yet.");
    L.push("");
    L.push("| Market | Event | Provider | Lifecycle | Closed at | Since close | Fallback clause in the rules |");
    L.push("|---|---|---|---|---|---|---|");
    for (const x of stuck.slice(0, tableLimit)) {
      const lc = `${x.lifecycle}${x.lifecycleSource === "derived" ? " (derived)" : ""}`;
      const fb = x.fallback ? `${q(clip(x.fallback.text))}${fn.cite(x.call, x.fallback.field)}` : "none found";
      L.push(
        `| ${q(x.marketId)} | ${q(clip(x.eventTitle, 70))} | ${q(x.provider)} | ${lc}${fn.cite(
          x.call,
          x.lifecycleSource === "api" ? `${x.path}.lifecycleStatus` : `${x.path}.status, ${x.path}.result`,
        )} | ${fn.num(x.closeTime!, fmtTime)} | ${fn.num(
          x.sinceClose!,
          fmtDuration,
        )} | ${fb} |`,
      );
    }
    if (stuck.length > tableLimit) {
      const more = fig("rows not shown", stuck.length - tableLimit, stuck.slice(tableLimit).flatMap((x) => x.sinceClose!.refs));
      L.push("");
      L.push(`${fn.num(more, fmtInt)} more rows are in the snapshot file.`);
    }
  }
  L.push("");

  L.push("## Sources");
  L.push("");
  L.push("Every figure above has a footnote naming the request it came from. The raw responses are in the `.calls.json` ledger next to this file.");
  L.push("");
  L.push(...fn.definitions());
  L.push("");
  return L.join("\n");
}

/** The snapshot file: one plain row per market, with the call it came from. */
export function snapshot(r: ScanReport): unknown {
  return {
    generatedAt: r.generatedAt,
    maxEventsPerProvider: r.maxEvents,
    providers: r.providers,
    markets: r.rows.map((x) => ({
      marketId: x.marketId,
      eventId: x.eventId,
      provider: x.provider,
      eventTitle: x.eventTitle,
      marketTitle: x.marketTitle,
      status: x.status,
      lifecycleStatus: x.lifecycleStatus,
      lifecycle: x.lifecycle,
      lifecycleSource: x.lifecycleSource,
      result: x.result,
      openTime: x.openTime?.v ?? null,
      closeTime: x.closeTime?.v ?? null,
      secondsSinceClose: x.sinceClose?.v ?? null,
      fallbackClause: x.fallback?.text ?? null,
      source: { call: x.call, path: x.path },
    })),
  };
}
