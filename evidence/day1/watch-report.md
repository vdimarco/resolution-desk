# Jupiter Forecast settlement watch

State file `runs/day1/watch-state.json`. Watch started 2026-12-03T15:20:29Z[^1]; polling interval 5 min[^2]; ticks so far 300[^3]; markets tracked 1,694[^4].

Each duration is measured from the first tick that showed the new state, so it can be up to one polling interval longer than the real one. Durations use only transitions this watch saw happen.

A market missing from `/events` is not taken as settled: `/events` is paged by position while markets are added and removed, so one read can skip a market. Each missing market is checked once with `GET /markets/{id}`, and checked again if it later reappears and goes missing again.

## Close to resolving

Observations 300[^5]. Median 3.3 min[^6][^7][^8][^9], shortest 1 s[^10][^11], longest 7.7 min[^12][^13].

| Market | Duration |
|---|---|
| `BISON-FpG9zoX8Ju1ZuR8v9vFjh7d8D2EeUwhN2cBXEhTMqYCh-DOWN` | 7.7 min[^14][^15] |
| `BISON-FpG9zoX8Ju1ZuR8v9vFjh7d8D2EeUwhN2cBXEhTMqYCh-UP` | 7.7 min[^12][^13] |
| `BISON-HDYLzAQLX6S5FDxzP3dhVFvoTMtxtmf4JmgoeDFkApkE-DOWN` | 6.6 min[^16][^17] |
| `BISON-HDYLzAQLX6S5FDxzP3dhVFvoTMtxtmf4JmgoeDFkApkE-UP` | 6.6 min[^18][^19] |
| `BISON-ADfxYDSksKfrTmd1JDvkDpEXJ8iCuWvG5oDHZi6qjomH-DOWN` | 6.2 min[^20][^21] |
| `BISON-ADfxYDSksKfrTmd1JDvkDpEXJ8iCuWvG5oDHZi6qjomH-UP` | 6.2 min[^22][^23] |
| `BISON-EpFtFNMZbPkZguMMkWkWyAHRQavpbqmPzqgYhUJLM9XA-DOWN` | 6.2 min[^24][^25] |
| `BISON-EpFtFNMZbPkZguMMkWkWyAHRQavpbqmPzqgYhUJLM9XA-UP` | 6.2 min[^26][^27] |
| `BISON-9we7LvBppQFqnYWG61S6LUUavjG1UuSmACF2gFktU3e7-DOWN` | 6.0 min[^28][^29] |
| `BISON-9we7LvBppQFqnYWG61S6LUUavjG1UuSmACF2gFktU3e7-UP` | 6.0 min[^30][^31] |
| `BISON-Ef8w3rG2LRqnB7fdBnU1KvM7omWLxnasrHCdZm4w7Wnw-DOWN` | 5.9 min[^32][^33] |
| `BISON-Ef8w3rG2LRqnB7fdBnU1KvM7omWLxnasrHCdZm4w7Wnw-UP` | 5.9 min[^34][^35] |
| `BISON-DoU5fkxkwBZwjpWJwA4kkLKsvwnotnfEQryL9HdmzvFk-DOWN` | 5.4 min[^36][^37] |
| `BISON-DoU5fkxkwBZwjpWJwA4kkLKsvwnotnfEQryL9HdmzvFk-UP` | 5.4 min[^38][^39] |
| `BISON-HkLhyoXKeZGtnzv4sdNuUARvvMK3P9t5AXj6Net4aWUP-DOWN` | 5.4 min[^40][^41] |
| `BISON-HkLhyoXKeZGtnzv4sdNuUARvvMK3P9t5AXj6Net4aWUP-UP` | 5.4 min[^42][^43] |
| `BISON-73jq1hXSPSJVW3pd1CNxPD4Mgm5ZpxXjPS7bSU1rWtUE-DOWN` | 5.2 min[^44][^45] |
| `BISON-73jq1hXSPSJVW3pd1CNxPD4Mgm5ZpxXjPS7bSU1rWtUE-UP` | 5.2 min[^46][^47] |
| `BISON-3NJCchDWmJoEJkSBtiwCoxDt1j2umkJDFQsD7ny7C3tB-DOWN` | 5.2 min[^48][^49] |
| `BISON-3NJCchDWmJoEJkSBtiwCoxDt1j2umkJDFQsD7ny7C3tB-UP` | 5.2 min[^50][^51] |
| `BISON-6Jy1hzNdKEhDiyhDEgFV5k2TQDVMvj7Q1XKE5h7wcLzu-DOWN` | 5.2 min[^52][^53] |
| `BISON-6Jy1hzNdKEhDiyhDEgFV5k2TQDVMvj7Q1XKE5h7wcLzu-UP` | 5.2 min[^54][^55] |
| `BISON-BXniC7TwLtYWBUrWsuv9wV4UTAADykQCceFt5h867cSg-DOWN` | 5.2 min[^56][^57] |
| `BISON-BXniC7TwLtYWBUrWsuv9wV4UTAADykQCceFt5h867cSg-UP` | 5.2 min[^58][^59] |
| `BISON-GdWaEXkP3ejmDACGniGfVuRQsB29wuXmVR7SrQubCF4a-DOWN` | 5.1 min[^60][^61] |
| `BISON-GdWaEXkP3ejmDACGniGfVuRQsB29wuXmVR7SrQubCF4a-UP` | 5.1 min[^62][^63] |
| `BISON-7rqsfwNGbAoZDDvvk2qFm8GYmNNtF3xV4CH9JAUp8WZs-DOWN` | 5.0 min[^64][^65] |
| `BISON-7rqsfwNGbAoZDDvvk2qFm8GYmNNtF3xV4CH9JAUp8WZs-UP` | 5.0 min[^66][^67] |
| `BISON-B4nk3z6NqZWaRsLNiJWje2tWickXZ3nJytyskvW4kSEy-DOWN` | 5.0 min[^68][^69] |
| `BISON-B4nk3z6NqZWaRsLNiJWje2tWickXZ3nJytyskvW4kSEy-UP` | 5.0 min[^70][^71] |
| `BISON-J9ScoK6syrwr7LcjUUbGHokn1PCF8oFiUUR56sbMx6iF-DOWN` | 5.0 min[^72][^73] |
| `BISON-J9ScoK6syrwr7LcjUUbGHokn1PCF8oFiUUR56sbMx6iF-UP` | 5.0 min[^74][^75] |
| `BISON-8XNVvKRZ5RX4T64HqkUWcJNmbqHP28wahTg4wm6EE9RK-DOWN` | 5.0 min[^76][^77] |
| `BISON-8XNVvKRZ5RX4T64HqkUWcJNmbqHP28wahTg4wm6EE9RK-UP` | 5.0 min[^78][^79] |
| `BISON-FZ1AguZkVNqGxr1UvEbxaeLKo4avKec7WjX2WSKYuryL-DOWN` | 4.9 min[^80][^81] |
| `BISON-FZ1AguZkVNqGxr1UvEbxaeLKo4avKec7WjX2WSKYuryL-UP` | 4.9 min[^82][^83] |
| `BISON-DEvM8y1D1HjGYe2uhLmeQ6tkiAYUiLzxWhNZJFih6Ck6-DOWN` | 4.8 min[^84][^85] |
| `BISON-DEvM8y1D1HjGYe2uhLmeQ6tkiAYUiLzxWhNZJFih6Ck6-UP` | 4.8 min[^86][^87] |
| `BISON-Gt4TK2Sr7oRka433qSvDFsxYw2TqL17WxuF9dTtLiVT1-DOWN` | 4.8 min[^88][^89] |
| `BISON-Gt4TK2Sr7oRka433qSvDFsxYw2TqL17WxuF9dTtLiVT1-UP` | 4.8 min[^90][^91] |

## Resolving to settled

Observations 318[^92]. Median 10.8 min[^93][^94][^95][^96], shortest 5.2 min[^97][^98], longest 16.6 min[^99][^100].

| Market | Duration |
|---|---|
| `BISON-Cvqc6XXQGjFgv5AN25wnQmi5tHR3usNGHYoAHPiHLYny-UP` | 16.6 min[^99][^100] |
| `BISON-Cvqc6XXQGjFgv5AN25wnQmi5tHR3usNGHYoAHPiHLYny-DOWN` | 16.6 min[^101][^102] |
| `BISON-84W2sjKbBmprfsMuZ2kqHy6VVRZKB11ytEUGnkc1Md7q-UP` | 16.6 min[^103][^104] |
| `BISON-84W2sjKbBmprfsMuZ2kqHy6VVRZKB11ytEUGnkc1Md7q-DOWN` | 16.5 min[^105][^106] |
| `BISON-GLYEKBwaSmrHaZs9uPjnJhhCKtT9x5tdz3vDTBLeLXa8-UP` | 16.4 min[^107][^108] |
| `BISON-GLYEKBwaSmrHaZs9uPjnJhhCKtT9x5tdz3vDTBLeLXa8-DOWN` | 16.4 min[^109][^110] |
| `BISON-HypLGWDag9q9Kyymbh7oMaM85vh4azPpuFsD7w2pxLjQ-UP` | 16.1 min[^111][^112] |
| `BISON-HypLGWDag9q9Kyymbh7oMaM85vh4azPpuFsD7w2pxLjQ-DOWN` | 16.1 min[^113][^114] |
| `BISON-FeB2nFbLXtpvv7N7LTtMHS5RndfP2DnSxRcmKiDNQbH1-UP` | 16.1 min[^115][^116] |
| `BISON-FeB2nFbLXtpvv7N7LTtMHS5RndfP2DnSxRcmKiDNQbH1-DOWN` | 16.0 min[^117][^118] |
| `BISON-9ZQZofpchUxrKbv3H9Q9gHDkc1CrVvnHykFqQ7VBhXVS-UP` | 16.0 min[^119][^120] |
| `BISON-CFzR2EWxzdm7gG9nKrhiP5M3xiGqzyNQE5gW6H9viKrV-UP` | 16.0 min[^121][^122] |
| `BISON-HjABstzxEySPa3dQV4YGnKQhm8ga6L5FTbtJiyd92D5R-UP` | 16.0 min[^123][^124] |
| `BISON-9ZQZofpchUxrKbv3H9Q9gHDkc1CrVvnHykFqQ7VBhXVS-DOWN` | 15.9 min[^10][^125] |
| `BISON-CFzR2EWxzdm7gG9nKrhiP5M3xiGqzyNQE5gW6H9viKrV-DOWN` | 15.9 min[^126][^127] |
| `BISON-HjABstzxEySPa3dQV4YGnKQhm8ga6L5FTbtJiyd92D5R-DOWN` | 15.9 min[^128][^129] |
| `BISON-63bHLzpXnWtNHXF7yd4PWUN8LcHa1MSct8cNmwnzyL9f-UP` | 11.4 min[^130][^131] |
| `BISON-EpFtFNMZbPkZguMMkWkWyAHRQavpbqmPzqgYhUJLM9XA-UP` | 11.4 min[^26][^132] |
| `BISON-63bHLzpXnWtNHXF7yd4PWUN8LcHa1MSct8cNmwnzyL9f-DOWN` | 11.3 min[^133][^134] |
| `BISON-EpFtFNMZbPkZguMMkWkWyAHRQavpbqmPzqgYhUJLM9XA-DOWN` | 11.3 min[^24][^135] |
| `BISON-HcMV1ojNDg5xH8dmubw5UFTfEppvA7BqDyAjwh9mWA6y-UP` | 11.3 min[^136][^137] |
| `BISON-BXniC7TwLtYWBUrWsuv9wV4UTAADykQCceFt5h867cSg-UP` | 11.3 min[^58][^138] |
| `BISON-HhcrmsN2ha2oZdd5632kF8N2ymTEmQoHtM6w74aTN5EE-UP` | 11.3 min[^139][^140] |
| `BISON-F7U7qL8a51BuRqnyrd2j7bwopd9mTppokFLYSJVRJkYA-UP` | 11.3 min[^141][^142] |
| `BISON-ADfxYDSksKfrTmd1JDvkDpEXJ8iCuWvG5oDHZi6qjomH-UP` | 11.3 min[^22][^143] |
| `BISON-HcMV1ojNDg5xH8dmubw5UFTfEppvA7BqDyAjwh9mWA6y-DOWN` | 11.3 min[^144][^145] |
| `BISON-BXniC7TwLtYWBUrWsuv9wV4UTAADykQCceFt5h867cSg-DOWN` | 11.3 min[^56][^146] |
| `BISON-HhcrmsN2ha2oZdd5632kF8N2ymTEmQoHtM6w74aTN5EE-DOWN` | 11.3 min[^147][^148] |
| `BISON-F7U7qL8a51BuRqnyrd2j7bwopd9mTppokFLYSJVRJkYA-DOWN` | 11.3 min[^149][^150] |
| `BISON-ADfxYDSksKfrTmd1JDvkDpEXJ8iCuWvG5oDHZi6qjomH-DOWN` | 11.3 min[^20][^151] |
| `BISON-6Jy1hzNdKEhDiyhDEgFV5k2TQDVMvj7Q1XKE5h7wcLzu-UP` | 11.2 min[^54][^152] |
| `BISON-AfL4knKExXMDCoeDwJhmUNwpxChmiqSeKXJ1noBEzk5z-UP` | 11.2 min[^153][^154] |
| `BISON-GHKsGz4FUsLpJkwPT3W2Q8KVbjv3dkxqYScH88aMmWuB-UP` | 11.2 min[^155][^156] |
| `BISON-F4iAeFSUHhiwfTpSUiaNfoHFRoShEDUW6LtzQa2sKghs-UP` | 11.2 min[^157][^158] |
| `BISON-73jq1hXSPSJVW3pd1CNxPD4Mgm5ZpxXjPS7bSU1rWtUE-UP` | 11.2 min[^46][^159] |
| `BISON-HDYLzAQLX6S5FDxzP3dhVFvoTMtxtmf4JmgoeDFkApkE-UP` | 11.2 min[^18][^160] |
| `BISON-HSvDx32FSswxneQNAvXy1fQTaoTfKJotyfC9Ju9jvCuE-UP` | 11.2 min[^161][^162] |
| `BISON-CTFJurhNux6UHR3wRGJnZDcg7c32UjXTXpmfNQPVHmhH-UP` | 11.2 min[^163][^164] |
| `BISON-6Jy1hzNdKEhDiyhDEgFV5k2TQDVMvj7Q1XKE5h7wcLzu-DOWN` | 11.2 min[^52][^165] |
| `BISON-AfL4knKExXMDCoeDwJhmUNwpxChmiqSeKXJ1noBEzk5z-DOWN` | 11.2 min[^166][^167] |

## Close to settled

Observations 970[^168]. Median 4.7 min[^169][^170][^171][^172], shortest 25 s[^173][^174], longest 21.8 min[^175][^176].

