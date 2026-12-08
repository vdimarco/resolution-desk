import { expect, test } from "bun:test";
import { buildBoard } from "../src/board";
import { rowFromEvent } from "../src/row";
import type { CallRecord } from "../src/ledger";
import { scoreRules, tierOf, whoDecides } from "../src/risk";
import { loadJson, RESEARCH } from "./helpers";
import { join } from "node:path";

const kinds = (primary: string, pdf?: string) => scoreRules(primary, "", pdf).flags.map((f) => f.kind);

test("a consensus named as the resolution source is a high flag, and the sentence is quoted", () => {
  const r = scoreRules('This market resolves "Yes" if X happens. The resolution source for this market will be a consensus of credible reporting.', "");
  expect(r.flags.map((f) => f.kind)).toEqual(["consensus-primary"]);
  expect(r.flags[0]!.sentence).toBe("The resolution source for this market will be a consensus of credible reporting.");
  expect(r.tier).toBe("high");
});

test("a consensus used only as a backup to a named source is a low flag", () => {
  const r = scoreRules(
    "The primary resolution source for this market will be information from the government of France, however a consensus of credible reporting will also be used.",
    "",
  );
  expect(r.flags.map((f) => f.kind)).toEqual(["consensus-backup"]);
  expect(r.tier).toBe("low");
});

test("dated clarifications are counted", () => {
  const r = scoreRules(
    "Resolves Yes if arrested, per https://example.gov/list.\nClarification (9/25/25): surrender counts.\nClarification (04/15/26): today it would be Yes.",
    "",
  );
  const f = r.flags.find((x) => x.kind === "clarified")!;
  expect(f.count).toBe(2);
  expect(f.sentence).toBe("Clarification (9/25/25): surrender counts.");
});

test("boilerplate that only looks risky is not flagged", () => {
  // each of these was a false positive for plain keyword matching on the live rules
  expect(kinds("Resolves per https://x.org. If a listed name has no reasonable connection to any participant, it is void.")).toEqual([]);
  expect(kinds("Price according to Binance BTC/USDT (https://binance.com), not according to other sources or spot markets.")).toEqual([]);
  expect(kinds("This market may resolve as soon as the list at https://x.org is released.")).toEqual([]);
  expect(kinds("A statute that lets the Governor impose a moratorium at their discretion does not qualify. Source: https://x.gov")).toEqual([]);
});

test("operator discretion and operator clarification are flagged", () => {
  expect(kinds("See https://k.com/terms. The Exchange determines at its sole discretion the fair settlement value.")).toEqual(["discretion"]);
  expect(kinds("Data from https://nws.gov. If no corrected value is published, Polymarket will issue a Clarification.")).toEqual(["operator-clarification"]);
});

test("missing rules and missing sources", () => {
  expect(kinds("")).toEqual(["no-rules"]);
  expect(kinds("", "https://assets.kalshi.com/contract_terms/X.pdf")).toEqual([]); // a rules document counts as rules
  expect(kinds("Resolves Yes if it happens by December 31.")).toEqual(["no-source"]);
  expect(kinds("If OpenAI announces AGI, resolves Yes.", "https://assets.kalshi.com/contract_terms/OAIAGI.pdf")).toEqual([]);
});

test("tiers: high from 4, medium from 2", () => {
  expect([0, 1, 2, 3, 4, 9].map(tierOf)).toEqual(["low", "low", "medium", "medium", "high", "high"]);
});

test("buildBoard keeps open markets only, converts volume, de-duplicates and cites the request", () => {
  const response = loadJson<{ data: { eventId: string }[] }>(join(RESEARCH, "events.json"));
  const call = (id: number): CallRecord => ({
    id, kind: "jupiter", label: "events", method: "GET", url: `https://api.jup.ag/prediction/v1/events?start=${id}`, auth: "none",
    fetchedAt: `2026-12-06T01:3${id}:00.000Z`, durationMs: 1, status: 200, ok: true, responseSha256: `sha${id}`, response,
  });
  // the same page twice: an event listed on two pages must appear once
  const board = buildBoard([call(1), call(2)], "2026-12-06T02:00:00.000Z");
  const ids = board.rows.map((r) => r.id);
  expect(new Set(ids).size).toBe(ids.length);
  const fed = board.rows.find((r) => r.id === "POLY-770450")!;
  expect(fed.title).toBe("Fed Decision in December?");
  expect(fed.volume).toBe(92515967); // "92515967000000" millionths of a dollar
  expect(board.calls[fed.call]).toEqual({ url: "https://api.jup.ag/prediction/v1/events?start=1", fetchedAt: "2026-12-06T01:31:00.000Z", status: 200, sha256: "sha1" });
  expect(board.rows.every((r) => r.open > 0)).toBe(true);
  expect(board.totals.events).toBe(board.rows.length);
  expect(board.totals.volume).toBe(board.rows.reduce((s, r) => s + r.volume, 0));
  // sorted by score, then volume
  for (let i = 1; i < board.rows.length; i++) {
    const a = board.rows[i - 1]!, b = board.rows[i]!;
    expect(a.score > b.score || (a.score === b.score && a.volume >= b.volume)).toBe(true);
  }
});

test("whoDecides answers in one line and names a host only when the rules link one", () => {
  const who = (p: string, pdf?: string) => whoDecides(scoreRules(p, "", pdf));
  expect(who("The resolution source for this market will be a consensus of credible reporting.")).toBe("A consensus of credible reporting. No source is named.");
  expect(who("Resolves Yes if it happens by December 31.")).toBe("The rule text does not identify a verification source.");
  expect(who("")).toBe("Unknown. The API returned no rules for this market.");
  expect(who("Resolves per https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm.")).toBe("The source linked in the rules: federalreserve.gov.");
  expect(who("The primary resolution source for this market will be information from the government of France, however a consensus of credible reporting will also be used.")).toBe("A named source first. A consensus of reporting is the backup.");
  expect(who("Clarification (9/25/25): surrender counts.", "https://assets.kalshi.com/contract_terms/ARREST.pdf")).toBe("The written rules, plus 1 dated clarification added later.");
  expect(who("It resolves to Yes on appointment.", "https://assets.kalshi.com/contract_terms/NEWROLE.pdf")).toBe("See the venue’s contract terms for verification sources.");
});

test("rowFromEvent is the one scorer for snapshot and live reads, and carries the Yes price", () => {
  const response = loadJson<{ data: Parameters<typeof rowFromEvent>[0][] }>(join(RESEARCH, "events.json"));
  const fed = response.data.find((e) => e.eventId === "POLY-770450")!;
  const row = rowFromEvent(fed, -1)!;
  expect(row.call).toBe(-1);
  expect(row.volume).toBe(92515967);
  // the quoted market's buyYesPriceUsd is 953000 millionths of a dollar
  expect(row.market).toBe("POLY-3215008");
  expect(row.yes).toBe(0.953);
  expect(row.condition).toBeDefined();
  expect(fed.markets?.find((market) => market.marketId === row.market)?.rulesPrimary).toContain(row.condition!);
  expect(rowFromEvent({ eventId: "X", markets: [{ marketId: "X-1", provider: "polymarket", status: "closed", result: "yes" }] }, 0)).toBeNull();
});
