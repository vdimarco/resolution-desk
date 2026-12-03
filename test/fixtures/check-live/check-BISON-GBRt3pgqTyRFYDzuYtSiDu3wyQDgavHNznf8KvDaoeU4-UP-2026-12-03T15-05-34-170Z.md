# Check: `BISON-GBRt3pgqTyRFYDzuYtSiDu3wyQDgavHNznf8KvDaoeU4-UP`

Event `Bitcoin Up/Down (15m)`[^1], side `up`[^2].
Window 2026-12-03T14:15:00Z[^3] to 2026-12-03T14:30:00Z[^4].
Lifecycle `settled`, result `no`[^5].

## Verdict: clear Down

Both venues moved Down, and the smaller move ($302.40[^6][^7][^8][^9]) is larger than the largest gap between venues ($10.71[^6][^7][^8][^9]).

| Venue | Start price | End price | Move | Direction |
|---|---|---|---|---|
| coinbase | $53,077.64[^7] | $52,771.19[^6] | -$306.45[^6][^7] | Down |
| kraken | $53,084.30[^9] | $52,781.90[^8] | -$302.40[^8][^9] | Down |

Gap between venues: $6.66[^7][^9] at the start, $10.71[^6][^8] at the end.

## Recorded result

Recorded outcome: Down[^10] (this market is the `up` side and its result is `no`).
The public spot data agrees.

## Method

The rules say the market resolves Up if the Bitcoin price at the end of the window is greater than or equal to the price at the start, using the Chainlink BTC/USD data stream. That stream is not freely readable. This check is an independent cross-check on two spot venues, Coinbase (BTC-USD) and Kraken (XBTUSD).

Price at a time T is the open of the one-minute candle that starts at T, on each venue. Move is end minus start. The gap between venues is the absolute difference of their prices at the start and at the end. The verdict is clear only when both venues show the same direction and the smaller of the two absolute moves is strictly larger than the larger gap. Otherwise the outcome is too close to call on public data.

## Sources

Every figure above has a footnote naming the request it came from. The raw responses are in the `.calls.json` ledger next to this file.

[^1]: Jupiter event BISON-GBRt3pgqTyRFYDzuYtSiDu3wyQDgavHNznf8KvDaoeU4: GET https://api.jup.ag/prediction/v1/events/BISON-GBRt3pgqTyRFYDzuYtSiDu3wyQDgavHNznf8KvDaoeU4, fetched 2026-12-03T15:05:36.271Z, HTTP 200, sha256 c3d0fdbe67f9 (call C2), field `metadata.title`.
[^2]: Jupiter market BISON-GBRt3pgqTyRFYDzuYtSiDu3wyQDgavHNznf8KvDaoeU4-UP: GET https://api.jup.ag/prediction/v1/markets/BISON-GBRt3pgqTyRFYDzuYtSiDu3wyQDgavHNznf8KvDaoeU4-UP, fetched 2026-12-03T15:05:34.171Z, HTTP 200, sha256 151eddd572ef (call C1), field `outcomeSide`.
[^3]: Jupiter market BISON-GBRt3pgqTyRFYDzuYtSiDu3wyQDgavHNznf8KvDaoeU4-UP: GET https://api.jup.ag/prediction/v1/markets/BISON-GBRt3pgqTyRFYDzuYtSiDu3wyQDgavHNznf8KvDaoeU4-UP, fetched 2026-12-03T15:05:34.171Z, HTTP 200, sha256 151eddd572ef (call C1), field `openTime`.
[^4]: Jupiter market BISON-GBRt3pgqTyRFYDzuYtSiDu3wyQDgavHNznf8KvDaoeU4-UP: GET https://api.jup.ag/prediction/v1/markets/BISON-GBRt3pgqTyRFYDzuYtSiDu3wyQDgavHNznf8KvDaoeU4-UP, fetched 2026-12-03T15:05:34.171Z, HTTP 200, sha256 151eddd572ef (call C1), field `closeTime`.
[^5]: Jupiter market BISON-GBRt3pgqTyRFYDzuYtSiDu3wyQDgavHNznf8KvDaoeU4-UP: GET https://api.jup.ag/prediction/v1/markets/BISON-GBRt3pgqTyRFYDzuYtSiDu3wyQDgavHNznf8KvDaoeU4-UP, fetched 2026-12-03T15:05:34.171Z, HTTP 200, sha256 151eddd572ef (call C1), field `status, lifecycleStatus, result`.
[^6]: Coinbase BTC-USD 1m candles: GET https://api.exchange.coinbase.com/products/BTC-USD/candles?granularity=60&start=1796307240&end=1796308260, fetched 2026-12-03T15:05:36.325Z, HTTP 200, sha256 a5efb3c9bc17 (call C3), field `[1][3] (open)`.
[^7]: Coinbase BTC-USD 1m candles: GET https://api.exchange.coinbase.com/products/BTC-USD/candles?granularity=60&start=1796307240&end=1796308260, fetched 2026-12-03T15:05:36.325Z, HTTP 200, sha256 a5efb3c9bc17 (call C3), field `[16][3] (open)`.
[^8]: Kraken XBTUSD 1m OHLC: GET https://api.kraken.com/0/public/OHLC?pair=XBTUSD&interval=1&since=1796307240, fetched 2026-12-03T15:05:36.466Z, HTTP 200, sha256 0b1fba512e61 (call C4), field `result.XXBTZUSD[16][1] (open)`.
[^9]: Kraken XBTUSD 1m OHLC: GET https://api.kraken.com/0/public/OHLC?pair=XBTUSD&interval=1&since=1796307240, fetched 2026-12-03T15:05:36.466Z, HTTP 200, sha256 0b1fba512e61 (call C4), field `result.XXBTZUSD[1][1] (open)`.
[^10]: Jupiter market BISON-GBRt3pgqTyRFYDzuYtSiDu3wyQDgavHNznf8KvDaoeU4-UP: GET https://api.jup.ag/prediction/v1/markets/BISON-GBRt3pgqTyRFYDzuYtSiDu3wyQDgavHNznf8KvDaoeU4-UP, fetched 2026-12-03T15:05:34.171Z, HTTP 200, sha256 151eddd572ef (call C1), field `outcomeSide, result`.
