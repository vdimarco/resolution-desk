// One board row from one event, as a pure function with no file or network access.
// The board builder uses it on saved pages; the site bundles it (src/live.ts) to score a
// market it has just read from the API in the visitor's browser. One scorer, two callers.

import type { JupEvent, Market } from "./jupiter.ts";
import { scoreRules, whoDecides, type Flag, type Tier } from "./risk.ts";
import { mainCondition, rulesSentences } from "./rules.ts";

/** The API reports money in millionths of a US dollar: buyYesPriceUsd 953000 is $0.953. */
export const USD_SCALE = 1_000_000;

export interface BoardRow {
  id: string;
  provider: string;
  title: string;
  category: string;
  /** ISO close time of the event, as the API gives it. */
  close: string | null;
  /** Venue volume in US dollars, all time and last 24 hours, as the API reports them for the event. */
  volume: number;
  volume24h: number;
  /** Open markets in the event, and how many of them carry the top score. */
  open: number;
  flagged: number;
  score: number;
  tier: Tier;
  flags: Flag[];
  /** One plain line: who or what decides this market. */
  who: string;
  /** A literal resolution condition, when the rule text supplies one. */
  condition?: string;
  /** The open market the flags are quoted from (highest score; first on a tie). */
  market: string;
  marketTitle: string;
  /** Price to buy Yes on that market, in US dollars, when the API gives one. */
  yes: number | null;
  sources: string[];
  /** Index into `calls`: the request this event came from. */
  call: number;
}

export type ApiEvent = JupEvent & { rulesPdf?: string; volume24hr?: string };

export function usd(raw: unknown): number {
  const n = Number(raw ?? 0);
  return Number.isFinite(n) ? Math.round(n / USD_SCALE) : 0;
}

/** Null when the event has no open market. */
export function rowFromEvent(ev: ApiEvent, call: number): BoardRow | null {
  const open = (ev.markets ?? []).filter((m: Market) => m.status === "open");
  if (open.length === 0) return null;
  let best: { risk: ReturnType<typeof scoreRules>; m: Market } | undefined;
  let flagged = 0;
  for (const m of open) {
    const risk = scoreRules(m.rulesPrimary, m.rulesSecondary, ev.rulesPdf);
    if (!best || risk.score > best.risk.score) {
      best = { risk, m };
      flagged = 1;
    } else if (risk.score === best.risk.score) flagged++;
  }
  const yesRaw = best!.m.pricing?.buyYesPriceUsd;
  return {
    id: ev.eventId,
    provider: open[0]!.provider,
    title: ev.metadata?.title ?? ev.eventId,
    category: ev.category ?? "",
    close: ev.metadata?.closeTime ?? null,
    volume: usd(ev.volumeUsd),
    volume24h: usd(ev.volume24hr),
    open: open.length,
    flagged,
    score: best!.risk.score,
    tier: best!.risk.tier,
    flags: best!.risk.flags,
    who: whoDecides(best!.risk),
    condition: mainCondition(rulesSentences(best!.m.rulesPrimary, best!.m.rulesSecondary))?.text,
    market: best!.m.marketId,
    marketTitle: best!.m.title ?? "",
    yes: typeof yesRaw === "number" && Number.isFinite(yesRaw) ? yesRaw / USD_SCALE : null,
    sources: best!.risk.sources.slice(0, 4),
    call,
  };
}
