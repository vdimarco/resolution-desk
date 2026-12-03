# Fixtures

Recorded live runs from 3 Dec 2026, made with the commands in the top-level README. Each `.md` is the report the run wrote; each `.calls.json` is its ledger.

- `scan-live/`: `scan --max-events 30` (all three providers).
- `card-live/`: `card` for one open Polymarket market (the Fed decision), one Kalshi market, a settled Forecast market, and a June Forecast market still listed as resolving.
- `check-live/`: `check` for two settled Bitcoin windows, one SPCX window and one June window.
- `watch-live/`: `watch --every 3 --ticks 5 --keep-ledgers all`.

The large files are gzipped (`.json.gz`). The contents are unchanged; footnotes in `watch-report.md` name the ledgers without the `.gz` suffix. The tests read both forms.

`../../research/` holds the raw API responses saved while probing the API, before the tool existed.
