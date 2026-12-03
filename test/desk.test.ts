import { describe, expect, test } from "bun:test";
import { basename, join } from "node:path";
import { existsSync, readFileSync } from "node:fs";
import { renderCard, runCard } from "../src/card.ts";
import { assetOf, isBtcUpDown, renderCheck, runCheck, verdictLine } from "../src/check.ts";
import { fig, fmtDuration, fmtTime } from "../src/fig.ts";
import { Footnotes } from "../src/footnotes.ts";
import { fetchAllEvents, lifecycleOf, type EventPage, type JupEvent, type Market } from "../src/jupiter.ts";
import { Ledger, MIN_INTERVAL_MS, type CallRecord, type Deps } from "../src/ledger.ts";
import { decodeProvenFields, DEFAULT_RPC } from "../src/rpc.ts";
import {
  disputePhrases,
  extractDates,
  extractUrls,
  fallbackClauses,
  firstFallback,
  mainCondition,
  rulesSentences,
  splitSentences,
} from "../src/rules.ts";
import { renderScan, rowsFromPages, runScan, snapshot, stuckRows } from "../src/scan.ts";
import { recordedOutcome, verdict } from "../src/verdict.ts";
import { durations, emptyState, renderWatch, tick, type Transition, type WatchState } from "../src/watch.ts";
import {
  fakeClock,
  files,
  FIX,
  footnoteIntegrity,
  loadJson,
  normalizeSha,
  replayDeps,
  RESEARCH,
  unfootnotedNumbers,
} from "./helpers.ts";

type Page = { data: JupEvent[]; pagination: { hasNext: boolean } };
const research = {
  poly: loadJson<Page>(join(RESEARCH, "events.json")),
  kalshi: loadJson<Page>(join(RESEARCH, "ev-kalshi.json")),
  bison: loadJson<Page>(join(RESEARCH, "ev-bisonfi.json")),
  bisonAsc: loadJson<Page>(join(RESEARCH, "bison-asc.json")),
};
const findMarket = (p: Page, id: string): Market => {
  for (const e of p.data) for (const m of e.markets ?? []) if (m.marketId === id) return m;
  throw new Error(`fixture has no market ${id}`);
};
const FED = findMarket(research.poly, "POLY-3215008");
const KALSHI = findMarket(research.kalshi, "KXVENEZUELALEADER-26DEC31-NMAD");

/** Every report this suite renders, for the footnote checks at the end. */
const rendered: { name: string; md: string }[] = [];

// ---------------------------------------------------------------- rules extraction

describe("rules extraction on the real Fed rules text (POLY-3215008)", () => {
  const s = rulesSentences(FED.rulesPrimary, FED.rulesSecondary);
  const all = s.map((x) => x.text).join("\n");

  test("finds both Federal Reserve URLs, without the trailing period", () => {
    expect(extractUrls(all)).toEqual([
      "https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm",
      "https://www.federalreserve.gov/monetarypolicy/openmarket.htm",
    ]);
  });

  test("main condition is the first sentence containing 'resolve'", () => {
    expect(mainCondition(s)!.text).toStartWith("This market will resolve to the amount of basis points");
  });

  test("dates are literal substrings: the meeting dates and the month", () => {
    const dates = s.flatMap((x) => extractDates(x.text));
    expect(dates).toContain("December 8-9, 2026");
    expect(dates).toContain("December 2026");
    for (const d of dates) expect(all).toContain(d);
  });

  test("fallback clauses: rounding, early resolution, and the no-statement rule", () => {
    const fb = fallbackClauses(s);
    const byTrigger = (t: string) => fb.filter((f) => f.triggers.includes(t)).map((f) => f.sentence.text);
    expect(byTrigger("rounded")[0]).toContain("rounded up to the nearest 25");
    expect(byTrigger("may resolve")[0]).toStartWith("This market may resolve as soon as");
    expect(byTrigger("if no")).toEqual([
      'If no statement is released by the end date of the next scheduled meeting, this market will resolve to the "No change" bracket.',
    ]);
    // The scan table prefers the "if no" clause over earlier matches.
    expect(firstFallback(FED.rulesPrimary, FED.rulesSecondary)!.text).toStartWith("If no statement is released");
  });

  test("'e.g.' inside a sentence does not split it", () => {
    expect(s.some((x) => x.text.includes("(e.g. if there's a cut/increase of 12.5 bps it will be considered to be 25 bps)"))).toBe(true);
  });

  test("dispute phrases quote whole sentences", () => {
    const d = disputePhrases(s);
    expect(d.filter((x) => x.phrase === "official").length).toBe(2);
    expect(d.find((x) => x.phrase === "according to")!.sentence.text).toContain("according to the official calendar");
  });
});

