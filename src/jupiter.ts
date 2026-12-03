// Jupiter Prediction API client (keyless). Base: https://api.jup.ag/prediction/v1
// Endpoints used: GET /events, GET /events/{eventId}, GET /markets/{marketId}.
// Shapes checked against saved responses in research/ and live calls on 3 Dec 2026.

import { failure, type CallRecord, type Ledger } from "./ledger.ts";

export const JUPITER_BASE = "https://api.jup.ag/prediction/v1";
export const PROVIDERS = ["polymarket", "kalshi", "bisonfi"] as const;
export type Provider = (typeof PROVIDERS)[number];
/** The API refuses ranges over 100 items ("Range cannot exceed 100 items"). */
export const MAX_PAGE = 100;

export interface Market {
  marketId: string;
  provider: string;
  eventId?: string;
  status: string;
  lifecycleStatus?: string | null;
  result: string | null;
  title?: string;
  openTime?: number | null;
  closeTime?: number | null;
  resolveAt?: string | null;
  marketResultPubkey?: string | null;
  rulesPrimary?: string | null;
  rulesSecondary?: string | null;
  outcomeMint?: string | null;
  marketPda?: string | null;
  outcomeTokenProgram?: string | null;
  outcomeSide?: string | null;
  pricing?: Record<string, number> | null;
}

export interface JupEvent {
  eventId: string;
  category?: string;
  subcategory?: string;
  metadata?: { title?: string; closeTime?: string; series?: string };
  closeCondition?: string;
  volumeUsd?: string;
  beginAt?: string | null;
  markets?: Market[];
}

export interface EventPage {
  call: CallRecord;
  events: JupEvent[];
  hasNext: boolean;
}

function isObj(x: unknown): x is Record<string, unknown> {
  return typeof x === "object" && x !== null && !Array.isArray(x);
}

/** Validate the minimum shape we rely on. Throws with the call id if the API changed. */
export function assertMarket(x: unknown, call: CallRecord): Market {
  if (!isObj(x) || typeof x.marketId !== "string" || typeof x.status !== "string") {
    throw new Error(`unexpected market shape in call C${call.id}: missing marketId or status`);
  }
  return x as unknown as Market;
}

function assertEvent(x: unknown, call: CallRecord): JupEvent {
  if (!isObj(x) || typeof x.eventId !== "string") throw new Error(`unexpected event shape in call C${call.id}: missing eventId`);
  const ev = x as unknown as JupEvent;
  if (ev.markets !== undefined) {
    if (!Array.isArray(ev.markets)) throw new Error(`unexpected event shape in call C${call.id}: markets is not an array`);
    ev.markets.forEach((m) => assertMarket(m, call));
  }
  return ev;
}

export function eventsUrl(provider: Provider, start: number, end: number): string {
  const q = new URLSearchParams({
    provider,
    includeMarkets: "true",
    start: String(start),
    end: String(end),
    sortBy: "beginAt",
    sortDirection: "asc",
  });
  return `${JUPITER_BASE}/events?${q}`;
}

export async function fetchEventPage(ledger: Ledger, provider: Provider, start: number, end: number): Promise<EventPage> {
  if (end - start > MAX_PAGE || end <= start) throw new Error(`page range ${start}..${end} must be 1..${MAX_PAGE} items`);
  const call = await ledger.request({
    kind: "jupiter",
    label: `Jupiter events (${provider}, ${start}-${end})`,
    method: "GET",
    url: eventsUrl(provider, start, end),
  });
  if (!call.ok) throw new Error(`Jupiter /events failed: ${failure(call)}`);
  const body = call.response;
  if (!isObj(body) || !Array.isArray(body.data) || !isObj(body.pagination)) {
    throw new Error(`unexpected /events shape in call C${call.id}: expected {data[], pagination}`);
  }
  const events = body.data.map((e) => assertEvent(e, call));
  return { call, events, hasNext: body.pagination.hasNext === true };
}

/** Page through /events for one provider until hasNext is false or maxEvents is reached (0 = no limit). */
export async function fetchAllEvents(
  ledger: Ledger,
  provider: Provider,
  maxEvents: number,
  pageSize = 50,
): Promise<EventPage[]> {
  const size = Math.min(Math.max(1, pageSize), MAX_PAGE);
  const pages: EventPage[] = [];
  let start = 0;
  for (;;) {
    const want = maxEvents > 0 ? Math.min(size, maxEvents - start) : size;
    if (want <= 0) break;
    const page = await fetchEventPage(ledger, provider, start, start + want);
    pages.push(page);
    start += page.events.length;
    if (!page.hasNext || page.events.length === 0) break;
  }
  return pages;
}

export async function fetchMarket(ledger: Ledger, marketId: string): Promise<{ call: CallRecord; market: Market | null }> {
  const call = await ledger.request({
    kind: "jupiter",
    label: `Jupiter market ${marketId}`,
    method: "GET",
    url: `${JUPITER_BASE}/markets/${encodeURIComponent(marketId)}`,
  });
  if (call.status === 404) return { call, market: null };
  if (!call.ok) throw new Error(`Jupiter /markets/${marketId} failed: ${failure(call)}`);
  return { call, market: assertMarket(call.response, call) };
}

export async function fetchEvent(ledger: Ledger, eventId: string): Promise<{ call: CallRecord; event: JupEvent | null }> {
  const call = await ledger.request({
    kind: "jupiter",
    label: `Jupiter event ${eventId}`,
    method: "GET",
    url: `${JUPITER_BASE}/events/${encodeURIComponent(eventId)}`,
  });
  if (call.status === 404) return { call, event: null };
  if (!call.ok) throw new Error(`Jupiter /events/${eventId} failed: ${failure(call)}`);
  return { call, event: assertEvent(call.response, call) };
}

export type Lifecycle = "open" | "resolving" | "settled" | "cancelled";

/**
 * The market's lifecycle. Uses the API's lifecycleStatus where the provider sends it (bisonfi).
 * Otherwise derives it from status and result, and says so:
 * closed with a result = settled, closed without one = resolving.
 */
export function lifecycleOf(m: Market): { lifecycle: Lifecycle; source: "api" | "derived" } {
  const lc = m.lifecycleStatus;
  if (lc === "open" || lc === "resolving" || lc === "settled") return { lifecycle: lc, source: "api" };
  if (m.status === "cancelled") return { lifecycle: "cancelled", source: "derived" };
  if (m.status === "closed") return { lifecycle: m.result ? "settled" : "resolving", source: "derived" };
  return { lifecycle: "open", source: "derived" };
}

/** JSON path of one market field inside an /events page, for footnotes. */
export function marketPath(eventIdx: number, marketIdx: number, field: string): string {
  return `data[${eventIdx}].markets[${marketIdx}].${field}`;
}

/** The API answered 404 for a market or event id. */
export class NotFound extends Error {}
