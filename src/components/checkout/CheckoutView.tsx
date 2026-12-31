"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import { useCart } from "@/components/CartProvider";
import {
  DOWNLOAD_FILENAME,
  DOWNLOAD_URL,
  LTC_ADDRESS,
  ORDER_STORAGE_KEY,
  checkForPayment,
  fetchAddressSnapshot,
  fetchLtcUsd,
  loadStoredOrder,
  makeLtcAmount,
  newOrderId,
  saveStoredOrder,
  triggerDownload,
  type LtcOrder,
} from "@/lib/ltc";

function money(value: number): string {
  return "$" + value.toFixed(2);
}

type Phase = "loading" | "empty" | "rate-error" | "ready";
type CopyTarget = "" | "amount" | "address";

async function createOrder(usd: number): Promise<LtcOrder> {
  const rate = await fetchLtcUsd();
  const snapshot = await fetchAddressSnapshot();
  const { ltc, sats } = makeLtcAmount(usd, rate);
  return {
    id: newOrderId(),
    usd: Number(usd.toFixed(2)),
    ltcRate: rate,
    ltc,
    sats,
    createdAt: Date.now(),
    status: "pending",
    baselineTxids: snapshot.txids,
    baselineCount: snapshot.count,
  };
}

export default function CheckoutView() {
  const { items, subtotal, ready, clear } = useCart();
  const [phase, setPhase] = useState<Phase>("loading");
  const [order, setOrder] = useState<LtcOrder | null>(null);
  const [copied, setCopied] = useState<CopyTarget>("");
  const [netError, setNetError] = useState(false);
  const [qrFailed, setQrFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const orderRef = useRef<LtcOrder | null>(null);
  const createToken = useRef(0);

  useEffect(() => {
    orderRef.current = order;
  }, [order]);

  // Create a new order, or restore the saved one (paid or same total).
  useEffect(() => {
    if (!ready) return;
    let cancelled = false;
    const token = ++createToken.current;
    const stored = loadStoredOrder();

    if (stored && stored.status === "paid") {
      orderRef.current = stored;
      setOrder(stored);
      setPhase("ready");
      return;
    }

    if (items.length === 0 || subtotal <= 0) {
      setPhase("empty");
      return;
    }

    if (
      stored &&
      stored.status === "pending" &&
      Math.abs(stored.usd - subtotal) < 0.005
    ) {
      orderRef.current = stored;
      setOrder(stored);
      setPhase("ready");
      return;
    }

    setPhase("loading");
    (async () => {
      try {
        const next = await createOrder(subtotal);
        if (cancelled || token !== createToken.current) return;
        saveStoredOrder(next);
        orderRef.current = next;
        setOrder(next);
        setQrFailed(false);
        setNetError(false);
        setPhase("ready");
      } catch {
        if (!cancelled && token === createToken.current) setPhase("rate-error");
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [ready, subtotal, items.length, attempt]);

  // Poll the Litecoin address while the order is unpaid.
  const orderId = order?.id;
  const orderStatus = order?.status;

  useEffect(() => {
    if (!orderId || orderStatus !== "pending" || phase !== "ready") return;
    let cancelled = false;

    const run = async () => {
      const current = orderRef.current;
      if (!current || current.id !== orderId) return;
      try {
        const result = await checkForPayment(current);
        if (cancelled) return;
        setNetError(false);
        if (result.status === "paid") {
          const paid: LtcOrder = {
            ...current,
            status: "paid",
            paidTxid: result.txid,
          };
          saveStoredOrder(paid);
          orderRef.current = paid;
          setOrder(paid);
          clear();
          window.setTimeout(() => triggerDownload(), 600);
        } else if (result.status === "changed") {
          const next: LtcOrder = {
            ...current,
            baselineTxids: result.txids,
            baselineCount: result.count,
          };
          saveStoredOrder(next);
          orderRef.current = next;
        }
      } catch {
        if (!cancelled) setNetError(true);
      }
    };

    run();
    const timer = window.setInterval(run, 10000);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, [orderId, orderStatus, phase, clear]);

  const retryCreate = useCallback(() => {
    try {
      window.localStorage.removeItem(ORDER_STORAGE_KEY);
    } catch {
      /* ignore */
    }
    orderRef.current = null;
    setOrder(null);
    setPhase("loading");
    setAttempt((n) => n + 1);
  }, []);

  const copy = useCallback(async (text: string, target: CopyTarget) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(target);
      window.setTimeout(() => {
        setCopied((c) => (c === target ? "" : c));
      }, 1800);
    } catch {
      /* clipboard may be blocked; the text stays selectable */
    }
  }, []);

  const paid = order?.status === "paid";
  const qrSrc = order
    ? `https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=8&data=${encodeURIComponent(
        `litecoin:${LTC_ADDRESS}?amount=${order.ltc}`,
      )}`
    : "";

  return (
    <div className="wrap cart-page">
      <div className="page-heading">
        <div className="eyebrow">Checkout</div>
        <h1>{paid ? "Payment received." : "Pay with Litecoin."}</h1>
        <p>
          {paid
            ? "Your payment is confirmed on the network. Your download is ready."
            : "Send the exact LTC amount below. We check the Litecoin network automatically and unlock your download as soon as the payment arrives."}
        </p>
      </div>

      {phase === "loading" && !order ? (
        <div className="cart-layout" aria-busy="true">
          <div>
            <div className="empty-state">
              <h3>Preparing your payment…</h3>
              <p>Loading the current Litecoin rate and order details.</p>
            </div>
          </div>
          <aside />
        </div>
      ) : phase === "empty" && !paid ? (
        <div className="cart-layout">
          <div>
            <div className="empty-state">
              <Icon name="cart" />
              <h3>Your cart is empty.</h3>
              <p>Pick a plan first, then come back here to pay with Litecoin.</p>
              <Link className="btn" href="/products">
                Explore the store
                <Icon name="arrow-right" />
              </Link>
            </div>
          </div>
          <aside />
        </div>
      ) : phase === "rate-error" && !order ? (
        <div className="cart-layout">
          <div>
            <div className="empty-state">
              <h3>We could not load the Litecoin rate.</h3>
              <p>Check your connection and try again.</p>
              <button className="btn" type="button" onClick={retryCreate}>
                Try again
                <Icon name="arrow-right" />
              </button>
            </div>
          </div>
          <aside />
        </div>
      ) : order ? (
        <div className="cart-layout">
          <div>
            {paid ? (
              <div className="panel ltc-panel ltc-success" role="status">
                <span className="ltc-success-icon" aria-hidden="true">
                  <Icon name="check" />
                </span>
                <h2>Payment detected. Thank you!</h2>
                <p>
                  Order <strong>{order.id}</strong> is paid. Your download starts
                  automatically. If it does not, use the button below.
                </p>
                <a
                  className="btn ltc-download"
                  href={DOWNLOAD_URL}
                  download={DOWNLOAD_FILENAME}
                  rel="noopener noreferrer"
                >
                  Download {DOWNLOAD_FILENAME}
                  <Icon name="arrow-right" />
                </a>
                <p className="ltc-raw">
                  Direct file link:{" "}
                  <a
                    href={DOWNLOAD_URL}
                    download={DOWNLOAD_FILENAME}
                    rel="noopener noreferrer"
                  >
                    {DOWNLOAD_URL}
                  </a>
                </p>
                <ul className="ltc-facts">
                  <li>
                    <span>Order</span>
                    <strong>{order.id}</strong>
                  </li>
                  <li>
                    <span>Paid</span>
                    <strong>
                      {order.ltc} LTC ({money(order.usd)})
                    </strong>
                  </li>
                  {order.paidTxid && (
                    <li>
                      <span>Transaction</span>
                      <a
                        className="text-link"
                        href={`https://litecoinspace.org/tx/${order.paidTxid}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {order.paidTxid.slice(0, 12)}…{order.paidTxid.slice(-8)}
                      </a>
                    </li>
                  )}
                </ul>
                <p className="preview-note">Keep your order ID for your records.</p>
              </div>
            ) : (
              <div className="panel ltc-panel">
                <div className="ltc-head">
                  <span className="ltc-pill">
                    <i aria-hidden="true" /> Litecoin (LTC)
                  </span>
                  <h2>Send {order.ltc} LTC</h2>
                  <p>
                    Copy the amount and the address, or scan the QR code with your
                    wallet. Send the exact amount so the order matches.
                  </p>
                </div>

                <div className="ltc-box">
                  <span className="ltc-label">Amount to send</span>
                  <div className="ltc-value-row">
                    <strong className="ltc-value">{order.ltc} LTC</strong>
                    <button
                      type="button"
                      className="btn secondary ltc-copy"
                      onClick={() => copy(order.ltc, "amount")}
                    >
                      {copied === "amount" ? "Copied!" : "Copy amount"}
                    </button>
                  </div>
                  <span className="ltc-sub">
                    ≈ {money(order.usd)} USD &middot; rate 1 LTC = $
                    {order.ltcRate.toFixed(2)}
                  </span>
                </div>

                <div className="ltc-box">
                  <span className="ltc-label">Litecoin address</span>
                  <div className="ltc-value-row">
                    <code className="ltc-address">{LTC_ADDRESS}</code>
                    <button
                      type="button"
                      className="btn secondary ltc-copy"
                      onClick={() => copy(LTC_ADDRESS, "address")}
                    >
                      {copied === "address" ? "Copied!" : "Copy address"}
                    </button>
                  </div>
                </div>

                <div className="ltc-pay-grid">
                  <div className="ltc-qr">
                    {qrSrc && !qrFailed && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={qrSrc}
                        alt={`QR code for ${order.ltc} LTC to ${LTC_ADDRESS}`}
                        width={220}
                        height={220}
                        onError={() => setQrFailed(true)}
                      />
                    )}
                    <span>Scan to pay</span>
                  </div>
                  <ol className="ltc-steps">
                    <li>Open your Litecoin wallet and choose &quot;Send&quot;.</li>
                    <li>Paste the address and enter the exact LTC amount above.</li>
                    <li>Send the payment. Keep this page open.</li>
                    <li>Your download unlocks here automatically.</li>
                  </ol>
                </div>

                <div className="ltc-waiting" role="status" aria-live="polite">
                  <span className="ltc-spinner" aria-hidden="true" />
                  <div>
                    <strong>Waiting for payment…</strong>
                    <p>
                      {netError
                        ? "Network check failed. We will try again in a few seconds."
                        : "We check the Litecoin network every 10 seconds. Do not close this page."}
                    </p>
                  </div>
                </div>

                <p className="preview-note">
                  Order reference <strong>{order.id}</strong>. Payments are
                  detected on the public Litecoin network, usually within a few
                  minutes.
                </p>
              </div>
            )}
          </div>

          <aside>
            <div className="panel order-summary">
              <h3>Order Summary</h3>
              {items.length > 0 ? (
                items.map((item) => (
                  <div className="order-line" key={item.key}>
                    <span>
                      {item.title} &middot; {item.label} × {item.qty}
                    </span>
                    <span>{money(item.price * item.qty)}</span>
                  </div>
                ))
              ) : (
                <div className="order-line">
                  <span>ROB RUN External</span>
                  <span>{money(order.usd)}</span>
                </div>
              )}
              <div className="order-line">
                <span>Currency</span>
                <span>USD</span>
              </div>
              <div className="order-line total">
                <span>Total</span>
                <strong>{money(order.usd)}</strong>
              </div>
              <div className="order-line">
                <span>Pay with</span>
                <span>{paid ? "Paid" : `${order.ltc} LTC`}</span>
              </div>

              {paid ? (
                <a
                  className="btn full"
                  href={DOWNLOAD_URL}
                  download={DOWNLOAD_FILENAME}
                  rel="noopener noreferrer"
                >
                  Download now
                  <Icon name="arrow-right" />
                </a>
              ) : (
                <Link className="btn secondary full" href="/cart">
                  <Icon name="cart" /> Back to cart
                </Link>
              )}
            </div>
          </aside>
        </div>
      ) : null}
    </div>
  );
}
