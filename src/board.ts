// The dispute-risk board: every event with an open market, scored from its rules text, with the
// volume the API reports and the request each row came from. Built from a saved ledger of
// /events pages (src/fetchall.ts), so a rebuild makes no requests.
//
//   bun run src/board.ts [runs/board/pages.json] [docs/data]

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import type { JupEvent, Market } from "./jupiter.ts";
import type { CallRecord } from "./ledger.ts";
import { KIND_LABEL, KIND_WHY, scoreRules, WEIGHTS, whoDecides, type Flag, type Tier } from "./risk.ts";

/** The API reports volume in millionths of a US dollar: buyYesPriceUsd 953000 is $0.953. */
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
  /** The open market the flags are quoted from (highest score; first on a tie). */
  market: string;
  marketTitle: string;
  sources: string[];
  /** Index into `calls`: the request this event came from. */
  call: number;
}

export interface Board {
  generatedAt: string;
  fetchedFrom: string;
  fetchedTo: string;
  weights: typeof WEIGHTS;
  labels: typeof KIND_LABEL;
  why: typeof KIND_WHY;
  totals: {
    events: number;
    markets: number;
    volume: number;
    byTier: Record<Tier, { events: number; volume: number }>;
    byKind: Record<string, { events: number; volume: number }>;
  };
  calls: { url: string; fetchedAt: string; status: number; sha256: string }[];
  rows: BoardRow[];
}

function usd(raw: unknown): number {
  const n = Number(raw ?? 0);
  return Number.isFinite(n) ? Math.round(n / USD_SCALE) : 0;
}

export function buildBoard(calls: CallRecord[], generatedAt: string): Board {
  const rows: BoardRow[] = [];
  const outCalls: Board["calls"] = [];
  const seen = new Set<string>();
  let markets = 0;
  for (const call of calls) {
    if (!call.ok) continue;
    const data = (call.response as { data?: (JupEvent & { rulesPdf?: string; volume24hr?: string })[] }).data ?? [];
    const callIdx = outCalls.length;
    outCalls.push({ url: call.url, fetchedAt: call.fetchedAt, status: call.status, sha256: call.responseSha256 });
    for (const ev of data) {
      // /events is paged by position while events come and go, so one event can appear on two pages.
      if (seen.has(ev.eventId)) continue;
      const open = (ev.markets ?? []).filter((m: Market) => m.status === "open");
      if (open.length === 0) continue;
      seen.add(ev.eventId);
      markets += open.length;
      let best: { risk: ReturnType<typeof scoreRules>; m: Market } | undefined;
      let flagged = 0;
      for (const m of open) {
        const risk = scoreRules(m.rulesPrimary, m.rulesSecondary, ev.rulesPdf);
        if (!best || risk.score > best.risk.score) {
          best = { risk, m };
          flagged = 1;
        } else if (risk.score === best.risk.score) flagged++;
      }
      rows.push({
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
        market: best!.m.marketId,
        marketTitle: best!.m.title ?? "",
        sources: best!.risk.sources.slice(0, 4),
        call: callIdx,
      });
    }
  }
  rows.sort((a, b) => b.score - a.score || b.volume - a.volume || a.id.localeCompare(b.id));
  const byTier: Board["totals"]["byTier"] = {
    high: { events: 0, volume: 0 },
    medium: { events: 0, volume: 0 },
    low: { events: 0, volume: 0 },
  };
  const byKind: Board["totals"]["byKind"] = {};
  for (const r of rows) {
    byTier[r.tier].events++;
    byTier[r.tier].volume += r.volume;
    for (const f of r.flags) {
      const k = (byKind[f.kind] ??= { events: 0, volume: 0 });
      k.events++;
      k.volume += r.volume;
    }
  }
  const times = outCalls.map((c) => c.fetchedAt).sort();
  return {
    generatedAt,
    fetchedFrom: times[0] ?? generatedAt,
    fetchedTo: times[times.length - 1] ?? generatedAt,
    weights: WEIGHTS,
    labels: KIND_LABEL,
    why: KIND_WHY,
    totals: { events: rows.length, markets, volume: rows.reduce((s, r) => s + r.volume, 0), byTier, byKind },
    calls: outCalls,
    rows,
  };
}

if (import.meta.main) {
  const [src = "runs/board/pages.json", out = "docs/data"] = process.argv.slice(2);
  const saved = JSON.parse(readFileSync(src, "utf8")) as { fetched: string; calls: CallRecord[] };
  const board = buildBoard(saved.calls, saved.fetched);
  mkdirSync(out, { recursive: true });
  writeFileSync(`${out}/board.json`, JSON.stringify(board));
  // A small feed for bots: the flagged events only.
  const flagged = { ...board, rows: board.rows.filter((r) => r.tier !== "low") };
  writeFileSync(`${out}/flagged.json`, JSON.stringify(flagged, null, 1));
  const t = board.totals;
  console.log(
    `board: ${t.events} events, ${t.markets} open markets, $${t.volume.toLocaleString("en-US")} volume; ` +
      `high ${t.byTier.high.events} ($${t.byTier.high.volume.toLocaleString("en-US")}), medium ${t.byTier.medium.events}, low ${t.byTier.low.events}`,
  );
}
