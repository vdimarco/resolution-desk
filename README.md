# Cassandra

**Live: https://resolution-desk-vdimarcos-projects.vercel.app**

*She read the rules. Nobody listened.* (The repository and the command-line tool underneath are still named Resolution Desk.)

**Know what makes your trade pay out.** Cassandra shows what counts as a win on a Jupiter prediction market, what evidence verifies the result, and the exact rule when the API supplies it. Jupiter listed the same question about Reza Pahlavi leading Iran from two venues. The Polymarket contract allows effective governing control without a formal title. The Kalshi contract defines which appointments, elections, designations, or successions qualify and excludes interim appointments. [Polymarket rules](https://polymarket.com/event/will-reza-pahlavi-lead-iran-in-2026) · [Kalshi rules](https://kalshi.com/markets/kxpahlavihead/kxpahlavihead/kxpahlavihead-27jan)

On the read of 6 Dec 2026 (88 requests, 02:53 to 02:56 UTC): 8,556 events with an open market, 118,594 open markets. 195 events, with $544M of reported volume, name no resolution source at all and resolve on "a consensus of credible reporting". One of them is "Will Jesus Christ return before 2027?", with $70M of volume.

- The site: [docs/index.html](docs/index.html), a static page. Search any of the roughly 8,500 events, get the verdict card with a receipt (event, fetch time, sha256, request URL), open the market on Jupiter, or copy the warning. The board below it groups every event by verdict. `?m=<eventId>` links straight to one market.
- The feed includes [flagged events](docs/data/flagged.json) and [all events](docs/data/board.json). Each row carries the verdict tier, a `who` line, the `condition` excerpt when available, any flagged wording, and a reference to the request with its URL, UTC fetch time, HTTP status, and response SHA-256.
- The design was explored as four directions on a Claude Design canvas. The site uses the last one: black, gold leaf and ember, with motion. The statue of Cassandra and her looping clip were generated with fal and are AI-generated.
- Live verdicts: when you pick a market, your browser reads that event from Jupiter's API and scores it on the spot with the same code as the snapshot ([src/row.ts](src/row.ts), bundled to `docs/live.js`). The card shows "LIVE", the current volume and Yes price, and a receipt with the time and hash of that read. It re-reads every minute while open. If the read fails, for example where Jupiter refuses the visitor's country, the card says so and shows the snapshot.
- Live board: on load the browser reads the sorted event list from Jupiter (86 small pages, no market detail) and gets the current volume of every event, about 8,500 of them, in roughly a minute. The board, the tier totals, the headline figure and the ticker re-rank on those volumes, and the top 1,000 are re-read every two minutes. "Moving now" lists the most traded events of the last 24 hours. Search also asks Jupiter directly.
- What is not re-read on every visit is the rules text, which is what a verdict is made from. It changes rarely and reading it for every event takes about 4 minutes, so it comes from the last full read (`scripts/refresh.sh`). An event that opened since then is read and scored in the browser when it shows up. The page states the age of both. The scorer is [src/risk.ts](src/risk.ts).

The flags are pattern matching with fixed weights, shown on the page. They have not been tested against a history of disputed markets, so a flag is a reason to read the rules, not a forecast. Volume is what Jupiter's API reports for the event on its source venue (Polymarket or Kalshi), not money traded through Jupiter.

The command-line tool underneath answers three more questions about one market:

1. **What exactly decides it?** (`card`) It quotes the sentence that decides the market, the resolution sources, the fallback rules and the dates, and for Jupiter Forecast markets it reads the market account from Solana.
2. **Is a Bitcoin Up/Down window a coin flip on the data?** (`check`) It compares two spot venues and says whether the move was clear or inside the gap between price sources.
3. **If it closes, how long should settlement take?** (`scan`, `watch`) A 25-hour watch gives the normal wait, so a holder can tell an ordinary delay from a stuck market.

Every number traces to a logged request, so an agent can check a fact before it acts on it. It does not trade, sign, or connect a wallet, and it needs no API keys. It cannot settle a market or recover funds.

## Demo and findings

- Cassandra demo (59 s, narrated, with captions, recorded on the live site): [docs/cassandra-demo.mp4](docs/cassandra-demo.mp4)
- Earlier videos, from before the site existed, about the command-line tool and the settlement findings: [docs/demo.mp4](docs/demo.mp4) (98 s, presented by Claudia)
  and [docs/cold-case-178.mp4](docs/cold-case-178.mp4) (53 s vertical short).
- The presenter is AI-generated. Character based on [Claudia](https://claudia.gallery) by anabology, an open character.
- Findings memo, every number cited: [MEMO.md](MEMO.md), also built as a static page in [docs/memo.html](docs/memo.html) by `bun run src/page.ts`
- The cited reports and their call ledgers: [evidence/](evidence/)

The short version, from runs on 3 to 5 Dec 2026:

- Over a 25-hour watch of 1,694 Jupiter Forecast markets, close to settled took a median of 4.7 min and at most 21.8 min.
- Six Forecast markets have said `resolving` for 178 days. For the one checked onchain, the market account no longer exists, so the API status looks stale. Whether anyone still holds a position in them is not known: outcome supply reads 0 for every Forecast mint checked, open ones included, so it does not measure holders.

![scan output](docs/screenshots/scan.png)

![card: the API says resolving, Solana says the market account is gone](docs/screenshots/card.png)

![check: one venue only for an old window](docs/screenshots/check.png)

![report page](docs/screenshots/report-page.png)

## Grounding

Every request is recorded in a call ledger (`*.calls.json`): URL, UTC fetch time, HTTP status, sha256 of the raw body, and the parsed response. Every number in a report is printed through one function that throws if the number has no source, and each number carries a footnote naming the exact request and field it came from. Quoted rules text is cited the same way. This is the pattern from Treasury Watch.

## Run it

Needs [Bun](https://bun.sh) 1.4 or later. No dependencies to install.

```
bun run src/cli.ts scan [--provider all|polymarket|kalshi|bisonfi] [--max-events N] [--out dir]
bun run src/cli.ts card <marketId> [--out dir]
bun run src/cli.ts check <marketId> [--out dir]
bun run src/cli.ts watch --every <minutes> [--ticks N] [--max-events N] [--verify-limit N] [--keep-ledgers all|transitions] [--out dir]
bun test
```

Output goes to `out/` by default. Set `SOLANA_RPC_URL` to use another RPC endpoint; the default is `https://api.mainnet-beta.solana.com`.

Jupiter blocks requests from the US and South Korea. The tool was built and tested from Canada.

### scan

Pages through `/events` (markets included, oldest first) for each provider. `--max-events` is per provider; the default is 100, and 0 means read until the API says there is no next page. Writes `<time>.snapshot.json` (one row per market, with the call it came from), `<time>.md` and `<time>.calls.json`.

The report counts markets by provider and lifecycle, and lists every market that is past its close time and not settled, longest wait first, with the first fallback clause in its rules.

Lifecycle: Jupiter Forecast (`bisonfi`) markets carry `lifecycleStatus` (open, resolving, settled). Polymarket and Kalshi markets do not, so the tool derives it: `closed` with a result is settled, `closed` without one is resolving, `open` is open. The report says which rows are derived.

### card

`GET /markets/{id}` and `GET /events/{eventId}`, then a rules card:

- Main condition: the first sentence that contains "resolve".
- Resolution source URLs: every `http(s)` URL in the rules.
- Dates and times: literal matches of month-day-year, month-year, day-month-year, clock times with AM/PM or a time zone, ISO dates, and `mm/dd/yy`. Nothing is converted.
- Fallback clauses: sentences containing "if no", "otherwise", "in the event", "rounded" or "may resolve" (from the brief), plus "postpone", "cancel" and "delay".
- Dispute-risk phrases, from this fixed list, each quoted with its sentence: officially, official, reported by, according to, any of, credible, consensus, at the discretion, sole discretion, deemed, equivalent, not limited to, ambiguous, ambiguity, reasonable, good faith, may resolve, clarification.

All of this is pattern matching on the text. It finds phrases; it does not judge them.

For Forecast markets the card also reads Solana: `getAccountInfo` on the market account (owner program, data length, lamports, the first eight bytes) and `getTokenSupply` on the outcome mint.

### check

For Forecast Bitcoin Up/Down markets only. Other assets (for example SPCX) report "unsupported asset"; other providers report that they are not checked.

The rules say: Up if the price at the end of the window is greater than or equal to the price at the start, using the Chainlink BTC/USD data stream. That stream is not freely readable, so this is an independent cross-check on two spot venues, and the report says so.

- Price at time T: the open of the one-minute candle that starts at T, on Coinbase (BTC-USD) and on Kraken (XBTUSD).
- Move: end minus start, per venue. Gap: the absolute difference between venues, at the start and at the end.
- Verdict "clear Up/Down" when both venues move the same way and the smaller of the two absolute moves is strictly larger than the larger gap. Otherwise "too close to call on public data". If any of the four prices is missing, "insufficient public data".
- If the market is settled, the recorded result is compared with the verdict. An "up" side market with result "no" means Down won.

Kraken serves only its most recent 720 one-minute candles (about 12 hours), so older windows come back as insufficient.

### watch

Repeats a full `bisonfi` scan every `--every` minutes (forever, or `--ticks N` times). It keeps `watch-state.json` with the first time each market was seen in each lifecycle, appends transitions to `watch-transitions.jsonl`, and rewrites `watch-report.md`.

A market missing from `/events` is not assumed settled. `/events` is paged by position while markets come and go, so one read can skip a market. Each missing market gets one `GET /markets/{id}` call (at most `--verify-limit` per tick, default 10), and gets checked again if it is listed again and then goes missing again.

The report gives three durations, using only transitions the watch saw happen: close to resolving, resolving to settled, and close to settled. Each can be up to one polling interval too long, because a change is seen at the next tick. Markets the API reported going backward (settled, then resolving) are listed separately and left out of the durations.

A tick's ledger is saved only when the tick produced a transition (`--keep-ledgers transitions`, the default), because a full bisonfi read is about 2 MB. `--keep-ledgers all` keeps every tick.

## Endpoints

| Source | Endpoint | Used by |
|---|---|---|
| Jupiter Prediction API | `GET https://api.jup.ag/prediction/v1/events?provider=&includeMarkets=true&start=&end=&sortBy=beginAt&sortDirection=asc` | scan, watch |
| Jupiter Prediction API | `GET /events/{eventId}`, `GET /markets/{marketId}` | card, check, watch |
| Solana JSON-RPC | `getAccountInfo` (base64), `getTokenSupply` | card |
| Coinbase Exchange | `GET https://api.exchange.coinbase.com/products/BTC-USD/candles?granularity=60&start=&end=` | check |
| Kraken | `GET https://api.kraken.com/0/public/OHLC?pair=XBTUSD&interval=1&since=` | check |

Jupiter's keyless limit is 0.5 requests per second. The ledger starts Jupiter calls at least 2.1 s apart and retries a 429 up to three times with a growing wait. Pacing is per source and uses the injected clock, so the tests check it without waiting.

## What the recorded watch showed

Five ticks, three minutes apart, 15:04 to 15:18 UTC on 3 Dec (`test/fixtures/watch-live/`):

- Twenty markets were seen unsettled and then settled. Close to settled ranged from 85 s to 19.8 min, median 3.3 min. These are upper bounds.
- The two endpoints disagree. Four markets (two events) were reported `settled` with a result by `GET /markets/{id}` three minutes after close, and three to six minutes later `/events` listed them again as `resolving` with no result. The same thing happened in an earlier run that day, whose files were not kept. The watch flags these as backward transitions. I do not know which endpoint is right at that moment, so a quick "settled" answer should be treated as provisional.
- A market can drop out of `/events` while `GET /markets/{id}` still says `resolving`. That is why missing is not treated as settled.

Five ticks are not enough to say what normal settlement lag is. The 25-hour watch in [MEMO.md](MEMO.md) section 1 does that.

## What is verified and what is not

Verified on 3 Dec 2026 against live endpoints (recorded runs are in `test/fixtures/`):

- The `/events` and `/markets` shapes the tool relies on. Ranges over 100 items are refused by the API.
- Forecast markets move from open to resolving to settled in `lifecycleStatus`, and a settled market has `result` set on each side.
- Forecast market accounts are owned by `2sVcg2dBSUzXkmdZ8M5cp1LbnzDrWJmr6hktkHwB8nY3`, the issuer program named in Jupiter's docs. Outcome mints have 6 decimals.
- For a settled 15-minute window (14:15 to 14:30 UTC), both spot venues moved Down by about $300, the venue gap was under $11, and the recorded result was Down. A settled 5-minute window (14:40 to 14:45 UTC) also gave clear Down on both venues and matched its recorded result.

The market account layout is not published. The tool decodes only what it can prove:

| Bytes | Decoded as | Evidence |
|---|---|---|
| 0..7 | shown as hex, not interpreted | 8-byte prefix, identical in every account seen (`dbbed53700e3c69a`) |
| 54..61 | window start, i64 little-endian | equalled the API's `openTime` in all 3 accounts checked (one open, one resolving, one settled) |
| 62..69 | window end, i64 little-endian | equalled the API's `closeTime` in the same 3 accounts |

Every run compares these two values with the API and prints "yes" or "NO", so a layout change shows up as a mismatch. Nothing else in the 676-byte account is decoded. Other bytes also matched the window times in some accounts (9, 102, 110, 584), but not consistently, so they are not used.

Not verified:

- What the outcome supply means for open interest. Every Forecast outcome mint read on 3 Dec (five of them) had a supply of 0.
- Why three Forecast events that closed on 10 and 11 June 2026 still show `resolving`. Their market accounts no longer exist onchain (`getAccountInfo` returns null), so the API status looks stale. This is an observation, not an explanation.
- Which endpoint is right when `GET /markets/{id}` says settled and `/events` says resolving.
- That the spot-venue verdict matches Chainlink in general. It is a cross-check, and it says "too close to call" exactly when public data cannot settle the question.
- Type checking: the project has no dependencies, so there is no `tsc` run. Bun runs the TypeScript directly.

## Not built

- Assets other than Bitcoin in `check`.
- Decoding of the rest of the market account, or of the outcome mint's Token-2022 extensions.
- Trading, signing, wallets. Out of scope.
