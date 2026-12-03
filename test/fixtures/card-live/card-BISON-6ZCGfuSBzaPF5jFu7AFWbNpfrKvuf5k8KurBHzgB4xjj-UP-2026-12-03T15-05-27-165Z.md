# Rules card: `BISON-6ZCGfuSBzaPF5jFu7AFWbNpfrKvuf5k8KurBHzgB4xjj-UP`

Event: `Bitcoin Up/Down (5m)`[^1] (`BISON-6ZCGfuSBzaPF5jFu7AFWbNpfrKvuf5k8KurBHzgB4xjj`).
Market: `Up`[^2]. Provider: `bisonfi`.
Status `closed`, lifecycle `settled`, result `no`[^3].
API times: opens 2026-12-03T14:40:00Z[^4], closes 2026-12-03T14:45:00Z[^5].
Close condition: `This market will close and expire after a winner is declared.`[^6].

## Main condition

> This market will resolve to "Up" if the Bitcoin price at the end of the time range specified in the title is greater than or equal to the price at the beginning of that range. [^7]

## Resolution source URLs

- <https://data.chain.link/streams/btc-usd>[^7]

## Dates and times named in the rules

Literal text only. Nothing is converted or interpreted.

The rules name no date or time.
They refer to the time range in the title; the API times above give that range.

## Fallback clauses

- Trigger `otherwise`:

> Otherwise, it will resolve to "Down". [^7]


## Phrases that leave room for dispute

Fixed word list: `officially`, `official`, `reported by`, `according to`, `any of`, `credible`, `consensus`, `at the discretion`, `sole discretion`, `deemed`, `equivalent`, `not limited to`, `ambiguous`, `ambiguity`, `reasonable`, `good faith`, `may resolve`, `clarification`.

- `according to`:

> Please note that this market is about the price according to Chainlink data stream BTC/USD, not according to other sources or spot markets. [^7]


## Onchain facts (Solana)

Market account `6ZCGfuSBzaPF5jFu7AFWbNpfrKvuf5k8KurBHzgB4xjj`:

- Owner program `2sVcg2dBSUzXkmdZ8M5cp1LbnzDrWJmr6hktkHwB8nY3`[^8]: the Jupiter Forecast issuer program.
- Data length 676 bytes[^9]. Balance 4,084,320[^10] lamports.
- First eight bytes (account discriminator): `dbbed53700e3c69a`[^11].

Decoded fields. Only these offsets are decoded; see the README for how they were proven. Each is checked against the API on every run.

| Bytes | Field | Onchain value | API value | Match |
|---|---|---|---|---|
| `54..61` | window start, `i64 LE` | 2026-12-03T14:40:00Z[^12] | `openTime` 2026-12-03T14:40:00Z[^4] | yes |
| `62..69` | window end, `i64 LE` | 2026-12-03T14:45:00Z[^13] | `closeTime` 2026-12-03T14:45:00Z[^5] | yes |

Outcome mint `23xNEmd4eCusr3ecVN3AdJKPFzqaDTernetvfo88GAuw` (side `up`):

- Supply 0[^14] tokens, 6[^15] decimals.
- Token program per the API: `TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb`[^16] (the Token Extensions program).


## Sources

Every quote and figure above has a footnote naming the request it came from. The raw responses are in the `.calls.json` ledger next to this file.