describe("rules extraction on the real Kalshi rules text (KXVENEZUELALEADER-26DEC31-NMAD)", () => {
  const s = rulesSentences(KALSHI.rulesPrimary, KALSHI.rulesSecondary);

  test("sentences keep the field they came from", () => {
    expect(s[0]!.field).toBe("rulesPrimary");
    expect(s.slice(1).every((x) => x.field === "rulesSecondary")).toBe(true);
  });

  test("dates and times include the deadline, its time zone, and the clarification date", () => {
    const dates = s.flatMap((x) => extractDates(x.text));
    expect(dates).toContain("Dec 31, 2026");
    expect(dates).toContain("10:00 AM ET");
    expect(dates).toContain("04/15/26");
    expect(dates).toContain("January 10, 2025");
  });

  test("no URLs and no fallback triggers in this text", () => {
    expect(extractUrls(s.map((x) => x.text).join(" "))).toEqual([]);
    expect(fallbackClauses(s)).toEqual([]);
  });

  test("flags 'officially', 'any of', 'equivalent' and 'clarification'", () => {
    const phrases = new Set(disputePhrases(s).map((d) => d.phrase));
    for (const p of ["officially", "official", "any of", "equivalent", "clarification"]) expect(phrases.has(p)).toBe(true);
    const anyOf = disputePhrases(s).find((d) => d.phrase === "any of")!;
    expect(anyOf.sentence.text).toBe('For the purposes of this contract, "officially holds" means any of the following:');
  });
});

describe("sentence splitting", () => {
  test("abbreviations do not end sentences; a URL followed by a period does", () => {
    expect(splitSentences("The U.S. Senate votes. Then it ends.")).toEqual(["The U.S. Senate votes.", "Then it ends."]);
    expect(splitSentences("See https://x.org/a.htm. Next one.")).toEqual(["See https://x.org/a.htm.", "Next one."]);
    expect(splitSentences("On Dec. 31 it resolves.")).toEqual(["On Dec. 31 it resolves."]);
  });
  test("line breaks always end a sentence", () => {
    expect(splitSentences("first line\nsecond line")).toEqual(["first line", "second line"]);
  });
});

// ---------------------------------------------------------------- lifecycle and scan rows

describe("lifecycle and scan rows from the research fixtures", () => {
  test("bisonfi uses lifecycleStatus; Kalshi is derived from status and result", () => {
    const b = research.bisonAsc.data[0]!.markets![0]!;
    expect(lifecycleOf(b)).toEqual({ lifecycle: "resolving", source: "api" });
    const settled = findMarket(research.kalshi, "OAIAGI-25");
    expect(lifecycleOf(settled)).toEqual({ lifecycle: "settled", source: "derived" });
    expect(lifecycleOf(KALSHI)).toEqual({ lifecycle: "open", source: "derived" });
  });

  test("the June Forecast markets still 'resolving' are reported as past close", () => {
    const call = { id: 1 } as CallRecord;
    const page: EventPage = { call, events: research.bisonAsc.data, hasNext: true };
    const nowSec = Date.parse("2026-12-03T14:00:00Z") / 1000;
    const rows = rowsFromPages([page], nowSec, { kind: "clock", at: "2026-12-03T14:00:00.000Z" });
    const june = rows.filter((r) => r.closeTime && r.closeTime.v < Date.parse("2026-07-01") / 1000);
    expect(june.length).toBe(6); // three events, two sides each
    expect(june.every((r) => r.lifecycle === "resolving" && r.sinceClose!.v > 170 * 86400)).toBe(true);
    // Footnote paths point at the market inside the page.
    expect(june[0]!.closeTime!.refs[0]).toEqual({ kind: "call", call: 1, field: "data[0].markets[0].closeTime" });
  });
});

