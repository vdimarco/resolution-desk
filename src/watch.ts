// watch: repeat a bisonfi scan, remember when each market was first seen in each lifecycle,
// and measure close -> resolving and resolving -> settled from those first sightings.
//
// Precision: a transition is seen at the first tick after it happens, so each duration is an
// upper bound that can be up to one polling interval too long. The report says so.

import { derive, fig, fmtDuration, fmtInt, fmtTime, type Fig, type Ref } from "./fig.ts";
import { Footnotes, q } from "./footnotes.ts";
import { fetchAllEvents, fetchMarket, lifecycleOf, marketPath, type Lifecycle } from "./jupiter.ts";
import type { CallRecord, Ledger } from "./ledger.ts";

/** A pointer to the call that showed a market in some state. */
export interface Sighting {
  at: string;
  file: string;
  call: number;
  url: string;
  sha256: string;
  /** JSON path of the market inside that call's response. */
  path: string;
  /** Whether that call's raw response was kept on disk (only on ticks with a transition). */
  kept: boolean;
}

export interface MarketState {
  eventId: string;
  title: string;
  closeTime: number | null;
  firstObserved: Lifecycle;
  last: Lifecycle;
  /** First sighting in each lifecycle. */
  first: Partial<Record<Lifecycle, Sighting>>;
  /** First tick at which the market was missing from /events. */
  vanishedAt?: string;
  /** True once a GET /markets call has shown the market's final state (settled, cancelled, or 404). */
  verified?: boolean;
  /** GET /markets answered 404 after the market vanished. */
  notFound?: Sighting;
  /** Times the API reported an earlier lifecycle after a later one (for example settled, then resolving). */
  backward?: number;
}

export interface WatchState {
  version: 1;
  startedAt: string;
  everyMinutes: number;
  ticks: number;
  markets: Record<string, MarketState>;
}

export interface Transition {
  marketId: string;
  from: Lifecycle;
  to: Lifecycle;
  at: string;
  via: "events" | "market";
  closeTime: number | null;
  sighting: Sighting;
  /** True when the new lifecycle comes before the old one (open < resolving < settled). */
  backward?: boolean;
}

const ORDER: Record<Lifecycle, number> = { open: 0, resolving: 1, settled: 2, cancelled: 2 };

export interface TickResult {
  transitions: Transition[];
  newMarkets: number;
  seen: number;
  truncated: boolean;
  verifiedCalls: number;
  calls: CallRecord[];
}

export function emptyState(now: Date, everyMinutes: number): WatchState {
  return { version: 1, startedAt: now.toISOString(), everyMinutes, ticks: 0, markets: {} };
}

/**
 * One tick. Reads every bisonfi event (or up to maxEvents), records first sightings,
 * and for markets that dropped out of /events checks GET /markets/{id} once (up to verifyLimit per tick).
 * `ledgerFile` is the name the tick's ledger will be saved under, so sightings can point at it.
 */
export async function tick(
  ledger: Ledger,
  state: WatchState,
  opts: { ledgerFile: string; maxEvents: number; verifyLimit: number; keepAll?: boolean },
): Promise<TickResult> {
  const pages = await fetchAllEvents(ledger, "bisonfi", opts.maxEvents, 100);
  const truncated = !!pages[pages.length - 1]?.hasNext;
  const transitions: Transition[] = [];
  const pendingSightings: Sighting[] = [];
  const seenIds = new Set<string>();
  let newMarkets = 0;

  const sight = (call: CallRecord, path: string): Sighting => {
    const s: Sighting = { at: call.fetchedAt, file: opts.ledgerFile, call: call.id, url: call.url, sha256: call.responseSha256, path, kept: false };
    pendingSightings.push(s);
    return s;
  };

  const observe = (marketId: string, lc: Lifecycle, s: () => Sighting, via: Transition["via"], closeTime: number | null) => {
    const st = state.markets[marketId]!;
    if (st.last === lc) return;
    const sighting = s();
    st.first[lc] ??= sighting;
    const backward = ORDER[lc] < ORDER[st.last];
    if (backward) st.backward = (st.backward ?? 0) + 1;
    transitions.push({ marketId, from: st.last, to: lc, at: sighting.at, via, closeTime, sighting, ...(backward ? { backward } : {}) });
    st.last = lc;
  };

  for (const page of pages) {
    page.events.forEach((ev, ei) => {
      (ev.markets ?? []).forEach((m, mi) => {
        seenIds.add(m.marketId);
        const { lifecycle } = lifecycleOf(m);
        const path = marketPath(ei, mi, "").replace(/\.$/, "");
        const closeTime = typeof m.closeTime === "number" ? m.closeTime : null;
        let st = state.markets[m.marketId];
        if (!st) {
          newMarkets++;
          st = state.markets[m.marketId] = {
            eventId: ev.eventId,
            title: ev.metadata?.title ?? "",
            closeTime,
            firstObserved: lifecycle,
            last: lifecycle,
            first: { [lifecycle]: sight(page.call, path) },
          };
          return;
        }
        st.closeTime = closeTime ?? st.closeTime;
        // Back in the list: a settled answer from GET /markets is not final if /events lists it again.
        if (st.vanishedAt) delete st.vanishedAt;
        if (st.verified) delete st.verified;
        observe(m.marketId, lifecycle, () => sight(page.call, path), "events", closeTime);
      });
    });
  }

  // Markets that dropped out of /events. Only meaningful when the whole list was read.
  let verifiedCalls = 0;
  if (!truncated) {
    const gone = Object.entries(state.markets)
      .filter(([id, st]) => !seenIds.has(id) && !st.verified)
      .sort((a, b) => (a[1].closeTime ?? 0) - (b[1].closeTime ?? 0));
    for (const [id, st] of gone) {
      st.vanishedAt ??= pages[0]?.call.fetchedAt ?? new Date(0).toISOString();
      if (verifiedCalls >= opts.verifyLimit) continue;
      verifiedCalls++;
      const { call, market } = await fetchMarket(ledger, id);
      if (!market) {
        st.notFound = sight(call, "");
        st.verified = true;
        continue;
      }
      const { lifecycle } = lifecycleOf(market);
      observe(id, lifecycle, () => sight(call, ""), "market", typeof market.closeTime === "number" ? market.closeTime : st.closeTime);
      if (lifecycle === "settled" || lifecycle === "cancelled") st.verified = true;
    }
  }

  // A tick's raw responses are kept when it produced a transition, or always with keepAll (see cli.ts).
  const keep = shouldKeepLedger(transitions, opts.keepAll);
  for (const s of pendingSightings) s.kept = keep;
  state.ticks++;
  return { transitions, newMarkets, seen: seenIds.size, truncated, verifiedCalls, calls: ledger.calls };
}

