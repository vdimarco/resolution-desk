// check <marketId>: an independent cross-check of a Jupiter Forecast BTC Up/Down window
// against two public spot venues. The market itself resolves on Chainlink's BTC/USD data stream,
// which is not freely readable; this check never claims to reproduce it.

import { coinbaseOpens, krakenOpens, type Opens } from "./candles.ts";
import { callRef, fig, fmtTime, fmtUsd, fmtUsdSigned, type Fig } from "./fig.ts";
import { Footnotes, q } from "./footnotes.ts";
import { fetchEvent, fetchMarket, lifecycleOf, NotFound, type JupEvent, type Market } from "./jupiter.ts";
import type { CallRecord, Ledger } from "./ledger.ts";
import { recordedOutcome, verdict, type Direction, type Verdict } from "./verdict.ts";

export type CheckStatus =
  | { kind: "checked"; verdict: Verdict; coinbase: Opens; kraken: Opens }
  | { kind: "unsupported-provider" }
  | { kind: "unsupported-asset"; asset: string }
  | { kind: "no-window" }
  | { kind: "not-ended"; close: Fig };

export interface CheckReport {
  generatedAt: string;
  market: Market;
  marketCall: number;
  event?: JupEvent;
  eventCall?: number;
  open?: Fig;
  close?: Fig;
  status: CheckStatus;
  recorded?: Direction;
  calls: CallRecord[];
}

/** The asset an Up/Down event is about, from its title ("Bitcoin Up/Down (5m)" -> "Bitcoin"). */
export function assetOf(event: JupEvent | undefined): string {
  const title = event?.metadata?.title ?? "";
  const m = /^(.+?)\s+Up\/Down\b/.exec(title);
  return m ? m[1]!.trim() : title || "unknown";
}

export function isBtcUpDown(event: JupEvent | undefined): boolean {
  if (!event) return false;
  const title = event.metadata?.title ?? "";
  return /^Bitcoin Up\/Down\b/.test(title) && (event.subcategory === "btc" || event.metadata?.series === "btc");
}

export async function runCheck(ledger: Ledger, marketId: string, now: Date): Promise<CheckReport> {
  const { call, market } = await fetchMarket(ledger, marketId);
  if (!market) throw new NotFound(`market ${marketId} not found (HTTP ${call.status}, call C${call.id})`);
  const base = {
    generatedAt: now.toISOString(),
    market,
    marketCall: call.id,
    calls: ledger.calls,
    open: typeof market.openTime === "number" ? fig("window start", market.openTime, [callRef(call.id, "openTime")]) : undefined,
    close: typeof market.closeTime === "number" ? fig("window end", market.closeTime, [callRef(call.id, "closeTime")]) : undefined,
    recorded: lifecycleOf(market).lifecycle === "settled" ? recordedOutcome(market.outcomeSide, market.result) : undefined,
  };
  if (market.provider !== "bisonfi") return { ...base, status: { kind: "unsupported-provider" } };

  let event: JupEvent | undefined;
  let eventCall: number | undefined;
  if (market.eventId) {
    const e = await fetchEvent(ledger, market.eventId);
    event = e.event ?? undefined;
    eventCall = e.call.id;
  }
  const withEvent = { ...base, event, eventCall };
  if (!isBtcUpDown(event)) return { ...withEvent, status: { kind: "unsupported-asset", asset: assetOf(event) } };
  if (!base.open || !base.close) return { ...withEvent, status: { kind: "no-window" } };
  if (base.close.v > now.getTime() / 1000) return { ...withEvent, status: { kind: "not-ended", close: base.close } };

  const times = [base.open.v, base.close.v];
  const coinbase = await coinbaseOpens(ledger, times);
  const kraken = await krakenOpens(ledger, times);
  const v = verdict(
    { venue: "coinbase", start: coinbase.at.get(base.open.v), end: coinbase.at.get(base.close.v) },
    { venue: "kraken", start: kraken.at.get(base.open.v), end: kraken.at.get(base.close.v) },
  );
  return { ...withEvent, status: { kind: "checked", verdict: v, coinbase, kraken } };
}

export function verdictLine(r: CheckReport): string {
  const s = r.status;
  switch (s.kind) {
    case "unsupported-provider":
      return "not checked: check covers Jupiter Forecast (bisonfi) markets only";
    case "unsupported-asset":
      return `unsupported asset (${s.asset}); only Bitcoin Up/Down windows are checked`;
    case "no-window":
      return "not checked: the API gave no open or close time";
    case "not-ended":
      return "not checked: the window has not ended";
    case "checked":
      if (s.verdict.kind === "clear") return `clear ${s.verdict.direction}`;
      if (s.verdict.kind === "too-close") return "too close to call on public data";
      return "insufficient public data";
  }
}