| Market | Duration |
|---|---|
| `BISON-FuCV6dhthsAWtStrmBAUKSrsB72BochwxhYd8Syk2GLQ-UP` | 21.8 min[^175][^176] |
| `BISON-FuCV6dhthsAWtStrmBAUKSrsB72BochwxhYd8Syk2GLQ-DOWN` | 21.8 min[^177][^178] |
| `BISON-ENBccMzDRaR37yXZN4L9oDCaxv6KtkRiF62DiVsh6dyk-UP` | 21.8 min[^179][^180] |
| `BISON-ENBccMzDRaR37yXZN4L9oDCaxv6KtkRiF62DiVsh6dyk-DOWN` | 21.7 min[^181][^182] |
| `BISON-FQL9DMQKumPncjytPMEppoBayDqBFPFPWNHkJgCHLqwN-UP` | 20.9 min[^183][^184] |
| `BISON-FQL9DMQKumPncjytPMEppoBayDqBFPFPWNHkJgCHLqwN-DOWN` | 20.9 min[^185][^186] |
| `BISON-FpG9zoX8Ju1ZuR8v9vFjh7d8D2EeUwhN2cBXEhTMqYCh-UP` | 18.8 min[^187][^188] |
| `BISON-FpG9zoX8Ju1ZuR8v9vFjh7d8D2EeUwhN2cBXEhTMqYCh-DOWN` | 18.8 min[^189][^190] |
| `BISON-HDYLzAQLX6S5FDxzP3dhVFvoTMtxtmf4JmgoeDFkApkE-UP` | 17.8 min[^160][^191] |
| `BISON-HDYLzAQLX6S5FDxzP3dhVFvoTMtxtmf4JmgoeDFkApkE-DOWN` | 17.8 min[^192][^193] |
| `BISON-GLYEKBwaSmrHaZs9uPjnJhhCKtT9x5tdz3vDTBLeLXa8-UP` | 17.7 min[^108][^194] |
| `BISON-GLYEKBwaSmrHaZs9uPjnJhhCKtT9x5tdz3vDTBLeLXa8-DOWN` | 17.6 min[^110][^195] |
| `BISON-EpFtFNMZbPkZguMMkWkWyAHRQavpbqmPzqgYhUJLM9XA-UP` | 17.6 min[^132][^196] |
| `BISON-EpFtFNMZbPkZguMMkWkWyAHRQavpbqmPzqgYhUJLM9XA-DOWN` | 17.5 min[^135][^197] |
| `BISON-ADfxYDSksKfrTmd1JDvkDpEXJ8iCuWvG5oDHZi6qjomH-UP` | 17.5 min[^143][^198] |
| `BISON-ADfxYDSksKfrTmd1JDvkDpEXJ8iCuWvG5oDHZi6qjomH-DOWN` | 17.5 min[^151][^199] |
| `BISON-Ef8w3rG2LRqnB7fdBnU1KvM7omWLxnasrHCdZm4w7Wnw-UP` | 17.0 min[^200][^201] |
| `BISON-Ef8w3rG2LRqnB7fdBnU1KvM7omWLxnasrHCdZm4w7Wnw-DOWN` | 17.0 min[^202][^203] |
| `BISON-Cvqc6XXQGjFgv5AN25wnQmi5tHR3usNGHYoAHPiHLYny-UP` | 16.8 min[^100][^204] |
| `BISON-Cvqc6XXQGjFgv5AN25wnQmi5tHR3usNGHYoAHPiHLYny-DOWN` | 16.8 min[^102][^205] |
| `BISON-84W2sjKbBmprfsMuZ2kqHy6VVRZKB11ytEUGnkc1Md7q-UP` | 16.7 min[^104][^206] |
| `BISON-84W2sjKbBmprfsMuZ2kqHy6VVRZKB11ytEUGnkc1Md7q-DOWN` | 16.7 min[^106][^207] |
| `BISON-BXniC7TwLtYWBUrWsuv9wV4UTAADykQCceFt5h867cSg-UP` | 16.5 min[^138][^208] |
| `BISON-73jq1hXSPSJVW3pd1CNxPD4Mgm5ZpxXjPS7bSU1rWtUE-UP` | 16.5 min[^159][^209] |
| `BISON-BXniC7TwLtYWBUrWsuv9wV4UTAADykQCceFt5h867cSg-DOWN` | 16.4 min[^146][^210] |
| `BISON-73jq1hXSPSJVW3pd1CNxPD4Mgm5ZpxXjPS7bSU1rWtUE-DOWN` | 16.4 min[^211][^212] |
| `BISON-6Jy1hzNdKEhDiyhDEgFV5k2TQDVMvj7Q1XKE5h7wcLzu-UP` | 16.4 min[^152][^213] |
| `BISON-6Jy1hzNdKEhDiyhDEgFV5k2TQDVMvj7Q1XKE5h7wcLzu-DOWN` | 16.4 min[^165][^214] |
| `BISON-3NJCchDWmJoEJkSBtiwCoxDt1j2umkJDFQsD7ny7C3tB-UP` | 16.3 min[^215][^216] |
| `BISON-3NJCchDWmJoEJkSBtiwCoxDt1j2umkJDFQsD7ny7C3tB-DOWN` | 16.3 min[^217][^218] |
| `BISON-HkLhyoXKeZGtnzv4sdNuUARvvMK3P9t5AXj6Net4aWUP-UP` | 16.3 min[^219][^220] |
| `BISON-HypLGWDag9q9Kyymbh7oMaM85vh4azPpuFsD7w2pxLjQ-UP` | 16.3 min[^112][^221] |
| `BISON-CFzR2EWxzdm7gG9nKrhiP5M3xiGqzyNQE5gW6H9viKrV-UP` | 16.3 min[^122][^222] |
| `BISON-HkLhyoXKeZGtnzv4sdNuUARvvMK3P9t5AXj6Net4aWUP-DOWN` | 16.3 min[^223][^224] |
| `BISON-CFzR2EWxzdm7gG9nKrhiP5M3xiGqzyNQE5gW6H9viKrV-DOWN` | 16.3 min[^127][^225] |
| `BISON-HypLGWDag9q9Kyymbh7oMaM85vh4azPpuFsD7w2pxLjQ-DOWN` | 16.3 min[^114][^226] |
| `BISON-HjABstzxEySPa3dQV4YGnKQhm8ga6L5FTbtJiyd92D5R-UP` | 16.1 min[^124][^227] |
| `BISON-FeB2nFbLXtpvv7N7LTtMHS5RndfP2DnSxRcmKiDNQbH1-UP` | 16.1 min[^116][^228] |
| `BISON-HjABstzxEySPa3dQV4YGnKQhm8ga6L5FTbtJiyd92D5R-DOWN` | 16.1 min[^129][^229] |
| `BISON-HhcrmsN2ha2oZdd5632kF8N2ymTEmQoHtM6w74aTN5EE-UP` | 16.1 min[^140][^230] |

## Backward transitions

The API reported these markets in an earlier lifecycle after a later one. They are left out of the durations above.

| Market | From | To | Seen at | How |
|---|---|---|---|---|
| `BISON-EKBiPKH3r7dZB42W6SozdxUeqCoXctfAqdh3TVARPx87-UP` | settled | resolving | 2026-12-04T16:52:15Z[^231] | listed in /events |
| `BISON-EKBiPKH3r7dZB42W6SozdxUeqCoXctfAqdh3TVARPx87-DOWN` | settled | resolving | 2026-12-04T16:52:15Z[^232] | listed in /events |
| `BISON-CV9PbQueEyXbSw54cA3dmB4uPMtRscAKmdPRjenUCxp7-UP` | settled | resolving | 2026-12-04T16:36:14Z[^233] | listed in /events |
| `BISON-CV9PbQueEyXbSw54cA3dmB4uPMtRscAKmdPRjenUCxp7-DOWN` | settled | resolving | 2026-12-04T16:36:14Z[^234] | listed in /events |
| `BISON-DSSzGh6TxTYb91nJL7uuNEtR57n1fXDQq9ACjbXbTAu3-UP` | settled | resolving | 2026-12-04T16:36:14Z[^235] | listed in /events |
| `BISON-DSSzGh6TxTYb91nJL7uuNEtR57n1fXDQq9ACjbXbTAu3-DOWN` | settled | resolving | 2026-12-04T16:36:14Z[^236] | listed in /events |
| `BISON-AZZJ9YPBZZ5XayPtVAGYpsgxhksfV978DNMwPQFqg3CC-UP` | settled | resolving | 2026-12-04T16:36:14Z[^237] | listed in /events |
| `BISON-AZZJ9YPBZZ5XayPtVAGYpsgxhksfV978DNMwPQFqg3CC-DOWN` | settled | resolving | 2026-12-04T16:36:14Z[^238] | listed in /events |
| `BISON-Ds1Vn9aeAWjKTq8tnzzXTbMvTu2qe55WCUyUxiktyYsV-UP` | settled | resolving | 2026-12-04T16:03:59Z[^239] | listed in /events |
| `BISON-Ds1Vn9aeAWjKTq8tnzzXTbMvTu2qe55WCUyUxiktyYsV-DOWN` | settled | resolving | 2026-12-04T16:03:59Z[^240] | listed in /events |
| `BISON-H4mKWB6Z8gNErRWUxmwuvFuofjzVLzhWQCZZr5oWVJiv-UP` | settled | resolving | 2026-12-04T14:49:16Z[^241] | listed in /events |
| `BISON-H4mKWB6Z8gNErRWUxmwuvFuofjzVLzhWQCZZr5oWVJiv-DOWN` | settled | resolving | 2026-12-04T14:49:16Z[^242] | listed in /events |
| `BISON-HyBjmkLpuHkVemwG4EnAF99qVFsaru9pmJKUHz7mig8x-UP` | settled | resolving | 2026-12-04T14:18:00Z[^243] | listed in /events |
| `BISON-HyBjmkLpuHkVemwG4EnAF99qVFsaru9pmJKUHz7mig8x-DOWN` | settled | resolving | 2026-12-04T14:18:00Z[^244] | listed in /events |
| `BISON-GNJBdVCv5MCesFLBvpciV2gV5jy3L6QT7NnGfjh4FJP2-UP` | settled | resolving | 2026-12-04T14:07:35Z[^245] | listed in /events |
| `BISON-GNJBdVCv5MCesFLBvpciV2gV5jy3L6QT7NnGfjh4FJP2-DOWN` | settled | resolving | 2026-12-04T14:07:35Z[^246] | listed in /events |
| `BISON-9f7umc77cc4U4JAtPLjsFKMfjayU5jeJYn9tVPg9AnoU-UP` | settled | resolving | 2026-12-04T13:51:55Z[^247] | listed in /events |
| `BISON-9f7umc77cc4U4JAtPLjsFKMfjayU5jeJYn9tVPg9AnoU-DOWN` | settled | resolving | 2026-12-04T13:51:55Z[^248] | listed in /events |
| `BISON-ByT3pNtRnufRgWZsAKgdzWTbb3TfKJM29CmP7iY67nWu-UP` | settled | resolving | 2026-12-04T13:36:10Z[^249] | listed in /events |
| `BISON-ByT3pNtRnufRgWZsAKgdzWTbb3TfKJM29CmP7iY67nWu-DOWN` | settled | resolving | 2026-12-04T13:36:10Z[^250] | listed in /events |
| `BISON-GG5UAzS9undVbcbz4mmzfLXeoyjtAEuTbeP2xN97hW6Q-UP` | settled | resolving | 2026-12-04T13:25:45Z[^251] | listed in /events |
| `BISON-GG5UAzS9undVbcbz4mmzfLXeoyjtAEuTbeP2xN97hW6Q-DOWN` | settled | resolving | 2026-12-04T13:25:45Z[^252] | listed in /events |
| `BISON-CDABVq78SN7KLwWpZMyuLRnzbzNWGaypPLpNh4PTP23a-UP` | settled | resolving | 2026-12-04T12:38:26Z[^253] | listed in /events |
| `BISON-CDABVq78SN7KLwWpZMyuLRnzbzNWGaypPLpNh4PTP23a-DOWN` | settled | resolving | 2026-12-04T12:38:26Z[^254] | listed in /events |
| `BISON-CvuageBRBi8ujFB1nJzVmwXFZoBMfeG2JLXY5M5SPnTV-UP` | settled | resolving | 2026-12-04T12:38:26Z[^255] | listed in /events |
| `BISON-CvuageBRBi8ujFB1nJzVmwXFZoBMfeG2JLXY5M5SPnTV-DOWN` | settled | resolving | 2026-12-04T12:38:26Z[^256] | listed in /events |
| `BISON-BCnSUzFC1CCvxroDCVsLNkYmqSXDfQfg4Zo1h2hgFNmH-UP` | settled | resolving | 2026-12-04T12:27:48Z[^257] | listed in /events |
| `BISON-BCnSUzFC1CCvxroDCVsLNkYmqSXDfQfg4Zo1h2hgFNmH-DOWN` | settled | resolving | 2026-12-04T12:27:48Z[^258] | listed in /events |
| `BISON-GBCVUVG81axf8jNNQRMArPc23b6Np8fNcGsc7QB3sjcu-UP` | settled | resolving | 2026-12-04T12:22:35Z[^259] | listed in /events |
| `BISON-GBCVUVG81axf8jNNQRMArPc23b6Np8fNcGsc7QB3sjcu-DOWN` | settled | resolving | 2026-12-04T12:22:35Z[^260] | listed in /events |
| `BISON-CWY2zKrHuvpJr2TALjQ74GTn6mHmA43CKG5fxLimADrc-UP` | settled | resolving | 2026-12-04T12:11:52Z[^261] | listed in /events |
| `BISON-CWY2zKrHuvpJr2TALjQ74GTn6mHmA43CKG5fxLimADrc-DOWN` | settled | resolving | 2026-12-04T12:11:52Z[^262] | listed in /events |
| `BISON-Ecb8tARsvKV2PMKfZaQ9Lx7KgqPJpu8kVdY5NZKXaRTg-UP` | settled | resolving | 2026-12-04T12:01:14Z[^263] | listed in /events |
| `BISON-Ecb8tARsvKV2PMKfZaQ9Lx7KgqPJpu8kVdY5NZKXaRTg-DOWN` | settled | resolving | 2026-12-04T12:01:14Z[^264] | listed in /events |
| `BISON-GaB1ti5wBXGwxoV4dstoyCGqVansLo58uUoFVoLckMgC-UP` | settled | resolving | 2026-12-04T11:56:02Z[^265] | listed in /events |
| `BISON-GaB1ti5wBXGwxoV4dstoyCGqVansLo58uUoFVoLckMgC-DOWN` | settled | resolving | 2026-12-04T11:56:02Z[^266] | listed in /events |
| `BISON-CupjybBXenVGPHg8RWU5P1wSEmvDmdkG76jaVYfjsnbw-UP` | settled | resolving | 2026-12-04T11:50:49Z[^267] | listed in /events |
| `BISON-CupjybBXenVGPHg8RWU5P1wSEmvDmdkG76jaVYfjsnbw-DOWN` | settled | resolving | 2026-12-04T11:50:49Z[^268] | listed in /events |
| `BISON-BjyG6VsTFwrcHZDgqQYQHE5Vy1oQUqFhTzTE2vCpGHxb-UP` | settled | resolving | 2026-12-04T11:50:49Z[^269] | listed in /events |
| `BISON-BjyG6VsTFwrcHZDgqQYQHE5Vy1oQUqFhTzTE2vCpGHxb-DOWN` | settled | resolving | 2026-12-04T11:50:49Z[^270] | listed in /events |

## Recent transitions

