// Dispute-risk flags for a market's rules text.
//
// Each flag is a structural pattern in the rules: who or what decides the market when the facts
// are unclear. It is pattern matching with fixed weights. It does not predict that a dispute
// will happen, and every flag quotes the sentence it was found in so a reader can judge it.
//
// The patterns were chosen after reading the rules of every open market the Jupiter Prediction
// API listed on 6 Dec 2026. Plain keyword matching was rejected: "reasonable" is sports
// boilerplate about player names, "not according to other sources" narrows the source, and
// "may resolve as soon as" is about timing.

import { extractUrls, rulesSentences } from "./rules.ts";

export type FlagKind =
  | "no-rules"
  | "consensus-primary"
  | "discretion"
  | "clarified"
  | "operator-clarification"
  | "consensus-backup"
  | "no-source";

export interface Flag {
  kind: FlagKind;
  weight: number;
  /** The sentence the pattern was found in, quoted exactly. Absent for flags about missing text. */
  sentence?: string;
  /** How many times it occurs, for "clarified". */
  count?: number;
}

export const WEIGHTS: Record<FlagKind, number> = {
  "no-rules": 5,
  "consensus-primary": 4,
  discretion: 4,
  clarified: 3,
  "operator-clarification": 2,
  "consensus-backup": 1,
  "no-source": 2,
};

export const KIND_LABEL: Record<FlagKind, string> = {
  "no-rules": "No rules text",
  "consensus-primary": "Decided by a consensus of reporting",
  discretion: "Operator's discretion",
  clarified: "Rules already needed a clarification",
  "operator-clarification": "Operator may issue a clarification",
  "consensus-backup": "Reporting consensus as a backup source",
  "no-source": "No resolution source named",
};

export const KIND_WHY: Record<FlagKind, string> = {
  "no-rules": "The API returned no rules for this market, so there is nothing to check a result against.",
  "consensus-primary": "No single source decides this market. Someone has to judge what the reporting agrees on.",
  discretion: "The rules let the operator decide the outcome or the settlement value.",
  clarified: "A dated clarification was added after the market opened, which means the original wording left a question open.",
  "operator-clarification": "The rules say the operator will decide by issuing a clarification if the data is missing or revised.",
  "consensus-backup": "A named source decides first. If it does not, a consensus of reporting can be used.",
  "no-source": "The rules name no resolution source, link or rules document.",
};

const CONSENSUS = /consensus of credible (?:reporting|sources|media)/i;
/** "The resolution source ... will be a consensus of credible reporting": the consensus is the source itself. */
const CONSENSUS_PRIMARY = /resolution source[^.;]{0,60}\b(?:will be|is|shall be)\s+(?:a\s+|the\s+)?consensus of credible/i;
const DISCRETION = /\bsole discretion\b|\bdiscretion of the (?:Exchange|operator|market)\b/i;
/** A dated note such as "Clarification (9/25/25):" added to the rules after opening. */
const CLARIFIED = /\b(?:Clarification|Additional context|Update|Note)\s*\(\s*\d{1,2}\/\d{1,2}(?:\/\d{2,4})?\s*\)/g;
const OPERATOR_CLARIFICATION = /\bwill issue a Clarification\b/i;
const NAMES_SOURCE = /\bresolution source|\baccording to\b|\bas reported by\b|\bpublished by\b/i;

export type Tier = "high" | "medium" | "low";

export interface Risk {
  score: number;
  tier: Tier;
  flags: Flag[];
  sources: string[];
  rulesDocument?: string;
}

/** High from 4 (one strong flag, or two weaker ones), medium from 2. */
export function tierOf(score: number): Tier {
  return score >= 4 ? "high" : score >= 2 ? "medium" : "low";
}

export function scoreRules(
  primary: string | null | undefined,
  secondary: string | null | undefined,
  rulesPdf?: string | null,
): Risk {
  const text = `${primary ?? ""}\n${secondary ?? ""}`.trim();
  const pdf = (rulesPdf ?? "").trim();
  const flags: Flag[] = [];
  const add = (kind: FlagKind, extra: Partial<Flag> = {}) => flags.push({ kind, weight: WEIGHTS[kind], ...extra });

  if (!text) {
    // A rules document counts as rules: Kalshi keeps its terms in a PDF.
    if (!pdf) add("no-rules");
    const score = flags.reduce((s, f) => s + f.weight, 0);
    return { score, tier: tierOf(score), flags, sources: pdf ? [pdf] : [], rulesDocument: pdf || undefined };
  }

  const sentences = rulesSentences(primary, secondary).map((s) => s.text);
  const first = (re: RegExp) => sentences.find((s) => re.test(s));

  const primaryConsensus = first(CONSENSUS_PRIMARY);
  if (primaryConsensus) add("consensus-primary", { sentence: primaryConsensus });
  else {
    const backup = first(CONSENSUS);
    if (backup) add("consensus-backup", { sentence: backup });
  }
  const discretion = first(DISCRETION);
  if (discretion) add("discretion", { sentence: discretion });

  const notes = sentences.filter((s) => new RegExp(CLARIFIED.source).test(s));
  const noteCount = (text.match(CLARIFIED) ?? []).length;
  if (noteCount) add("clarified", { sentence: notes[0], count: noteCount });

  const operator = first(OPERATOR_CLARIFICATION);
  if (operator) add("operator-clarification", { sentence: operator });

  const sources = [...extractUrls(text), ...(pdf ? [pdf] : [])];
  if (sources.length === 0 && !NAMES_SOURCE.test(text) && !CONSENSUS.test(text)) add("no-source");

  const score = flags.reduce((s, f) => s + f.weight, 0);
  return { score, tier: tierOf(score), flags, sources, rulesDocument: pdf || undefined };
}

/** Shorten a source URL to its host, for a one-line answer. */
function host(url: string): string {
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return url;
  }
}

/**
 * One plain line answering "who decides this market?", built only from the flags and the
 * sources found in the rules. It names a host when the rules link one and never guesses a name.
 */
export function whoDecides(risk: Risk): string {
  const has = (k: FlagKind) => risk.flags.some((f) => f.kind === k);
  // An image or upload link in the rules is an illustration, not a resolution source.
  const first = risk.sources.find((u) => u !== risk.rulesDocument && !/\.(png|jpe?g|gif|webp|svg)(\?|$)|amazonaws\.com/i.test(u));
  const src = first ? host(first) : "";
  if (has("no-rules")) return "Unknown. The API returned no rules for this market.";
  if (has("consensus-primary")) return "A consensus of credible reporting. No source is named.";
  if (has("discretion")) return "The operator, at its own discretion in some cases.";
  if (has("clarified")) {
    const n = risk.flags.find((f) => f.kind === "clarified")?.count ?? 1;
    return `The written rules${src ? ` (${src})` : ""}, plus ${n} dated clarification${n === 1 ? "" : "s"} added later.`;
  }
  if (has("operator-clarification")) return `${src ? `The source at ${src}` : "A named data source"}. If its figure is missing or revised, the operator decides.`;
  if (has("no-source")) return "The rule text does not identify a verification source.";
  if (has("consensus-backup")) return `${src ? `The source at ${src}` : "A named source"} first. A consensus of reporting is the backup.`;
  if (src) return `The source linked in the rules: ${src}.`;
  if (risk.rulesDocument) return "See the venue’s contract terms for verification sources.";
  return "Check the written rule for the verification source.";
}
