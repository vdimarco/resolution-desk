// The check verdict for a BTC Up/Down window. Pure: takes figures, returns figures.
//
// Rule being cross-checked (from the market's rules): "Up" if the price at the end of the
// window is greater than or equal to the price at the start, else "Down".
// Price used here: the OPEN of the 1-minute candle that starts at the window start, and the
// OPEN of the 1-minute candle that starts at the window end. The open of the candle starting at
// time T is the venue's first trade at or after T, which is the closest public proxy for "the price at T".

import { derive, type Fig } from "./fig.ts";

export type Direction = "Up" | "Down";

export interface VenuePrices {
  venue: string;
  start?: Fig;
  end?: Fig;
}

export interface VenueMove {
  venue: string;
  start: Fig;
  end: Fig;
  move: Fig;
  direction: Direction;
}

export type Verdict =
  | { kind: "clear"; direction: Direction; venues: VenueMove[]; gapStart: Fig; gapEnd: Fig; maxGap: Fig; minAbsMove: Fig }
  | { kind: "too-close"; reason: string; venues: VenueMove[]; gapStart: Fig; gapEnd: Fig; maxGap: Fig; minAbsMove: Fig }
  | { kind: "insufficient"; missing: string[]; venues: VenueMove[] };

export function directionOf(move: number): Direction {
  return move >= 0 ? "Up" : "Down";
}

function venueMove(p: VenuePrices): VenueMove | undefined {
  if (!p.start || !p.end) return undefined;
  const move = derive(`${p.venue} move`, p.end.v - p.start.v, [p.end, p.start], "end open - start open");
  return { venue: p.venue, start: p.start, end: p.end, move, direction: directionOf(move.v) };
}

/**
 * Both venues must have both prices. Then:
 * clear when both venues show the same direction AND the smaller |move| is strictly greater than
 * the larger venue gap (|coinbase - kraken| at the start or at the end); otherwise too close to call.
 */
export function verdict(a: VenuePrices, b: VenuePrices): Verdict {
  const missing: string[] = [];
  for (const p of [a, b]) {
    if (!p.start) missing.push(`${p.venue} price at window start`);
    if (!p.end) missing.push(`${p.venue} price at window end`);
  }
  const va = venueMove(a);
  const vb = venueMove(b);
  const venues = [va, vb].filter((x): x is VenueMove => !!x);
  if (missing.length || !va || !vb) return { kind: "insufficient", missing, venues };

  const gapStart = derive("venue gap at start", Math.abs(va.start.v - vb.start.v), [va.start, vb.start], `|${a.venue} - ${b.venue}| at start`);
  const gapEnd = derive("venue gap at end", Math.abs(va.end.v - vb.end.v), [va.end, vb.end], `|${a.venue} - ${b.venue}| at end`);
  const maxGap = derive("largest venue gap", Math.max(gapStart.v, gapEnd.v), [gapStart, gapEnd], "max(gap at start, gap at end)");
  const minAbsMove = derive("smaller absolute move", Math.min(Math.abs(va.move.v), Math.abs(vb.move.v)), [va.move, vb.move], "min(|move| per venue)");

  if (va.direction !== vb.direction) {
    return { kind: "too-close", reason: "the two venues disagree on direction", venues, gapStart, gapEnd, maxGap, minAbsMove };
  }
  if (minAbsMove.v > maxGap.v) {
    return { kind: "clear", direction: va.direction, venues, gapStart, gapEnd, maxGap, minAbsMove };
  }
  return { kind: "too-close", reason: "the move is not larger than the gap between venues", venues, gapStart, gapEnd, maxGap, minAbsMove };
}

/**
 * The recorded outcome of a settled Up/Down market, from one side's market record.
 * An "up" side market with result "yes" means Up won; "no" means Down won. Mirror for "down".
 */
export function recordedOutcome(side: string | null | undefined, result: string | null | undefined): Direction | undefined {
  if (result !== "yes" && result !== "no") return undefined;
  if (side === "up") return result === "yes" ? "Up" : "Down";
  if (side === "down") return result === "yes" ? "Down" : "Up";
  return undefined;
}
