// Keyless 1-minute BTC/USD candles from two spot venues.
// Coinbase: GET /products/BTC-USD/candles -> [[time, low, high, open, close, volume], ...] newest first.
// Kraken:   GET /0/public/OHLC            -> result.XXBTZUSD [[time, open, high, low, close, vwap, volume, count], ...].

import { callRef, fig, type Fig } from "./fig.ts";
import { failure, type CallRecord, type Ledger } from "./ledger.ts";

export const COINBASE_BASE = "https://api.exchange.coinbase.com";
export const KRAKEN_BASE = "https://api.kraken.com";

export type Venue = "coinbase" | "kraken";

export interface Opens {
  venue: Venue;
  call: CallRecord;
  /** The open price of the candle that starts at each requested minute, when the venue returned one. */
  at: Map<number, Fig>;
  /** Set when the call failed or the body was unusable; the check then cannot use this venue. */
  error?: string;
}

function pick(times: number[], rows: { t: number; open: number; idx: number }[], call: CallRecord, venue: Venue, path: (idx: number) => string): Map<number, Fig> {
  const at = new Map<number, Fig>();
  for (const t of times) {
    const row = rows.find((r) => r.t === t);
    if (row && Number.isFinite(row.open)) {
      at.set(t, fig(`${venue} open at ${t}`, row.open, [callRef(call.id, path(row.idx))]));
    }
  }
  return at;
}

/** Coinbase candles covering [from, to]. One request; Coinbase returns at most 300 candles. */
export async function coinbaseOpens(ledger: Ledger, times: number[]): Promise<Opens> {
  const from = Math.min(...times) - 60;
  const to = Math.max(...times) + 60;
  if ((to - from) / 60 > 300) throw new Error("window too long for one Coinbase candle request (300 max)");
  const url = `${COINBASE_BASE}/products/BTC-USD/candles?granularity=60&start=${from}&end=${to}`;
  const call = await ledger.request({ kind: "coinbase", label: "Coinbase BTC-USD 1m candles", method: "GET", url });
  if (!call.ok || !Array.isArray(call.response)) {
    return { venue: "coinbase", call, at: new Map(), error: failure(call) };
  }
  const rows = (call.response as unknown[]).flatMap((r, idx) =>
    Array.isArray(r) && typeof r[0] === "number" ? [{ t: r[0] as number, open: Number(r[3]), idx }] : [],
  );
  return { venue: "coinbase", call, at: pick(times, rows, call, "coinbase", (i) => `[${i}][3] (open)`) };
}

/** Kraken candles since a time. Kraken serves only its most recent 720 one-minute candles. */
export async function krakenOpens(ledger: Ledger, times: number[]): Promise<Opens> {
  const since = Math.min(...times) - 60;
  const url = `${KRAKEN_BASE}/0/public/OHLC?pair=XBTUSD&interval=1&since=${since}`;
  const call = await ledger.request({ kind: "kraken", label: "Kraken XBTUSD 1m OHLC", method: "GET", url });
  const body = call.response as { error?: unknown[]; result?: Record<string, unknown> };
  const series = body?.result?.XXBTZUSD;
  if (!call.ok || (Array.isArray(body?.error) && body.error.length) || !Array.isArray(series)) {
    return { venue: "kraken", call, at: new Map(), error: failure(call) };
  }
  const rows = (series as unknown[]).flatMap((r, idx) =>
    Array.isArray(r) && typeof r[0] === "number" ? [{ t: r[0] as number, open: Number(r[1]), idx }] : [],
  );
  return { venue: "kraken", call, at: pick(times, rows, call, "kraken", (i) => `result.XXBTZUSD[${i}][1] (open)`) };
}