// ---------------------------------------------------------------- recorded live runs

const scanDir = join(FIX, "scan-live");
const scanLedger = files(scanDir, /\.calls\.json(\.gz)?$/)[0]!;
const scanStamp = basename(scanLedger).replace(/\.calls\.json(\.gz)?$/, "");

describe("replay of the recorded live scan", async () => {
  const calls = loadJson<CallRecord[]>(scanLedger);
  const snap = loadJson<{ generatedAt: string; markets: { marketId: string; lifecycle: string; secondsSinceClose: number | null }[] }>(
    files(scanDir, /\.snapshot\.json(\.gz)?$/)[0]!,
  );
  const deps = replayDeps(calls);
  const report = await runScan(new Ledger(deps), { providers: ["polymarket", "kalshi", "bisonfi"], maxEvents: 30 }, new Date(snap.generatedAt));
  const md = renderScan(report);
  rendered.push({ name: "scan", md });

  test("makes exactly the recorded requests", () => {
    expect(deps.mismatches).toEqual([]);
    expect(deps.served()).toBe(calls.length);
  });

  test("reproduces the snapshot: same markets, lifecycles and times since close", () => {
    const s = snapshot(report) as typeof snap;
    expect(s.markets.length).toBe(snap.markets.length);
    expect(s.markets.map((m) => [m.marketId, m.lifecycle, m.secondsSinceClose])).toEqual(
      snap.markets.map((m) => [m.marketId, m.lifecycle, m.secondsSinceClose]),
    );
  });

  test("reproduces the saved report, apart from response hashes", () => {
    const saved = readFileSync(join(scanDir, `${scanStamp}.md`), "utf8");
    expect(normalizeSha(md)).toBe(normalizeSha(saved));
  });

  test("past-close rows are sorted longest wait first and exclude settled markets", () => {
    const stuck = stuckRows(report);
    expect(stuck.length).toBeGreaterThan(0);
    for (let i = 1; i < stuck.length; i++) expect(stuck[i - 1]!.sinceClose!.v).toBeGreaterThanOrEqual(stuck[i]!.sinceClose!.v);
    expect(stuck.every((r) => r.lifecycle !== "settled")).toBe(true);
  });
});