export function renderCheck(r: CheckReport): string {
  const fn = new Footnotes(r.calls);
  const m = r.market;
  const L: string[] = [];
  L.push(`# Check: ${q(m.marketId)}`);
  L.push("");
  if (r.event && r.eventCall) L.push(`Event ${q(r.event.metadata?.title ?? r.event.eventId)}${fn.cite(r.eventCall, "metadata.title")}, side ${q(m.outcomeSide ?? "unknown")}${fn.cite(r.marketCall, "outcomeSide")}.`);
  if (r.open && r.close) L.push(`Window ${fn.num(r.open, fmtTime)} to ${fn.num(r.close, fmtTime)}.`);
  const { lifecycle } = lifecycleOf(m);
  L.push(`Lifecycle ${q(lifecycle)}, result ${q(m.result ?? "none")}${fn.cite(r.marketCall, "status, lifecycleStatus, result")}.`);
  L.push("");
  L.push(`## Verdict: ${verdictLine(r)}`);
  L.push("");

  const s = r.status;
  if (s.kind === "not-ended") L.push(`The window ends at ${fn.num(s.close, fmtTime)}. Run the check after that.`);
  if (s.kind === "unsupported-asset") L.push("The rules for other assets name other price streams. The tool does not guess a spot proxy for them.");
  if (s.kind === "checked") {
    const v = s.verdict;
    if (v.kind === "clear") {
      L.push(`Both venues moved ${v.direction}, and the smaller move (${fn.num(v.minAbsMove, fmtUsd)}) is larger than the largest gap between venues (${fn.num(v.maxGap, fmtUsd)}).`);
    } else if (v.kind === "too-close") {
      L.push(`Too close to call: ${v.reason}. Smaller move ${fn.num(v.minAbsMove, fmtUsd)}; largest gap between venues ${fn.num(v.maxGap, fmtUsd)}.`);
    } else {
      L.push(`Missing: ${v.missing.join("; ")}.`);
      for (const o of [s.coinbase, s.kraken]) {
        if (o.error) L.push(`${o.venue} request failed: ${q(o.error)}.`);
      }
      L.push("Kraken serves only its most recent one-minute candles (about twelve hours), so older windows cannot be checked against it.");
    }
    L.push("");
    if (v.venues.length) {
      L.push("| Venue | Start price | End price | Move | Direction |");
      L.push("|---|---|---|---|---|");
      for (const x of v.venues) {
        L.push(`| ${x.venue} | ${fn.num(x.start, fmtUsd)} | ${fn.num(x.end, fmtUsd)} | ${fn.num(x.move, fmtUsdSigned)} | ${x.direction} |`);
      }
      L.push("");
    }
    if (v.kind !== "insufficient") {
      L.push(`Gap between venues: ${fn.num(v.gapStart, fmtUsd)} at the start, ${fn.num(v.gapEnd, fmtUsd)} at the end.`);
      L.push("");
    }
  }

  L.push("## Recorded result");
  L.push("");
  if (!r.recorded) {
    L.push(lifecycle === "settled" ? "Settled, but the side and result do not give a direction." : "Not settled yet, so there is nothing to compare.");
  } else {
    const rec = `Recorded outcome: ${r.recorded}${fn.cite(r.marketCall, "outcomeSide, result")} (this market is the ${q(m.outcomeSide ?? "")} side and its result is ${q(m.result ?? "")}).`;
    L.push(rec);
    if (s.kind === "checked" && s.verdict.kind === "clear") {
      L.push(s.verdict.direction === r.recorded ? "The public spot data agrees." : "The public spot data DISAGREES with the recorded outcome. The rules settle on Chainlink, so this is worth a look, not proof of an error.");
    } else if (s.kind === "checked") {
      L.push("Public spot data cannot confirm or contradict it.");
    }
  }
  L.push("");

  L.push("## Method");
  L.push("");
  L.push(
    "The rules say the market resolves Up if the Bitcoin price at the end of the window is greater than or equal to the price at the start, using the Chainlink BTC/USD data stream. That stream is not freely readable. This check is an independent cross-check on two spot venues, Coinbase (BTC-USD) and Kraken (XBTUSD).",
  );
  L.push("");
  L.push(
    "Price at a time T is the open of the one-minute candle that starts at T, on each venue. Move is end minus start. The gap between venues is the absolute difference of their prices at the start and at the end. The verdict is clear only when both venues show the same direction and the smaller of the two absolute moves is strictly larger than the larger gap. Otherwise the outcome is too close to call on public data.",
  );
  L.push("");

  L.push("## Sources");
  L.push("");
  L.push("Every figure above has a footnote naming the request it came from. The raw responses are in the `.calls.json` ledger next to this file.");
  L.push("");
  L.push(...fn.definitions());
  L.push("");
  return L.join("\n");
}
