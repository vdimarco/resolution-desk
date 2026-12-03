#!/usr/bin/env bun
// resolution-desk: read-only tools for Jupiter prediction markets.
//   scan  [--provider all|polymarket|kalshi|bisonfi] [--max-events N] [--out dir]
//   card  <marketId> [--out dir]
//   check <marketId> [--out dir]
//   watch --every <minutes> [--ticks N] [--max-events N] [--verify-limit N] [--keep-ledgers all|transitions] [--out dir]

import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { renderCard, runCard } from "./card.ts";
import { renderCheck, runCheck, verdictLine } from "./check.ts";
import { fmtUsd } from "./fig.ts";
import { PROVIDERS, type Provider } from "./jupiter.ts";
import { Ledger, realDeps, type CallRecord } from "./ledger.ts";
import { DEFAULT_RPC } from "./rpc.ts";
import { renderScan, runScan, snapshot, stuckRows } from "./scan.ts";
import { emptyState, renderWatch, shouldKeepLedger, tick, type Transition, type WatchState } from "./watch.ts";

const USAGE = `usage:
  resolution-desk scan  [--provider all|polymarket|kalshi|bisonfi] [--max-events N] [--out dir]
  resolution-desk card  <marketId> [--out dir]
  resolution-desk check <marketId> [--out dir]
  resolution-desk watch --every <minutes> [--ticks N] [--max-events N] [--verify-limit N] [--keep-ledgers all|transitions] [--out dir]`;

function arg(args: string[], name: string): string | undefined {
  const i = args.indexOf(`--${name}`);
  if (i < 0) return undefined;
  const v = args[i + 1];
  if (v === undefined || v.startsWith("--")) throw new Error(`--${name} needs a value`);
  return v;
}

function intArg(args: string[], name: string, dflt: number, min: number): number {
  const raw = arg(args, name);
  if (raw === undefined) return dflt;
  const n = Number(raw);
  if (!Number.isInteger(n) || n < min) throw new Error(`--${name} must be an integer >= ${min}`);
  return n;
}

function stampOf(d: Date): string {
  return d.toISOString().replace(/[:.]/g, "-");
}

function safeId(id: string): string {
  return id.replace(/[^A-Za-z0-9_-]/g, "_").slice(0, 80);
}

function writeLedger(path: string, calls: CallRecord[]) {
  writeFileSync(path, JSON.stringify(calls, null, 2));
}

async function scan(args: string[], out: string) {
  const p = arg(args, "provider") ?? "all";
  if (p !== "all" && !(PROVIDERS as readonly string[]).includes(p)) throw new Error(`--provider must be all or one of ${PROVIDERS.join(", ")}`);
  const providers: Provider[] = p === "all" ? [...PROVIDERS] : [p as Provider];
  const maxEvents = intArg(args, "max-events", 100, 0);
  const now = realDeps.now();
  const ledger = new Ledger(realDeps);
  const base = join(out, stampOf(now));
  try {
    const report = await runScan(ledger, { providers, maxEvents }, now);
    writeFileSync(`${base}.snapshot.json`, JSON.stringify(snapshot(report), null, 2));
    writeFileSync(`${base}.md`, renderScan(report));
    for (const pp of report.providers) {
      console.log(`${pp.provider}: ${pp.events} events, ${pp.markets} markets${pp.truncated ? " (limit reached, more exist)" : ""}`);
    }
    const byLc = new Map<string, number>();
    for (const r of report.rows) byLc.set(`${r.provider}/${r.lifecycle}`, (byLc.get(`${r.provider}/${r.lifecycle}`) ?? 0) + 1);
    console.log([...byLc].map(([k, v]) => `${k}=${v}`).join("  "));
    console.log(`past close and not settled: ${stuckRows(report).length}`);
    console.log(`report:   ${base}.md`);
    console.log(`snapshot: ${base}.snapshot.json`);
  } finally {
    writeLedger(`${base}.calls.json`, ledger.calls);
    console.log(`calls:    ${base}.calls.json (${ledger.calls.length} requests)`);
  }
}

async function card(id: string, out: string) {
  const now = realDeps.now();
  const ledger = new Ledger(realDeps);
  const base = join(out, `card-${safeId(id)}-${stampOf(now)}`);
  try {
    const report = await runCard(ledger, id, process.env.SOLANA_RPC_URL || DEFAULT_RPC, now);
    writeFileSync(`${base}.md`, renderCard(report));
    console.log(`card:  ${base}.md`);
  } finally {
    writeLedger(`${base}.calls.json`, ledger.calls);
    console.log(`calls: ${base}.calls.json (${ledger.calls.length} requests)`);
  }
}