describe("replay of the recorded live cards", async () => {
  const ledgers = files(join(FIX, "card-live"), /\.calls\.json$/);
  for (const path of ledgers) {
    const calls = loadJson<CallRecord[]>(path);
    const id = decodeURIComponent(calls[0]!.url.split("/markets/")[1]!);
    const deps = replayDeps(calls);
    const report = await runCard(new Ledger(deps), id, DEFAULT_RPC, new Date(calls[0]!.fetchedAt));
    const md = renderCard(report);
    rendered.push({ name: `card ${id}`, md });

    test(`${id}: same requests, same card`, () => {
      expect(deps.mismatches).toEqual([]);
      expect(deps.served()).toBe(calls.length);
      expect(normalizeSha(md)).toBe(normalizeSha(readFileSync(path.replace(/\.calls\.json$/, ".md"), "utf8")));
    });

    if (id === "BISON-DtrKKWUSnyVGWVNJs9GEyxwncnHMCKJLyazrA9dSityH-UP") {
      test(`${id}: the June market still listed as resolving has no account onchain and no rules text`, () => {
        expect(report.market.lifecycleStatus).toBe("resolving");
        expect(report.onchain!.account!.exists).toBe(false);
        expect(report.sentences).toEqual([]);
        expect(md).toContain("The RPC returned no account at this address");
      });
    } else if (report.market.provider === "bisonfi") {
      test(`${id}: onchain owner is the Forecast program and decoded window times match the API`, () => {
        const a = report.onchain!.account!;
        expect(a.exists).toBe(true);
        expect(a.ownerIsForecastProgram).toBe(true);
        expect(a.fields.map((f) => f.matchesApi)).toEqual([true, true]);
        expect(report.onchain!.supply!.decimals).toBe(6);
      });
    }
  }
  test("there is a recorded card for each provider", () => {
    const ids = ledgers.map((p) => basename(p));
    expect(ids.some((f) => f.startsWith("card-POLY-"))).toBe(true);
    expect(ids.some((f) => f.startsWith("card-KX"))).toBe(true);
    expect(ids.some((f) => f.startsWith("card-BISON-"))).toBe(true);
  });
});

describe("replay of the recorded live checks", async () => {
  const ledgers = files(join(FIX, "check-live"), /\.calls\.json$/);
  const results = new Map<string, Awaited<ReturnType<typeof runCheck>>>();
  for (const path of ledgers) {
    const calls = loadJson<CallRecord[]>(path);
    const id = decodeURIComponent(calls[0]!.url.split("/markets/")[1]!);
    const deps = replayDeps(calls);
    const report = await runCheck(new Ledger(deps), id, new Date(calls[0]!.fetchedAt));
    results.set(id, report);
    const md = renderCheck(report);
    rendered.push({ name: `check ${id}`, md });
    test(`${id}: same requests, same report`, () => {
      expect(deps.mismatches).toEqual([]);
      expect(deps.served()).toBe(calls.length);
      expect(normalizeSha(md)).toBe(normalizeSha(readFileSync(path.replace(/\.calls\.json$/, ".md"), "utf8")));
    });
  }

  test("settled 14:15-14:30 window: clear Down on both venues, and it agrees with the recorded result", () => {
    const r = results.get("BISON-GBRt3pgqTyRFYDzuYtSiDu3wyQDgavHNznf8KvDaoeU4-UP")!;
    expect(verdictLine(r)).toBe("clear Down");
    expect(r.recorded).toBe("Down");
    if (r.status.kind !== "checked" || r.status.verdict.kind !== "clear") throw new Error("expected a clear verdict");
    const v = r.status.verdict;
    expect(v.venues.map((x) => [x.venue, x.start.v, x.end.v])).toEqual([
      ["coinbase", 53077.64, 52771.19],
      ["kraken", 53084.3, 52781.9],
    ]);
    expect(v.maxGap.v).toBeCloseTo(10.71, 6);
  });

  test("a June window cannot be checked: Kraken no longer serves those candles", () => {
    const r = results.get("BISON-DtrKKWUSnyVGWVNJs9GEyxwncnHMCKJLyazrA9dSityH-UP")!;
    expect(verdictLine(r)).toBe("insufficient public data");
  });

  test("an SPCX window is reported as an unsupported asset, never guessed", () => {
    const r = results.get("BISON-G2DkqCAwV6R9JhPavpDBcVBQEEq6QHWWZUqsYYumAhHS-UP")!;
    expect(r.status).toEqual({ kind: "unsupported-asset", asset: "SPCX" });
    expect(r.calls.some((c) => c.kind === "coinbase" || c.kind === "kraken")).toBe(false);
  });
});

