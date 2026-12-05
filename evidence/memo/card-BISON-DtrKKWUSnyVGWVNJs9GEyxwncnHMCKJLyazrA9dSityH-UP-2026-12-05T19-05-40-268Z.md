# Rules card: `BISON-DtrKKWUSnyVGWVNJs9GEyxwncnHMCKJLyazrA9dSityH-UP`

Event: `Bitcoin Up/Down (15m)`[^1] (`BISON-DtrKKWUSnyVGWVNJs9GEyxwncnHMCKJLyazrA9dSityH`).
Market: `Up`[^2]. Provider: `bisonfi`.
Status `closed`, lifecycle `resolving`, result `none`[^3].
API times: opens 2026-06-10T23:15:00Z[^4], closes 2026-06-10T23:30:00Z[^5].
Close condition: `This market will close and expire after a winner is declared.`[^6].

## Rules

The API returned no rules text for this market (`rulesPrimary` and `rulesSecondary` are empty)[^7].

## Onchain facts (Solana)

Market account `DtrKKWUSnyVGWVNJs9GEyxwncnHMCKJLyazrA9dSityH`:

- The RPC returned no account at this address (`result.value` is null)[^8]. The account is closed or was never created.

Outcome mint `6ffHXKCSV6vKCoPJcUCCg7tnGnWQad2PDANKKbChpPA1` (side `up`):

- Supply 0[^9] tokens, 6[^10] decimals.
- Token program per the API: `TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb`[^11] (the Token Extensions program).


## Sources

Every quote and figure above has a footnote naming the request it came from. The raw responses are in the `.calls.json` ledger next to this file.

[^1]: Jupiter event BISON-DtrKKWUSnyVGWVNJs9GEyxwncnHMCKJLyazrA9dSityH: GET https://api.jup.ag/prediction/v1/events/BISON-DtrKKWUSnyVGWVNJs9GEyxwncnHMCKJLyazrA9dSityH, fetched 2026-12-05T19:05:42.370Z, HTTP 200, sha256 76d80d5a166e (call C2), field `metadata.title`.
[^2]: Jupiter market BISON-DtrKKWUSnyVGWVNJs9GEyxwncnHMCKJLyazrA9dSityH-UP: GET https://api.jup.ag/prediction/v1/markets/BISON-DtrKKWUSnyVGWVNJs9GEyxwncnHMCKJLyazrA9dSityH-UP, fetched 2026-12-05T19:05:40.269Z, HTTP 200, sha256 e253712e5791 (call C1), field `title`.
[^3]: Jupiter market BISON-DtrKKWUSnyVGWVNJs9GEyxwncnHMCKJLyazrA9dSityH-UP: GET https://api.jup.ag/prediction/v1/markets/BISON-DtrKKWUSnyVGWVNJs9GEyxwncnHMCKJLyazrA9dSityH-UP, fetched 2026-12-05T19:05:40.269Z, HTTP 200, sha256 e253712e5791 (call C1), field `status, lifecycleStatus, result`.
[^4]: Jupiter market BISON-DtrKKWUSnyVGWVNJs9GEyxwncnHMCKJLyazrA9dSityH-UP: GET https://api.jup.ag/prediction/v1/markets/BISON-DtrKKWUSnyVGWVNJs9GEyxwncnHMCKJLyazrA9dSityH-UP, fetched 2026-12-05T19:05:40.269Z, HTTP 200, sha256 e253712e5791 (call C1), field `openTime`.
[^5]: Jupiter market BISON-DtrKKWUSnyVGWVNJs9GEyxwncnHMCKJLyazrA9dSityH-UP: GET https://api.jup.ag/prediction/v1/markets/BISON-DtrKKWUSnyVGWVNJs9GEyxwncnHMCKJLyazrA9dSityH-UP, fetched 2026-12-05T19:05:40.269Z, HTTP 200, sha256 e253712e5791 (call C1), field `closeTime`.
[^6]: Jupiter event BISON-DtrKKWUSnyVGWVNJs9GEyxwncnHMCKJLyazrA9dSityH: GET https://api.jup.ag/prediction/v1/events/BISON-DtrKKWUSnyVGWVNJs9GEyxwncnHMCKJLyazrA9dSityH, fetched 2026-12-05T19:05:42.370Z, HTTP 200, sha256 76d80d5a166e (call C2), field `closeCondition`.
[^7]: Jupiter market BISON-DtrKKWUSnyVGWVNJs9GEyxwncnHMCKJLyazrA9dSityH-UP: GET https://api.jup.ag/prediction/v1/markets/BISON-DtrKKWUSnyVGWVNJs9GEyxwncnHMCKJLyazrA9dSityH-UP, fetched 2026-12-05T19:05:40.269Z, HTTP 200, sha256 e253712e5791 (call C1), field `rulesPrimary, rulesSecondary`.
[^8]: getAccountInfo (market account): POST https://api.mainnet-beta.solana.com/ ["DtrKKWUSnyVGWVNJs9GEyxwncnHMCKJLyazrA9dSityH",{"encoding":"base64","commitment":"confirmed"}], fetched 2026-12-05T19:05:42.475Z, HTTP 200, sha256 d0f2b6d29de0 (call C3), field `result.value`.
[^9]: getTokenSupply (outcome mint): POST https://api.mainnet-beta.solana.com/ ["6ffHXKCSV6vKCoPJcUCCg7tnGnWQad2PDANKKbChpPA1",{"commitment":"confirmed"}], fetched 2026-12-05T19:05:42.976Z, HTTP 200, sha256 a8570e8e26ab (call C4), field `result.value.amount`.
[^10]: getTokenSupply (outcome mint): POST https://api.mainnet-beta.solana.com/ ["6ffHXKCSV6vKCoPJcUCCg7tnGnWQad2PDANKKbChpPA1",{"commitment":"confirmed"}], fetched 2026-12-05T19:05:42.976Z, HTTP 200, sha256 a8570e8e26ab (call C4), field `result.value.decimals`.
[^11]: Jupiter market BISON-DtrKKWUSnyVGWVNJs9GEyxwncnHMCKJLyazrA9dSityH-UP: GET https://api.jup.ag/prediction/v1/markets/BISON-DtrKKWUSnyVGWVNJs9GEyxwncnHMCKJLyazrA9dSityH-UP, fetched 2026-12-05T19:05:40.269Z, HTTP 200, sha256 e253712e5791 (call C1), field `outcomeTokenProgram`.