| Market | From | To | Seen at | How |
|---|---|---|---|---|
| `BISON-9ubz3kUDZV5MyekmoJCuimTh9DELKAenRn6F4y4ToWp4-UP` | open | settled | 2026-12-04T17:50:48Z[^271] | gone from /events, checked with GET /markets |
| `BISON-9ubz3kUDZV5MyekmoJCuimTh9DELKAenRn6F4y4ToWp4-DOWN` | open | settled | 2026-12-04T17:50:46Z[^272] | gone from /events, checked with GET /markets |
| `BISON-BXWv61k3rWjuz2z687qJ3kthzrCPqcN5RQrtkGPFZjWm-UP` | open | settled | 2026-12-04T17:50:44Z[^273] | gone from /events, checked with GET /markets |
| `BISON-BXWv61k3rWjuz2z687qJ3kthzrCPqcN5RQrtkGPFZjWm-DOWN` | open | settled | 2026-12-04T17:50:42Z[^274] | gone from /events, checked with GET /markets |
| `BISON-AoB1xYPQSva8s497AJWd9QSkmHjTJYYnSk7ci224UZ7d-UP` | open | settled | 2026-12-04T17:50:40Z[^275] | gone from /events, checked with GET /markets |
| `BISON-AoB1xYPQSva8s497AJWd9QSkmHjTJYYnSk7ci224UZ7d-DOWN` | open | settled | 2026-12-04T17:50:38Z[^276] | gone from /events, checked with GET /markets |
| `BISON-BnUeEGYGeEwYkJ23TBJ9BbnsPbnFicyuGLUEcAPTmpdL-UP` | open | settled | 2026-12-04T17:50:36Z[^277] | gone from /events, checked with GET /markets |
| `BISON-BnUeEGYGeEwYkJ23TBJ9BbnsPbnFicyuGLUEcAPTmpdL-DOWN` | open | settled | 2026-12-04T17:50:34Z[^278] | gone from /events, checked with GET /markets |
| `BISON-3pMLB4PNTuKigXYDdUbVtK3sFqVk6X4QVjN2Far4jGtM-UP` | open | settled | 2026-12-04T17:50:32Z[^279] | gone from /events, checked with GET /markets |
| `BISON-3pMLB4PNTuKigXYDdUbVtK3sFqVk6X4QVjN2Far4jGtM-DOWN` | open | settled | 2026-12-04T17:50:30Z[^280] | gone from /events, checked with GET /markets |
| `BISON-BzmqX58zcoFUDfGFk41DqgvEG9qSW8w91tbm5uz5AiS9-UP` | open | settled | 2026-12-04T17:45:23Z[^281] | gone from /events, checked with GET /markets |
| `BISON-BzmqX58zcoFUDfGFk41DqgvEG9qSW8w91tbm5uz5AiS9-DOWN` | open | settled | 2026-12-04T17:45:21Z[^282] | gone from /events, checked with GET /markets |
| `BISON-25oQbZkfZTpwzJd3EpAco4s3wPzku3LQpEknjgBPW823-UP` | open | settled | 2026-12-04T17:45:19Z[^283] | gone from /events, checked with GET /markets |
| `BISON-25oQbZkfZTpwzJd3EpAco4s3wPzku3LQpEknjgBPW823-DOWN` | open | settled | 2026-12-04T17:45:17Z[^284] | gone from /events, checked with GET /markets |
| `BISON-DPYhebPp7s8oVAG7SQVd2zNoUd7EKewuRWeRRY9758Dn-UP` | resolving | settled | 2026-12-04T17:45:15Z[^285] | gone from /events, checked with GET /markets |
| `BISON-DPYhebPp7s8oVAG7SQVd2zNoUd7EKewuRWeRRY9758Dn-DOWN` | resolving | settled | 2026-12-04T17:45:13Z[^286] | gone from /events, checked with GET /markets |
| `BISON-BKvnVxYvi1CpjP5xVhA3NYv8cFKtBn15NNcGxYhq9myH-UP` | resolving | settled | 2026-12-04T17:45:11Z[^287] | gone from /events, checked with GET /markets |
| `BISON-BKvnVxYvi1CpjP5xVhA3NYv8cFKtBn15NNcGxYhq9myH-DOWN` | resolving | settled | 2026-12-04T17:45:08Z[^288] | gone from /events, checked with GET /markets |
| `BISON-HJPNydnqZxhDBthhnBDJt7i99nvBU34Qk4PwYQbu6KvJ-UP` | resolving | settled | 2026-12-04T17:45:06Z[^289] | gone from /events, checked with GET /markets |
| `BISON-HJPNydnqZxhDBthhnBDJt7i99nvBU34Qk4PwYQbu6KvJ-DOWN` | resolving | settled | 2026-12-04T17:45:04Z[^290] | gone from /events, checked with GET /markets |
| `BISON-AY6XBNiTkhoexQiWZofdxCNUnLcb8PueRL9hXCwHzXhR-UP` | resolving | settled | 2026-12-04T17:39:54Z[^291] | gone from /events, checked with GET /markets |
| `BISON-AY6XBNiTkhoexQiWZofdxCNUnLcb8PueRL9hXCwHzXhR-DOWN` | resolving | settled | 2026-12-04T17:39:52Z[^292] | gone from /events, checked with GET /markets |
| `BISON-BBdaE8gBbzhQnLnb95cNRHsPnWYZJ5j6vBtYv3meNknX-UP` | resolving | settled | 2026-12-04T17:39:49Z[^293] | gone from /events, checked with GET /markets |
| `BISON-BBdaE8gBbzhQnLnb95cNRHsPnWYZJ5j6vBtYv3meNknX-DOWN` | resolving | settled | 2026-12-04T17:39:47Z[^294] | gone from /events, checked with GET /markets |
| `BISON-DPYhebPp7s8oVAG7SQVd2zNoUd7EKewuRWeRRY9758Dn-UP` | open | resolving | 2026-12-04T17:39:41Z[^295] | listed in /events |
| `BISON-DPYhebPp7s8oVAG7SQVd2zNoUd7EKewuRWeRRY9758Dn-DOWN` | open | resolving | 2026-12-04T17:39:41Z[^296] | listed in /events |
| `BISON-BKvnVxYvi1CpjP5xVhA3NYv8cFKtBn15NNcGxYhq9myH-UP` | open | resolving | 2026-12-04T17:39:41Z[^297] | listed in /events |
| `BISON-BKvnVxYvi1CpjP5xVhA3NYv8cFKtBn15NNcGxYhq9myH-DOWN` | open | resolving | 2026-12-04T17:39:41Z[^298] | listed in /events |
| `BISON-24Kf9n2fMY3d18pNaWUy95MBDQTPvxb2wbvearfQ4v82-UP` | open | settled | 2026-12-04T17:34:41Z[^299] | gone from /events, checked with GET /markets |
| `BISON-24Kf9n2fMY3d18pNaWUy95MBDQTPvxb2wbvearfQ4v82-DOWN` | open | settled | 2026-12-04T17:34:39Z[^300] | gone from /events, checked with GET /markets |
| `BISON-GFuueQmdbUt8coLjsYn4hhMjDSXDyqU7YJ6esPSWNg1M-UP` | resolving | settled | 2026-12-04T17:34:37Z[^301] | gone from /events, checked with GET /markets |
| `BISON-GFuueQmdbUt8coLjsYn4hhMjDSXDyqU7YJ6esPSWNg1M-DOWN` | resolving | settled | 2026-12-04T17:34:35Z[^302] | gone from /events, checked with GET /markets |
| `BISON-AY6XBNiTkhoexQiWZofdxCNUnLcb8PueRL9hXCwHzXhR-UP` | open | resolving | 2026-12-04T17:34:28Z[^303] | listed in /events |
| `BISON-AY6XBNiTkhoexQiWZofdxCNUnLcb8PueRL9hXCwHzXhR-DOWN` | open | resolving | 2026-12-04T17:34:28Z[^304] | listed in /events |
| `BISON-HJPNydnqZxhDBthhnBDJt7i99nvBU34Qk4PwYQbu6KvJ-UP` | open | resolving | 2026-12-04T17:34:28Z[^305] | listed in /events |
| `BISON-HJPNydnqZxhDBthhnBDJt7i99nvBU34Qk4PwYQbu6KvJ-DOWN` | open | resolving | 2026-12-04T17:34:28Z[^306] | listed in /events |
| `BISON-BBdaE8gBbzhQnLnb95cNRHsPnWYZJ5j6vBtYv3meNknX-UP` | open | resolving | 2026-12-04T17:34:28Z[^307] | listed in /events |
| `BISON-BBdaE8gBbzhQnLnb95cNRHsPnWYZJ5j6vBtYv3meNknX-DOWN` | open | resolving | 2026-12-04T17:34:28Z[^308] | listed in /events |
| `BISON-ALnFdYPutPbUMNEih5MoSCHu4gBRt8U5wMrqyukfDw6P-UP` | open | settled | 2026-12-04T17:29:28Z[^309] | gone from /events, checked with GET /markets |
| `BISON-ALnFdYPutPbUMNEih5MoSCHu4gBRt8U5wMrqyukfDw6P-DOWN` | open | settled | 2026-12-04T17:29:26Z[^310] | gone from /events, checked with GET /markets |

## Sources

Footnotes name the call and the per-tick ledger file that holds its raw response. Ledgers are kept for ticks that produced a transition.