describe("replay of the recorded live watch", async () => {
  const dir = join(FIX, "watch-live");
  const tickLedgers = files(dir, /^watch-\d.*\.calls\.json(\.gz)?$/);
  const saved = loadJson<WatchState>(files(dir, /^watch-state\.json(\.gz)?$/)[0]!);
  const logPath = join(dir, "watch-transitions.jsonl");
  const savedTransitions = (existsSync(logPath) ? readFileSync(logPath, "utf8") : "")
    .split("\n")
    .filter(Boolean)
    .map((l) => JSON.parse(l) as Transition);
  const state = emptyState(new Date(saved.startedAt), saved.everyMinutes);
  const seen: Transition[] = [];
  const allMismatches: string[] = [];
  for (const path of tickLedgers) {
    const calls = loadJson<CallRecord[]>(path);
    const deps = replayDeps(calls);
    const r = await tick(new Ledger(deps), state, {
      ledgerFile: basename(path).replace(/\.gz$/, ""),
      maxEvents: 0,
      verifyLimit: 10,
      keepAll: true,
    });
    allMismatches.push(...deps.mismatches);
    seen.push(...r.transitions);
  }
  const md = renderWatch(state, seen, "out/watch-state.json");
  rendered.push({ name: "watch", md });

  test("replays every tick with the recorded requests", () => {
    expect(tickLedgers.length).toBe(saved.ticks);
    expect(allMismatches).toEqual([]);
  });

  test("finds the same transitions and ends in the same state", () => {
    expect(seen).toEqual(savedTransitions);
    expect(state.markets).toEqual(saved.markets);
  });

  test("measured close-to-settled durations, each first settled sighting minus close time", () => {
    const d = durations(state);
    expect(d.closeToSettled.length).toBeGreaterThan(0);
    for (const x of d.closeToSettled) {
      const st = state.markets[x.marketId]!;
      expect(st.backward).toBeUndefined();
      expect(x.d.v).toBe(Math.floor(Date.parse(st.first.settled!.at) / 1000) - st.closeTime!);
    }
  });

  test("recorded the live API reporting settled, then resolving again, and kept those markets out of durations", () => {
    const back = seen.filter((t) => t.backward);
    expect(back.length).toBeGreaterThan(0);
    expect(back.every((t) => t.from === "settled" && t.to === "resolving" && t.via === "events")).toBe(true);
    const ids = new Set(back.map((t) => t.marketId));
    const d = durations(state);
    for (const list of [d.closeToResolving, d.resolvingToSettled, d.closeToSettled]) {
      expect(list.some((x) => ids.has(x.marketId))).toBe(false);
    }
  });
});

