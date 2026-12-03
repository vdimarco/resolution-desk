// Literal extraction from a market's rules text. Nothing here interprets the rules:
// every function returns substrings of the input, so a card can quote them exactly.

export interface Sentence {
  text: string;
  /** Which API field the sentence came from. */
  field: "rulesPrimary" | "rulesSecondary";
}

const ABBREVIATIONS = new Set(
  [
    "mr", "mrs", "ms", "dr", "st", "vs", "no", "inc", "ltd", "co", "corp", "jr", "sr", "approx", "etc",
    "jan", "feb", "mar", "apr", "jun", "jul", "aug", "sep", "sept", "oct", "nov", "dec",
  ],
);

/** True if the word before a period is an abbreviation (U.S, e.g, Dec), not a sentence end. */
function isAbbreviation(word: string): boolean {
  const w = word.replace(/^[("'“‘]+/, "");
  if (/^(?:[A-Za-z]\.)*[A-Za-z]$/.test(w)) return true; // single letters and U.S / e.g / i.e
  return ABBREVIATIONS.has(w.toLowerCase());
}

/** Split text into sentences: every line break ends one, and so does [.!?] + space + a capital, digit, quote or bracket. */
export function splitSentences(text: string): string[] {
  const out: string[] = [];
  for (const line of text.split(/\r?\n/)) {
    const s = line.trim();
    if (!s) continue;
    let from = 0;
    const re = /[.!?]["'”’)]*\s+(?=["'“‘(\[A-Z0-9])/g;
    let m: RegExpExecArray | null;
    while ((m = re.exec(s))) {
      const before = s.slice(from, m.index);
      const lastWord = before.split(/\s+/).pop() ?? "";
      if (s[m.index] === "." && isAbbreviation(lastWord)) continue;
      const end = m.index + m[0].trimEnd().length;
      out.push(s.slice(from, end).trim());
      from = m.index + m[0].length;
    }
    const rest = s.slice(from).trim();
    if (rest) out.push(rest);
  }
  return out;
}

export function rulesSentences(primary: string | null | undefined, secondary: string | null | undefined): Sentence[] {
  return [
    ...splitSentences(primary ?? "").map((text) => ({ text, field: "rulesPrimary" as const })),
    ...splitSentences(secondary ?? "").map((text) => ({ text, field: "rulesSecondary" as const })),
  ];
}

/** Every http(s) URL, in order, without trailing punctuation, de-duplicated. */
export function extractUrls(text: string): string[] {
  const seen = new Set<string>();
  for (const m of text.matchAll(/https?:\/\/[^\s"'<>()\[\]{}]+/g)) {
    const url = m[0].replace(/[.,;:!?]+$/, "");
    seen.add(url);
  }
  return [...seen];
}

const MONTH =
  "(?:January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sept|Sep|Oct|Nov|Dec)";
const TZ = "(?:ET|EST|EDT|UTC|GMT|PT|PST|PDT|CT|CST|CDT|MT)";

/** Date and time patterns. Documented in README § card. Matching is literal; nothing is converted. */
export const DATE_PATTERNS: RegExp[] = [
  new RegExp(`\\b${MONTH}\\.? \\d{1,2}(?:st|nd|rd|th)?(?:\\s?[-–]\\s?\\d{1,2})?(?:,? \\d{4})?\\b`, "g"),
  new RegExp(`\\b${MONTH} \\d{4}\\b`, "g"),
  new RegExp(`\\b\\d{1,2} ${MONTH},? \\d{4}\\b`, "g"),
  new RegExp(`\\b\\d{1,2}(?::\\d{2})?\\s?(?:AM|PM|am|pm|a\\.m\\.|p\\.m\\.)(?:\\s${TZ}\\b)?`, "g"),
  new RegExp(`\\b\\d{1,2}:\\d{2}(?::\\d{2})?\\s?${TZ}\\b`, "g"),
  /\b\d{4}-\d{2}-\d{2}(?:[T ]\d{2}:\d{2}(?::\d{2})?(?:\.\d+)?Z?)?/g,
  /\b\d{1,2}\/\d{1,2}\/\d{2,4}\b/g,
];

/** Dates and times named in a sentence, as literal substrings, in order, overlaps merged to the longest. */
export function extractDates(sentence: string): string[] {
  const spans: [number, number][] = [];
  for (const re of DATE_PATTERNS) {
    for (const m of sentence.matchAll(re)) spans.push([m.index!, m.index! + m[0].length]);
  }
  spans.sort((a, b) => a[0] - b[0] || b[1] - a[1]);
  const merged: [number, number][] = [];
  for (const sp of spans) {
    const last = merged[merged.length - 1];
    if (last && sp[0] < last[1]) last[1] = Math.max(last[1], sp[1]);
    else merged.push([...sp]);
  }
  return merged.map(([a, b]) => sentence.slice(a, b).trim());
}

/** The main condition: the first sentence that contains "resolve" (resolves, resolved). */
export function mainCondition(sentences: Sentence[]): Sentence | undefined {
  return sentences.find((s) => /resolve/i.test(s.text));
}

/**
 * Fallback triggers. The first five come from the brief; "postpone", "cancel" and "delay"
 * are added because rules use them for what happens when the event itself slips.
 */
export const FALLBACK_PATTERNS: { name: string; re: RegExp }[] = [
  { name: "if no", re: /\bif no\b/i },
  { name: "otherwise", re: /\botherwise\b/i },
  { name: "in the event", re: /\bin the event\b/i },
  { name: "rounded", re: /\brounded\b/i },
  { name: "may resolve", re: /\bmay resolve\b/i },
  { name: "postpone", re: /\bpostpone/i },
  { name: "cancel", re: /\bcancel/i },
  { name: "delay", re: /\bdelay/i },
];

export function fallbackClauses(sentences: Sentence[]): { sentence: Sentence; triggers: string[] }[] {
  const out: { sentence: Sentence; triggers: string[] }[] = [];
  for (const s of sentences) {
    const triggers = FALLBACK_PATTERNS.filter((p) => p.re.test(s.text)).map((p) => p.name);
    if (triggers.length) out.push({ sentence: s, triggers });
  }
  return out;
}

/**
 * Phrases that leave room for dispute: they name a judgement, a set of acceptable sources,
 * or a standard that someone has to apply. Fixed list; matched case-insensitively on word boundaries.
 */
export const DISPUTE_PHRASES = [
  "officially",
  "official",
  "reported by",
  "according to",
  "any of",
  "credible",
  "consensus",
  "at the discretion",
  "sole discretion",
  "deemed",
  "equivalent",
  "not limited to",
  "ambiguous",
  "ambiguity",
  "reasonable",
  "good faith",
  "may resolve",
  "clarification",
] as const;

function phraseRe(p: string): RegExp {
  return new RegExp(`\\b${p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i");
}

export function disputePhrases(sentences: Sentence[]): { phrase: string; sentence: Sentence }[] {
  const out: { phrase: string; sentence: Sentence }[] = [];
  for (const phrase of DISPUTE_PHRASES) {
    const re = phraseRe(phrase);
    for (const s of sentences) if (re.test(s.text)) out.push({ phrase, sentence: s });
  }
  return out;
}

/** One fallback sentence for the scan table: the one whose trigger comes earliest in FALLBACK_PATTERNS ("if no" first). */
export function firstFallback(primary: string | null | undefined, secondary: string | null | undefined): Sentence | undefined {
  const rank = (t: string[]) => Math.min(...t.map((n) => FALLBACK_PATTERNS.findIndex((p) => p.name === n)));
  const found = fallbackClauses(rulesSentences(primary, secondary));
  found.sort((a, b) => rank(a.triggers) - rank(b.triggers));
  return found[0]?.sentence;
}