[^1]: Jupiter event BISON-6ZCGfuSBzaPF5jFu7AFWbNpfrKvuf5k8KurBHzgB4xjj: GET https://api.jup.ag/prediction/v1/events/BISON-6ZCGfuSBzaPF5jFu7AFWbNpfrKvuf5k8KurBHzgB4xjj, fetched 2026-12-03T15:05:29.266Z, HTTP 200, sha256 598e8c449265 (call C2), field `metadata.title`.
[^2]: Jupiter market BISON-6ZCGfuSBzaPF5jFu7AFWbNpfrKvuf5k8KurBHzgB4xjj-UP: GET https://api.jup.ag/prediction/v1/markets/BISON-6ZCGfuSBzaPF5jFu7AFWbNpfrKvuf5k8KurBHzgB4xjj-UP, fetched 2026-12-03T15:05:27.166Z, HTTP 200, sha256 853f0f1a8310 (call C1), field `title`.
[^3]: Jupiter market BISON-6ZCGfuSBzaPF5jFu7AFWbNpfrKvuf5k8KurBHzgB4xjj-UP: GET https://api.jup.ag/prediction/v1/markets/BISON-6ZCGfuSBzaPF5jFu7AFWbNpfrKvuf5k8KurBHzgB4xjj-UP, fetched 2026-12-03T15:05:27.166Z, HTTP 200, sha256 853f0f1a8310 (call C1), field `status, lifecycleStatus, result`.
[^4]: Jupiter market BISON-6ZCGfuSBzaPF5jFu7AFWbNpfrKvuf5k8KurBHzgB4xjj-UP: GET https://api.jup.ag/prediction/v1/markets/BISON-6ZCGfuSBzaPF5jFu7AFWbNpfrKvuf5k8KurBHzgB4xjj-UP, fetched 2026-12-03T15:05:27.166Z, HTTP 200, sha256 853f0f1a8310 (call C1), field `openTime`.
[^5]: Jupiter market BISON-6ZCGfuSBzaPF5jFu7AFWbNpfrKvuf5k8KurBHzgB4xjj-UP: GET https://api.jup.ag/prediction/v1/markets/BISON-6ZCGfuSBzaPF5jFu7AFWbNpfrKvuf5k8KurBHzgB4xjj-UP, fetched 2026-12-03T15:05:27.166Z, HTTP 200, sha256 853f0f1a8310 (call C1), field `closeTime`.
[^6]: Jupiter event BISON-6ZCGfuSBzaPF5jFu7AFWbNpfrKvuf5k8KurBHzgB4xjj: GET https://api.jup.ag/prediction/v1/events/BISON-6ZCGfuSBzaPF5jFu7AFWbNpfrKvuf5k8KurBHzgB4xjj, fetched 2026-12-03T15:05:29.266Z, HTTP 200, sha256 598e8c449265 (call C2), field `closeCondition`.
[^7]: Jupiter market BISON-6ZCGfuSBzaPF5jFu7AFWbNpfrKvuf5k8KurBHzgB4xjj-UP: GET https://api.jup.ag/prediction/v1/markets/BISON-6ZCGfuSBzaPF5jFu7AFWbNpfrKvuf5k8KurBHzgB4xjj-UP, fetched 2026-12-03T15:05:27.166Z, HTTP 200, sha256 853f0f1a8310 (call C1), field `rulesPrimary`.
[^8]: getAccountInfo (market account): POST https://api.mainnet-beta.solana.com/ ["6ZCGfuSBzaPF5jFu7AFWbNpfrKvuf5k8KurBHzgB4xjj",{"encoding":"base64","commitment":"confirmed"}], fetched 2026-12-03T15:05:29.313Z, HTTP 200, sha256 f2791b763219 (call C3), field `result.value.owner`.
[^9]: getAccountInfo (market account): POST https://api.mainnet-beta.solana.com/ ["6ZCGfuSBzaPF5jFu7AFWbNpfrKvuf5k8KurBHzgB4xjj",{"encoding":"base64","commitment":"confirmed"}], fetched 2026-12-03T15:05:29.313Z, HTTP 200, sha256 f2791b763219 (call C3), field `result.value.data[0] (base64, decoded length)`.
[^10]: getAccountInfo (market account): POST https://api.mainnet-beta.solana.com/ ["6ZCGfuSBzaPF5jFu7AFWbNpfrKvuf5k8KurBHzgB4xjj",{"encoding":"base64","commitment":"confirmed"}], fetched 2026-12-03T15:05:29.313Z, HTTP 200, sha256 f2791b763219 (call C3), field `result.value.lamports`.
[^11]: getAccountInfo (market account): POST https://api.mainnet-beta.solana.com/ ["6ZCGfuSBzaPF5jFu7AFWbNpfrKvuf5k8KurBHzgB4xjj",{"encoding":"base64","commitment":"confirmed"}], fetched 2026-12-03T15:05:29.313Z, HTTP 200, sha256 f2791b763219 (call C3), field `result.value.data[0] bytes 0..7`.
[^12]: getAccountInfo (market account): POST https://api.mainnet-beta.solana.com/ ["6ZCGfuSBzaPF5jFu7AFWbNpfrKvuf5k8KurBHzgB4xjj",{"encoding":"base64","commitment":"confirmed"}], fetched 2026-12-03T15:05:29.313Z, HTTP 200, sha256 f2791b763219 (call C3), field `result.value.data[0] bytes 54..61 (i64 LE)`.
[^13]: getAccountInfo (market account): POST https://api.mainnet-beta.solana.com/ ["6ZCGfuSBzaPF5jFu7AFWbNpfrKvuf5k8KurBHzgB4xjj",{"encoding":"base64","commitment":"confirmed"}], fetched 2026-12-03T15:05:29.313Z, HTTP 200, sha256 f2791b763219 (call C3), field `result.value.data[0] bytes 62..69 (i64 LE)`.
[^14]: getTokenSupply (outcome mint): POST https://api.mainnet-beta.solana.com/ ["23xNEmd4eCusr3ecVN3AdJKPFzqaDTernetvfo88GAuw",{"commitment":"confirmed"}], fetched 2026-12-03T15:05:29.813Z, HTTP 200, sha256 b661d00f5489 (call C4), field `result.value.amount`.
[^15]: getTokenSupply (outcome mint): POST https://api.mainnet-beta.solana.com/ ["23xNEmd4eCusr3ecVN3AdJKPFzqaDTernetvfo88GAuw",{"commitment":"confirmed"}], fetched 2026-12-03T15:05:29.813Z, HTTP 200, sha256 b661d00f5489 (call C4), field `result.value.decimals`.
[^16]: Jupiter market BISON-6ZCGfuSBzaPF5jFu7AFWbNpfrKvuf5k8KurBHzgB4xjj-UP: GET https://api.jup.ag/prediction/v1/markets/BISON-6ZCGfuSBzaPF5jFu7AFWbNpfrKvuf5k8KurBHzgB4xjj-UP, fetched 2026-12-03T15:05:27.166Z, HTTP 200, sha256 853f0f1a8310 (call C1), field `outcomeTokenProgram`.
