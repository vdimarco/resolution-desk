// card <marketId>: a rules card. Everything quoted is a literal substring of the API's rules text.
// For Jupiter Forecast (bisonfi) markets it adds onchain facts read over Solana JSON-RPC.

import { callRef, fig, fmtBytes, fmtInt, fmtTime, fmtTokens, type Fig } from "./fig.ts";
import { Footnotes, q, quoteLine } from "./footnotes.ts";
import { fetchEvent, fetchMarket, lifecycleOf, NotFound, type JupEvent, type Market } from "./jupiter.ts";
import type { CallRecord, Ledger } from "./ledger.ts";
import { isAddress, readMarketAccount, readMintSupply, TOKEN_2022_PROGRAM, type AccountFacts, type SupplyFacts } from "./rpc.ts";
import {
  DISPUTE_PHRASES,
  disputePhrases,
  extractDates,
  extractUrls,
  fallbackClauses,
  mainCondition,
  rulesSentences,
  type Sentence,
} from "./rules.ts";

export interface CardReport {
  generatedAt: string;
  marketId: string;
  market: Market;
  marketCall: number;
  event?: JupEvent;
  eventCall?: number;
  sentences: Sentence[];
  onchain?: { account?: AccountFacts; supply?: SupplyFacts; notes: string[] };
  calls: CallRecord[];
}

export async function runCard(ledger: Ledger, marketId: string, rpcUrl: string, now: Date): Promise<CardReport> {
  const { call, market } = await fetchMarket(ledger, marketId);
  if (!market) throw new NotFound(`market ${marketId} not found (HTTP ${call.status}, call C${call.id})`);
  let event: JupEvent | undefined;
  let eventCall: number | undefined;
  if (market.eventId) {
    const e = await fetchEvent(ledger, market.eventId);
    event = e.event ?? undefined;
    eventCall = e.call.id;
  }
  const report: CardReport = {
    generatedAt: now.toISOString(),
    marketId,
    market,
    marketCall: call.id,
    event,
    eventCall,
    sentences: rulesSentences(market.rulesPrimary, market.rulesSecondary),
    calls: ledger.calls,
  };
  if (market.provider === "bisonfi") {
    const notes: string[] = [];
    const onchain: NonNullable<CardReport["onchain"]> = { notes };
    if (isAddress(market.marketPda)) {
      onchain.account = await readMarketAccount(ledger, rpcUrl, market.marketPda, market);
    } else notes.push("The API gave no valid `marketPda`, so the market account was not read.");
    if (isAddress(market.outcomeMint)) {
      onchain.supply = await readMintSupply(ledger, rpcUrl, market.outcomeMint);
    } else notes.push("The API gave no valid `outcomeMint`, so the outcome token supply was not read.");
    report.onchain = onchain;
  }
  return report;
}

function timeFig(label: string, v: number | null | undefined, call: number, field: string): Fig | undefined {
  return typeof v === "number" && Number.isFinite(v) ? fig(label, v, [callRef(call, field)]) : undefined;
}