describe("watch logic (synthetic pages)", () => {
  /** A fake API: each tick serves one /events page, and GET /markets answers from `markets`. */
  function api(pages: JupEvent[][], markets: Record<string, Partial<Market>>) {
    let tickNo = -1;
    return {
      nextTick: () => tickNo++,
      fetch: (async (url: string) => {
        if (url.includes("/events?")) {
          return new Response(JSON.stringify({ data: pages[tickNo]!, pagination: { start: 0, end: 100, hasNext: false } }));
        }
        const id = decodeURIComponent(url.split("/markets/")[1]!);
        const m = markets[id];
        return m ? new Response(JSON.stringify({ marketId: id, ...m })) : new Response(JSON.stringify({ code: "market_not_found" }), { status: 404 });
      }) as unknown as typeof fetch,
    };
  }
  const ev = (id: string, lifecycleStatus: string, closeTime: number): JupEvent => ({
    eventId: "E1",
    metadata: { title: "Bitcoin Up/Down (5m)" },
    markets: [{ marketId: id, provider: "bisonfi", status: lifecycleStatus === "open" ? "open" : "closed", lifecycleStatus, result: null, closeTime }],
  });

  async function run(pages: JupEvent[][], markets: Record<string, Partial<Market>>) {
    const a = api(pages, markets);
    const clock = fakeClock(Date.parse("2026-12-03T15:00:00Z"));
    const state = emptyState(clock.now(), 3);
    const all: Transition[] = [];
    for (let i = 0; i < pages.length; i++) {
      a.nextTick();
      const r = await tick(new Ledger({ fetch: a.fetch, now: clock.now, sleep: clock.sleep }), state, {
        ledgerFile: `t${i}.calls.json`,
        maxEvents: 0,
        verifyLimit: 10,
      });
      all.push(...r.transitions);
      clock.advance(180_000);
    }
    return { state, all };
  }

  const close = Date.parse("2026-12-03T15:01:00Z") / 1000;

  test("open, then resolving, then gone and settled per GET /markets: all three durations measured", async () => {
    const { state, all } = await run(
      [[ev("M", "open", close)], [ev("M", "resolving", close)], []],
      { M: { status: "closed", lifecycleStatus: "settled", result: "yes", closeTime: close } },
    );
    expect(all.map((t) => [t.from, t.to, t.via])).toEqual([
      ["open", "resolving", "events"],
      ["resolving", "settled", "market"],
    ]);
    const d = durations(state);
    expect(d.closeToResolving.map((x) => x.d.v)).toEqual([120]); // seen at 15:03:00, closed 15:01:00
    expect(d.resolvingToSettled.map((x) => x.d.v)).toEqual([182]); // GET at 15:06:02 (paced 2.1 s after the events call);
    expect(d.closeToSettled.map((x) => x.d.v)).toEqual([302]);
  });

  test("a market that is missing from /events but still resolving is not counted as settled", async () => {
    const { state, all } = await run([[ev("M", "open", close)], []], { M: { status: "closed", lifecycleStatus: "resolving", result: null, closeTime: close } });
    expect(all.map((t) => t.to)).toEqual(["resolving"]);
    expect(state.markets.M!.verified).toBeUndefined();
  });

  test("settled per GET /markets, then listed as resolving again: a backward transition, left out of durations", async () => {
    const { state, all } = await run(
      [[ev("M", "open", close)], [], [ev("M", "resolving", close)]],
      { M: { status: "closed", lifecycleStatus: "settled", result: "no", closeTime: close } },
    );
    expect(all.map((t) => [t.from, t.to, !!t.backward])).toEqual([
      ["open", "settled", false],
      ["settled", "resolving", true],
    ]);
    expect(state.markets.M!.backward).toBe(1);
    expect(state.markets.M!.verified).toBeUndefined(); // relisted, so it will be checked again
    const d = durations(state);
    expect(d.closeToSettled).toEqual([]);
    expect(d.closeToResolving).toEqual([]);
    const md = renderWatch(state, all, "out/watch-state.json");
    expect(md).toContain("## Backward transitions");
    expect(unfootnotedNumbers(md)).toEqual([]);
  });
});

// ---------------------------------------------------------------- check verdict logic