[^1]: Count of the start time (startedAt) in `runs/day1/watch-state.json`, written by this tool.
[^2]: Count of the polling interval (everyMinutes) in `runs/day1/watch-state.json`, written by this tool.
[^3]: Count of ticks run (ticks) in `runs/day1/watch-state.json`, written by this tool.
[^4]: Count of markets tracked (markets) in `runs/day1/watch-state.json`, written by this tool.
[^5]: Count of markets with a seen close-to-resolving transition in `runs/day1/watch-state.json`, written by this tool.
[^6]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T04:33:20.168Z, sha256 4329c64da882 (call C1 in `watch-2026-12-04T04-33-20-162Z.calls.json`), field `data[4].markets[1].lifecycleStatus`.
[^7]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T04:33:20.168Z, sha256 4329c64da882 (call C1 in `watch-2026-12-04T04-33-20-162Z.calls.json`), field `data[4].markets[1].closeTime`.
[^8]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T23:58:21.311Z, sha256 6abec8e3396f (call C1 in `watch-2026-12-03T23-58-21-308Z.calls.json`), field `data[4].markets[0].lifecycleStatus`.
[^9]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T23:58:21.311Z, sha256 6abec8e3396f (call C1 in `watch-2026-12-03T23-58-21-308Z.calls.json`), field `data[4].markets[0].closeTime`.
[^10]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T03:30:01.553Z, sha256 c42f0bb2025f (call C1 in `watch-2026-12-04T03-30-01-546Z.calls.json`), field `data[3].markets[0].lifecycleStatus`.
[^11]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T03:30:01.553Z, sha256 c42f0bb2025f (call C1 in `watch-2026-12-04T03-30-01-546Z.calls.json`), field `data[3].markets[0].closeTime`.
[^12]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T21:07:39.871Z, sha256 9ad28731e02f (call C1 in `watch-2026-12-03T21-07-39-868Z.calls.json`), field `data[4].markets[1].lifecycleStatus`.
[^13]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T21:07:39.871Z, sha256 9ad28731e02f (call C1 in `watch-2026-12-03T21-07-39-868Z.calls.json`), field `data[4].markets[1].closeTime`.
[^14]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T21:07:39.871Z, sha256 9ad28731e02f (call C1 in `watch-2026-12-03T21-07-39-868Z.calls.json`), field `data[4].markets[0].lifecycleStatus`.
[^15]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T21:07:39.871Z, sha256 9ad28731e02f (call C1 in `watch-2026-12-03T21-07-39-868Z.calls.json`), field `data[4].markets[0].closeTime`.
[^16]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T17:51:37.102Z, sha256 4e7286ea5a76 (call C1 in `watch-2026-12-03T17-51-37-098Z.calls.json`), field `data[5].markets[0].lifecycleStatus`.
[^17]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T17:51:37.102Z, sha256 4e7286ea5a76 (call C1 in `watch-2026-12-03T17-51-37-098Z.calls.json`), field `data[5].markets[0].closeTime`.
[^18]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T17:51:37.102Z, sha256 4e7286ea5a76 (call C1 in `watch-2026-12-03T17-51-37-098Z.calls.json`), field `data[5].markets[1].lifecycleStatus`.
[^19]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T17:51:37.102Z, sha256 4e7286ea5a76 (call C1 in `watch-2026-12-03T17-51-37-098Z.calls.json`), field `data[5].markets[1].closeTime`.
[^20]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T20:51:13.403Z, sha256 1837b84f3b4b (call C1 in `watch-2026-12-03T20-51-13-400Z.calls.json`), field `data[7].markets[0].lifecycleStatus`.
[^21]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T20:51:13.403Z, sha256 1837b84f3b4b (call C1 in `watch-2026-12-03T20-51-13-400Z.calls.json`), field `data[7].markets[0].closeTime`.
[^22]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T20:51:13.403Z, sha256 1837b84f3b4b (call C1 in `watch-2026-12-03T20-51-13-400Z.calls.json`), field `data[7].markets[1].lifecycleStatus`.
[^23]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T20:51:13.403Z, sha256 1837b84f3b4b (call C1 in `watch-2026-12-03T20-51-13-400Z.calls.json`), field `data[7].markets[1].closeTime`.
[^24]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T19:51:11.823Z, sha256 57f883f5551b (call C1 in `watch-2026-12-03T19-51-11-820Z.calls.json`), field `data[8].markets[0].lifecycleStatus`.
[^25]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T19:51:11.823Z, sha256 57f883f5551b (call C1 in `watch-2026-12-03T19-51-11-820Z.calls.json`), field `data[8].markets[0].closeTime`.
[^26]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T19:51:11.823Z, sha256 57f883f5551b (call C1 in `watch-2026-12-03T19-51-11-820Z.calls.json`), field `data[8].markets[1].lifecycleStatus`.
[^27]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T19:51:11.823Z, sha256 57f883f5551b (call C1 in `watch-2026-12-03T19-51-11-820Z.calls.json`), field `data[8].markets[1].closeTime`.
[^28]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T15:10:58.105Z, sha256 4a93edcf3c8f (call C1 in `watch-2026-12-04T15-10-58-098Z.calls.json`), field `data[5].markets[0].lifecycleStatus`.
[^29]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T15:10:58.105Z, sha256 4a93edcf3c8f (call C1 in `watch-2026-12-04T15-10-58-098Z.calls.json`), field `data[5].markets[0].closeTime`.
[^30]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T15:10:58.105Z, sha256 4a93edcf3c8f (call C1 in `watch-2026-12-04T15-10-58-098Z.calls.json`), field `data[5].markets[1].lifecycleStatus`.
[^31]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T15:10:58.105Z, sha256 4a93edcf3c8f (call C1 in `watch-2026-12-04T15-10-58-098Z.calls.json`), field `data[5].markets[1].closeTime`.
[^32]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T18:40:56.332Z, sha256 3aafbab1c916 (call C1 in `watch-2026-12-03T18-40-56-330Z.calls.json`), field `data[6].markets[0].lifecycleStatus`.
[^33]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T18:40:56.332Z, sha256 3aafbab1c916 (call C1 in `watch-2026-12-03T18-40-56-330Z.calls.json`), field `data[6].markets[0].closeTime`.
[^34]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T18:40:56.332Z, sha256 3aafbab1c916 (call C1 in `watch-2026-12-03T18-40-56-330Z.calls.json`), field `data[6].markets[1].lifecycleStatus`.
[^35]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T18:40:56.332Z, sha256 3aafbab1c916 (call C1 in `watch-2026-12-03T18-40-56-330Z.calls.json`), field `data[6].markets[1].closeTime`.
[^36]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T16:25:24.575Z, sha256 644bbafac64a (call C1 in `watch-2026-12-04T16-25-24-566Z.calls.json`), field `data[5].markets[0].lifecycleStatus`.
[^37]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T16:25:24.575Z, sha256 644bbafac64a (call C1 in `watch-2026-12-04T16-25-24-566Z.calls.json`), field `data[5].markets[0].closeTime`.
[^38]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T16:25:24.575Z, sha256 644bbafac64a (call C1 in `watch-2026-12-04T16-25-24-566Z.calls.json`), field `data[5].markets[1].lifecycleStatus`.
[^39]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T16:25:24.575Z, sha256 644bbafac64a (call C1 in `watch-2026-12-04T16-25-24-566Z.calls.json`), field `data[5].markets[1].closeTime`.
[^40]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T23:10:22.035Z, sha256 dff65cd0226b (call C1 in `watch-2026-12-03T23-10-22-031Z.calls.json`), field `data[5].markets[0].lifecycleStatus`.
[^41]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T23:10:22.035Z, sha256 dff65cd0226b (call C1 in `watch-2026-12-03T23-10-22-031Z.calls.json`), field `data[5].markets[0].closeTime`.
[^42]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T23:10:22.035Z, sha256 dff65cd0226b (call C1 in `watch-2026-12-03T23-10-22-031Z.calls.json`), field `data[5].markets[1].lifecycleStatus`.
[^43]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T23:10:22.035Z, sha256 dff65cd0226b (call C1 in `watch-2026-12-03T23-10-22-031Z.calls.json`), field `data[5].markets[1].closeTime`.
[^44]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T20:40:14.330Z, sha256 b1785ad78e88 (call C1 in `watch-2026-12-03T20-40-14-327Z.calls.json`), field `data[5].markets[0].lifecycleStatus`.
[^45]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T20:40:14.330Z, sha256 b1785ad78e88 (call C1 in `watch-2026-12-03T20-40-14-327Z.calls.json`), field `data[5].markets[0].closeTime`.
[^46]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T20:40:14.330Z, sha256 b1785ad78e88 (call C1 in `watch-2026-12-03T20-40-14-327Z.calls.json`), field `data[5].markets[1].lifecycleStatus`.
[^47]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T20:40:14.330Z, sha256 b1785ad78e88 (call C1 in `watch-2026-12-03T20-40-14-327Z.calls.json`), field `data[5].markets[1].closeTime`.
[^48]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T17:35:10.706Z, sha256 ab660a2aa8ce (call C1 in `watch-2026-12-03T17-35-10-704Z.calls.json`), field `data[3].markets[0].lifecycleStatus`.
[^49]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T17:35:10.706Z, sha256 ab660a2aa8ce (call C1 in `watch-2026-12-03T17-35-10-704Z.calls.json`), field `data[3].markets[0].closeTime`.
[^50]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T17:35:10.706Z, sha256 ab660a2aa8ce (call C1 in `watch-2026-12-03T17-35-10-704Z.calls.json`), field `data[3].markets[1].lifecycleStatus`.
[^51]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T17:35:10.706Z, sha256 ab660a2aa8ce (call C1 in `watch-2026-12-03T17-35-10-704Z.calls.json`), field `data[3].markets[1].closeTime`.
[^52]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T17:35:10.706Z, sha256 ab660a2aa8ce (call C1 in `watch-2026-12-03T17-35-10-704Z.calls.json`), field `data[4].markets[0].lifecycleStatus`.
[^53]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T17:35:10.706Z, sha256 ab660a2aa8ce (call C1 in `watch-2026-12-03T17-35-10-704Z.calls.json`), field `data[4].markets[0].closeTime`.
[^54]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T17:35:10.706Z, sha256 ab660a2aa8ce (call C1 in `watch-2026-12-03T17-35-10-704Z.calls.json`), field `data[4].markets[1].lifecycleStatus`.
[^55]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T17:35:10.706Z, sha256 ab660a2aa8ce (call C1 in `watch-2026-12-03T17-35-10-704Z.calls.json`), field `data[4].markets[1].closeTime`.
[^56]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T17:35:10.706Z, sha256 ab660a2aa8ce (call C1 in `watch-2026-12-03T17-35-10-704Z.calls.json`), field `data[5].markets[0].lifecycleStatus`.
[^57]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T17:35:10.706Z, sha256 ab660a2aa8ce (call C1 in `watch-2026-12-03T17-35-10-704Z.calls.json`), field `data[5].markets[0].closeTime`.
[^58]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T17:35:10.706Z, sha256 ab660a2aa8ce (call C1 in `watch-2026-12-03T17-35-10-704Z.calls.json`), field `data[5].markets[1].lifecycleStatus`.
[^59]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T17:35:10.706Z, sha256 ab660a2aa8ce (call C1 in `watch-2026-12-03T17-35-10-704Z.calls.json`), field `data[5].markets[1].closeTime`.
[^60]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T09:55:06.794Z, sha256 e61dff4703f8 (call C1 in `watch-2026-12-04T09-55-06-787Z.calls.json`), field `data[4].markets[0].lifecycleStatus`.
[^61]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T09:55:06.794Z, sha256 e61dff4703f8 (call C1 in `watch-2026-12-04T09-55-06-787Z.calls.json`), field `data[4].markets[0].closeTime`.
[^62]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T09:55:06.794Z, sha256 e61dff4703f8 (call C1 in `watch-2026-12-04T09-55-06-787Z.calls.json`), field `data[4].markets[1].lifecycleStatus`.
[^63]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T09:55:06.794Z, sha256 e61dff4703f8 (call C1 in `watch-2026-12-04T09-55-06-787Z.calls.json`), field `data[4].markets[1].closeTime`.
[^64]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T05:05:01.939Z, sha256 d89e77f4eeb4 (call C1 in `watch-2026-12-04T05-05-01-935Z.calls.json`), field `data[3].markets[0].lifecycleStatus`.
[^65]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T05:05:01.939Z, sha256 d89e77f4eeb4 (call C1 in `watch-2026-12-04T05-05-01-935Z.calls.json`), field `data[3].markets[0].closeTime`.
[^66]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T05:05:01.939Z, sha256 d89e77f4eeb4 (call C1 in `watch-2026-12-04T05-05-01-935Z.calls.json`), field `data[3].markets[1].lifecycleStatus`.
[^67]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T05:05:01.939Z, sha256 d89e77f4eeb4 (call C1 in `watch-2026-12-04T05-05-01-935Z.calls.json`), field `data[3].markets[1].closeTime`.
[^68]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T05:05:01.939Z, sha256 d89e77f4eeb4 (call C1 in `watch-2026-12-04T05-05-01-935Z.calls.json`), field `data[5].markets[0].lifecycleStatus`.
[^69]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T05:05:01.939Z, sha256 d89e77f4eeb4 (call C1 in `watch-2026-12-04T05-05-01-935Z.calls.json`), field `data[5].markets[0].closeTime`.
[^70]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T05:05:01.939Z, sha256 d89e77f4eeb4 (call C1 in `watch-2026-12-04T05-05-01-935Z.calls.json`), field `data[5].markets[1].lifecycleStatus`.
[^71]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T05:05:01.939Z, sha256 d89e77f4eeb4 (call C1 in `watch-2026-12-04T05-05-01-935Z.calls.json`), field `data[5].markets[1].closeTime`.
[^72]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T06:29:57.452Z, sha256 c82ac700514f (call C1 in `watch-2026-12-04T06-29-57-448Z.calls.json`), field `data[4].markets[0].lifecycleStatus`.
[^73]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T06:29:57.452Z, sha256 c82ac700514f (call C1 in `watch-2026-12-04T06-29-57-448Z.calls.json`), field `data[4].markets[0].closeTime`.
[^74]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T06:29:57.452Z, sha256 c82ac700514f (call C1 in `watch-2026-12-04T06-29-57-448Z.calls.json`), field `data[4].markets[1].lifecycleStatus`.
[^75]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T06:29:57.452Z, sha256 c82ac700514f (call C1 in `watch-2026-12-04T06-29-57-448Z.calls.json`), field `data[4].markets[1].closeTime`.
[^76]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T08:09:57.849Z, sha256 1134b419b291 (call C1 in `watch-2026-12-04T08-09-57-842Z.calls.json`), field `data[4].markets[0].lifecycleStatus`.
[^77]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T08:09:57.849Z, sha256 1134b419b291 (call C1 in `watch-2026-12-04T08-09-57-842Z.calls.json`), field `data[4].markets[0].closeTime`.
[^78]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T08:09:57.849Z, sha256 1134b419b291 (call C1 in `watch-2026-12-04T08-09-57-842Z.calls.json`), field `data[4].markets[1].lifecycleStatus`.
[^79]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T08:09:57.849Z, sha256 1134b419b291 (call C1 in `watch-2026-12-04T08-09-57-842Z.calls.json`), field `data[4].markets[1].closeTime`.
[^80]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T13:09:56.826Z, sha256 497d25012fcd (call C1 in `watch-2026-12-04T13-09-56-819Z.calls.json`), field `data[3].markets[0].lifecycleStatus`.
[^81]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T13:09:56.826Z, sha256 497d25012fcd (call C1 in `watch-2026-12-04T13-09-56-819Z.calls.json`), field `data[3].markets[0].closeTime`.
[^82]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T13:09:56.826Z, sha256 497d25012fcd (call C1 in `watch-2026-12-04T13-09-56-819Z.calls.json`), field `data[3].markets[1].lifecycleStatus`.
[^83]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T13:09:56.826Z, sha256 497d25012fcd (call C1 in `watch-2026-12-04T13-09-56-819Z.calls.json`), field `data[3].markets[1].closeTime`.
[^84]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T16:24:51.576Z, sha256 d597d8d9a875 (call C1 in `watch-2026-12-03T16-24-51-574Z.calls.json`), field `data[4].markets[0].lifecycleStatus`.
[^85]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T16:24:51.576Z, sha256 d597d8d9a875 (call C1 in `watch-2026-12-03T16-24-51-574Z.calls.json`), field `data[4].markets[0].closeTime`.
[^86]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T16:24:51.576Z, sha256 d597d8d9a875 (call C1 in `watch-2026-12-03T16-24-51-574Z.calls.json`), field `data[4].markets[1].lifecycleStatus`.
[^87]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T16:24:51.576Z, sha256 d597d8d9a875 (call C1 in `watch-2026-12-03T16-24-51-574Z.calls.json`), field `data[4].markets[1].closeTime`.
[^88]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T11:34:50.423Z, sha256 28cfbb1fb7c5 (call C1 in `watch-2026-12-04T11-34-50-417Z.calls.json`), field `data[3].markets[0].lifecycleStatus`.
[^89]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T11:34:50.423Z, sha256 28cfbb1fb7c5 (call C1 in `watch-2026-12-04T11-34-50-417Z.calls.json`), field `data[3].markets[0].closeTime`.
[^90]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T11:34:50.423Z, sha256 28cfbb1fb7c5 (call C1 in `watch-2026-12-04T11-34-50-417Z.calls.json`), field `data[3].markets[1].lifecycleStatus`.
[^91]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T11:34:50.423Z, sha256 28cfbb1fb7c5 (call C1 in `watch-2026-12-04T11-34-50-417Z.calls.json`), field `data[3].markets[1].closeTime`.
[^92]: Count of markets with a seen resolving-to-settled transition in `runs/day1/watch-state.json`, written by this tool.
[^93]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T14:44:06.284Z, sha256 6a3d44b268e2 (call C1 in `watch-2026-12-04T14-44-06-276Z.calls.json`), field `data[7].markets[0].lifecycleStatus`.
[^94]: GET https://api.jup.ag/prediction/v1/markets/BISON-7o5vaczdsPL3gUpFWiJzffhUnuUADZDpYyq7GKfDg2Dx-DOWN, fetched 2026-12-04T14:54:52.702Z, sha256 b2da33a65e04 (call C5 in `watch-2026-12-04T14-54-44-287Z.calls.json`), field `lifecycleStatus`.
[^95]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T22:01:27.843Z, sha256 ca7aa49fc6b5 (call C1 in `watch-2026-12-03T22-01-27-840Z.calls.json`), field `data[4].markets[0].lifecycleStatus`.
[^96]: GET https://api.jup.ag/prediction/v1/markets/BISON-7dAEyjtvU6iCy56amuTzFbRPSJzuVdQsu1hfV2UCZSjn-DOWN, fetched 2026-12-03T22:12:14.231Z, sha256 473f159e59df (call C7 in `watch-2026-12-03T22-12-01-616Z.calls.json`), field `lifecycleStatus`.
[^97]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T17:13:33.812Z, sha256 92c63fa8f200 (call C1 in `watch-2026-12-04T17-13-33-805Z.calls.json`), field `data[5].markets[0].lifecycleStatus`.
[^98]: GET https://api.jup.ag/prediction/v1/markets/BISON-7fkpfZjxr9rfmKedz4Q9GqhH237aR7YvmkvCb9jLi3ko-DOWN, fetched 2026-12-04T17:18:44.439Z, sha256 55047fe06013 (call C4 in `watch-2026-12-04T17-18-38-128Z.calls.json`), field `lifecycleStatus`.
[^99]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T16:30:10.552Z, sha256 8905abb1aa16 (call C1 in `watch-2026-12-03T16-30-10-550Z.calls.json`), field `data[6].markets[1].lifecycleStatus`.
[^100]: GET https://api.jup.ag/prediction/v1/markets/BISON-Cvqc6XXQGjFgv5AN25wnQmi5tHR3usNGHYoAHPiHLYny-UP, fetched 2026-12-03T16:46:47.446Z, sha256 2fbbc31f3183 (call C12 in `watch-2026-12-03T16-46-24-323Z.calls.json`), field `lifecycleStatus`.
[^101]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T16:30:10.552Z, sha256 8905abb1aa16 (call C1 in `watch-2026-12-03T16-30-10-550Z.calls.json`), field `data[6].markets[0].lifecycleStatus`.
[^102]: GET https://api.jup.ag/prediction/v1/markets/BISON-Cvqc6XXQGjFgv5AN25wnQmi5tHR3usNGHYoAHPiHLYny-DOWN, fetched 2026-12-03T16:46:45.344Z, sha256 7cffd0df6171 (call C11 in `watch-2026-12-03T16-46-24-323Z.calls.json`), field `lifecycleStatus`.
[^103]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T16:30:10.552Z, sha256 8905abb1aa16 (call C1 in `watch-2026-12-03T16-30-10-550Z.calls.json`), field `data[5].markets[1].lifecycleStatus`.
[^104]: GET https://api.jup.ag/prediction/v1/markets/BISON-84W2sjKbBmprfsMuZ2kqHy6VVRZKB11ytEUGnkc1Md7q-UP, fetched 2026-12-03T16:46:43.242Z, sha256 c93cd616d6c8 (call C10 in `watch-2026-12-03T16-46-24-323Z.calls.json`), field `lifecycleStatus`.
[^105]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T16:30:10.552Z, sha256 8905abb1aa16 (call C1 in `watch-2026-12-03T16-30-10-550Z.calls.json`), field `data[5].markets[0].lifecycleStatus`.
[^106]: GET https://api.jup.ag/prediction/v1/markets/BISON-84W2sjKbBmprfsMuZ2kqHy6VVRZKB11ytEUGnkc1Md7q-DOWN, fetched 2026-12-03T16:46:41.140Z, sha256 bc30a562b86a (call C9 in `watch-2026-12-03T16-46-24-323Z.calls.json`), field `lifecycleStatus`.
[^107]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T18:46:15.423Z, sha256 d46e2d5ee5aa (call C1 in `watch-2026-12-03T18-46-15-421Z.calls.json`), field `data[4].markets[1].lifecycleStatus`.
[^108]: GET https://api.jup.ag/prediction/v1/markets/BISON-GLYEKBwaSmrHaZs9uPjnJhhCKtT9x5tdz3vDTBLeLXa8-UP, fetched 2026-12-03T19:02:40.642Z, sha256 f9b8b6dcc4b2 (call C8 in `watch-2026-12-03T19-02-25-927Z.calls.json`), field `lifecycleStatus`.
[^109]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T18:46:15.423Z, sha256 d46e2d5ee5aa (call C1 in `watch-2026-12-03T18-46-15-421Z.calls.json`), field `data[4].markets[0].lifecycleStatus`.
[^110]: GET https://api.jup.ag/prediction/v1/markets/BISON-GLYEKBwaSmrHaZs9uPjnJhhCKtT9x5tdz3vDTBLeLXa8-DOWN, fetched 2026-12-03T19:02:38.540Z, sha256 d86068f74d40 (call C7 in `watch-2026-12-03T19-02-25-927Z.calls.json`), field `lifecycleStatus`.
[^111]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T08:15:10.554Z, sha256 a71210ef9c25 (call C1 in `watch-2026-12-04T08-15-10-550Z.calls.json`), field `data[4].markets[1].lifecycleStatus`.
[^112]: GET https://api.jup.ag/prediction/v1/markets/BISON-HypLGWDag9q9Kyymbh7oMaM85vh4azPpuFsD7w2pxLjQ-UP, fetched 2026-12-04T08:31:18.054Z, sha256 e656150ac228 (call C7 in `watch-2026-12-04T08-31-05-439Z.calls.json`), field `lifecycleStatus`.
[^113]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T08:15:10.554Z, sha256 a71210ef9c25 (call C1 in `watch-2026-12-04T08-15-10-550Z.calls.json`), field `data[4].markets[0].lifecycleStatus`.
[^114]: GET https://api.jup.ag/prediction/v1/markets/BISON-HypLGWDag9q9Kyymbh7oMaM85vh4azPpuFsD7w2pxLjQ-DOWN, fetched 2026-12-04T08:31:15.952Z, sha256 256835e3deb9 (call C6 in `watch-2026-12-04T08-31-05-439Z.calls.json`), field `lifecycleStatus`.
[^115]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T03:30:01.553Z, sha256 c42f0bb2025f (call C1 in `watch-2026-12-04T03-30-01-546Z.calls.json`), field `data[4].markets[1].lifecycleStatus`.
[^116]: GET https://api.jup.ag/prediction/v1/markets/BISON-FeB2nFbLXtpvv7N7LTtMHS5RndfP2DnSxRcmKiDNQbH1-UP, fetched 2026-12-04T03:46:04.866Z, sha256 1c03c74c3ff1 (call C10 in `watch-2026-12-04T03-45-45-944Z.calls.json`), field `lifecycleStatus`.
[^117]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T03:30:01.553Z, sha256 c42f0bb2025f (call C1 in `watch-2026-12-04T03-30-01-546Z.calls.json`), field `data[4].markets[0].lifecycleStatus`.
[^118]: GET https://api.jup.ag/prediction/v1/markets/BISON-FeB2nFbLXtpvv7N7LTtMHS5RndfP2DnSxRcmKiDNQbH1-DOWN, fetched 2026-12-04T03:46:02.764Z, sha256 4988e66fe167 (call C9 in `watch-2026-12-04T03-45-45-944Z.calls.json`), field `lifecycleStatus`.
[^119]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T03:30:01.553Z, sha256 c42f0bb2025f (call C1 in `watch-2026-12-04T03-30-01-546Z.calls.json`), field `data[3].markets[1].lifecycleStatus`.
[^120]: GET https://api.jup.ag/prediction/v1/markets/BISON-9ZQZofpchUxrKbv3H9Q9gHDkc1CrVvnHykFqQ7VBhXVS-UP, fetched 2026-12-04T03:46:00.662Z, sha256 44fc1661b2ff (call C8 in `watch-2026-12-04T03-45-45-944Z.calls.json`), field `lifecycleStatus`.
[^121]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T10:00:19.666Z, sha256 38c735ac7200 (call C1 in `watch-2026-12-04T10-00-19-661Z.calls.json`), field `data[3].markets[1].lifecycleStatus`.
[^122]: GET https://api.jup.ag/prediction/v1/markets/BISON-CFzR2EWxzdm7gG9nKrhiP5M3xiGqzyNQE5gW6H9viKrV-UP, fetched 2026-12-04T10:16:18.778Z, sha256 1a08815c32b5 (call C7 in `watch-2026-12-04T10-16-06-164Z.calls.json`), field `lifecycleStatus`.
[^123]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T13:15:07.443Z, sha256 cdb94c348b02 (call C1 in `watch-2026-12-04T13-15-07-437Z.calls.json`), field `data[4].markets[1].lifecycleStatus`.
[^124]: GET https://api.jup.ag/prediction/v1/markets/BISON-HjABstzxEySPa3dQV4YGnKQhm8ga6L5FTbtJiyd92D5R-UP, fetched 2026-12-04T13:31:06.554Z, sha256 283e43b9ddcc (call C6 in `watch-2026-12-04T13-30-56-037Z.calls.json`), field `lifecycleStatus`.
[^125]: GET https://api.jup.ag/prediction/v1/markets/BISON-9ZQZofpchUxrKbv3H9Q9gHDkc1CrVvnHykFqQ7VBhXVS-DOWN, fetched 2026-12-04T03:45:58.561Z, sha256 a6b5521e6d4b (call C7 in `watch-2026-12-04T03-45-45-944Z.calls.json`), field `lifecycleStatus`.
[^126]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T10:00:19.666Z, sha256 38c735ac7200 (call C1 in `watch-2026-12-04T10-00-19-661Z.calls.json`), field `data[3].markets[0].lifecycleStatus`.
[^127]: GET https://api.jup.ag/prediction/v1/markets/BISON-CFzR2EWxzdm7gG9nKrhiP5M3xiGqzyNQE5gW6H9viKrV-DOWN, fetched 2026-12-04T10:16:16.677Z, sha256 410f11184435 (call C6 in `watch-2026-12-04T10-16-06-164Z.calls.json`), field `lifecycleStatus`.
[^128]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T13:15:07.443Z, sha256 cdb94c348b02 (call C1 in `watch-2026-12-04T13-15-07-437Z.calls.json`), field `data[4].markets[0].lifecycleStatus`.
[^129]: GET https://api.jup.ag/prediction/v1/markets/BISON-HjABstzxEySPa3dQV4YGnKQhm8ga6L5FTbtJiyd92D5R-DOWN, fetched 2026-12-04T13:31:04.452Z, sha256 16f47e546acc (call C5 in `watch-2026-12-04T13-30-56-037Z.calls.json`), field `lifecycleStatus`.
[^130]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T19:45:40.001Z, sha256 fc1484120ba2 (call C1 in `watch-2026-12-03T19-45-39-974Z.calls.json`), field `data[6].markets[1].lifecycleStatus`.
[^131]: GET https://api.jup.ag/prediction/v1/markets/BISON-63bHLzpXnWtNHXF7yd4PWUN8LcHa1MSct8cNmwnzyL9f-UP, fetched 2026-12-03T19:57:02.377Z, sha256 4372ead89ebc (call C12 in `watch-2026-12-03T19-56-39-251Z.calls.json`), field `lifecycleStatus`.
[^132]: GET https://api.jup.ag/prediction/v1/markets/BISON-EpFtFNMZbPkZguMMkWkWyAHRQavpbqmPzqgYhUJLM9XA-UP, fetched 2026-12-03T20:02:33.980Z, sha256 b5e7dfebc943 (call C12 in `watch-2026-12-03T20-02-10-860Z.calls.json`), field `lifecycleStatus`.
[^133]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T19:45:40.001Z, sha256 fc1484120ba2 (call C1 in `watch-2026-12-03T19-45-39-974Z.calls.json`), field `data[6].markets[0].lifecycleStatus`.
[^134]: GET https://api.jup.ag/prediction/v1/markets/BISON-63bHLzpXnWtNHXF7yd4PWUN8LcHa1MSct8cNmwnzyL9f-DOWN, fetched 2026-12-03T19:57:00.275Z, sha256 f623fc4ba272 (call C11 in `watch-2026-12-03T19-56-39-251Z.calls.json`), field `lifecycleStatus`.
[^135]: GET https://api.jup.ag/prediction/v1/markets/BISON-EpFtFNMZbPkZguMMkWkWyAHRQavpbqmPzqgYhUJLM9XA-DOWN, fetched 2026-12-03T20:02:31.879Z, sha256 3e393f3c1c0f (call C11 in `watch-2026-12-03T20-02-10-860Z.calls.json`), field `lifecycleStatus`.
[^136]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T16:46:24.325Z, sha256 a8181cb90b96 (call C1 in `watch-2026-12-03T16-46-24-323Z.calls.json`), field `data[3].markets[1].lifecycleStatus`.
[^137]: GET https://api.jup.ag/prediction/v1/markets/BISON-HcMV1ojNDg5xH8dmubw5UFTfEppvA7BqDyAjwh9mWA6y-UP, fetched 2026-12-03T16:57:42.958Z, sha256 5ebd27a3932f (call C10 in `watch-2026-12-03T16-57-23-347Z.calls.json`), field `lifecycleStatus`.
[^138]: GET https://api.jup.ag/prediction/v1/markets/BISON-BXniC7TwLtYWBUrWsuv9wV4UTAADykQCceFt5h867cSg-UP, fetched 2026-12-03T17:46:28.617Z, sha256 7fc1ccde05a8 (call C12 in `watch-2026-12-03T17-46-05-492Z.calls.json`), field `lifecycleStatus`.
[^139]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T19:34:45.172Z, sha256 e108670b24cf (call C1 in `watch-2026-12-03T19-34-45-169Z.calls.json`), field `data[5].markets[1].lifecycleStatus`.
[^140]: GET https://api.jup.ag/prediction/v1/markets/BISON-HhcrmsN2ha2oZdd5632kF8N2ymTEmQoHtM6w74aTN5EE-UP, fetched 2026-12-03T19:46:03.125Z, sha256 d2962571d82f (call C12 in `watch-2026-12-03T19-45-39-974Z.calls.json`), field `lifecycleStatus`.
[^141]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T20:34:42.751Z, sha256 176bb1330cfd (call C1 in `watch-2026-12-03T20-34-42-748Z.calls.json`), field `data[5].markets[1].lifecycleStatus`.
[^142]: GET https://api.jup.ag/prediction/v1/markets/BISON-F7U7qL8a51BuRqnyrd2j7bwopd9mTppokFLYSJVRJkYA-UP, fetched 2026-12-03T20:46:00.646Z, sha256 5ece67ce7539 (call C10 in `watch-2026-12-03T20-45-41-727Z.calls.json`), field `lifecycleStatus`.
[^143]: GET https://api.jup.ag/prediction/v1/markets/BISON-ADfxYDSksKfrTmd1JDvkDpEXJ8iCuWvG5oDHZi6qjomH-UP, fetched 2026-12-03T21:02:31.353Z, sha256 543cadaf252c (call C12 in `watch-2026-12-03T21-02-08-224Z.calls.json`), field `lifecycleStatus`.
[^144]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T16:46:24.325Z, sha256 a8181cb90b96 (call C1 in `watch-2026-12-03T16-46-24-323Z.calls.json`), field `data[3].markets[0].lifecycleStatus`.
[^145]: GET https://api.jup.ag/prediction/v1/markets/BISON-HcMV1ojNDg5xH8dmubw5UFTfEppvA7BqDyAjwh9mWA6y-DOWN, fetched 2026-12-03T16:57:40.856Z, sha256 3659f7fd90c6 (call C9 in `watch-2026-12-03T16-57-23-347Z.calls.json`), field `lifecycleStatus`.
[^146]: GET https://api.jup.ag/prediction/v1/markets/BISON-BXniC7TwLtYWBUrWsuv9wV4UTAADykQCceFt5h867cSg-DOWN, fetched 2026-12-03T17:46:26.515Z, sha256 fe920df0937d (call C11 in `watch-2026-12-03T17-46-05-492Z.calls.json`), field `lifecycleStatus`.
[^147]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T19:34:45.172Z, sha256 e108670b24cf (call C1 in `watch-2026-12-03T19-34-45-169Z.calls.json`), field `data[5].markets[0].lifecycleStatus`.
[^148]: GET https://api.jup.ag/prediction/v1/markets/BISON-HhcrmsN2ha2oZdd5632kF8N2ymTEmQoHtM6w74aTN5EE-DOWN, fetched 2026-12-03T19:46:01.023Z, sha256 8a99a348594b (call C11 in `watch-2026-12-03T19-45-39-974Z.calls.json`), field `lifecycleStatus`.
[^149]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T20:34:42.751Z, sha256 176bb1330cfd (call C1 in `watch-2026-12-03T20-34-42-748Z.calls.json`), field `data[5].markets[0].lifecycleStatus`.
[^150]: GET https://api.jup.ag/prediction/v1/markets/BISON-F7U7qL8a51BuRqnyrd2j7bwopd9mTppokFLYSJVRJkYA-DOWN, fetched 2026-12-03T20:45:58.544Z, sha256 892f20dcbe63 (call C9 in `watch-2026-12-03T20-45-41-727Z.calls.json`), field `lifecycleStatus`.
[^151]: GET https://api.jup.ag/prediction/v1/markets/BISON-ADfxYDSksKfrTmd1JDvkDpEXJ8iCuWvG5oDHZi6qjomH-DOWN, fetched 2026-12-03T21:02:29.250Z, sha256 987bc25465b6 (call C11 in `watch-2026-12-03T21-02-08-224Z.calls.json`), field `lifecycleStatus`.
[^152]: GET https://api.jup.ag/prediction/v1/markets/BISON-6Jy1hzNdKEhDiyhDEgFV5k2TQDVMvj7Q1XKE5h7wcLzu-UP, fetched 2026-12-03T17:46:24.413Z, sha256 a445d2463a06 (call C10 in `watch-2026-12-03T17-46-05-492Z.calls.json`), field `lifecycleStatus`.
[^153]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T18:08:07.749Z, sha256 260d1e63e4ab (call C1 in `watch-2026-12-03T18-08-07-747Z.calls.json`), field `data[8].markets[1].lifecycleStatus`.
[^154]: GET https://api.jup.ag/prediction/v1/markets/BISON-AfL4knKExXMDCoeDwJhmUNwpxChmiqSeKXJ1noBEzk5z-UP, fetched 2026-12-03T18:19:21.487Z, sha256 7bb912334f42 (call C12 in `watch-2026-12-03T18-18-58-367Z.calls.json`), field `lifecycleStatus`.
[^155]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T18:18:58.370Z, sha256 a6467d1ddd6e (call C1 in `watch-2026-12-03T18-18-58-367Z.calls.json`), field `data[4].markets[1].lifecycleStatus`.
[^156]: GET https://api.jup.ag/prediction/v1/markets/BISON-GHKsGz4FUsLpJkwPT3W2Q8KVbjv3dkxqYScH88aMmWuB-UP, fetched 2026-12-03T18:30:12.052Z, sha256 2db8d9862ee9 (call C8 in `watch-2026-12-03T18-29-57-338Z.calls.json`), field `lifecycleStatus`.
[^157]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T19:40:12.578Z, sha256 66df371bddd2 (call C1 in `watch-2026-12-03T19-40-12-575Z.calls.json`), field `data[8].markets[1].lifecycleStatus`.
[^158]: GET https://api.jup.ag/prediction/v1/markets/BISON-F4iAeFSUHhiwfTpSUiaNfoHFRoShEDUW6LtzQa2sKghs-UP, fetched 2026-12-03T19:51:26.536Z, sha256 b6eaf7096ee1 (call C8 in `watch-2026-12-03T19-51-11-820Z.calls.json`), field `lifecycleStatus`.
[^159]: GET https://api.jup.ag/prediction/v1/markets/BISON-73jq1hXSPSJVW3pd1CNxPD4Mgm5ZpxXjPS7bSU1rWtUE-UP, fetched 2026-12-03T20:51:28.118Z, sha256 178aa5e2a19e (call C8 in `watch-2026-12-03T20-51-13-400Z.calls.json`), field `lifecycleStatus`.
[^160]: GET https://api.jup.ag/prediction/v1/markets/BISON-HDYLzAQLX6S5FDxzP3dhVFvoTMtxtmf4JmgoeDFkApkE-UP, fetched 2026-12-03T18:02:50.853Z, sha256 c2942e5d124e (call C8 in `watch-2026-12-03T18-02-36-137Z.calls.json`), field `lifecycleStatus`.
[^161]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T19:34:45.172Z, sha256 e108670b24cf (call C1 in `watch-2026-12-03T19-34-45-169Z.calls.json`), field `data[4].markets[1].lifecycleStatus`.
[^162]: GET https://api.jup.ag/prediction/v1/markets/BISON-HSvDx32FSswxneQNAvXy1fQTaoTfKJotyfC9Ju9jvCuE-UP, fetched 2026-12-03T19:45:58.921Z, sha256 a74091c8a1f3 (call C10 in `watch-2026-12-03T19-45-39-974Z.calls.json`), field `lifecycleStatus`.
[^163]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T20:12:53.038Z, sha256 7bce112f238a (call C1 in `watch-2026-12-03T20-12-53-033Z.calls.json`), field `data[7].markets[1].lifecycleStatus`.
[^164]: GET https://api.jup.ag/prediction/v1/markets/BISON-CTFJurhNux6UHR3wRGJnZDcg7c32UjXTXpmfNQPVHmhH-UP, fetched 2026-12-03T20:24:06.856Z, sha256 c586d0eee4d6 (call C8 in `watch-2026-12-03T20-23-52-139Z.calls.json`), field `lifecycleStatus`.
[^165]: GET https://api.jup.ag/prediction/v1/markets/BISON-6Jy1hzNdKEhDiyhDEgFV5k2TQDVMvj7Q1XKE5h7wcLzu-DOWN, fetched 2026-12-03T17:46:22.311Z, sha256 1a472aaf9f38 (call C9 in `watch-2026-12-03T17-46-05-492Z.calls.json`), field `lifecycleStatus`.
[^166]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-03T18:08:07.749Z, sha256 260d1e63e4ab (call C1 in `watch-2026-12-03T18-08-07-747Z.calls.json`), field `data[8].markets[0].lifecycleStatus`.
[^167]: GET https://api.jup.ag/prediction/v1/markets/BISON-AfL4knKExXMDCoeDwJhmUNwpxChmiqSeKXJ1noBEzk5z-DOWN, fetched 2026-12-03T18:19:19.385Z, sha256 ad1b06c9f4f0 (call C11 in `watch-2026-12-03T18-18-58-367Z.calls.json`), field `lifecycleStatus`.
[^168]: Count of markets seen unsettled and then settled in `runs/day1/watch-state.json`, written by this tool.
[^169]: GET https://api.jup.ag/prediction/v1/markets/BISON-28egNXtSywkmHTtgBjdCWHdb3wYsr6RcvgVQ35hjgCZp-DOWN, fetched 2026-12-03T21:29:42.159Z, sha256 2af560693f88 (call C9 in `watch-2026-12-03T21-29-25-343Z.calls.json`), field `lifecycleStatus`.
[^170]: GET https://api.jup.ag/prediction/v1/markets/BISON-28egNXtSywkmHTtgBjdCWHdb3wYsr6RcvgVQ35hjgCZp-DOWN, fetched 2026-12-03T21:29:42.159Z, sha256 2af560693f88 (call C9 in `watch-2026-12-03T21-29-25-343Z.calls.json`), field `closeTime`.
[^171]: GET https://api.jup.ag/prediction/v1/markets/BISON-EJKdcfjAsecte1Rd5XgQQDQP46KipRoYKY9YVG3KtmB7-UP, fetched 2026-12-04T03:19:42.504Z, sha256 c5c7e722bfcc (call C8 in `watch-2026-12-04T03-19-27-786Z.calls.json`), field `lifecycleStatus`.
[^172]: GET https://api.jup.ag/prediction/v1/markets/BISON-EJKdcfjAsecte1Rd5XgQQDQP46KipRoYKY9YVG3KtmB7-UP, fetched 2026-12-04T03:19:42.504Z, sha256 c5c7e722bfcc (call C8 in `watch-2026-12-04T03-19-27-786Z.calls.json`), field `closeTime`.
[^173]: GET https://api.jup.ag/prediction/v1/markets/BISON-67N3FgUR3dBiPByYBWJJgLoPtQYY2w2eugozjnNwcfLQ-DOWN, fetched 2026-12-04T08:15:25.267Z, sha256 cb153a8622a7 (call C8 in `watch-2026-12-04T08-15-10-550Z.calls.json`), field `lifecycleStatus`.
[^174]: GET https://api.jup.ag/prediction/v1/markets/BISON-67N3FgUR3dBiPByYBWJJgLoPtQYY2w2eugozjnNwcfLQ-DOWN, fetched 2026-12-04T08:15:25.267Z, sha256 cb153a8622a7 (call C8 in `watch-2026-12-04T08-15-10-550Z.calls.json`), field `closeTime`.
[^175]: GET https://api.jup.ag/prediction/v1/markets/BISON-FuCV6dhthsAWtStrmBAUKSrsB72BochwxhYd8Syk2GLQ-UP, fetched 2026-12-03T15:36:50.182Z, sha256 e15254474b53 (call C10 in `watch-2026-12-03T15-36-31-266Z.calls.json`), field `lifecycleStatus`.
[^176]: GET https://api.jup.ag/prediction/v1/markets/BISON-FuCV6dhthsAWtStrmBAUKSrsB72BochwxhYd8Syk2GLQ-UP, fetched 2026-12-03T15:36:50.182Z, sha256 e15254474b53 (call C10 in `watch-2026-12-03T15-36-31-266Z.calls.json`), field `closeTime`.
[^177]: GET https://api.jup.ag/prediction/v1/markets/BISON-FuCV6dhthsAWtStrmBAUKSrsB72BochwxhYd8Syk2GLQ-DOWN, fetched 2026-12-03T15:36:48.080Z, sha256 abdb55bea0ea (call C9 in `watch-2026-12-03T15-36-31-266Z.calls.json`), field `lifecycleStatus`.
[^178]: GET https://api.jup.ag/prediction/v1/markets/BISON-FuCV6dhthsAWtStrmBAUKSrsB72BochwxhYd8Syk2GLQ-DOWN, fetched 2026-12-03T15:36:48.080Z, sha256 abdb55bea0ea (call C9 in `watch-2026-12-03T15-36-31-266Z.calls.json`), field `closeTime`.
[^179]: GET https://api.jup.ag/prediction/v1/markets/BISON-ENBccMzDRaR37yXZN4L9oDCaxv6KtkRiF62DiVsh6dyk-UP, fetched 2026-12-03T15:36:45.978Z, sha256 b13b5af97020 (call C8 in `watch-2026-12-03T15-36-31-266Z.calls.json`), field `lifecycleStatus`.
[^180]: GET https://api.jup.ag/prediction/v1/markets/BISON-ENBccMzDRaR37yXZN4L9oDCaxv6KtkRiF62DiVsh6dyk-UP, fetched 2026-12-03T15:36:45.978Z, sha256 b13b5af97020 (call C8 in `watch-2026-12-03T15-36-31-266Z.calls.json`), field `closeTime`.
[^181]: GET https://api.jup.ag/prediction/v1/markets/BISON-ENBccMzDRaR37yXZN4L9oDCaxv6KtkRiF62DiVsh6dyk-DOWN, fetched 2026-12-03T15:36:43.876Z, sha256 78f50e051f53 (call C7 in `watch-2026-12-03T15-36-31-266Z.calls.json`), field `lifecycleStatus`.
[^182]: GET https://api.jup.ag/prediction/v1/markets/BISON-ENBccMzDRaR37yXZN4L9oDCaxv6KtkRiF62DiVsh6dyk-DOWN, fetched 2026-12-03T15:36:43.876Z, sha256 78f50e051f53 (call C7 in `watch-2026-12-03T15-36-31-266Z.calls.json`), field `closeTime`.
[^183]: GET https://api.jup.ag/prediction/v1/markets/BISON-FQL9DMQKumPncjytPMEppoBayDqBFPFPWNHkJgCHLqwN-UP, fetched 2026-12-03T15:25:55.393Z, sha256 cf41b892cc48 (call C8 in `watch-2026-12-03T15-25-40-677Z.calls.json`), field `lifecycleStatus`.
[^184]: GET https://api.jup.ag/prediction/v1/markets/BISON-FQL9DMQKumPncjytPMEppoBayDqBFPFPWNHkJgCHLqwN-UP, fetched 2026-12-03T15:25:55.393Z, sha256 cf41b892cc48 (call C8 in `watch-2026-12-03T15-25-40-677Z.calls.json`), field `closeTime`.
[^185]: GET https://api.jup.ag/prediction/v1/markets/BISON-FQL9DMQKumPncjytPMEppoBayDqBFPFPWNHkJgCHLqwN-DOWN, fetched 2026-12-03T15:25:53.291Z, sha256 ea169fa89029 (call C7 in `watch-2026-12-03T15-25-40-677Z.calls.json`), field `lifecycleStatus`.
[^186]: GET https://api.jup.ag/prediction/v1/markets/BISON-FQL9DMQKumPncjytPMEppoBayDqBFPFPWNHkJgCHLqwN-DOWN, fetched 2026-12-03T15:25:53.291Z, sha256 ea169fa89029 (call C7 in `watch-2026-12-03T15-25-40-677Z.calls.json`), field `closeTime`.
[^187]: GET https://api.jup.ag/prediction/v1/markets/BISON-FpG9zoX8Ju1ZuR8v9vFjh7d8D2EeUwhN2cBXEhTMqYCh-UP, fetched 2026-12-03T21:18:49.374Z, sha256 533153fcf708 (call C10 in `watch-2026-12-03T21-18-30-452Z.calls.json`), field `lifecycleStatus`.
[^188]: GET https://api.jup.ag/prediction/v1/markets/BISON-FpG9zoX8Ju1ZuR8v9vFjh7d8D2EeUwhN2cBXEhTMqYCh-UP, fetched 2026-12-03T21:18:49.374Z, sha256 533153fcf708 (call C10 in `watch-2026-12-03T21-18-30-452Z.calls.json`), field `closeTime`.
[^189]: GET https://api.jup.ag/prediction/v1/markets/BISON-FpG9zoX8Ju1ZuR8v9vFjh7d8D2EeUwhN2cBXEhTMqYCh-DOWN, fetched 2026-12-03T21:18:47.272Z, sha256 560fb2ed1966 (call C9 in `watch-2026-12-03T21-18-30-452Z.calls.json`), field `lifecycleStatus`.
[^190]: GET https://api.jup.ag/prediction/v1/markets/BISON-FpG9zoX8Ju1ZuR8v9vFjh7d8D2EeUwhN2cBXEhTMqYCh-DOWN, fetched 2026-12-03T21:18:47.272Z, sha256 560fb2ed1966 (call C9 in `watch-2026-12-03T21-18-30-452Z.calls.json`), field `closeTime`.
[^191]: GET https://api.jup.ag/prediction/v1/markets/BISON-HDYLzAQLX6S5FDxzP3dhVFvoTMtxtmf4JmgoeDFkApkE-UP, fetched 2026-12-03T18:02:50.853Z, sha256 c2942e5d124e (call C8 in `watch-2026-12-03T18-02-36-137Z.calls.json`), field `closeTime`.
[^192]: GET https://api.jup.ag/prediction/v1/markets/BISON-HDYLzAQLX6S5FDxzP3dhVFvoTMtxtmf4JmgoeDFkApkE-DOWN, fetched 2026-12-03T18:02:48.751Z, sha256 b9bad16152bb (call C7 in `watch-2026-12-03T18-02-36-137Z.calls.json`), field `lifecycleStatus`.
[^193]: GET https://api.jup.ag/prediction/v1/markets/BISON-HDYLzAQLX6S5FDxzP3dhVFvoTMtxtmf4JmgoeDFkApkE-DOWN, fetched 2026-12-03T18:02:48.751Z, sha256 b9bad16152bb (call C7 in `watch-2026-12-03T18-02-36-137Z.calls.json`), field `closeTime`.
[^194]: GET https://api.jup.ag/prediction/v1/markets/BISON-GLYEKBwaSmrHaZs9uPjnJhhCKtT9x5tdz3vDTBLeLXa8-UP, fetched 2026-12-03T19:02:40.642Z, sha256 f9b8b6dcc4b2 (call C8 in `watch-2026-12-03T19-02-25-927Z.calls.json`), field `closeTime`.
[^195]: GET https://api.jup.ag/prediction/v1/markets/BISON-GLYEKBwaSmrHaZs9uPjnJhhCKtT9x5tdz3vDTBLeLXa8-DOWN, fetched 2026-12-03T19:02:38.540Z, sha256 d86068f74d40 (call C7 in `watch-2026-12-03T19-02-25-927Z.calls.json`), field `closeTime`.
[^196]: GET https://api.jup.ag/prediction/v1/markets/BISON-EpFtFNMZbPkZguMMkWkWyAHRQavpbqmPzqgYhUJLM9XA-UP, fetched 2026-12-03T20:02:33.980Z, sha256 b5e7dfebc943 (call C12 in `watch-2026-12-03T20-02-10-860Z.calls.json`), field `closeTime`.
[^197]: GET https://api.jup.ag/prediction/v1/markets/BISON-EpFtFNMZbPkZguMMkWkWyAHRQavpbqmPzqgYhUJLM9XA-DOWN, fetched 2026-12-03T20:02:31.879Z, sha256 3e393f3c1c0f (call C11 in `watch-2026-12-03T20-02-10-860Z.calls.json`), field `closeTime`.
[^198]: GET https://api.jup.ag/prediction/v1/markets/BISON-ADfxYDSksKfrTmd1JDvkDpEXJ8iCuWvG5oDHZi6qjomH-UP, fetched 2026-12-03T21:02:31.353Z, sha256 543cadaf252c (call C12 in `watch-2026-12-03T21-02-08-224Z.calls.json`), field `closeTime`.
[^199]: GET https://api.jup.ag/prediction/v1/markets/BISON-ADfxYDSksKfrTmd1JDvkDpEXJ8iCuWvG5oDHZi6qjomH-DOWN, fetched 2026-12-03T21:02:29.250Z, sha256 987bc25465b6 (call C11 in `watch-2026-12-03T21-02-08-224Z.calls.json`), field `closeTime`.
[^200]: GET https://api.jup.ag/prediction/v1/markets/BISON-Ef8w3rG2LRqnB7fdBnU1KvM7omWLxnasrHCdZm4w7Wnw-UP, fetched 2026-12-03T18:52:01.729Z, sha256 53f43172e8cb (call C8 in `watch-2026-12-03T18-51-47-013Z.calls.json`), field `lifecycleStatus`.
[^201]: GET https://api.jup.ag/prediction/v1/markets/BISON-Ef8w3rG2LRqnB7fdBnU1KvM7omWLxnasrHCdZm4w7Wnw-UP, fetched 2026-12-03T18:52:01.729Z, sha256 53f43172e8cb (call C8 in `watch-2026-12-03T18-51-47-013Z.calls.json`), field `closeTime`.
[^202]: GET https://api.jup.ag/prediction/v1/markets/BISON-Ef8w3rG2LRqnB7fdBnU1KvM7omWLxnasrHCdZm4w7Wnw-DOWN, fetched 2026-12-03T18:51:59.627Z, sha256 42b15b6121d5 (call C7 in `watch-2026-12-03T18-51-47-013Z.calls.json`), field `lifecycleStatus`.
[^203]: GET https://api.jup.ag/prediction/v1/markets/BISON-Ef8w3rG2LRqnB7fdBnU1KvM7omWLxnasrHCdZm4w7Wnw-DOWN, fetched 2026-12-03T18:51:59.627Z, sha256 42b15b6121d5 (call C7 in `watch-2026-12-03T18-51-47-013Z.calls.json`), field `closeTime`.
[^204]: GET https://api.jup.ag/prediction/v1/markets/BISON-Cvqc6XXQGjFgv5AN25wnQmi5tHR3usNGHYoAHPiHLYny-UP, fetched 2026-12-03T16:46:47.446Z, sha256 2fbbc31f3183 (call C12 in `watch-2026-12-03T16-46-24-323Z.calls.json`), field `closeTime`.
[^205]: GET https://api.jup.ag/prediction/v1/markets/BISON-Cvqc6XXQGjFgv5AN25wnQmi5tHR3usNGHYoAHPiHLYny-DOWN, fetched 2026-12-03T16:46:45.344Z, sha256 7cffd0df6171 (call C11 in `watch-2026-12-03T16-46-24-323Z.calls.json`), field `closeTime`.
[^206]: GET https://api.jup.ag/prediction/v1/markets/BISON-84W2sjKbBmprfsMuZ2kqHy6VVRZKB11ytEUGnkc1Md7q-UP, fetched 2026-12-03T16:46:43.242Z, sha256 c93cd616d6c8 (call C10 in `watch-2026-12-03T16-46-24-323Z.calls.json`), field `closeTime`.
[^207]: GET https://api.jup.ag/prediction/v1/markets/BISON-84W2sjKbBmprfsMuZ2kqHy6VVRZKB11ytEUGnkc1Md7q-DOWN, fetched 2026-12-03T16:46:41.140Z, sha256 bc30a562b86a (call C9 in `watch-2026-12-03T16-46-24-323Z.calls.json`), field `closeTime`.
[^208]: GET https://api.jup.ag/prediction/v1/markets/BISON-BXniC7TwLtYWBUrWsuv9wV4UTAADykQCceFt5h867cSg-UP, fetched 2026-12-03T17:46:28.617Z, sha256 7fc1ccde05a8 (call C12 in `watch-2026-12-03T17-46-05-492Z.calls.json`), field `closeTime`.
[^209]: GET https://api.jup.ag/prediction/v1/markets/BISON-73jq1hXSPSJVW3pd1CNxPD4Mgm5ZpxXjPS7bSU1rWtUE-UP, fetched 2026-12-03T20:51:28.118Z, sha256 178aa5e2a19e (call C8 in `watch-2026-12-03T20-51-13-400Z.calls.json`), field `closeTime`.
[^210]: GET https://api.jup.ag/prediction/v1/markets/BISON-BXniC7TwLtYWBUrWsuv9wV4UTAADykQCceFt5h867cSg-DOWN, fetched 2026-12-03T17:46:26.515Z, sha256 fe920df0937d (call C11 in `watch-2026-12-03T17-46-05-492Z.calls.json`), field `closeTime`.
[^211]: GET https://api.jup.ag/prediction/v1/markets/BISON-73jq1hXSPSJVW3pd1CNxPD4Mgm5ZpxXjPS7bSU1rWtUE-DOWN, fetched 2026-12-03T20:51:26.015Z, sha256 266accc18981 (call C7 in `watch-2026-12-03T20-51-13-400Z.calls.json`), field `lifecycleStatus`.
[^212]: GET https://api.jup.ag/prediction/v1/markets/BISON-73jq1hXSPSJVW3pd1CNxPD4Mgm5ZpxXjPS7bSU1rWtUE-DOWN, fetched 2026-12-03T20:51:26.015Z, sha256 266accc18981 (call C7 in `watch-2026-12-03T20-51-13-400Z.calls.json`), field `closeTime`.
[^213]: GET https://api.jup.ag/prediction/v1/markets/BISON-6Jy1hzNdKEhDiyhDEgFV5k2TQDVMvj7Q1XKE5h7wcLzu-UP, fetched 2026-12-03T17:46:24.413Z, sha256 a445d2463a06 (call C10 in `watch-2026-12-03T17-46-05-492Z.calls.json`), field `closeTime`.
[^214]: GET https://api.jup.ag/prediction/v1/markets/BISON-6Jy1hzNdKEhDiyhDEgFV5k2TQDVMvj7Q1XKE5h7wcLzu-DOWN, fetched 2026-12-03T17:46:22.311Z, sha256 1a472aaf9f38 (call C9 in `watch-2026-12-03T17-46-05-492Z.calls.json`), field `closeTime`.
[^215]: GET https://api.jup.ag/prediction/v1/markets/BISON-3NJCchDWmJoEJkSBtiwCoxDt1j2umkJDFQsD7ny7C3tB-UP, fetched 2026-12-03T17:46:20.208Z, sha256 f68dfa10eb9b (call C8 in `watch-2026-12-03T17-46-05-492Z.calls.json`), field `lifecycleStatus`.
[^216]: GET https://api.jup.ag/prediction/v1/markets/BISON-3NJCchDWmJoEJkSBtiwCoxDt1j2umkJDFQsD7ny7C3tB-UP, fetched 2026-12-03T17:46:20.208Z, sha256 f68dfa10eb9b (call C8 in `watch-2026-12-03T17-46-05-492Z.calls.json`), field `closeTime`.
[^217]: GET https://api.jup.ag/prediction/v1/markets/BISON-3NJCchDWmJoEJkSBtiwCoxDt1j2umkJDFQsD7ny7C3tB-DOWN, fetched 2026-12-03T17:46:18.106Z, sha256 c635ae635fdc (call C7 in `watch-2026-12-03T17-46-05-492Z.calls.json`), field `lifecycleStatus`.
[^218]: GET https://api.jup.ag/prediction/v1/markets/BISON-3NJCchDWmJoEJkSBtiwCoxDt1j2umkJDFQsD7ny7C3tB-DOWN, fetched 2026-12-03T17:46:18.106Z, sha256 c635ae635fdc (call C7 in `watch-2026-12-03T17-46-05-492Z.calls.json`), field `closeTime`.
[^219]: GET https://api.jup.ag/prediction/v1/markets/BISON-HkLhyoXKeZGtnzv4sdNuUARvvMK3P9t5AXj6Net4aWUP-UP, fetched 2026-12-03T23:21:18.928Z, sha256 2fdc2b56b08a (call C8 in `watch-2026-12-03T23-21-04-212Z.calls.json`), field `lifecycleStatus`.
[^220]: GET https://api.jup.ag/prediction/v1/markets/BISON-HkLhyoXKeZGtnzv4sdNuUARvvMK3P9t5AXj6Net4aWUP-UP, fetched 2026-12-03T23:21:18.928Z, sha256 2fdc2b56b08a (call C8 in `watch-2026-12-03T23-21-04-212Z.calls.json`), field `closeTime`.
[^221]: GET https://api.jup.ag/prediction/v1/markets/BISON-HypLGWDag9q9Kyymbh7oMaM85vh4azPpuFsD7w2pxLjQ-UP, fetched 2026-12-04T08:31:18.054Z, sha256 e656150ac228 (call C7 in `watch-2026-12-04T08-31-05-439Z.calls.json`), field `closeTime`.
[^222]: GET https://api.jup.ag/prediction/v1/markets/BISON-CFzR2EWxzdm7gG9nKrhiP5M3xiGqzyNQE5gW6H9viKrV-UP, fetched 2026-12-04T10:16:18.778Z, sha256 1a08815c32b5 (call C7 in `watch-2026-12-04T10-16-06-164Z.calls.json`), field `closeTime`.
[^223]: GET https://api.jup.ag/prediction/v1/markets/BISON-HkLhyoXKeZGtnzv4sdNuUARvvMK3P9t5AXj6Net4aWUP-DOWN, fetched 2026-12-03T23:21:16.826Z, sha256 7057cab22c85 (call C7 in `watch-2026-12-03T23-21-04-212Z.calls.json`), field `lifecycleStatus`.
[^224]: GET https://api.jup.ag/prediction/v1/markets/BISON-HkLhyoXKeZGtnzv4sdNuUARvvMK3P9t5AXj6Net4aWUP-DOWN, fetched 2026-12-03T23:21:16.826Z, sha256 7057cab22c85 (call C7 in `watch-2026-12-03T23-21-04-212Z.calls.json`), field `closeTime`.
[^225]: GET https://api.jup.ag/prediction/v1/markets/BISON-CFzR2EWxzdm7gG9nKrhiP5M3xiGqzyNQE5gW6H9viKrV-DOWN, fetched 2026-12-04T10:16:16.677Z, sha256 410f11184435 (call C6 in `watch-2026-12-04T10-16-06-164Z.calls.json`), field `closeTime`.
[^226]: GET https://api.jup.ag/prediction/v1/markets/BISON-HypLGWDag9q9Kyymbh7oMaM85vh4azPpuFsD7w2pxLjQ-DOWN, fetched 2026-12-04T08:31:15.952Z, sha256 256835e3deb9 (call C6 in `watch-2026-12-04T08-31-05-439Z.calls.json`), field `closeTime`.
[^227]: GET https://api.jup.ag/prediction/v1/markets/BISON-HjABstzxEySPa3dQV4YGnKQhm8ga6L5FTbtJiyd92D5R-UP, fetched 2026-12-04T13:31:06.554Z, sha256 283e43b9ddcc (call C6 in `watch-2026-12-04T13-30-56-037Z.calls.json`), field `closeTime`.
[^228]: GET https://api.jup.ag/prediction/v1/markets/BISON-FeB2nFbLXtpvv7N7LTtMHS5RndfP2DnSxRcmKiDNQbH1-UP, fetched 2026-12-04T03:46:04.866Z, sha256 1c03c74c3ff1 (call C10 in `watch-2026-12-04T03-45-45-944Z.calls.json`), field `closeTime`.
[^229]: GET https://api.jup.ag/prediction/v1/markets/BISON-HjABstzxEySPa3dQV4YGnKQhm8ga6L5FTbtJiyd92D5R-DOWN, fetched 2026-12-04T13:31:04.452Z, sha256 16f47e546acc (call C5 in `watch-2026-12-04T13-30-56-037Z.calls.json`), field `closeTime`.
[^230]: GET https://api.jup.ag/prediction/v1/markets/BISON-HhcrmsN2ha2oZdd5632kF8N2ymTEmQoHtM6w74aTN5EE-UP, fetched 2026-12-03T19:46:03.125Z, sha256 d2962571d82f (call C12 in `watch-2026-12-03T19-45-39-974Z.calls.json`), field `closeTime`.
[^231]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T16:52:15.521Z, sha256 4414d1c54edc (call C1 in `watch-2026-12-04T16-52-15-516Z.calls.json`), field `data[5].markets[1].lifecycleStatus`.
[^232]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T16:52:15.521Z, sha256 4414d1c54edc (call C1 in `watch-2026-12-04T16-52-15-516Z.calls.json`), field `data[5].markets[0].lifecycleStatus`.
[^233]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T16:36:14.292Z, sha256 0b6ca9b2476a (call C1 in `watch-2026-12-04T16-36-14-287Z.calls.json`), field `data[6].markets[1].lifecycleStatus`.
[^234]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T16:36:14.292Z, sha256 0b6ca9b2476a (call C1 in `watch-2026-12-04T16-36-14-287Z.calls.json`), field `data[6].markets[0].lifecycleStatus`.
[^235]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T16:36:14.292Z, sha256 0b6ca9b2476a (call C1 in `watch-2026-12-04T16-36-14-287Z.calls.json`), field `data[4].markets[1].lifecycleStatus`.
[^236]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T16:36:14.292Z, sha256 0b6ca9b2476a (call C1 in `watch-2026-12-04T16-36-14-287Z.calls.json`), field `data[4].markets[0].lifecycleStatus`.
[^237]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T16:36:14.292Z, sha256 0b6ca9b2476a (call C1 in `watch-2026-12-04T16-36-14-287Z.calls.json`), field `data[3].markets[1].lifecycleStatus`.
[^238]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T16:36:14.292Z, sha256 0b6ca9b2476a (call C1 in `watch-2026-12-04T16-36-14-287Z.calls.json`), field `data[3].markets[0].lifecycleStatus`.
[^239]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T16:03:59.775Z, sha256 d60820741ff9 (call C1 in `watch-2026-12-04T16-03-59-767Z.calls.json`), field `data[3].markets[1].lifecycleStatus`.
[^240]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T16:03:59.775Z, sha256 d60820741ff9 (call C1 in `watch-2026-12-04T16-03-59-767Z.calls.json`), field `data[3].markets[0].lifecycleStatus`.
[^241]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T14:49:16.861Z, sha256 73ac81fba011 (call C1 in `watch-2026-12-04T14-49-16-855Z.calls.json`), field `data[4].markets[1].lifecycleStatus`.
[^242]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T14:49:16.861Z, sha256 73ac81fba011 (call C1 in `watch-2026-12-04T14-49-16-855Z.calls.json`), field `data[4].markets[0].lifecycleStatus`.
[^243]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T14:18:00.740Z, sha256 63f7ace94874 (call C1 in `watch-2026-12-04T14-18-00-732Z.calls.json`), field `data[3].markets[1].lifecycleStatus`.
[^244]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T14:18:00.740Z, sha256 63f7ace94874 (call C1 in `watch-2026-12-04T14-18-00-732Z.calls.json`), field `data[3].markets[0].lifecycleStatus`.
[^245]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T14:07:35.354Z, sha256 4df9fd264709 (call C1 in `watch-2026-12-04T14-07-35-349Z.calls.json`), field `data[3].markets[1].lifecycleStatus`.
[^246]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T14:07:35.354Z, sha256 4df9fd264709 (call C1 in `watch-2026-12-04T14-07-35-349Z.calls.json`), field `data[3].markets[0].lifecycleStatus`.
[^247]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T13:51:55.209Z, sha256 46fc834deecc (call C1 in `watch-2026-12-04T13-51-55-203Z.calls.json`), field `data[3].markets[1].lifecycleStatus`.
[^248]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T13:51:55.209Z, sha256 46fc834deecc (call C1 in `watch-2026-12-04T13-51-55-203Z.calls.json`), field `data[3].markets[0].lifecycleStatus`.
[^249]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T13:36:10.822Z, sha256 576f1c9df6bc (call C1 in `watch-2026-12-04T13-36-10-817Z.calls.json`), field `data[4].markets[1].lifecycleStatus`.
[^250]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T13:36:10.822Z, sha256 576f1c9df6bc (call C1 in `watch-2026-12-04T13-36-10-817Z.calls.json`), field `data[4].markets[0].lifecycleStatus`.
[^251]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T13:25:45.406Z, sha256 73d21bc368c8 (call C1 in `watch-2026-12-04T13-25-45-399Z.calls.json`), field `data[5].markets[1].lifecycleStatus`.
[^252]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T13:25:45.406Z, sha256 73d21bc368c8 (call C1 in `watch-2026-12-04T13-25-45-399Z.calls.json`), field `data[5].markets[0].lifecycleStatus`.
[^253]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T12:38:26.017Z, sha256 3590a6a146d3 (call C1 in `watch-2026-12-04T12-38-26-012Z.calls.json`), field `data[4].markets[1].lifecycleStatus`.
[^254]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T12:38:26.017Z, sha256 3590a6a146d3 (call C1 in `watch-2026-12-04T12-38-26-012Z.calls.json`), field `data[4].markets[0].lifecycleStatus`.
[^255]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T12:38:26.017Z, sha256 3590a6a146d3 (call C1 in `watch-2026-12-04T12-38-26-012Z.calls.json`), field `data[3].markets[1].lifecycleStatus`.
[^256]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T12:38:26.017Z, sha256 3590a6a146d3 (call C1 in `watch-2026-12-04T12-38-26-012Z.calls.json`), field `data[3].markets[0].lifecycleStatus`.
[^257]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T12:27:48.037Z, sha256 79c2a118a7f3 (call C1 in `watch-2026-12-04T12-27-48-030Z.calls.json`), field `data[3].markets[1].lifecycleStatus`.
[^258]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T12:27:48.037Z, sha256 79c2a118a7f3 (call C1 in `watch-2026-12-04T12-27-48-030Z.calls.json`), field `data[3].markets[0].lifecycleStatus`.
[^259]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T12:22:35.328Z, sha256 19ba75c44465 (call C1 in `watch-2026-12-04T12-22-35-322Z.calls.json`), field `data[3].markets[1].lifecycleStatus`.
[^260]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T12:22:35.328Z, sha256 19ba75c44465 (call C1 in `watch-2026-12-04T12-22-35-322Z.calls.json`), field `data[3].markets[0].lifecycleStatus`.
[^261]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T12:11:52.959Z, sha256 135d6219978c (call C1 in `watch-2026-12-04T12-11-52-953Z.calls.json`), field `data[3].markets[1].lifecycleStatus`.
[^262]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T12:11:52.959Z, sha256 135d6219978c (call C1 in `watch-2026-12-04T12-11-52-953Z.calls.json`), field `data[3].markets[0].lifecycleStatus`.
[^263]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T12:01:14.956Z, sha256 9fcf0b281da7 (call C1 in `watch-2026-12-04T12-01-14-948Z.calls.json`), field `data[4].markets[1].lifecycleStatus`.
[^264]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T12:01:14.956Z, sha256 9fcf0b281da7 (call C1 in `watch-2026-12-04T12-01-14-948Z.calls.json`), field `data[4].markets[0].lifecycleStatus`.
[^265]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T11:56:02.216Z, sha256 db76b5188a1b (call C1 in `watch-2026-12-04T11-56-02-208Z.calls.json`), field `data[5].markets[1].lifecycleStatus`.
[^266]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T11:56:02.216Z, sha256 db76b5188a1b (call C1 in `watch-2026-12-04T11-56-02-208Z.calls.json`), field `data[5].markets[0].lifecycleStatus`.
[^267]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T11:50:49.514Z, sha256 f2f08f5af644 (call C1 in `watch-2026-12-04T11-50-49-507Z.calls.json`), field `data[4].markets[1].lifecycleStatus`.
[^268]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T11:50:49.514Z, sha256 f2f08f5af644 (call C1 in `watch-2026-12-04T11-50-49-507Z.calls.json`), field `data[4].markets[0].lifecycleStatus`.
[^269]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T11:50:49.514Z, sha256 f2f08f5af644 (call C1 in `watch-2026-12-04T11-50-49-507Z.calls.json`), field `data[3].markets[1].lifecycleStatus`.
[^270]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T11:50:49.514Z, sha256 f2f08f5af644 (call C1 in `watch-2026-12-04T11-50-49-507Z.calls.json`), field `data[3].markets[0].lifecycleStatus`.
[^271]: GET https://api.jup.ag/prediction/v1/markets/BISON-9ubz3kUDZV5MyekmoJCuimTh9DELKAenRn6F4y4ToWp4-UP, fetched 2026-12-04T17:50:48.960Z, sha256 60be9ad452b4 (call C13 in `watch-2026-12-04T17-50-23-729Z.calls.json`), field `lifecycleStatus (GET /markets)`.
[^272]: GET https://api.jup.ag/prediction/v1/markets/BISON-9ubz3kUDZV5MyekmoJCuimTh9DELKAenRn6F4y4ToWp4-DOWN, fetched 2026-12-04T17:50:46.858Z, sha256 8a18fbd784b1 (call C12 in `watch-2026-12-04T17-50-23-729Z.calls.json`), field `lifecycleStatus (GET /markets)`.
[^273]: GET https://api.jup.ag/prediction/v1/markets/BISON-BXWv61k3rWjuz2z687qJ3kthzrCPqcN5RQrtkGPFZjWm-UP, fetched 2026-12-04T17:50:44.756Z, sha256 77ced72aaf94 (call C11 in `watch-2026-12-04T17-50-23-729Z.calls.json`), field `lifecycleStatus (GET /markets)`.
[^274]: GET https://api.jup.ag/prediction/v1/markets/BISON-BXWv61k3rWjuz2z687qJ3kthzrCPqcN5RQrtkGPFZjWm-DOWN, fetched 2026-12-04T17:50:42.654Z, sha256 f6c6491f5a96 (call C10 in `watch-2026-12-04T17-50-23-729Z.calls.json`), field `lifecycleStatus (GET /markets)`.
[^275]: GET https://api.jup.ag/prediction/v1/markets/BISON-AoB1xYPQSva8s497AJWd9QSkmHjTJYYnSk7ci224UZ7d-UP, fetched 2026-12-04T17:50:40.553Z, sha256 a4845cc7780b (call C9 in `watch-2026-12-04T17-50-23-729Z.calls.json`), field `lifecycleStatus (GET /markets)`.
[^276]: GET https://api.jup.ag/prediction/v1/markets/BISON-AoB1xYPQSva8s497AJWd9QSkmHjTJYYnSk7ci224UZ7d-DOWN, fetched 2026-12-04T17:50:38.450Z, sha256 626417a00868 (call C8 in `watch-2026-12-04T17-50-23-729Z.calls.json`), field `lifecycleStatus (GET /markets)`.
[^277]: GET https://api.jup.ag/prediction/v1/markets/BISON-BnUeEGYGeEwYkJ23TBJ9BbnsPbnFicyuGLUEcAPTmpdL-UP, fetched 2026-12-04T17:50:36.348Z, sha256 0a1b1c9dcced (call C7 in `watch-2026-12-04T17-50-23-729Z.calls.json`), field `lifecycleStatus (GET /markets)`.
[^278]: GET https://api.jup.ag/prediction/v1/markets/BISON-BnUeEGYGeEwYkJ23TBJ9BbnsPbnFicyuGLUEcAPTmpdL-DOWN, fetched 2026-12-04T17:50:34.246Z, sha256 c7c02cc27b16 (call C6 in `watch-2026-12-04T17-50-23-729Z.calls.json`), field `lifecycleStatus (GET /markets)`.
[^279]: GET https://api.jup.ag/prediction/v1/markets/BISON-3pMLB4PNTuKigXYDdUbVtK3sFqVk6X4QVjN2Far4jGtM-UP, fetched 2026-12-04T17:50:32.145Z, sha256 02ee30ffbd0f (call C5 in `watch-2026-12-04T17-50-23-729Z.calls.json`), field `lifecycleStatus (GET /markets)`.
[^280]: GET https://api.jup.ag/prediction/v1/markets/BISON-3pMLB4PNTuKigXYDdUbVtK3sFqVk6X4QVjN2Far4jGtM-DOWN, fetched 2026-12-04T17:50:30.043Z, sha256 da712d61a9e2 (call C4 in `watch-2026-12-04T17-50-23-729Z.calls.json`), field `lifecycleStatus (GET /markets)`.
[^281]: GET https://api.jup.ag/prediction/v1/markets/BISON-BzmqX58zcoFUDfGFk41DqgvEG9qSW8w91tbm5uz5AiS9-UP, fetched 2026-12-04T17:45:23.653Z, sha256 5f68d501d369 (call C13 in `watch-2026-12-04T17-44-58-417Z.calls.json`), field `lifecycleStatus (GET /markets)`.
[^282]: GET https://api.jup.ag/prediction/v1/markets/BISON-BzmqX58zcoFUDfGFk41DqgvEG9qSW8w91tbm5uz5AiS9-DOWN, fetched 2026-12-04T17:45:21.551Z, sha256 8f8a8808a728 (call C12 in `watch-2026-12-04T17-44-58-417Z.calls.json`), field `lifecycleStatus (GET /markets)`.
[^283]: GET https://api.jup.ag/prediction/v1/markets/BISON-25oQbZkfZTpwzJd3EpAco4s3wPzku3LQpEknjgBPW823-UP, fetched 2026-12-04T17:45:19.449Z, sha256 5fc8eccb2cbb (call C11 in `watch-2026-12-04T17-44-58-417Z.calls.json`), field `lifecycleStatus (GET /markets)`.
[^284]: GET https://api.jup.ag/prediction/v1/markets/BISON-25oQbZkfZTpwzJd3EpAco4s3wPzku3LQpEknjgBPW823-DOWN, fetched 2026-12-04T17:45:17.347Z, sha256 e3f26578c83a (call C10 in `watch-2026-12-04T17-44-58-417Z.calls.json`), field `lifecycleStatus (GET /markets)`.
[^285]: GET https://api.jup.ag/prediction/v1/markets/BISON-DPYhebPp7s8oVAG7SQVd2zNoUd7EKewuRWeRRY9758Dn-UP, fetched 2026-12-04T17:45:15.245Z, sha256 25bdcf597910 (call C9 in `watch-2026-12-04T17-44-58-417Z.calls.json`), field `lifecycleStatus (GET /markets)`.
[^286]: GET https://api.jup.ag/prediction/v1/markets/BISON-DPYhebPp7s8oVAG7SQVd2zNoUd7EKewuRWeRRY9758Dn-DOWN, fetched 2026-12-04T17:45:13.143Z, sha256 736117e756cb (call C8 in `watch-2026-12-04T17-44-58-417Z.calls.json`), field `lifecycleStatus (GET /markets)`.
[^287]: GET https://api.jup.ag/prediction/v1/markets/BISON-BKvnVxYvi1CpjP5xVhA3NYv8cFKtBn15NNcGxYhq9myH-UP, fetched 2026-12-04T17:45:11.041Z, sha256 4453061662ed (call C7 in `watch-2026-12-04T17-44-58-417Z.calls.json`), field `lifecycleStatus (GET /markets)`.
[^288]: GET https://api.jup.ag/prediction/v1/markets/BISON-BKvnVxYvi1CpjP5xVhA3NYv8cFKtBn15NNcGxYhq9myH-DOWN, fetched 2026-12-04T17:45:08.939Z, sha256 aff29e2c4896 (call C6 in `watch-2026-12-04T17-44-58-417Z.calls.json`), field `lifecycleStatus (GET /markets)`.
[^289]: GET https://api.jup.ag/prediction/v1/markets/BISON-HJPNydnqZxhDBthhnBDJt7i99nvBU34Qk4PwYQbu6KvJ-UP, fetched 2026-12-04T17:45:06.836Z, sha256 34d79260c3f5 (call C5 in `watch-2026-12-04T17-44-58-417Z.calls.json`), field `lifecycleStatus (GET /markets)`.
[^290]: GET https://api.jup.ag/prediction/v1/markets/BISON-HJPNydnqZxhDBthhnBDJt7i99nvBU34Qk4PwYQbu6KvJ-DOWN, fetched 2026-12-04T17:45:04.734Z, sha256 dc2910c73049 (call C4 in `watch-2026-12-04T17-44-58-417Z.calls.json`), field `lifecycleStatus (GET /markets)`.
[^291]: GET https://api.jup.ag/prediction/v1/markets/BISON-AY6XBNiTkhoexQiWZofdxCNUnLcb8PueRL9hXCwHzXhR-UP, fetched 2026-12-04T17:39:54.124Z, sha256 379136302bb2 (call C7 in `watch-2026-12-04T17-39-41-505Z.calls.json`), field `lifecycleStatus (GET /markets)`.
[^292]: GET https://api.jup.ag/prediction/v1/markets/BISON-AY6XBNiTkhoexQiWZofdxCNUnLcb8PueRL9hXCwHzXhR-DOWN, fetched 2026-12-04T17:39:52.023Z, sha256 5db265506954 (call C6 in `watch-2026-12-04T17-39-41-505Z.calls.json`), field `lifecycleStatus (GET /markets)`.
[^293]: GET https://api.jup.ag/prediction/v1/markets/BISON-BBdaE8gBbzhQnLnb95cNRHsPnWYZJ5j6vBtYv3meNknX-UP, fetched 2026-12-04T17:39:49.921Z, sha256 e7950ba71057 (call C5 in `watch-2026-12-04T17-39-41-505Z.calls.json`), field `lifecycleStatus (GET /markets)`.
[^294]: GET https://api.jup.ag/prediction/v1/markets/BISON-BBdaE8gBbzhQnLnb95cNRHsPnWYZJ5j6vBtYv3meNknX-DOWN, fetched 2026-12-04T17:39:47.819Z, sha256 0a9ec15942c5 (call C4 in `watch-2026-12-04T17-39-41-505Z.calls.json`), field `lifecycleStatus (GET /markets)`.
[^295]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T17:39:41.514Z, sha256 ebe0c36bf84d (call C1 in `watch-2026-12-04T17-39-41-505Z.calls.json`), field `data[7].markets[1].lifecycleStatus`.
[^296]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T17:39:41.514Z, sha256 ebe0c36bf84d (call C1 in `watch-2026-12-04T17-39-41-505Z.calls.json`), field `data[7].markets[0].lifecycleStatus`.
[^297]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T17:39:41.514Z, sha256 ebe0c36bf84d (call C1 in `watch-2026-12-04T17-39-41-505Z.calls.json`), field `data[5].markets[1].lifecycleStatus`.
[^298]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T17:39:41.514Z, sha256 ebe0c36bf84d (call C1 in `watch-2026-12-04T17-39-41-505Z.calls.json`), field `data[5].markets[0].lifecycleStatus`.
[^299]: GET https://api.jup.ag/prediction/v1/markets/BISON-24Kf9n2fMY3d18pNaWUy95MBDQTPvxb2wbvearfQ4v82-UP, fetched 2026-12-04T17:34:41.439Z, sha256 86e06e844e40 (call C7 in `watch-2026-12-04T17-34-28-819Z.calls.json`), field `lifecycleStatus (GET /markets)`.
[^300]: GET https://api.jup.ag/prediction/v1/markets/BISON-24Kf9n2fMY3d18pNaWUy95MBDQTPvxb2wbvearfQ4v82-DOWN, fetched 2026-12-04T17:34:39.337Z, sha256 d6f49fe0ecd6 (call C6 in `watch-2026-12-04T17-34-28-819Z.calls.json`), field `lifecycleStatus (GET /markets)`.
[^301]: GET https://api.jup.ag/prediction/v1/markets/BISON-GFuueQmdbUt8coLjsYn4hhMjDSXDyqU7YJ6esPSWNg1M-UP, fetched 2026-12-04T17:34:37.235Z, sha256 d3e39008fc8d (call C5 in `watch-2026-12-04T17-34-28-819Z.calls.json`), field `lifecycleStatus (GET /markets)`.
[^302]: GET https://api.jup.ag/prediction/v1/markets/BISON-GFuueQmdbUt8coLjsYn4hhMjDSXDyqU7YJ6esPSWNg1M-DOWN, fetched 2026-12-04T17:34:35.134Z, sha256 72222ab42c33 (call C4 in `watch-2026-12-04T17-34-28-819Z.calls.json`), field `lifecycleStatus (GET /markets)`.
[^303]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T17:34:28.828Z, sha256 ac6bff68ff82 (call C1 in `watch-2026-12-04T17-34-28-819Z.calls.json`), field `data[5].markets[1].lifecycleStatus`.
[^304]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T17:34:28.828Z, sha256 ac6bff68ff82 (call C1 in `watch-2026-12-04T17-34-28-819Z.calls.json`), field `data[5].markets[0].lifecycleStatus`.
[^305]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T17:34:28.828Z, sha256 ac6bff68ff82 (call C1 in `watch-2026-12-04T17-34-28-819Z.calls.json`), field `data[4].markets[1].lifecycleStatus`.
[^306]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T17:34:28.828Z, sha256 ac6bff68ff82 (call C1 in `watch-2026-12-04T17-34-28-819Z.calls.json`), field `data[4].markets[0].lifecycleStatus`.
[^307]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T17:34:28.828Z, sha256 ac6bff68ff82 (call C1 in `watch-2026-12-04T17-34-28-819Z.calls.json`), field `data[3].markets[1].lifecycleStatus`.
[^308]: GET https://api.jup.ag/prediction/v1/events?provider=bisonfi&includeMarkets=true&start=0&end=100&sortBy=beginAt&sortDirection=asc, fetched 2026-12-04T17:34:28.828Z, sha256 ac6bff68ff82 (call C1 in `watch-2026-12-04T17-34-28-819Z.calls.json`), field `data[3].markets[0].lifecycleStatus`.
[^309]: GET https://api.jup.ag/prediction/v1/markets/BISON-ALnFdYPutPbUMNEih5MoSCHu4gBRt8U5wMrqyukfDw6P-UP, fetched 2026-12-04T17:29:28.743Z, sha256 dd7596f95cb6 (call C5 in `watch-2026-12-04T17-29-20-325Z.calls.json`), field `lifecycleStatus (GET /markets)`.
[^310]: GET https://api.jup.ag/prediction/v1/markets/BISON-ALnFdYPutPbUMNEih5MoSCHu4gBRt8U5wMrqyukfDw6P-DOWN, fetched 2026-12-04T17:29:26.641Z, sha256 4748e8604666 (call C4 in `watch-2026-12-04T17-29-20-325Z.calls.json`), field `lifecycleStatus (GET /markets)`.