export function renderCard(r: CardReport): string {
  const fn = new Footnotes(r.calls);
  const m = r.market;
  const mc = r.marketCall;
  const L: string[] = [];
  const { lifecycle, source } = lifecycleOf(m);

  L.push(`# Rules card: ${q(m.marketId)}`);
  L.push("");
  if (r.event && r.eventCall) L.push(`Event: ${q(r.event.metadata?.title ?? r.event.eventId)}${fn.cite(r.eventCall, "metadata.title")} (${q(r.event.eventId)}).`);
  L.push(`Market: ${q(m.title ?? m.marketId)}${fn.cite(mc, "title")}. Provider: ${q(m.provider)}.`);
  L.push(
    `Status ${q(m.status)}, lifecycle ${q(lifecycle)}${source === "derived" ? " (derived from status and result)" : ""}, result ${q(m.result ?? "none")}${fn.cite(mc, "status, lifecycleStatus, result")}.`,
  );
  const times: string[] = [];
  const open = timeFig("open time", m.openTime, mc, "openTime");
  const close = timeFig("close time", m.closeTime, mc, "closeTime");
  const resolveAtSec = m.resolveAt ? Date.parse(m.resolveAt) / 1000 : NaN;
  const resolveAt = timeFig("resolveAt", Number.isFinite(resolveAtSec) ? resolveAtSec : undefined, mc, "resolveAt");
  if (open) times.push(`opens ${fn.num(open, fmtTime)}`);
  if (close) times.push(`closes ${fn.num(close, fmtTime)}`);
  if (resolveAt) times.push(`resolved at ${fn.num(resolveAt, fmtTime)}`);
  if (times.length) L.push(`API times: ${times.join(", ")}.`);
  if (r.event?.closeCondition && r.eventCall) L.push(`Close condition: ${q(r.event.closeCondition)}${fn.cite(r.eventCall, "closeCondition")}.`);
  L.push("");

  const cite = (s: Sentence) => fn.cite(mc, s.field);
  if (!r.sentences.length) {
    L.push("## Rules");
    L.push("");
    L.push(`The API returned no rules text for this market (\`rulesPrimary\` and \`rulesSecondary\` are empty)${fn.cite(mc, "rulesPrimary, rulesSecondary")}.`);
    L.push("");
  } else {
    L.push("## Main condition");
    L.push("");
    const main = mainCondition(r.sentences);
    L.push(main ? quoteLine(main.text, cite(main)) : "No sentence contains the word \"resolve\".");
    L.push("");

    L.push("## Resolution source URLs");
    L.push("");
    const urls = r.sentences.flatMap((s) => extractUrls(s.text).map((u) => ({ u, s })));
    const seenUrl = new Set<string>();
    if (!urls.length) L.push("The rules name no URL.");
    for (const { u, s } of urls) {
      if (seenUrl.has(u)) continue;
      seenUrl.add(u);
      L.push(`- <${u}>${cite(s)}`);
    }
    L.push("");

    L.push("## Dates and times named in the rules");
    L.push("");
    L.push("Literal text only. Nothing is converted or interpreted.");
    L.push("");
    let anyDate = false;
    for (const s of r.sentences) {
      const ds = extractDates(s.text);
      if (!ds.length) continue;
      anyDate = true;
      L.push(`- ${ds.map(q).join(", ")}${cite(s)}, in:`);
      L.push("");
      L.push(quoteLine(s.text, ""));
      L.push("");
    }
    if (!anyDate) {
      L.push("The rules name no date or time.");
      if (/time range specified in the title/i.test(r.sentences.map((s) => s.text).join(" ")) && (open || close)) {
        L.push("They refer to the time range in the title; the API times above give that range.");
      }
      L.push("");
    }

    L.push("## Fallback clauses");
    L.push("");
    const fbs = fallbackClauses(r.sentences);
    if (!fbs.length) L.push("No sentence matches a fallback trigger.");
    for (const f of fbs) {
      L.push(`- Trigger ${f.triggers.map(q).join(", ")}:`);
      L.push("");
      L.push(quoteLine(f.sentence.text, cite(f.sentence)));
      L.push("");
    }
    L.push("");

    L.push("## Phrases that leave room for dispute");
    L.push("");
    L.push(`Fixed word list: ${DISPUTE_PHRASES.map(q).join(", ")}.`);
    L.push("");
    const ds = disputePhrases(r.sentences);
    if (!ds.length) L.push("None of these phrases appear.");
    for (const d of ds) {
      L.push(`- ${q(d.phrase)}:`);
      L.push("");
      L.push(quoteLine(d.sentence.text, cite(d.sentence)));
      L.push("");
    }
    L.push("");
  }

  if (r.onchain) {
    L.push("## Onchain facts (Solana)");
    L.push("");
    const a = r.onchain.account;
    if (a) {
      L.push(`Market account ${q(m.marketPda ?? "")}:`);
      L.push("");
      if (!a.exists) {
        L.push(`- The RPC returned no account at this address (\`result.value\` is null)${fn.cite(a.call.id, "result.value")}. The account is closed or was never created.`);
      } else {
        L.push(`- Owner program ${q(a.owner!)}${fn.cite(a.call.id, "result.value.owner")}: ${a.ownerIsForecastProgram ? "the Jupiter Forecast issuer program" : "NOT the Jupiter Forecast issuer program named in Jupiter's docs"}.`);
        L.push(`- Data length ${fn.num(a.dataLength!, fmtBytes)}. Balance ${fn.num(a.lamports!, fmtInt)} lamports.`);
        if (a.discriminatorHex) L.push(`- First eight bytes (account discriminator): ${q(a.discriminatorHex)}${fn.cite(a.call.id, "result.value.data[0] bytes 0..7")}.`);
        if (a.fields.length) {
          L.push("");
          L.push("Decoded fields. Only these offsets are decoded; see the README for how they were proven. Each is checked against the API on every run.");
          L.push("");
          L.push("| Bytes | Field | Onchain value | API value | Match |");
          L.push("|---|---|---|---|---|");
          for (const f of a.fields) {
            const apiF = f.apiField === "openTime" ? open : close;
            L.push(
              `| ${q(`${f.offset}..${f.offset + 7}`)} | ${f.name}, ${q("i64 LE")} | ${fn.num(f.value, fmtTime)} | ${apiF ? `${q(f.apiField)} ${fn.num(apiF, fmtTime)}` : "none"} | ${
                f.matchesApi === undefined ? "no API value" : f.matchesApi ? "yes" : "NO"
              } |`,
            );
          }
        }
      }
      L.push("");
    }
    const s = r.onchain.supply;
    if (s) {
      L.push(`Outcome mint ${q(m.outcomeMint ?? "")} (side ${q(m.outcomeSide ?? "unknown")}):`);
      L.push("");
      if (!s.exists) {
        L.push(`- The RPC reports no such mint${fn.cite(s.call.id, "error.message")}.`);
      } else {
        L.push(`- Supply ${fn.num(s.supply!, fmtTokens)} tokens, ${fn.num(fig("decimals", s.decimals!, [callRef(s.call.id, "result.value.decimals")]), fmtInt)} decimals.`);
      }
      if (m.outcomeTokenProgram) {
        L.push(`- Token program per the API: ${q(m.outcomeTokenProgram)}${fn.cite(mc, "outcomeTokenProgram")}${m.outcomeTokenProgram === TOKEN_2022_PROGRAM ? " (the Token Extensions program)" : ""}.`);
      }
      L.push("");
    }
    for (const n of r.onchain.notes) L.push(`- ${n}`);
    L.push("");
  }

  L.push("## Sources");
  L.push("");
  L.push("Every quote and figure above has a footnote naming the request it came from. The raw responses are in the `.calls.json` ledger next to this file.");
  L.push("");
  L.push(...fn.definitions());
  L.push("");
  return L.join("\n");
}
