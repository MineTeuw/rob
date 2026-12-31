"use client";

import Link from "next/link";
import { Icon } from "@/components/Icon";
import { useCart } from "@/components/CartProvider";

function money(value: number): string {
  return "$" + value.toFixed(2);
}

export default function CartView() {
  const { items, count, subtotal, ready, setQty, removeItem } = useCart();

  const empty = items.length === 0;

  return (
    <div className="wrap cart-page">
      <div className="page-heading">
        <div className="eyebrow">Your next session</div>
        <h1>Make it yours.</h1>
        <p>
          {empty
            ? "Your collection is taking shape."
            : "Review your items below, then pay with Litecoin at checkout."}
        </p>
      </div>

      {!ready ? (
        <div className="cart-layout" aria-busy="true">
          <div>
            <div className="empty-state">
              <h3>Loading your cart…</h3>
              <p>Checking for items saved in this browser.</p>
            </div>
          </div>
          <aside />
        </div>
      ) : (
        <div className="cart-layout">
          <div>
            {empty ? (
              <div className="empty-state">
                <Icon name="cart" />
                <h3>A little room for something good.</h3>
                <p>Your cart is empty. Find your fit in the collection.</p>
                <Link className="btn" href="/products">
                  Explore the store
                  <Icon name="arrow-right" />
                </Link>
              </div>
            ) : (
              <>
                <div className="panel">
                  {items.map((item) => (
                    <div className="cart-row" key={item.key}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={item.image} alt={item.title} width={110} height={85} />
                      <div>
                        <h3>
                          <Link href={`/products/${item.slug}`}>{item.title}</Link>
                        </h3>
                        <p>
                          {item.label} &middot; {money(item.price)} each
                        </p>
                        <div className="cart-qty">
                          <button
                            type="button"
                            className="qty-btn"
                            aria-label={`Decrease quantity of ${item.title} ${item.label}`}
                            onClick={() => setQty(item.key, item.qty - 1)}
                            disabled={item.qty <= 1}
                          >
                            <Icon name="minus" size={14} />
                          </button>
                          <input
                            type="number"
                            min={1}
                            max={99}
                            step={1}
                            inputMode="numeric"
                            value={item.qty}
                            aria-label={`Quantity of ${item.title} ${item.label}`}
                            onChange={(e) => setQty(item.key, Number(e.target.value))}
                          />
                          <button
                            type="button"
                            className="qty-btn"
                            aria-label={`Increase quantity of ${item.title} ${item.label}`}
                            onClick={() => setQty(item.key, item.qty + 1)}
                            disabled={item.qty >= 99}
                          >
                            <Icon name="plus" size={14} />
                          </button>
                        </div>
                      </div>
                      <strong>{money(item.price * item.qty)}</strong>
                      <button
                        type="button"
                        className="icon-btn"
                        aria-label={`Remove ${item.title} ${item.label} from cart`}
                        title="Remove"
                        onClick={() => removeItem(item.key)}
                      >
                        <Icon name="close" />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="theme-account-help-actions" style={{ marginTop: 20 }}>
                  <Link className="btn secondary" href="/products">
                    <Icon name="cart" /> Continue shopping
                  </Link>
                  <Link className="btn secondary" href="/status">
                    <Icon name="pulse" /> Check live status
                  </Link>
                </div>
              </>
            )}
          </div>

          <aside>
            <div className="panel order-summary">
              <h3>Order Summary</h3>
              <div className="order-line">
                <span>
                  Products ({count})
                </span>
                <span>{money(subtotal)}</span>
              </div>
              <div className="order-line">
                <span>Currency</span>
                <span>USD</span>
              </div>
              <div className="order-line total">
                <span>Subtotal</span>
                <strong>{money(subtotal)}</strong>
              </div>

              {empty ? (
                <button className="btn full" type="button" disabled>
                  Review Order
                  <Icon name="arrow-right" />
                </button>
              ) : (
                <Link className="btn full" href="/checkout" aria-describedby="checkout-notice">
                  Review Order
                  <Icon name="arrow-right" />
                </Link>
              )}

              <p className="preview-note" id="checkout-notice" role="note">
                {empty
                  ? "Prices from the current catalog. Taxes and any renewal terms are confirmed at checkout."
                  : "You pay in Litecoin (LTC) at checkout. The LTC amount is converted from USD at the current rate."}
              </p>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