export function shouldKeepLedger(transitions: Transition[], keepAll: boolean | undefined): boolean {
  return !!keepAll || transitions.length > 0;
}

function ledgerRef(s: Sighting, field: string): Ref {
  return { kind: "ledger", file: s.file, call: s.call, fetchedAt: s.at, url: s.url, sha256: s.sha256, field: s.path ? `${s.path}.${field}` : field };
}

const sec = (iso: string) => Math.floor(Date.parse(iso) / 1000);

export interface Durations {
  closeToResolving: { marketId: string; d: Fig }[];
  resolvingToSettled: { marketId: string; d: Fig }[];
  closeToSettled: { marketId: string; d: Fig }[];
}

/**
 * Durations from first sightings. Only transitions this watch actually saw are used:
 * close -> resolving needs the market to have been seen open first;
 * resolving -> settled needs both the resolving and the settled sighting to be transitions.
 * close -> settled needs the settled sighting to be a transition (the market was seen unsettled first);
 * it is the only measure for markets that settle between two ticks without ever being seen resolving.
 * Only sightings whose raw response was kept are used, so every duration has a full source.
 * Markets the API ever reported going backward (settled, then resolving) are left out: their first
 * "settled" sighting is not trustworthy. They are listed separately in the report.
 */
export function durations(state: WatchState): Durations {
  const out: Durations = { closeToResolving: [], resolvingToSettled: [], closeToSettled: [] };
  for (const [id, st] of Object.entries(state.markets)) {
    if (st.backward) continue;
    const r = st.first.resolving;
    const s = st.first.settled;
    const sawOpen = !!st.first.open;
    if (r && r.kept && sawOpen && st.closeTime !== null && r.path) {
      const close = fig("closeTime", st.closeTime, [ledgerRef(r, "closeTime")]);
      const seen = fig("first seen resolving", sec(r.at), [ledgerRef(r, "lifecycleStatus")]);
      out.closeToResolving.push({ marketId: id, d: derive("close to resolving", seen.v - close.v, [seen, close], "first seen resolving - closeTime") });
    }
    if (r && s && r.kept && s.kept && st.firstObserved !== "resolving" && st.firstObserved !== "settled") {
      const a = fig("first seen resolving", sec(r.at), [ledgerRef(r, "lifecycleStatus")]);
      const b = fig("first seen settled", sec(s.at), [ledgerRef(s, "lifecycleStatus")]);
      out.resolvingToSettled.push({ marketId: id, d: derive("resolving to settled", b.v - a.v, [a, b], "first seen settled - first seen resolving") });
    }
    if (s && s.kept && st.firstObserved !== "settled" && st.closeTime !== null) {
      // closeTime comes from the settled sighting when it is a GET /markets response (path ""), else from the events page.
      const close = fig("closeTime", st.closeTime, [ledgerRef(s, "closeTime")]);
      const seen = fig("first seen settled", sec(s.at), [ledgerRef(s, "lifecycleStatus")]);
      out.closeToSettled.push({ marketId: id, d: derive("close to settled", seen.v - close.v, [seen, close], "first seen settled - closeTime") });
    }
  }
  return out;
}

