# Resolution Desk: what the data says

Written 5 December 2026 from runs this tool made against the Jupiter Prediction API and Solana mainnet. Every number below is copied from a generated report, and each report footnotes every number to the exact request (URL, UTC fetch time, HTTP status, sha256 of the body) kept in its call ledger. Each claim here names the report and footnote it comes from. The cited reports and the call ledgers their footnotes name are in `evidence/`; ledgers are gzipped (`gunzip -k`), which leaves the recorded sha256 of each response body unchanged. The reports refer to them under their original `runs/` paths.

## 1. Normal settlement takes minutes, not hours

A 25-hour `watch` of Jupiter Forecast (`bisonfi`) markets ran from 3 Dec 15:20 UTC at a 5-minute interval: 300 ticks, 1,694 markets tracked (`evidence/day1/watch-report.md`, footnotes 1 to 4).

| Step | Markets seen making it | Median | Shortest | Longest |
|---|---|---|---|---|
| Close to resolving | 300 | 3.3 min | 1 s | 7.7 min |
| Resolving to settled | 318 | 10.8 min | 5.2 min | 16.6 min |
| Close to settled | 970 | 4.7 min | 25 s | 21.8 min |

Source: `evidence/day1/watch-report.md`, sections "Close to resolving" (footnotes 5 to 13), "Resolving to settled" (92 to 100) and "Close to settled" (168 to 176).

Each duration is measured from the first tick that showed the new state, so it can be up to one polling interval (5 min) longer than the real one. Close-to-settled counts every market seen unsettled and then settled (footnote 168), so it includes markets whose resolving step fell between two ticks; that is why it has more observations than the other two rows.

What this means for a holder: if a 15-minute Bitcoin window closed more than about 22 minutes ago and has not settled, it is outside everything this watch saw on 3 and 4 December.

## 2. Six markets have said "resolving" for 178 days

On 5 Dec at 19:06 UTC the API listed 3 Forecast events and 6 markets, all in lifecycle `resolving` and all past close (`evidence/memo/2026-12-05T19-06-09-330Z.md`, footnotes 2 to 5). They closed on 10 and 11 June 2026, 177.7 to 177.8 days earlier (same report, "Past close and not settled", footnotes 1 and 6 to 17). None of them has a fallback clause in its rules; the API returned no rules text at all for the one card we ran.

The chain tells a different story. For `BISON-DtrKKWUSnyVGWVNJs9GEyxwncnHMCKJLyazrA9dSityH-UP` (`evidence/memo/card-BISON-DtrKKWUSnyVGWVNJs9GEyxwncnHMCKJLyazrA9dSityH-UP-2026-12-05T19-05-40-268Z.md`):

- The API says status `closed`, lifecycle `resolving`, result none (footnote 3).
- `getAccountInfo` on the market account returns no account (footnote 8). It is closed or was never created.
- `getTokenSupply` on the Up outcome mint returns a supply of 0 (footnote 9).

So the API shows a market waiting to settle while Solana has no market account left to settle. The API status looks stale. The supply of 0 does not show that no one holds a position: every Forecast outcome mint read on 3 Dec had a supply of 0, open markets included, so this tool cannot yet measure positions from the mint. The tool reads the accounts directly instead of trusting the API's summary, which is how the disagreement shows up. We checked one of the six markets onchain; the other five have not been checked.

## 3. Old windows cannot be cross-checked on public data

`check` on the same market returned "insufficient public data" (`evidence/memo/check-BISON-DtrKKWUSnyVGWVNJs9GEyxwncnHMCKJLyazrA9dSityH-UP-2026-12-05T19-05-43-015Z.md`). Coinbase still serves the window's one-minute candles: $61,144.93 at the start and $61,491.98 at the end, a move of $347.05 Up. Kraken serves only about its last twelve hours of one-minute candles, so its prices for a June window are missing, and with one venue the tool cannot measure the gap between sources. The rules name the Chainlink BTC/USD data stream, which is not freely readable; `check` is an independent cross-check and says so.

What this means: `check` is useful for markets that closed within the last twelve hours, which covers every market in the normal settlement range in section 1.

## 4. The listing shrank on 5 December

The 3 to 4 December watch tracked 1,694 Forecast markets. On 5 December, a full read of `/events` for Forecast returned 6 markets in one page (`evidence/memo/2026-12-05T19-06-09-330Z.md`, footnotes 2 to 4), and the new `watch` started at 19:04 UTC listed 6 on its first tick (`runs/day2/watch.log`). New 15-minute Bitcoin windows were not being listed at that time. We do not know why: a weekend pause, a product change or an API change would all look the same from here. The second-day watch in `runs/day2/` will show whether listings return.

## Limits

- One 25-hour watch on one provider. Durations have 5-minute resolution.
- Lifecycle for Polymarket and Kalshi markets is derived, not sent by the API; this memo uses Forecast only.
- Rules analysis is pattern matching on text. It finds phrases; it does not judge them.
- Jupiter blocks requests from the US and South Korea. Every run here was made from Canada.