describe("check verdict (synthetic candles)", () => {
  const src = [{ kind: "clock" as const, at: "test" }];
  const p = (venue: string, start?: number, end?: number) => ({
    venue,
    start: start === undefined ? undefined : fig("s", start, src),
    end: end === undefined ? undefined : fig("e", end, src),
  });

  test("clear when both agree and the smaller move beats the largest gap", () => {
    const v = verdict(p("coinbase", 100, 110), p("kraken", 101, 112));
    expect(v.kind).toBe("clear");
    if (v.kind === "clear") {
      expect(v.direction).toBe("Up");
      expect(v.maxGap.v).toBe(2);
      expect(v.minAbsMove.v).toBe(10);
    }
  });

  test("move exactly equal to the largest gap is too close (strictly greater is required)", () => {
    // moves: 2 and 2; gaps: 2 at start, 2 at end
    const v = verdict(p("coinbase", 100, 102), p("kraken", 102, 104));
    expect(v.kind).toBe("too-close");
    // one cent more and it is clear
    expect(verdict(p("coinbase", 100, 102.01), p("kraken", 102, 104.01)).kind).toBe("clear");
  });

  test("a move just under the gap is too close", () => {
    expect(verdict(p("coinbase", 100, 101.99), p("kraken", 102, 103.99)).kind).toBe("too-close");
  });

  test("venues disagreeing on direction is too close, even with big moves", () => {
    const v = verdict(p("coinbase", 100, 99.99), p("kraken", 100, 100));
    expect(v.kind).toBe("too-close");
    if (v.kind === "too-close") expect(v.reason).toContain("disagree");
  });

  test("an unchanged price counts as Up (the rule is >=), but a zero move is never clear", () => {
    const v = verdict(p("coinbase", 100, 100), p("kraken", 100, 100));
    expect(v.kind).toBe("too-close");
    expect(v.venues.map((x) => x.direction)).toEqual(["Up", "Up"]);
  });

  test("a missing candle gives 'insufficient', naming what is missing", () => {
    const v = verdict(p("coinbase", 100, 120), p("kraken", 100));
    expect(v.kind).toBe("insufficient");
    if (v.kind === "insufficient") expect(v.missing).toEqual(["kraken price at window end"]);
  });

  test("recorded outcome from side and result", () => {
    expect(recordedOutcome("up", "no")).toBe("Down");
    expect(recordedOutcome("up", "yes")).toBe("Up");
    expect(recordedOutcome("down", "yes")).toBe("Down");
    expect(recordedOutcome("down", "no")).toBe("Up");
    expect(recordedOutcome("up", null)).toBeUndefined();
  });

  test("only Bitcoin Up/Down events are supported", () => {
    const btc = research.bison.data.find((e) => e.metadata?.title?.startsWith("Bitcoin"))!;
    const spcx = research.bison.data.find((e) => e.metadata?.title?.startsWith("SPCX"))!;
    expect(isBtcUpDown(btc)).toBe(true);
    expect(isBtcUpDown(spcx)).toBe(false);
    expect(assetOf(spcx)).toBe("SPCX");
  });
});

// ---------------------------------------------------------------- onchain decoding

describe("market account decoding", () => {
  test("decodes only the proven offsets and reports whether they match the API", () => {
    const buf = Buffer.alloc(676);
    buf.writeBigInt64LE(1796307300n, 54);
    buf.writeBigInt64LE(1796308200n, 62);
    const ok = decodeProvenFields(buf, 1, { openTime: 1796307300, closeTime: 1796308200 });
    expect(ok.map((f) => [f.offset, f.value.v, f.matchesApi])).toEqual([
      [54, 1796307300, true],
      [62, 1796308200, true],
    ]);
    const off = decodeProvenFields(buf, 1, { openTime: 1, closeTime: null });
    expect(off.map((f) => f.matchesApi)).toEqual([false, undefined]);
    expect(decodeProvenFields(Buffer.alloc(40), 1, {})).toEqual([]);
  });
});

// ---------------------------------------------------------------- pacing

