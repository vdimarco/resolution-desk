# Check: `BISON-G2DkqCAwV6R9JhPavpDBcVBQEEq6QHWWZUqsYYumAhHS-UP`

Event `SPCX Up/Down (15m)`[^1], side `up`[^2].
Window 2026-12-03T14:30:00Z[^3] to 2026-12-03T14:45:00Z[^4].
Lifecycle `settled`, result `yes`[^5].

## Verdict: unsupported asset (SPCX); only Bitcoin Up/Down windows are checked

The rules for other assets name other price streams. The tool does not guess a spot proxy for them.
## Recorded result

Recorded outcome: Up[^6] (this market is the `up` side and its result is `yes`).

## Method

The rules say the market resolves Up if the Bitcoin price at the end of the window is greater than or equal to the price at the start, using the Chainlink BTC/USD data stream. That stream is not freely readable. This check is an independent cross-check on two spot venues, Coinbase (BTC-USD) and Kraken (XBTUSD).

Price at a time T is the open of the one-minute candle that starts at T, on each venue. Move is end minus start. The gap between venues is the absolute difference of their prices at the start and at the end. The verdict is clear only when both venues show the same direction and the smaller of the two absolute moves is strictly larger than the larger gap. Otherwise the outcome is too close to call on public data.

## Sources

Every figure above has a footnote naming the request it came from. The raw responses are in the `.calls.json` ledger next to this file.

[^1]: Jupiter event BISON-G2DkqCAwV6R9JhPavpDBcVBQEEq6QHWWZUqsYYumAhHS: GET https://api.jup.ag/prediction/v1/events/BISON-G2DkqCAwV6R9JhPavpDBcVBQEEq6QHWWZUqsYYumAhHS, fetched 2026-12-03T15:05:41.213Z, HTTP 200, sha256 fb8599c7122c (call C2), field `metadata.title`.
[^2]: Jupiter market BISON-G2DkqCAwV6R9JhPavpDBcVBQEEq6QHWWZUqsYYumAhHS-UP: GET https://api.jup.ag/prediction/v1/markets/BISON-G2DkqCAwV6R9JhPavpDBcVBQEEq6QHWWZUqsYYumAhHS-UP, fetched 2026-12-03T15:05:39.112Z, HTTP 200, sha256 fb973d56ff81 (call C1), field `outcomeSide`.
[^3]: Jupiter market BISON-G2DkqCAwV6R9JhPavpDBcVBQEEq6QHWWZUqsYYumAhHS-UP: GET https://api.jup.ag/prediction/v1/markets/BISON-G2DkqCAwV6R9JhPavpDBcVBQEEq6QHWWZUqsYYumAhHS-UP, fetched 2026-12-03T15:05:39.112Z, HTTP 200, sha256 fb973d56ff81 (call C1), field `openTime`.
[^4]: Jupiter market BISON-G2DkqCAwV6R9JhPavpDBcVBQEEq6QHWWZUqsYYumAhHS-UP: GET https://api.jup.ag/prediction/v1/markets/BISON-G2DkqCAwV6R9JhPavpDBcVBQEEq6QHWWZUqsYYumAhHS-UP, fetched 2026-12-03T15:05:39.112Z, HTTP 200, sha256 fb973d56ff81 (call C1), field `closeTime`.
[^5]: Jupiter market BISON-G2DkqCAwV6R9JhPavpDBcVBQEEq6QHWWZUqsYYumAhHS-UP: GET https://api.jup.ag/prediction/v1/markets/BISON-G2DkqCAwV6R9JhPavpDBcVBQEEq6QHWWZUqsYYumAhHS-UP, fetched 2026-12-03T15:05:39.112Z, HTTP 200, sha256 fb973d56ff81 (call C1), field `status, lifecycleStatus, result`.
[^6]: Jupiter market BISON-G2DkqCAwV6R9JhPavpDBcVBQEEq6QHWWZUqsYYumAhHS-UP: GET https://api.jup.ag/prediction/v1/markets/BISON-G2DkqCAwV6R9JhPavpDBcVBQEEq6QHWWZUqsYYumAhHS-UP, fetched 2026-12-03T15:05:39.112Z, HTTP 200, sha256 fb973d56ff81 (call C1), field `outcomeSide, result`.
