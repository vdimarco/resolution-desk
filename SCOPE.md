# Resolution Desk: scope

Hackathon: Perps and Prediction Markets (Solana Foundation), main track.
Submissions close Tue 8 Dec 2026, 16:00 ET. All code here is written from 3 Dec 2026.

## User and problem

A trader holding positions in prediction markets on Solana (through Jupiter) needs three answers. The app shows none of them clearly:

1. What exactly decides this market? Rules run to several paragraphs, name the resolution source, and contain fallback clauses.
2. The market closed. Why has it not settled, and how long is that normal?
3. For short crypto Up/Down markets: was the outcome clear, or within the noise between price sources, so the result depends on which feed is used?

## What it does

- `scan`: read every listed event and market from the Jupiter Prediction API (keyless, 0.5 req/s). Save a snapshot. For each market past its close time, report its lifecycle (open, resolving, settled) and how long since close.
- `card <marketId>`: a rules card. Resolution source URLs, the times named in the rules, the condition, fallback clauses, and phrases that leave room for dispute. For Jupiter Forecast markets, also the onchain facts: the market account and the outcome token supply read from Solana.
- `check <marketId>`: for crypto Up/Down markets, the price at the start and end of the window from two independent spot venues (Coinbase, Kraken, 1-minute candles). Reports the direction on each, the size of the move, and the gap between venues. If the move is smaller than the gap, the outcome is "too close to call" on public data. Once settled, it compares with the recorded result. The rules name Chainlink Data Streams as the source; this is an independent cross-check, and says so.
- `watch`: run `scan` on an interval and record each market's transitions (close, resolving, settled) with timestamps. This measures settlement lag from real data.
- Every number in the output carries a footnote to the exact request that produced it, and the raw responses are kept in a call ledger (the Treasury Watch pattern).

## Why Solana

Jupiter Forecast markets are Solana programs: each market is an account, each side a Token-2022 outcome mint. The tool reads those accounts and mints directly over JSON-RPC instead of trusting the API's summary.

## Not in scope

No trading, no signing, no wallet connection. The pm-AMM bounty judges onchain traction (users, volume), which a read-only tool cannot show, so it is not targeted.

## Plan

- 3 Dec: scaffold, ledger, `scan`, `card`.
- 4 Dec: `check`, `watch`, tests on recorded fixtures.
- 5 Dec: footnoted memo and a static report page.
- 6 Dec: run `watch` for a day; collect real settlement lag data.
- 7 Dec: README, screenshots, demo video.
- 8 Dec: submit before 16:00 ET.
