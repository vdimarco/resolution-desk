// Solana JSON-RPC reads for Jupiter Forecast (bisonfi) markets.
// Methods: getAccountInfo (base64) on the market PDA, getTokenSupply on the outcome mint.

import { callRef, fig, type Fig } from "./fig.ts";
import { failure, type CallRecord, type Ledger } from "./ledger.ts";

export const DEFAULT_RPC = "https://api.mainnet-beta.solana.com";
/** Forecast issuer program, per Jupiter's docs. Observed as the owner of live market accounts on 3 Dec 2026. */
export const FORECAST_PROGRAM = "2sVcg2dBSUzXkmdZ8M5cp1LbnzDrWJmr6hktkHwB8nY3";
export const TOKEN_2022_PROGRAM = "TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb";

/**
 * Offsets in the market account that we decode. Each is an i64 little-endian value that equalled
 * the API's openTime / closeTime in every account sampled on 3 Dec 2026 (one open market, one settled).
 * Nothing else in the account is decoded. The tool re-checks each value against the API on every run
 * and prints whether it matches, so a layout change shows up as a mismatch, not as a wrong number.
 */
export const PROVEN_OFFSETS = [
  { offset: 54, name: "window start", apiField: "openTime" },
  { offset: 62, name: "window end", apiField: "closeTime" },
] as const;

const BASE58 = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;

export function isAddress(a: string | null | undefined): a is string {
  return typeof a === "string" && BASE58.test(a);
}

function rpcBody(method: string, params: unknown[]) {
  return { jsonrpc: "2.0", id: 1, method, params };
}

export interface DecodedField {
  offset: number;
  name: string;
  apiField: "openTime" | "closeTime";
  value: Fig;
  /** undefined when the API gave no value to compare with. */
  matchesApi: boolean | undefined;
}

export interface AccountFacts {
  call: CallRecord;
  exists: boolean;
  owner?: string;
  ownerIsForecastProgram?: boolean;
  dataLength?: Fig;
  lamports?: Fig;
  discriminatorHex?: string;
  fields: DecodedField[];
}

export async function readMarketAccount(
  ledger: Ledger,
  rpcUrl: string,
  pda: string,
  api: { openTime?: number | null; closeTime?: number | null },
): Promise<AccountFacts> {
  const call = await ledger.request({
    kind: "solana-rpc",
    label: "getAccountInfo (market account)",
    method: "POST",
    url: rpcUrl,
    maskPath: true,
    body: rpcBody("getAccountInfo", [pda, { encoding: "base64", commitment: "confirmed" }]),
  });
  const res = call.response as { result?: { value?: unknown }; error?: unknown };
  if (!call.ok || res?.error || !res?.result) throw new Error(`getAccountInfo failed: ${failure(call)}`);
  const value = res.result.value as null | { owner?: unknown; lamports?: unknown; data?: unknown };
  if (value === null) return { call, exists: false, fields: [] };
  if (typeof value.owner !== "string" || typeof value.lamports !== "number" || !Array.isArray(value.data) || typeof value.data[0] !== "string") {
    throw new Error(`unexpected getAccountInfo shape in call C${call.id}`);
  }
  const buf = Buffer.from(value.data[0], "base64");
  return {
    call,
    exists: true,
    owner: value.owner,
    ownerIsForecastProgram: value.owner === FORECAST_PROGRAM,
    dataLength: fig("account data length", buf.length, [callRef(call.id, "result.value.data[0] (base64, decoded length)")]),
    lamports: fig("account lamports", value.lamports, [callRef(call.id, "result.value.lamports")]),
    discriminatorHex: buf.length >= 8 ? buf.subarray(0, 8).toString("hex") : undefined,
    fields: decodeProvenFields(buf, call.id, api),
  };
}

export function decodeProvenFields(
  buf: Buffer,
  callId: number,
  api: { openTime?: number | null; closeTime?: number | null },
): DecodedField[] {
  const out: DecodedField[] = [];
  for (const p of PROVEN_OFFSETS) {
    if (buf.length < p.offset + 8) continue;
    const raw = buf.readBigInt64LE(p.offset);
    if (raw > BigInt(Number.MAX_SAFE_INTEGER) || raw < BigInt(Number.MIN_SAFE_INTEGER)) continue;
    const v = Number(raw);
    const apiV = api[p.apiField];
    out.push({
      offset: p.offset,
      name: p.name,
      apiField: p.apiField,
      value: fig(p.name, v, [callRef(callId, `result.value.data[0] bytes ${p.offset}..${p.offset + 7} (i64 LE)`)]),
      matchesApi: typeof apiV === "number" ? apiV === v : undefined,
    });
  }
  return out;
}

export interface SupplyFacts {
  call: CallRecord;
  exists: boolean;
  supply?: Fig;
  decimals?: number;
}

export async function readMintSupply(ledger: Ledger, rpcUrl: string, mint: string): Promise<SupplyFacts> {
  const call = await ledger.request({
    kind: "solana-rpc",
    label: "getTokenSupply (outcome mint)",
    method: "POST",
    url: rpcUrl,
    maskPath: true,
    body: rpcBody("getTokenSupply", [mint, { commitment: "confirmed" }]),
  });
  const res = call.response as { result?: { value?: { amount?: unknown; decimals?: unknown } }; error?: { message?: string } };
  // A closed or missing mint is an RPC error ("could not find mint" / "Invalid param"), not a failure of the tool.
  if (res?.error && /could not find|invalid param|not a token mint/i.test(res.error.message ?? "")) {
    return { call, exists: false };
  }
  if (!call.ok || res?.error || !res?.result?.value) throw new Error(`getTokenSupply failed: ${failure(call)}`);
  const { amount, decimals } = res.result.value;
  if (typeof amount !== "string" || typeof decimals !== "number") throw new Error(`unexpected getTokenSupply shape in call C${call.id}`);
  return {
    call,
    exists: true,
    decimals,
    supply: fig("outcome token supply", Number(amount) / 10 ** decimals, [callRef(call.id, "result.value.amount")], `amount / 10^${decimals}`),
  };
}
