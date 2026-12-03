# Jupiter Forecast settlement watch

State file `test/fixtures/watch-live/watch-state.json`. Watch started 2026-12-03T15:04:38Z[^1]; polling interval 3 min[^2]; ticks so far 5[^3]; markets tracked 1,030[^4].

Each duration is measured from the first tick that showed the new state, so it can be up to one polling interval longer than the real one. Durations use only transitions this watch saw happen.

## Close to resolving

No observations yet.

## Resolving to settled

No observations yet.

## Close to settled

Observations 20[^5]. Median 3.3 min[^6][^7][^8][^9], shortest 85 s[^10][^11], longest 19.8 min[^12][^13].

| Market | Duration |
|---|---|
| `BISON-HmmZEZobdwZMekwq2XmEo7eJp8V2UA7g4pcAwtLS5GQx-UP` | 19.8 min[^12][^13] |
| `BISON-HmmZEZobdwZMekwq2XmEo7eJp8V2UA7g4pcAwtLS5GQx-DOWN` | 19.7 min[^14][^15] |
| `BISON-6pyGQaaLqYheVNy7JemPvzno5cvxaq1uyqJnHCaJNczN-UP` | 16.4 min[^16][^17] |
| `BISON-6pyGQaaLqYheVNy7JemPvzno5cvxaq1uyqJnHCaJNczN-DOWN` | 16.4 min[^18][^19] |
| `BISON-Dvfd6wqvDKbFPDCvmQT8dzqeRwMH7DSbmVMEPH4cAbSu-UP` | 14.9 min[^20][^21] |
| `BISON-Dvfd6wqvDKbFPDCvmQT8dzqeRwMH7DSbmVMEPH4cAbSu-DOWN` | 14.9 min[^22][^23] |
| `BISON-Hsb562qJrkr8PAeayBgER1A8tdrZHdTqwKYj2LUGDJ4Y-UP` | 14.8 min[^24][^25] |
| `BISON-Hsb562qJrkr8PAeayBgER1A8tdrZHdTqwKYj2LUGDJ4Y-DOWN` | 14.8 min[^26][^27] |
| `BISON-EXLE6rv96RkxwNjGtEAeVsN7MpR7QxffhfLQoss3m8So-UP` | 3.4 min[^28][^29] |
| `BISON-EXLE6rv96RkxwNjGtEAeVsN7MpR7QxffhfLQoss3m8So-DOWN` | 3.3 min[^8][^9] |
| `BISON-3SQ1bXTwsiprynaEXEipPLvL1xMssUkLSu4wckKnFo5B-UP` | 3.3 min[^6][^7] |
| `BISON-3SQ1bXTwsiprynaEXEipPLvL1xMssUkLSu4wckKnFo5B-DOWN` | 3.3 min[^30][^31] |
| `BISON-FuCV6dhthsAWtStrmBAUKSrsB72BochwxhYd8Syk2GLQ-UP` | 3.2 min[^32][^33] |
| `BISON-FuCV6dhthsAWtStrmBAUKSrsB72BochwxhYd8Syk2GLQ-DOWN` | 3.2 min[^34][^35] |
| `BISON-ENBccMzDRaR37yXZN4L9oDCaxv6KtkRiF62DiVsh6dyk-UP` | 3.1 min[^36][^37] |
| `BISON-ENBccMzDRaR37yXZN4L9oDCaxv6KtkRiF62DiVsh6dyk-DOWN` | 3.1 min[^38][^39] |
| `BISON-65CKKK34Pyo9YWRUHnQBEUhW6VDvehwz1fu5M4h7Mkgi-UP` | 91 s[^40][^41] |
| `BISON-65CKKK34Pyo9YWRUHnQBEUhW6VDvehwz1fu5M4h7Mkgi-DOWN` | 89 s[^42][^43] |
| `BISON-5hPvfpzbuepb9dbxY9Bj7U3VFgbi91rK7swydnPosbPs-UP` | 87 s[^44][^45] |
| `BISON-5hPvfpzbuepb9dbxY9Bj7U3VFgbi91rK7swydnPosbPs-DOWN` | 85 s[^10][^11] |

## Backward transitions

The API reported these markets in an earlier lifecycle after a later one. They are left out of the durations above.

| Market | From | To | Seen at | How |
|---|---|---|---|---|
| `BISON-FQL9DMQKumPncjytPMEppoBayDqBFPFPWNHkJgCHLqwN-UP` | settled | resolving | 2026-12-03T15:14:31Z[^46] | listed in /events |
| `BISON-FQL9DMQKumPncjytPMEppoBayDqBFPFPWNHkJgCHLqwN-DOWN` | settled | resolving | 2026-12-03T15:14:31Z[^47] | listed in /events |
| `BISON-9tG66X4nh94aqdA4GCv39JRsxzjAje5SrP8wNNqVLher-UP` | settled | resolving | 2026-12-03T15:11:08Z[^48] | listed in /events |
| `BISON-9tG66X4nh94aqdA4GCv39JRsxzjAje5SrP8wNNqVLher-DOWN` | settled | resolving | 2026-12-03T15:11:08Z[^49] | listed in /events |