describe("pacing (injected clock)", () => {
  function pagedApi(pages: number, opts: { first429?: boolean } = {}) {
    let n = 0;
    let gave429 = false;
    return (async (url: string) => {
      if (opts.first429 && !gave429) {
        gave429 = true;
        return new Response(JSON.stringify({ message: "rate limited" }), { status: 429 });
      }
      const u = new URL(url);
      const start = Number(u.searchParams.get("start"));
      n++;
      return new Response(
        JSON.stringify({ data: [{ eventId: `E${start}`, markets: [] }], pagination: { start, end: start + 1, hasNext: n < pages } }),
        { status: 200 },
      );
    }) as unknown as typeof fetch;
  }

  test("no two Jupiter calls start less than 2 s apart", async () => {
    const clock = fakeClock();
    const deps: Deps = { fetch: pagedApi(6), now: clock.now, sleep: clock.sleep };
    const ledger = new Ledger(deps);
    // Simulate fast responses: the clock only moves when the ledger sleeps.
    await fetchAllEvents(ledger, "bisonfi", 0, 1);
    const t = ledger.calls.map((c) => Date.parse(c.fetchedAt));
    expect(t.length).toBe(6);
    for (let i = 1; i < t.length; i++) expect(t[i]! - t[i - 1]!).toBeGreaterThanOrEqual(2000);
    expect(MIN_INTERVAL_MS.jupiter).toBeGreaterThanOrEqual(2000);
  });

  test("a 429 is retried, and the retry is paced too", async () => {
    const clock = fakeClock();
    const ledger = new Ledger({ fetch: pagedApi(2, { first429: true }), now: clock.now, sleep: clock.sleep });
    await fetchAllEvents(ledger, "kalshi", 0, 1);
    expect(ledger.calls.map((c) => c.status)).toEqual([429, 200, 200]);
    const t = ledger.calls.map((c) => Date.parse(c.fetchedAt));
    for (let i = 1; i < t.length; i++) expect(t[i]! - t[i - 1]!).toBeGreaterThanOrEqual(2000);
  });

  test("slow responses do not cause extra waiting", async () => {
    const clock = fakeClock();
    const slow = pagedApi(3);
    const fetchSlow = (async (u: string) => {
      clock.advance(5000);
      return slow(u);
    }) as unknown as typeof fetch;
    const ledger = new Ledger({ fetch: fetchSlow, now: clock.now, sleep: clock.sleep });
    await fetchAllEvents(ledger, "bisonfi", 0, 1);
    expect(clock.sleeps).toEqual([]);
  });

  test("the recorded live ledgers kept at least 2 s between Jupiter calls", () => {
    const ledgers = [
      scanLedger,
      ...files(join(FIX, "card-live"), /\.calls\.json$/),
      ...files(join(FIX, "check-live"), /\.calls\.json$/),
      ...files(join(FIX, "watch-live"), /^watch-\d.*\.calls\.json(\.gz)?$/),
    ];
    let pairs = 0;
    for (const path of ledgers) {
      const t = loadJson<CallRecord[]>(path)
        .filter((c) => c.kind === "jupiter")
        .map((c) => Date.parse(c.fetchedAt));
      for (let i = 1; i < t.length; i++, pairs++) expect(t[i]! - t[i - 1]!).toBeGreaterThanOrEqual(2000);
    }
    expect(pairs).toBeGreaterThan(5);
  });
});

// ---------------------------------------------------------------- footnotes

describe("footnotes", () => {
  test("a figure with no source cannot be printed", () => {
    expect(() => new Footnotes([]).num(fig("orphan", 1, []), fmtDuration)).toThrow("no source");
  });

  test("a figure citing a call that is not in the ledger is refused", () => {
    expect(() => new Footnotes([]).num(fig("x", 1, [{ kind: "call", call: 9, field: "f" }]), fmtTime)).toThrow("not in the ledger");
  });

  test("the checker itself catches a bare number", () => {
    expect(unfootnotedNumbers("Run at 2026-12-03T14:00:00Z[^1] and 42 markets.\n\n## Sources\n")).toEqual(["42"]);
    expect(unfootnotedNumbers("`Bitcoin Up/Down (5m)` is literal.\n> quoted 25 bps\n\n## Sources\n")).toEqual([]);
  });

  test("every number in every rendered report has a footnote, and every footnote is defined and used", () => {
    expect(rendered.length).toBeGreaterThanOrEqual(1 + 3 + 4 + 1);
    for (const r of rendered) {
      expect({ name: r.name, bad: unfootnotedNumbers(r.md) }).toEqual({ name: r.name, bad: [] });
      expect({ name: r.name, ...footnoteIntegrity(r.md) }).toEqual({ name: r.name, undefinedMarks: [], unusedDefs: [] });
    }
  });
});
