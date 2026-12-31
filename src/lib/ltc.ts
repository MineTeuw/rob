/**
 * Client-side Litecoin checkout helpers.
 *
 * Payment detection is done in the browser with the public Esplora API from
 * litecoinspace.org (no API key, CORS enabled). The site has no backend, so
 * this is a convenience check, not a cryptographic proof of payment.
 */

export const LTC_ADDRESS = "LcevkLA4Egnfj5keLvaph4PdMghk6tVe2B";

/** Raw GitHub link: returns the .exe directly (no redirect to github.com). */
export const DOWNLOAD_URL =
  "https://raw.githubusercontent.com/MineTeuw/rr/main/RR%20(1).exe";
export const DOWNLOAD_FILENAME = "RR (1).exe";

const ESPLORA_API = "https://litecoinspace.org/api";
const RATE_URL =
  "https://api.coingecko.com/api/v3/simple/price?ids=litecoin&vs_currencies=usd";

/** Amounts are matched within this many litoshis (0.00005 LTC). */
const MATCH_TOLERANCE_SATS = 5000;

export const ORDER_STORAGE_KEY = "robruncheats-ltc-order-v1";

export type OrderStatus = "pending" | "paid";

export type LtcOrder = {
  id: string;
  usd: number;
  ltcRate: number;
  ltc: string;
  sats: number;
  createdAt: number;
  status: OrderStatus;
  /** Txids already on the address when the order was created. */
  baselineTxids: string[];
  /** chain tx_count + mempool tx_count when the order was last checked. */
  baselineCount: number;
  paidTxid?: string;
};

type AddressStats = {
  chain_stats: { funded_txo_sum: number; tx_count: number };
  mempool_stats: { funded_txo_sum: number; tx_count: number };
};

type AddressTx = {
  txid: string;
  status?: { confirmed?: boolean };
  vout?: { scriptpubkey_address?: string; value?: number }[];
};

async function getJson<T>(url: string): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const res = await fetch(url, { cache: "no-store", signal: controller.signal });
    if (!res.ok) throw new Error(`Request failed: ${res.status}`);
    return (await res.json()) as T;
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchLtcUsd(): Promise<number> {
  const data = await getJson<{ litecoin?: { usd?: number } }>(RATE_URL);
  const rate = data?.litecoin?.usd;
  if (typeof rate !== "number" || !Number.isFinite(rate) || rate <= 0) {
    throw new Error("No LTC rate");
  }
  return rate;
}

async function fetchAddress(): Promise<AddressStats> {
  return getJson<AddressStats>(`${ESPLORA_API}/address/${LTC_ADDRESS}`);
}

async function fetchAddressTxs(): Promise<AddressTx[]> {
  return getJson<AddressTx[]>(`${ESPLORA_API}/address/${LTC_ADDRESS}/txs`);
}

function addressCount(stats: AddressStats): number {
  return (stats.chain_stats.tx_count || 0) + (stats.mempool_stats.tx_count || 0);
}

/**
 * Build a unique LTC amount for one order: the USD price converted at the
 * current rate, rounded up to 0.001 LTC plus one random 0.0001 LTC digit.
 * The extra digit keeps orders apart on the shared address.
 */
export function makeLtcAmount(
  usd: number,
  rate: number,
): { ltc: string; sats: number } {
  const base = Math.ceil((usd / rate) * 1000) / 1000;
  const digit = 1 + Math.floor(Math.random() * 8);
  const ltc = Number((base + digit / 10000).toFixed(4));
  return { ltc: ltc.toFixed(4), sats: Math.round(ltc * 1e8) };
}

export function newOrderId(): string {
  const stamp = Date.now().toString(36).toUpperCase().slice(-5);
  const rand = Math.floor(Math.random() * 36 * 36)
    .toString(36)
    .toUpperCase()
    .padStart(2, "0");
  return `RR-${stamp}${rand}`;
}

/** Read the current txids and tx count on the payment address. */
export async function fetchAddressSnapshot(): Promise<{
  txids: string[];
  count: number;
}> {
  const [stats, txs] = await Promise.all([fetchAddress(), fetchAddressTxs()]);
  return { txids: txs.map((tx) => tx.txid), count: addressCount(stats) };
}

export type PaymentCheck =
  | { status: "waiting" }
  | { status: "paid"; txid: string }
  | { status: "changed"; txids: string[]; count: number };

/**
 * Look for a new incoming payment on the address that matches the order
 * amount. New means: the txid was not on the address when the order started.
 */
export async function checkForPayment(order: LtcOrder): Promise<PaymentCheck> {
  const stats = await fetchAddress();
  const count = addressCount(stats);
  if (count <= order.baselineCount) return { status: "waiting" };

  const txs = await fetchAddressTxs();
  const known = new Set(order.baselineTxids);
  const txids = txs.map((tx) => tx.txid);

  for (const tx of txs) {
    if (known.has(tx.txid)) continue;
    const paid = (tx.vout ?? [])
      .filter((out) => out.scriptpubkey_address === LTC_ADDRESS)
      .reduce((sum, out) => sum + (out.value || 0), 0);
    if (Math.abs(paid - order.sats) <= MATCH_TOLERANCE_SATS) {
      return { status: "paid", txid: tx.txid };
    }
  }

  return { status: "changed", txids, count };
}

export function loadStoredOrder(): LtcOrder | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(ORDER_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as LtcOrder;
    if (!parsed || typeof parsed.id !== "string" || typeof parsed.sats !== "number") {
      return null;
    }
    if (!Array.isArray(parsed.baselineTxids)) parsed.baselineTxids = [];
    return parsed;
  } catch {
    return null;
  }
}

export function saveStoredOrder(order: LtcOrder): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(order));
  } catch {
    /* storage can be unavailable in private mode */
  }
}

export function triggerDownload(): void {
  if (typeof document === "undefined") return;
  const a = document.createElement("a");
  a.href = DOWNLOAD_URL;
  a.download = DOWNLOAD_FILENAME;
  a.rel = "noopener noreferrer";
  a.style.display = "none";
  document.body.appendChild(a);
  a.click();
  a.remove();
}