## Recent transitions

| Market | From | To | Seen at | How |
|---|---|---|---|---|
| `BISON-EXLE6rv96RkxwNjGtEAeVsN7MpR7QxffhfLQoss3m8So-UP` | open | settled | 2026-12-03T15:18:22Z[^50] | gone from /events, checked with GET /markets |
| `BISON-EXLE6rv96RkxwNjGtEAeVsN7MpR7QxffhfLQoss3m8So-DOWN` | open | settled | 2026-12-03T15:18:20Z[^51] | gone from /events, checked with GET /markets |
| `BISON-3SQ1bXTwsiprynaEXEipPLvL1xMssUkLSu4wckKnFo5B-UP` | open | settled | 2026-12-03T15:18:18Z[^52] | gone from /events, checked with GET /markets |
| `BISON-3SQ1bXTwsiprynaEXEipPLvL1xMssUkLSu4wckKnFo5B-DOWN` | open | settled | 2026-12-03T15:18:16Z[^53] | gone from /events, checked with GET /markets |
| `BISON-FuCV6dhthsAWtStrmBAUKSrsB72BochwxhYd8Syk2GLQ-UP` | open | settled | 2026-12-03T15:18:14Z[^54] | gone from /events, checked with GET /markets |
| `BISON-FuCV6dhthsAWtStrmBAUKSrsB72BochwxhYd8Syk2GLQ-DOWN` | open | settled | 2026-12-03T15:18:11Z[^55] | gone from /events, checked with GET /markets |
| `BISON-ENBccMzDRaR37yXZN4L9oDCaxv6KtkRiF62DiVsh6dyk-UP` | open | settled | 2026-12-03T15:18:09Z[^56] | gone from /events, checked with GET /markets |
| `BISON-ENBccMzDRaR37yXZN4L9oDCaxv6KtkRiF62DiVsh6dyk-DOWN` | open | settled | 2026-12-03T15:18:07Z[^57] | gone from /events, checked with GET /markets |
| `BISON-Dvfd6wqvDKbFPDCvmQT8dzqeRwMH7DSbmVMEPH4cAbSu-UP` | resolving | settled | 2026-12-03T15:14:55Z[^58] | gone from /events, checked with GET /markets |
| `BISON-Dvfd6wqvDKbFPDCvmQT8dzqeRwMH7DSbmVMEPH4cAbSu-DOWN` | resolving | settled | 2026-12-03T15:14:52Z[^59] | gone from /events, checked with GET /markets |
| `BISON-Hsb562qJrkr8PAeayBgER1A8tdrZHdTqwKYj2LUGDJ4Y-UP` | resolving | settled | 2026-12-03T15:14:50Z[^60] | gone from /events, checked with GET /markets |
| `BISON-Hsb562qJrkr8PAeayBgER1A8tdrZHdTqwKYj2LUGDJ4Y-DOWN` | resolving | settled | 2026-12-03T15:14:48Z[^61] | gone from /events, checked with GET /markets |
| `BISON-HmmZEZobdwZMekwq2XmEo7eJp8V2UA7g4pcAwtLS5GQx-UP` | resolving | settled | 2026-12-03T15:14:46Z[^62] | gone from /events, checked with GET /markets |
| `BISON-HmmZEZobdwZMekwq2XmEo7eJp8V2UA7g4pcAwtLS5GQx-DOWN` | resolving | settled | 2026-12-03T15:14:44Z[^63] | gone from /events, checked with GET /markets |
| `BISON-FQL9DMQKumPncjytPMEppoBayDqBFPFPWNHkJgCHLqwN-UP` | settled | resolving | 2026-12-03T15:14:31Z[^46] | listed in /events |
| `BISON-FQL9DMQKumPncjytPMEppoBayDqBFPFPWNHkJgCHLqwN-DOWN` | settled | resolving | 2026-12-03T15:14:31Z[^47] | listed in /events |
| `BISON-65CKKK34Pyo9YWRUHnQBEUhW6VDvehwz1fu5M4h7Mkgi-UP` | open | settled | 2026-12-03T15:11:31Z[^64] | gone from /events, checked with GET /markets |
| `BISON-65CKKK34Pyo9YWRUHnQBEUhW6VDvehwz1fu5M4h7Mkgi-DOWN` | open | settled | 2026-12-03T15:11:29Z[^65] | gone from /events, checked with GET /markets |
| `BISON-5hPvfpzbuepb9dbxY9Bj7U3VFgbi91rK7swydnPosbPs-UP` | open | settled | 2026-12-03T15:11:27Z[^66] | gone from /events, checked with GET /markets |
| `BISON-5hPvfpzbuepb9dbxY9Bj7U3VFgbi91rK7swydnPosbPs-DOWN` | open | settled | 2026-12-03T15:11:25Z[^67] | gone from /events, checked with GET /markets |
| `BISON-6pyGQaaLqYheVNy7JemPvzno5cvxaq1uyqJnHCaJNczN-UP` | resolving | settled | 2026-12-03T15:11:23Z[^68] | gone from /events, checked with GET /markets |
| `BISON-6pyGQaaLqYheVNy7JemPvzno5cvxaq1uyqJnHCaJNczN-DOWN` | resolving | settled | 2026-12-03T15:11:21Z[^69] | gone from /events, checked with GET /markets |
| `BISON-9tG66X4nh94aqdA4GCv39JRsxzjAje5SrP8wNNqVLher-UP` | settled | resolving | 2026-12-03T15:11:08Z[^48] | listed in /events |
| `BISON-9tG66X4nh94aqdA4GCv39JRsxzjAje5SrP8wNNqVLher-DOWN` | settled | resolving | 2026-12-03T15:11:08Z[^49] | listed in /events |
| `BISON-FQL9DMQKumPncjytPMEppoBayDqBFPFPWNHkJgCHLqwN-UP` | open | settled | 2026-12-03T15:08:08Z[^70] | gone from /events, checked with GET /markets |
| `BISON-FQL9DMQKumPncjytPMEppoBayDqBFPFPWNHkJgCHLqwN-DOWN` | open | settled | 2026-12-03T15:08:06Z[^71] | gone from /events, checked with GET /markets |
| `BISON-9tG66X4nh94aqdA4GCv39JRsxzjAje5SrP8wNNqVLher-UP` | open | settled | 2026-12-03T15:08:04Z[^72] | gone from /events, checked with GET /markets |
| `BISON-9tG66X4nh94aqdA4GCv39JRsxzjAje5SrP8wNNqVLher-DOWN` | open | settled | 2026-12-03T15:08:02Z[^73] | gone from /events, checked with GET /markets |

