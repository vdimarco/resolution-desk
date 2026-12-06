// Read every event (markets included) for each provider and keep the ledger on disk.
// The board is built from this file, so a rebuild needs no new requests.
//   bun run src/fetchall.ts <outDir> [maxEventsPerProvider]

import { mkdirSync, writeFileSync } from "node:fs";
import { fetchAllEvents, PROVIDERS } from "./jupiter.ts";
import { Ledger, realDeps } from "./ledger.ts";

const out = process.argv[2] ?? "runs/board";
const max = Number(process.argv[3] ?? 0);
mkdirSync(out, { recursive: true });
const ledger = new Ledger(realDeps);
const summary: Record<string, { events: number; truncated: boolean }> = {};
for (const provider of PROVIDERS) {
  const pages = await fetchAllEvents(ledger, provider, max, 100);
  const events = pages.reduce((s, p) => s + p.events.length, 0);
  summary[provider] = { events, truncated: !!pages[pages.length - 1]?.hasNext };
  console.log(provider, events, "events in", pages.length, "pages");
  writeFileSync(`${out}/pages.json`, JSON.stringify({ fetched: new Date().toISOString(), summary, calls: ledger.calls }));
}
console.log("done", JSON.stringify(summary));
