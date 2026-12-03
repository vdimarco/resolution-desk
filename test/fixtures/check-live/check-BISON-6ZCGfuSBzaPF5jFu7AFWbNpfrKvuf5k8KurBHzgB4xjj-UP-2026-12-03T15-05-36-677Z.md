# Check: `BISON-6ZCGfuSBzaPF5jFu7AFWbNpfrKvuf5k8KurBHzgB4xjj-UP`

Event `Bitcoin Up/Down (5m)`[^1], side `up`[^2].
Window 2026-12-03T14:40:00Z[^3] to 2026-12-03T14:45:00Z[^4].
Lifecycle `settled`, result `no`[^5].

## Verdict: clear Down

Both venues moved Down, and the smaller move ($829.10[^6][^7][^8][^9]) is larger than the largest gap between venues ($39.88[^6][^7][^8][^9]).

| Venue | Start price | End price | Move | Direction |
|---|---|---|---|---|
| coinbase | $53,572.00[^7] | $52,692.92[^6] | -$879.08[^6][^7] | Down |
| kraken | $53,561.90[^9] | $52,732.80[^8] | -$829.10[^8][^9] | Down |

Gap between venues: $10.10[^7][^9] at the start, $39.88[^6][^8] at the end.

## Recorded result

Recorded outcome: Down[^10] (this market is the `up` side and its result is `no`).
The public spot data agrees.

## Method

The rules say the market resolves Up if the Bitcoin price at the end of the window is greater than or equal to the price at the start, using the Chainlink BTC/USD data stream. That stream is not freely readable. This check is an independent cross-check on two spot venues, Coinbase (BTC-USD) and Kraken (XBTUSD).

Price at a time T is the open of the one-minute candle that starts at T, on each venue. Move is end minus start. The gap between venues is the absolute difference of their prices at the start and at the end. The verdict is clear only when both venues show the same direction and the smaller of the two absolute moves is strictly larger than the larger gap. Otherwise the outcome is too close to call on public data.

## Sources

Every figure above has a footnote naming the request it came from. The raw responses are in the `.calls.json` ledger next to this file.

[^1]: Jupiter event BISON-6ZCGfuSBzaPF5jFu7AFWbNpfrKvuf5k8KurBHzgB4xjj: GET https://api.jup.ag/prediction/v1/events/BISON-6ZCGfuSBzaPF5jFu7AFWbNpfrKvuf5k8KurBHzgB4xjj, fetched 2026-12-03T15:05:38.778Z, HTTP 200, sha256 598e8c449265 (call C2), field `metadata.title`.
[^2]: Jupiter market BISON-6ZCGfuSBzaPF5jFu7AFWbNpfrKvuf5k8KurBHzgB4xjj-UP: GET https://api.jup.ag/prediction/v1/markets/BISON-6ZCGfuSBzaPF5jFu7AFWbNpfrKvuf5k8KurBHzgB4xjj-UP, fetched 2026-12-03T15:05:36.678Z, HTTP 200, sha256 853f0f1a8310 (call C1), field `outcomeSide`.
[^3]: Jupiter market BISON-6ZCGfuSBzaPF5jFu7AFWbNpfrKvuf5k8KurBHzgB4xjj-UP: GET https://api.jup.ag/prediction/v1/markets/BISON-6ZCGfuSBzaPF5jFu7AFWbNpfrKvuf5k8KurBHzgB4xjj-UP, fetched 2026-12-03T15:05:36.678Z, HTTP 200, sha256 853f0f1a8310 (call C1), field `openTime`.
[^4]: Jupiter market BISON-6ZCGfuSBzaPF5jFu7AFWbNpfrKvuf5k8KurBHzgB4xjj-UP: GET https://api.jup.ag/prediction/v1/markets/BISON-6ZCGfuSBzaPF5jFu7AFWbNpfrKvuf5k8KurBHzgB4xjj-UP, fetched 2026-12-03T15:05:36.678Z, HTTP 200, sha256 853f0f1a8310 (call C1), field `closeTime`.
[^5]: Jupiter market BISON-6ZCGfuSBzaPF5jFu7AFWbNpfrKvuf5k8KurBHzgB4xjj-UP: GET https://api.jup.ag/prediction/v1/markets/BISON-6ZCGfuSBzaPF5jFu7AFWbNpfrKvuf5k8KurBHzgB4xjj-UP, fetched 2026-12-03T15:05:36.678Z, HTTP 200, sha256 853f0f1a8310 (call C1), field `status, lifecycleStatus, result`.
[^6]: Coinbase BTC-USD 1m candles: GET https://api.exchange.coinbase.com/products/BTC-USD/candles?granularity=60&start=1796308740&end=1796309160, fetched 2026-12-03T15:05:38.843Z, HTTP 200, sha256 67791d15e7d8 (call C3), field `[1][3] (open)`.
[^7]: Coinbase BTC-USD 1m candles: GET https://api.exchange.coinbase.com/products/BTC-USD/candles?granularity=60&start=1796308740&end=1796309160, fetched 2026-12-03T15:05:38.843Z, HTTP 200, sha256 67791d15e7d8 (call C3), field `[6][3] (open)`.
[^8]: Kraken XBTUSD 1m OHLC: GET https://api.kraken.com/0/public/OHLC?pair=XBTUSD&interval=1&since=1796308740, fetched 2026-12-03T15:05:38.928Z, HTTP 200, sha256 011b8b1cea5e (call C4), field `result.XXBTZUSD[6][1] (open)`.
[^9]: Kraken XBTUSD 1m OHLC: GET https://api.kraken.com/0/public/OHLC?pair=XBTUSD&interval=1&since=1796308740, fetched 2026-12-03T15:05:38.928Z, HTTP 200, sha256 011b8b1cea5e (call C4), field `result.XXBTZUSD[1][1] (open)`.
[^10]: Jupiter market BISON-6ZCGfuSBzaPF5jFu7AFWbNpfrKvuf5k8KurBHzgB4xjj-UP: GET https://api.jup.ag/prediction/v1/markets/BISON-6ZCGfuSBzaPF5jFu7AFWbNpfrKvuf5k8KurBHzgB4xjj-UP, fetched 2026-12-03T15:05:36.678Z, HTTP 200, sha256 853f0f1a8310 (call C1), field `outcomeSide, result`.