## Sources

Footnotes name the call and the per-tick ledger file that holds its raw response. Ledgers are kept for ticks that produced a transition.

[^1]: Count of the start time (startedAt) in `test/fixtures/watch-live/watch-state.json`, written by this tool.
[^2]: Count of the polling interval (everyMinutes) in `test/fixtures/watch-live/watch-state.json`, written by this tool.
[^3]: Count of ticks run (ticks) in `test/fixtures/watch-live/watch-state.json`, written by this tool.
[^4]: Count of markets tracked (markets) in `test/fixtures/watch-live/watch-state.json`, written by this tool.
[^5]: Count of markets seen unsettled and then settled in `test/fixtures/watch-live/watch-state.json`, written by this tool.
[^6]: GET https://api.jup.ag/prediction/v1/markets/BISON-3SQ1bXTwsiprynaEXEipPLvL1xMssUkLSu4wckKnFo5B-UP, fetched 2026-12-03T15:18:18.273Z, sha256 d7c0b270d31d (call C12 in `watch-2026-12-03T15-17-55-148Z.calls.json`), field `lifecycleStatus`.
[^7]: GET https://api.jup.ag/prediction/v1/markets/BISON-3SQ1bXTwsiprynaEXEipPLvL1xMssUkLSu4wckKnFo5B-UP, fetched 2026-12-03T15:18:18.273Z, sha256 d7c0b270d31d (call C12 in `watch-2026-12-03T15-17-55-148Z.calls.json`), field `closeTime`.
[^8]: GET https://api.jup.ag/prediction/v1/markets/BISON-EXLE6rv96RkxwNjGtEAeVsN7MpR7QxffhfLQoss3m8So-DOWN, fetched 2026-12-03T15:18:20.374Z, sha256 4cb9ebf45b76 (call C13 in `watch-2026-12-03T15-17-55-148Z.calls.json`), field `lifecycleStatus`.
[^9]: GET https://api.jup.ag/prediction/v1/markets/BISON-EXLE6rv96RkxwNjGtEAeVsN7MpR7QxffhfLQoss3m8So-DOWN, fetched 2026-12-03T15:18:20.374Z, sha256 4cb9ebf45b76 (call C13 in `watch-2026-12-03T15-17-55-148Z.calls.json`), field `closeTime`.
[^10]: GET https://api.jup.ag/prediction/v1/markets/BISON-5hPvfpzbuepb9dbxY9Bj7U3VFgbi91rK7swydnPosbPs-DOWN, fetched 2026-12-03T15:11:25.544Z, sha256 d957a9d6133c (call C9 in `watch-2026-12-03T15-11-08-726Z.calls.json`), field `lifecycleStatus`.
[^11]: GET https://api.jup.ag/prediction/v1/markets/BISON-5hPvfpzbuepb9dbxY9Bj7U3VFgbi91rK7swydnPosbPs-DOWN, fetched 2026-12-03T15:11:25.544Z, sha256 d957a9d6133c (call C9 in `watch-2026-12-03T15-11-08-726Z.calls.json`), field `closeTime`.
[^12]: GET https://api.jup.ag/prediction/v1/markets/BISON-HmmZEZobdwZMekwq2XmEo7eJp8V2UA7g4pcAwtLS5GQx-UP, fetched 2026-12-03T15:14:46.628Z, sha256 3cde84b2480a (call C8 in `watch-2026-12-03T15-14-31-914Z.calls.json`), field `lifecycleStatus`.
[^13]: GET https://api.jup.ag/prediction/v1/markets/BISON-HmmZEZobdwZMekwq2XmEo7eJp8V2UA7g4pcAwtLS5GQx-UP, fetched 2026-12-03T15:14:46.628Z, sha256 3cde84b2480a (call C8 in `watch-2026-12-03T15-14-31-914Z.calls.json`), field `closeTime`.
[^14]: GET https://api.jup.ag/prediction/v1/markets/BISON-HmmZEZobdwZMekwq2XmEo7eJp8V2UA7g4pcAwtLS5GQx-DOWN, fetched 2026-12-03T15:14:44.526Z, sha256 32f45d2d3c29 (call C7 in `watch-2026-12-03T15-14-31-914Z.calls.json`), field `lifecycleStatus`.
[^15]: GET https://api.jup.ag/prediction/v1/markets/BISON-HmmZEZobdwZMekwq2XmEo7eJp8V2UA7g4pcAwtLS5GQx-DOWN, fetched 2026-12-03T15:14:44.526Z, sha256 32f45d2d3c29 (call C7 in `watch-2026-12-03T15-14-31-914Z.calls.json`), field `closeTime`.
[^16]: GET https://api.jup.ag/prediction/v1/markets/BISON-6pyGQaaLqYheVNy7JemPvzno5cvxaq1uyqJnHCaJNczN-UP, fetched 2026-12-03T15:11:23.442Z, sha256 80943776989a (call C8 in `watch-2026-12-03T15-11-08-726Z.calls.json`), field `lifecycleStatus`.
[^17]: GET https://api.jup.ag/prediction/v1/markets/BISON-6pyGQaaLqYheVNy7JemPvzno5cvxaq1uyqJnHCaJNczN-UP, fetched 2026-12-03T15:11:23.442Z, sha256 80943776989a (call C8 in `watch-2026-12-03T15-11-08-726Z.calls.json`), field `closeTime`.
[^18]: GET https://api.jup.ag/prediction/v1/markets/BISON-6pyGQaaLqYheVNy7JemPvzno5cvxaq1uyqJnHCaJNczN-DOWN, fetched 2026-12-03T15:11:21.339Z, sha256 0950a1453c06 (call C7 in `watch-2026-12-03T15-11-08-726Z.calls.json`), field `lifecycleStatus`.
[^19]: GET https://api.jup.ag/prediction/v1/markets/BISON-6pyGQaaLqYheVNy7JemPvzno5cvxaq1uyqJnHCaJNczN-DOWN, fetched 2026-12-03T15:11:21.339Z, sha256 0950a1453c06 (call C7 in `watch-2026-12-03T15-11-08-726Z.calls.json`), field `closeTime`.
[^20]: GET https://api.jup.ag/prediction/v1/markets/BISON-Dvfd6wqvDKbFPDCvmQT8dzqeRwMH7DSbmVMEPH4cAbSu-UP, fetched 2026-12-03T15:14:55.036Z, sha256 46099f98ed96 (call C12 in `watch-2026-12-03T15-14-31-914Z.calls.json`), field `lifecycleStatus`.
[^21]: GET https://api.jup.ag/prediction/v1/markets/BISON-Dvfd6wqvDKbFPDCvmQT8dzqeRwMH7DSbmVMEPH4cAbSu-UP, fetched 2026-12-03T15:14:55.036Z, sha256 46099f98ed96 (call C12 in `watch-2026-12-03T15-14-31-914Z.calls.json`), field `closeTime`.
[^22]: GET https://api.jup.ag/prediction/v1/markets/BISON-Dvfd6wqvDKbFPDCvmQT8dzqeRwMH7DSbmVMEPH4cAbSu-DOWN, fetched 2026-12-03T15:14:52.934Z, sha256 0dc72c4e0c9a (call C11 in `watch-2026-12-03T15-14-31-914Z.calls.json`), field `lifecycleStatus`.
[^23]: GET https://api.jup.ag/prediction/v1/markets/BISON-Dvfd6wqvDKbFPDCvmQT8dzqeRwMH7DSbmVMEPH4cAbSu-DOWN, fetched 2026-12-03T15:14:52.934Z, sha256 0dc72c4e0c9a (call C11 in `watch-2026-12-03T15-14-31-914Z.calls.json`), field `closeTime`.
[^24]: GET https://api.jup.ag/prediction/v1/markets/BISON-Hsb562qJrkr8PAeayBgER1A8tdrZHdTqwKYj2LUGDJ4Y-UP, fetched 2026-12-03T15:14:50.832Z, sha256 6b037b7b4b63 (call C10 in `watch-2026-12-03T15-14-31-914Z.calls.json`), field `lifecycleStatus`.
[^25]: GET https://api.jup.ag/prediction/v1/markets/BISON-Hsb562qJrkr8PAeayBgER1A8tdrZHdTqwKYj2LUGDJ4Y-UP, fetched 2026-12-03T15:14:50.832Z, sha256 6b037b7b4b63 (call C10 in `watch-2026-12-03T15-14-31-914Z.calls.json`), field `closeTime`.
[^26]: GET https://api.jup.ag/prediction/v1/markets/BISON-Hsb562qJrkr8PAeayBgER1A8tdrZHdTqwKYj2LUGDJ4Y-DOWN, fetched 2026-12-03T15:14:48.730Z, sha256 9450cdddbcc3 (call C9 in `watch-2026-12-03T15-14-31-914Z.calls.json`), field `lifecycleStatus`.
[^27]: GET https://api.jup.ag/prediction/v1/markets/BISON-Hsb562qJrkr8PAeayBgER1A8tdrZHdTqwKYj2LUGDJ4Y-DOWN, fetched 2026-12-03T15:14:48.730Z, sha256 9450cdddbcc3 (call C9 in `watch-2026-12-03T15-14-31-914Z.calls.json`), field `closeTime`.
[^28]: GET https://api.jup.ag/prediction/v1/markets/BISON-EXLE6rv96RkxwNjGtEAeVsN7MpR7QxffhfLQoss3m8So-UP, fetched 2026-12-03T15:18:22.476Z, sha256 b959c635595c (call C14 in `watch-2026-12-03T15-17-55-148Z.calls.json`), field `lifecycleStatus`.
[^29]: GET https://api.jup.ag/prediction/v1/markets/BISON-EXLE6rv96RkxwNjGtEAeVsN7MpR7QxffhfLQoss3m8So-UP, fetched 2026-12-03T15:18:22.476Z, sha256 b959c635595c (call C14 in `watch-2026-12-03T15-17-55-148Z.calls.json`), field `closeTime`.
[^30]: GET https://api.jup.ag/prediction/v1/markets/BISON-3SQ1bXTwsiprynaEXEipPLvL1xMssUkLSu4wckKnFo5B-DOWN, fetched 2026-12-03T15:18:16.171Z, sha256 86271246234b (call C11 in `watch-2026-12-03T15-17-55-148Z.calls.json`), field `lifecycleStatus`.
[^31]: GET https://api.jup.ag/prediction/v1/markets/BISON-3SQ1bXTwsiprynaEXEipPLvL1xMssUkLSu4wckKnFo5B-DOWN, fetched 2026-12-03T15:18:16.171Z, sha256 86271246234b (call C11 in `watch-2026-12-03T15-17-55-148Z.calls.json`), field `closeTime`.
[^32]: GET https://api.jup.ag/prediction/v1/markets/BISON-FuCV6dhthsAWtStrmBAUKSrsB72BochwxhYd8Syk2GLQ-UP, fetched 2026-12-03T15:18:14.069Z, sha256 e15254474b53 (call C10 in `watch-2026-12-03T15-17-55-148Z.calls.json`), field `lifecycleStatus`.
[^33]: GET https://api.jup.ag/prediction/v1/markets/BISON-FuCV6dhthsAWtStrmBAUKSrsB72BochwxhYd8Syk2GLQ-UP, fetched 2026-12-03T15:18:14.069Z, sha256 e15254474b53 (call C10 in `watch-2026-12-03T15-17-55-148Z.calls.json`), field `closeTime`.
[^34]: GET https://api.jup.ag/prediction/v1/markets/BISON-FuCV6dhthsAWtStrmBAUKSrsB72BochwxhYd8Syk2GLQ-DOWN, fetched 2026-12-03T15:18:11.967Z, sha256 abdb55bea0ea (call C9 in `watch-2026-12-03T15-17-55-148Z.calls.json`), field `lifecycleStatus`.
[^35]: GET https://api.jup.ag/prediction/v1/markets/BISON-FuCV6dhthsAWtStrmBAUKSrsB72BochwxhYd8Syk2GLQ-DOWN, fetched 2026-12-03T15:18:11.967Z, sha256 abdb55bea0ea (call C9 in `watch-2026-12-03T15-17-55-148Z.calls.json`), field `closeTime`.
[^36]: GET https://api.jup.ag/prediction/v1/markets/BISON-ENBccMzDRaR37yXZN4L9oDCaxv6KtkRiF62DiVsh6dyk-UP, fetched 2026-12-03T15:18:09.865Z, sha256 b13b5af97020 (call C8 in `watch-2026-12-03T15-17-55-148Z.calls.json`), field `lifecycleStatus`.
[^37]: GET https://api.jup.ag/prediction/v1/markets/BISON-ENBccMzDRaR37yXZN4L9oDCaxv6KtkRiF62DiVsh6dyk-UP, fetched 2026-12-03T15:18:09.865Z, sha256 b13b5af97020 (call C8 in `watch-2026-12-03T15-17-55-148Z.calls.json`), field `closeTime`.
[^38]: GET https://api.jup.ag/prediction/v1/markets/BISON-ENBccMzDRaR37yXZN4L9oDCaxv6KtkRiF62DiVsh6dyk-DOWN, fetched 2026-12-03T15:18:07.763Z, sha256 78f50e051f53 (call C7 in `watch-2026-12-03T15-17-55-148Z.calls.json`), field `lifecycleStatus`.
[^39]: GET https://api.jup.ag/prediction/v1/markets/BISON-ENBccMzDRaR37yXZN4L9oDCaxv6KtkRiF62DiVsh6dyk-DOWN, fetched 2026-12-03T15:18:07.763Z, sha256 78f50e051f53 (call C7 in `watch-2026-12-03T15-17-55-148Z.calls.json`), field `closeTime`.
[^40]: GET https://api.jup.ag/prediction/v1/markets/BISON-65CKKK34Pyo9YWRUHnQBEUhW6VDvehwz1fu5M4h7Mkgi-UP, fetched 2026-12-03T15:11:31.850Z, sha256 aa2f96b5a15c (call C12 in `watch-2026-12-03T15-11-08-726Z.calls.json`), field `lifecycleStatus`.
[^41]: GET https://api.jup.ag/prediction/v1/markets/BISON-65CKKK34Pyo9YWRUHnQBEUhW6VDvehwz1fu5M4h7Mkgi-UP, fetched 2026-12-03T15:11:31.850Z, sha256 aa2f96b5a15c (call C12 in `watch-2026-12-03T15-11-08-726Z.calls.json`), field `closeTime`.
[^42]: GET https://api.jup.ag/prediction/v1/markets/BISON-65CKKK34Pyo9YWRUHnQBEUhW6VDvehwz1fu5M4h7Mkgi-DOWN, fetched 2026-12-03T15:11:29.748Z, sha256 b539f0e1d63f (call C11 in `watch-2026-12-03T15-11-08-726Z.calls.json`), field `lifecycleStatus`.
[^43]: GET https://api.jup.ag/prediction/v1/markets/BISON-65CKKK34Pyo9YWRUHnQBEUhW6VDvehwz1fu5M4h7Mkgi-DOWN, fetched 2026-12-03T15:11:29.748Z, sha256 b539f0e1d63f (call C11 in `watch-2026-12-03T15-11-08-726Z.calls.json`), field `closeTime`.
[^44]: GET https://api.jup.ag/prediction/v1/markets/BISON-5hPvfpzbuepb9dbxY9Bj7U3VFgbi91rK7swydnPosbPs-UP, fetched 2026-12-03T15:11:27.646Z, sha256 8bf52245f062 (call C10 in `watch-2026-12-03T15-11-08-726Z.calls.json`), field `lifecycleStatus`.
[^45]: GET https://api.jup.ag/prediction/v1/markets/BISON-5hPvfpzbuepb9dbxY9Bj7U3VFgbi91rK7swydnPosbPs-UP, fetched 2026-12-03T15:11:27.646Z, sha256 8bf52245f062 (call C10 in `watch-2026-12-03T15-11-08-726Z.calls.json`), field `closeTime`.
[^46]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T15:14:31.916Z, sha256 d9d6d2233f53 (call C1 in `watch-2026-12-03T15-14-31-914Z.calls.json`), field `data[5].markets[1].lifecycleStatus`.
[^47]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T15:14:31.916Z, sha256 d9d6d2233f53 (call C1 in `watch-2026-12-03T15-14-31-914Z.calls.json`), field `data[5].markets[0].lifecycleStatus`.
[^48]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T15:11:08.729Z, sha256 fc2cc32599fa (call C1 in `watch-2026-12-03T15-11-08-726Z.calls.json`), field `data[6].markets[1].lifecycleStatus`.
[^49]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T15:11:08.729Z, sha256 fc2cc32599fa (call C1 in `watch-2026-12-03T15-11-08-726Z.calls.json`), field `data[6].markets[0].lifecycleStatus`.
[^50]: GET https://api.jup.ag/prediction/v1/markets/BISON-EXLE6rv96RkxwNjGtEAeVsN7MpR7QxffhfLQoss3m8So-UP, fetched 2026-12-03T15:18:22.476Z, sha256 b959c635595c (call C14 in `watch-2026-12-03T15-17-55-148Z.calls.json`), field `lifecycleStatus (GET /markets)`.
[^51]: GET https://api.jup.ag/prediction/v1/markets/BISON-EXLE6rv96RkxwNjGtEAeVsN7MpR7QxffhfLQoss3m8So-DOWN, fetched 2026-12-03T15:18:20.374Z, sha256 4cb9ebf45b76 (call C13 in `watch-2026-12-03T15-17-55-148Z.calls.json`), field `lifecycleStatus (GET /markets)`.
[^52]: GET https://api.jup.ag/prediction/v1/markets/BISON-3SQ1bXTwsiprynaEXEipPLvL1xMssUkLSu4wckKnFo5B-UP, fetched 2026-12-03T15:18:18.273Z, sha256 d7c0b270d31d (call C12 in `watch-2026-12-03T15-17-55-148Z.calls.json`), field `lifecycleStatus (GET /markets)`.
[^53]: GET https://api.jup.ag/prediction/v1/markets/BISON-3SQ1bXTwsiprynaEXEipPLvL1xMssUkLSu4wckKnFo5B-DOWN, fetched 2026-12-03T15:18:16.171Z, sha256 86271246234b (call C11 in `watch-2026-12-03T15-17-55-148Z.calls.json`), field `lifecycleStatus (GET /markets)`.
[^54]: GET https://api.jup.ag/prediction/v1/markets/BISON-FuCV6dhthsAWtStrmBAUKSrsB72BochwxhYd8Syk2GLQ-UP, fetched 2026-12-03T15:18:14.069Z, sha256 e15254474b53 (call C10 in `watch-2026-12-03T15-17-55-148Z.calls.json`), field `lifecycleStatus (GET /markets)`.
[^55]: GET https://api.jup.ag/prediction/v1/markets/BISON-FuCV6dhthsAWtStrmBAUKSrsB72BochwxhYd8Syk2GLQ-DOWN, fetched 2026-12-03T15:18:11.967Z, sha256 abdb55bea0ea (call C9 in `watch-2026-12-03T15-17-55-148Z.calls.json`), field `lifecycleStatus (GET /markets)`.
[^56]: GET https://api.jup.ag/prediction/v1/markets/BISON-ENBccMzDRaR37yXZN4L9oDCaxv6KtkRiF62DiVsh6dyk-UP, fetched 2026-12-03T15:18:09.865Z, sha256 b13b5af97020 (call C8 in `watch-2026-12-03T15-17-55-148Z.calls.json`), field `lifecycleStatus (GET /markets)`.
[^57]: GET https://api.jup.ag/prediction/v1/markets/BISON-ENBccMzDRaR37yXZN4L9oDCaxv6KtkRiF62DiVsh6dyk-DOWN, fetched 2026-12-03T15:18:07.763Z, sha256 78f50e051f53 (call C7 in `watch-2026-12-03T15-17-55-148Z.calls.json`), field `lifecycleStatus (GET /markets)`.
[^58]: GET https://api.jup.ag/prediction/v1/markets/BISON-Dvfd6wqvDKbFPDCvmQT8dzqeRwMH7DSbmVMEPH4cAbSu-UP, fetched 2026-12-03T15:14:55.036Z, sha256 46099f98ed96 (call C12 in `watch-2026-12-03T15-14-31-914Z.calls.json`), field `lifecycleStatus (GET /markets)`.
[^59]: GET https://api.jup.ag/prediction/v1/markets/BISON-Dvfd6wqvDKbFPDCvmQT8dzqeRwMH7DSbmVMEPH4cAbSu-DOWN, fetched 2026-12-03T15:14:52.934Z, sha256 0dc72c4e0c9a (call C11 in `watch-2026-12-03T15-14-31-914Z.calls.json`), field `lifecycleStatus (GET /markets)`.
[^60]: GET https://api.jup.ag/prediction/v1/markets/BISON-Hsb562qJrkr8PAeayBgER1A8tdrZHdTqwKYj2LUGDJ4Y-UP, fetched 2026-12-03T15:14:50.832Z, sha256 6b037b7b4b63 (call C10 in `watch-2026-12-03T15-14-31-914Z.calls.json`), field `lifecycleStatus (GET /markets)`.
[^61]: GET https://api.jup.ag/prediction/v1/markets/BISON-Hsb562qJrkr8PAeayBgER1A8tdrZHdTqwKYj2LUGDJ4Y-DOWN, fetched 2026-12-03T15:14:48.730Z, sha256 9450cdddbcc3 (call C9 in `watch-2026-12-03T15-14-31-914Z.calls.json`), field `lifecycleStatus (GET /markets)`.
[^62]: GET https://api.jup.ag/prediction/v1/markets/BISON-HmmZEZobdwZMekwq2XmEo7eJp8V2UA7g4pcAwtLS5GQx-UP, fetched 2026-12-03T15:14:46.628Z, sha256 3cde84b2480a (call C8 in `watch-2026-12-03T15-14-31-914Z.calls.json`), field `lifecycleStatus (GET /markets)`.
[^63]: GET https://api.jup.ag/prediction/v1/markets/BISON-HmmZEZobdwZMekwq2XmEo7eJp8V2UA7g4pcAwtLS5GQx-DOWN, fetched 2026-12-03T15:14:44.526Z, sha256 32f45d2d3c29 (call C7 in `watch-2026-12-03T15-14-31-914Z.calls.json`), field `lifecycleStatus (GET /markets)`.
[^64]: GET https://api.jup.ag/prediction/v1/markets/BISON-65CKKK34Pyo9YWRUHnQBEUhW6VDvehwz1fu5M4h7Mkgi-UP, fetched 2026-12-03T15:11:31.850Z, sha256 aa2f96b5a15c (call C12 in `watch-2026-12-03T15-11-08-726Z.calls.json`), field `lifecycleStatus (GET /markets)`.
[^65]: GET https://api.jup.ag/prediction/v1/markets/BISON-65CKKK34Pyo9YWRUHnQBEUhW6VDvehwz1fu5M4h7Mkgi-DOWN, fetched 2026-12-03T15:11:29.748Z, sha256 b539f0e1d63f (call C11 in `watch-2026-12-03T15-11-08-726Z.calls.json`), field `lifecycleStatus (GET /markets)`.
[^66]: GET https://api.jup.ag/prediction/v1/markets/BISON-5hPvfpzbuepb9dbxY9Bj7U3VFgbi91rK7swydnPosbPs-UP, fetched 2026-12-03T15:11:27.646Z, sha256 8bf52245f062 (call C10 in `watch-2026-12-03T15-11-08-726Z.calls.json`), field `lifecycleStatus (GET /markets)`.
[^67]: GET https://api.jup.ag/prediction/v1/markets/BISON-5hPvfpzbuepb9dbxY9Bj7U3VFgbi91rK7swydnPosbPs-DOWN, fetched 2026-12-03T15:11:25.544Z, sha256 d957a9d6133c (call C9 in `watch-2026-12-03T15-11-08-726Z.calls.json`), field `lifecycleStatus (GET /markets)`.
[^68]: GET https://api.jup.ag/prediction/v1/markets/BISON-6pyGQaaLqYheVNy7JemPvzno5cvxaq1uyqJnHCaJNczN-UP, fetched 2026-12-03T15:11:23.442Z, sha256 80943776989a (call C8 in `watch-2026-12-03T15-11-08-726Z.calls.json`), field `lifecycleStatus (GET /markets)`.
[^69]: GET https://api.jup.ag/prediction/v1/markets/BISON-6pyGQaaLqYheVNy7JemPvzno5cvxaq1uyqJnHCaJNczN-DOWN, fetched 2026-12-03T15:11:21.339Z, sha256 0950a1453c06 (call C7 in `watch-2026-12-03T15-11-08-726Z.calls.json`), field `lifecycleStatus (GET /markets)`.
[^70]: GET https://api.jup.ag/prediction/v1/markets/BISON-FQL9DMQKumPncjytPMEppoBayDqBFPFPWNHkJgCHLqwN-UP, fetched 2026-12-03T15:08:08.306Z, sha256 cf41b892cc48 (call C10 in `watch-2026-12-03T15-07-49-385Z.calls.json`), field `lifecycleStatus (GET /markets)`.
[^71]: GET https://api.jup.ag/prediction/v1/markets/BISON-FQL9DMQKumPncjytPMEppoBayDqBFPFPWNHkJgCHLqwN-DOWN, fetched 2026-12-03T15:08:06.204Z, sha256 ea169fa89029 (call C9 in `watch-2026-12-03T15-07-49-385Z.calls.json`), field `lifecycleStatus (GET /markets)`.
[^72]: GET https://api.jup.ag/prediction/v1/markets/BISON-9tG66X4nh94aqdA4GCv39JRsxzjAje5SrP8wNNqVLher-UP, fetched 2026-12-03T15:08:04.102Z, sha256 02a78da5f7f5 (call C8 in `watch-2026-12-03T15-07-49-385Z.calls.json`), field `lifecycleStatus (GET /markets)`.
[^73]: GET https://api.jup.ag/prediction/v1/markets/BISON-9tG66X4nh94aqdA4GCv39JRsxzjAje5SrP8wNNqVLher-DOWN, fetched 2026-12-03T15:08:02.000Z, sha256 76271189e973 (call C7 in `watch-2026-12-03T15-07-49-385Z.calls.json`), field `lifecycleStatus (GET /markets)`.