async function check(id: string, out: string) {
  const now = realDeps.now();
  const ledger = new Ledger(realDeps);
  const base = join(out, `check-${safeId(id)}-${stampOf(now)}`);
  try {
    const report = await runCheck(ledger, id, now);
    writeFileSync(`${base}.md`, renderCheck(report));
    console.log(`verdict: ${verdictLine(report)}`);
    const s = report.status;
    if (s.kind === "checked") {
      for (const v of s.verdict.venues) console.log(`  ${v.venue}: ${fmtUsd(v.start.v)} -> ${fmtUsd(v.end.v)} move ${fmtUsd(v.move.v)} (${v.direction})`);
      if (s.verdict.kind !== "insufficient") console.log(`  largest venue gap ${fmtUsd(s.verdict.maxGap.v)}, smaller |move| ${fmtUsd(s.verdict.minAbsMove.v)}`);
      else console.log(`  missing: ${s.verdict.missing.join("; ")}`);
    }
    if (report.recorded) console.log(`recorded outcome: ${report.recorded}`);
    console.log(`check: ${base}.md`);
  } finally {
    writeLedger(`${base}.calls.json`, ledger.calls);
    console.log(`calls: ${base}.calls.json (${ledger.calls.length} requests)`);
  }
}

async function watch(args: string[], out: string) {
  const every = Number(arg(args, "every"));
  if (!(every > 0)) throw new Error("watch needs --every <minutes> above zero");
  const ticks = intArg(args, "ticks", 0, 0);
  const maxEvents = intArg(args, "max-events", 0, 0);
  const verifyLimit = intArg(args, "verify-limit", 10, 0);
  const keep = arg(args, "keep-ledgers") ?? "transitions";
  if (keep !== "all" && keep !== "transitions") throw new Error("--keep-ledgers must be all or transitions");
  const stateFile = join(out, "watch-state.json");
  const logFile = join(out, "watch-transitions.jsonl");
  const state: WatchState = existsSync(stateFile) ? JSON.parse(readFileSync(stateFile, "utf8")) : emptyState(realDeps.now(), every);
  if (state.version !== 1) throw new Error(`${stateFile} has an unknown version`);
  state.everyMinutes = every;
  const recent: Transition[] = existsSync(logFile)
    ? readFileSync(logFile, "utf8").split("\n").filter(Boolean).map((l) => JSON.parse(l) as Transition)
    : [];

  for (let n = 1; ticks === 0 || n <= ticks; n++) {
    const now = realDeps.now();
    const ledgerName = `watch-${stampOf(now)}.calls.json`;
    const ledger = new Ledger(realDeps);
    try {
      // Work on a copy so a failed tick leaves the saved state untouched.
      const draft = structuredClone(state);
      const r = await tick(ledger, draft, { ledgerFile: ledgerName, maxEvents, verifyLimit, keepAll: keep === "all" });
      Object.assign(state, draft);
      if (shouldKeepLedger(r.transitions, keep === "all")) writeLedger(join(out, ledgerName), ledger.calls);
      for (const t of r.transitions) {
        appendFileSync(logFile, JSON.stringify(t) + "\n");
        recent.push(t);
        console.log(`${t.at} ${t.marketId}: ${t.from} -> ${t.to} (${t.via === "events" ? "/events" : "GET /markets"})`);
      }
      console.log(
        `${now.toISOString()} tick ${state.ticks}: ${r.seen} markets listed, ${r.newMarkets} new, ${r.transitions.length} transitions, ${r.verifiedCalls} vanished markets checked${
          r.truncated ? ", list truncated by --max-events" : ""
        }`,
      );
    } catch (e) {
      console.error(`${now.toISOString()} tick failed: ${(e as Error).message}`);
      writeLedger(join(out, `watch-failed-${stampOf(now)}.calls.json`), ledger.calls);
    }
    writeFileSync(stateFile, JSON.stringify(state, null, 2));
    writeFileSync(join(out, "watch-report.md"), renderWatch(state, recent, stateFile));
    if (ticks !== 0 && n >= ticks) break;
    await realDeps.sleep(every * 60_000);
  }
  console.log(`report: ${join(out, "watch-report.md")}`);
}

async function main() {
  const args = process.argv.slice(2);
  const cmd = args[0];
  const out = arg(args, "out") ?? "out";
  mkdirSync(out, { recursive: true });
  const positional = args[1] && !args[1].startsWith("--") ? args[1] : undefined;
  switch (cmd) {
    case "scan":
      return scan(args, out);
    case "card":
      if (!positional) throw new Error("card needs a marketId");
      return card(positional, out);
    case "check":
      if (!positional) throw new Error("check needs a marketId");
      return check(positional, out);
    case "watch":
      return watch(args, out);
    default:
      console.error(USAGE);
      process.exit(2);
  }
}

main().catch((e) => {
  console.error(String(e?.message ?? e));
  process.exit(1);
});
