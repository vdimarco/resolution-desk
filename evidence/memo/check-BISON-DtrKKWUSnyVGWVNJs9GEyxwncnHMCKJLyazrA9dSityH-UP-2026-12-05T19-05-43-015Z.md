# Check: `BISON-DtrKKWUSnyVGWVNJs9GEyxwncnHMCKJLyazrA9dSityH-UP`

Event `Bitcoin Up/Down (15m)`[^1], side `up`[^2].
Window 2026-06-10T23:15:00Z[^3] to 2026-06-10T23:30:00Z[^4].
Lifecycle `resolving`, result `none`[^5].

## Verdict: insufficient public data

Missing: kraken price at window start; kraken price at window end.
Kraken serves only its most recent one-minute candles (about twelve hours), so older windows cannot be checked against it.

| Venue | Start price | End price | Move | Direction |
|---|---|---|---|---|
| coinbase | $61,144.93[^6] | $61,491.98[^7] | +$347.05[^6][^7] | Up |

## Recorded result

Not settled yet, so there is nothing to compare.

## Method

The rules say the market resolves Up if the Bitcoin price at the end of the window is greater than or equal to the price at the start, using the Chainlink BTC/USD data stream. That stream is not freely readable. This check is an independent cross-check on two spot venues, Coinbase (BTC-USD) and Kraken (XBTUSD).

Price at a time T is the open of the one-minute candle that starts at T, on each venue. Move is end minus start. The gap between venues is the absolute difference of their prices at the start and at the end. The verdict is clear only when both venues show the same direction and the smaller of the two absolute moves is strictly larger than the larger gap. Otherwise the outcome is too close to call on public data.

## Sources

Every figure above has a footnote naming the request it came from. The raw responses are in the `.calls.json` ledger next to this file.

[^1]: Jupiter event BISON-DtrKKWUSnyVGWVNJs9GEyxwncnHMCKJLyazrA9dSityH: GET https://api.jup.ag/prediction/v1/events/BISON-DtrKKWUSnyVGWVNJs9GEyxwncnHMCKJLyazrA9dSityH, fetched 2026-12-05T19:05:45.117Z, HTTP 200, sha256 76d80d5a166e (call C2), field `metadata.title`.
[^2]: Jupiter market BISON-DtrKKWUSnyVGWVNJs9GEyxwncnHMCKJLyazrA9dSityH-UP: GET https://api.jup.ag/prediction/v1/markets/BISON-DtrKKWUSnyVGWVNJs9GEyxwncnHMCKJLyazrA9dSityH-UP, fetched 2026-12-05T19:05:43.016Z, HTTP 200, sha256 e253712e5791 (call C1), field `outcomeSide`.
[^3]: Jupiter market BISON-DtrKKWUSnyVGWVNJs9GEyxwncnHMCKJLyazrA9dSityH-UP: GET https://api.jup.ag/prediction/v1/markets/BISON-DtrKKWUSnyVGWVNJs9GEyxwncnHMCKJLyazrA9dSityH-UP, fetched 2026-12-05T19:05:43.016Z, HTTP 200, sha256 e253712e5791 (call C1), field `openTime`.
[^4]: Jupiter market BISON-DtrKKWUSnyVGWVNJs9GEyxwncnHMCKJLyazrA9dSityH-UP: GET https://api.jup.ag/prediction/v1/markets/BISON-DtrKKWUSnyVGWVNJs9GEyxwncnHMCKJLyazrA9dSityH-UP, fetched 2026-12-05T19:05:43.016Z, HTTP 200, sha256 e253712e5791 (call C1), field `closeTime`.
[^5]: Jupiter market BISON-DtrKKWUSnyVGWVNJs9GEyxwncnHMCKJLyazrA9dSityH-UP: GET https://api.jup.ag/prediction/v1/markets/BISON-DtrKKWUSnyVGWVNJs9GEyxwncnHMCKJLyazrA9dSityH-UP, fetched 2026-12-05T19:05:43.016Z, HTTP 200, sha256 e253712e5791 (call C1), field `status, lifecycleStatus, result`.
[^6]: Coinbase BTC-USD 1m candles: GET https://api.exchange.coinbase.com/products/BTC-USD/candles?granularity=60&start=1781133240&end=1781134260, fetched 2026-12-05T19:05:45.165Z, HTTP 200, sha256 a4f15d808c85 (call C3), field `[16][3] (open)`.
[^7]: Coinbase BTC-USD 1m candles: GET https://api.exchange.coinbase.com/products/BTC-USD/candles?granularity=60&start=1781133240&end=1781134260, fetched 2026-12-05T19:05:45.165Z, HTTP 200, sha256 a4f15d808c85 (call C3), field `[1][3] (open)`.
