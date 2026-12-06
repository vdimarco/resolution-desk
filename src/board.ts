// The dispute-risk board: every event with an open market, scored from its rules text, with the
// volume the API reports and the request each row came from. Built from a saved ledger of
// /events pages (src/fetchall.ts), so a rebuild makes no requests.
//
//   bun run src/board.ts [runs/board/pages.json] [docs/data]

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import type { CallRecord } from "./ledger.ts";
import { KIND_LABEL, KIND_WHY, WEIGHTS, type Tier } from "./risk.ts";
import { rowFromEvent, type ApiEvent, type BoardRow } from "./row.ts";

export { USD_SCALE, type BoardRow } from "./row.ts";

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

export function buildBoard(calls: CallRecord[], generatedAt: string): Board {
  const rows: BoardRow[] = [];
  const outCalls: Board["calls"] = [];
  const seen = new Set<string>();
  let markets = 0;
  for (const call of calls) {
    if (!call.ok) continue;
    const data = (call.response as { data?: ApiEvent[] }).data ?? [];
    const callIdx = outCalls.length;
    outCalls.push({ url: call.url, fetchedAt: call.fetchedAt, status: call.status, sha256: call.responseSha256 });
    for (const ev of data) {
      // /events is paged by position while events come and go, so one event can appear on two pages.
      if (seen.has(ev.eventId)) continue;
      const row = rowFromEvent(ev, callIdx);
      if (!row) continue;
      seen.add(ev.eventId);
      markets += row.open;
      rows.push(row);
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
