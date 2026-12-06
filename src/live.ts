// Browser bundle for the site:
//   bun build src/live.ts --target browser --format iife --minify --outfile docs/live.js
// Exposes the same row builder the snapshot uses, so a live read is scored by identical code.
import { rowFromEvent } from "./row.ts";

(globalThis as unknown as { Cassandra: unknown }).Cassandra = { rowFromEvent };