/** Median, min and max as figures that cite the observations they are taken from. */
export function stats(xs: { d: Fig }[], logFile: string, what: string): { n: Fig; median: Fig; min: Fig; max: Fig } | undefined {
  if (!xs.length) return undefined;
  const sorted = [...xs].sort((a, b) => a.d.v - b.d.v);
  const mid = Math.floor(sorted.length / 2);
  const medianParts = sorted.length % 2 ? [sorted[mid]!.d] : [sorted[mid - 1]!.d, sorted[mid]!.d];
  return {
    n: fig("observations", xs.length, [{ kind: "file", file: logFile, what }]),
    median: derive("median", medianParts.reduce((s, f) => s + f.v, 0) / medianParts.length, medianParts, "median of the observations"),
    min: sorted[0]!.d,
    max: sorted[sorted.length - 1]!.d,
  };
}

export function renderWatch(state: WatchState, recent: Transition[], stateFile: string): string {
  const fn = new Footnotes([]);
  const d = durations(state);
  const L: string[] = [];
  L.push("# Jupiter Forecast settlement watch");
  L.push("");
  const fromState = (what: string): Ref[] => [{ kind: "file", file: stateFile, what }];
  L.push(
    `State file ${q(stateFile)}. Watch started ${fn.num(fig("started", sec(state.startedAt), fromState("the start time (startedAt)")), fmtTime)}; polling interval ${fn.num(
      fig("interval", state.everyMinutes, fromState("the polling interval (everyMinutes)")),
      (v) => `${v} min`,
    )}; ticks so far ${fn.num(fig("ticks", state.ticks, fromState("ticks run (ticks)")), fmtInt)}; markets tracked ${fn.num(
      fig("markets", Object.keys(state.markets).length, fromState("markets tracked (markets)")),
      fmtInt,
    )}.`,
  );
  L.push("");
  L.push("Each duration is measured from the first tick that showed the new state, so it can be up to one polling interval longer than the real one. Durations use only transitions this watch saw happen.");
  L.push("");
  L.push(
    "A market missing from `/events` is not taken as settled: `/events` is paged by position while markets are added and removed, so one read can skip a market. Each missing market is checked once with `GET /markets/{id}`, and checked again if it later reappears and goes missing again.",
  );
  L.push("");
  const block = (title: string, xs: { marketId: string; d: Fig }[], what: string) => {
    L.push(`## ${title}`);
    L.push("");
    const s = stats(xs, stateFile, what);
    if (!s) {
      L.push("No observations yet.");
      L.push("");
      return;
    }
    L.push(`Observations ${fn.num(s.n, fmtInt)}. Median ${fn.num(s.median, fmtDuration)}, shortest ${fn.num(s.min, fmtDuration)}, longest ${fn.num(s.max, fmtDuration)}.`);
    L.push("");
    L.push("| Market | Duration |");
    L.push("|---|---|");
    for (const x of [...xs].sort((a, b) => b.d.v - a.d.v).slice(0, 40)) L.push(`| ${q(x.marketId)} | ${fn.num(x.d, fmtDuration)} |`);
    L.push("");
  };
  block("Close to resolving", d.closeToResolving, "markets with a seen close-to-resolving transition");
  block("Resolving to settled", d.resolvingToSettled, "markets with a seen resolving-to-settled transition");
  block("Close to settled", d.closeToSettled, "markets seen unsettled and then settled");

  L.push("## Backward transitions");
  L.push("");
  const back = recent.filter((t) => t.backward);
  if (!back.length) L.push("None seen. A backward transition is the API reporting an earlier lifecycle after a later one.");
  else {
    L.push("The API reported these markets in an earlier lifecycle after a later one. They are left out of the durations above.");
    L.push("");
    L.push("| Market | From | To | Seen at | How |");
    L.push("|---|---|---|---|---|");
    for (const t of back.slice(-40).reverse()) {
      const at = fig("seen", sec(t.at), [ledgerRef(t.sighting, "lifecycleStatus")]);
      L.push(`| ${q(t.marketId)} | ${t.from} | ${t.to} | ${fn.num(at, fmtTime)} | ${t.via === "events" ? "listed in /events" : "GET /markets"} |`);
    }
  }
  L.push("");

  L.push("## Recent transitions");
  L.push("");
  if (!recent.length) L.push("None yet.");
  else {
    L.push("| Market | From | To | Seen at | How |");
    L.push("|---|---|---|---|---|");
    for (const t of recent.slice(-40).reverse()) {
      const at = fig("seen", sec(t.at), [ledgerRef(t.sighting, t.via === "events" ? "lifecycleStatus" : "lifecycleStatus (GET /markets)")]);
      L.push(`| ${q(t.marketId)} | ${t.from} | ${t.to} | ${fn.num(at, fmtTime)} | ${t.via === "events" ? "listed in /events" : "gone from /events, checked with GET /markets"} |`);
    }
  }
  L.push("");
  L.push("## Sources");
  L.push("");
  L.push("Footnotes name the call and the per-tick ledger file that holds its raw response. Ledgers are kept for ticks that produced a transition.");
  L.push("");
  L.push(...fn.definitions());
  L.push("");
  return L.join("\n");
}
