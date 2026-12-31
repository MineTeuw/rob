import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import ProductFilter from "@/components/products/ProductFilter";
import "./products.css";

export const metadata: Metadata = {
  title: "Products",
  description:
    "RobRunCheats products show their current status before you buy, so you know the cheat is ready to use.",
};

export default function ProductsPage() {
  return (
    <>
      <main id="main">
        <div id="ipsLayout_mainArea">
          <section className="theme-store-head">
            <div className="wrap">
              <div className="page-heading center-heading">
                <div className="eyebrow">Made for your next session</div>
                <h1>All products</h1>
                <p>Every product shows its current status before you buy.</p>
              </div>
            </div>
          </section>

          <section className="theme-sec theme-store">
            <div className="wrap">
              <ProductFilter />
            </div>
          </section>

          <section className="theme-sec theme-why">
            <div className="wrap">
              <div className="section-head">
                <div>
                  <div className="eyebrow">Why RobRunCheats</div>
                  <h2>
                    Everything you need, <span>all in one place.</span>
                  </h2>
                </div>
                <Link className="text-link" href="/status">
                  Check Status <Icon name="arrow-up-right" />
                </Link>
              </div>
              <div className="theme-why-grid">
                <article className="theme-tile theme-why-tile">
                  <span className="theme-tile-icon">
                    <Icon name="bolt" />
                  </span>
                  <h3>Instant delivery</h3>
                  <p>Your purchase is delivered automatically as soon as payment clears.</p>
                  <span className="theme-why-meta geist-mono">24/7 Ready in seconds</span>
                </article>
                <article className="theme-tile theme-why-tile">
                  <span className="theme-tile-icon">
                    <Icon name="pulse" />
                  </span>
                  <h3>Live status</h3>
                  <p>Check product availability, maintenance, and development status anytime.</p>
                  <Link className="theme-why-meta" href="/status">
                    View status → <Icon name="arrow-right" />
                  </Link>
                </article>
                <article className="theme-tile theme-why-tile">
                  <span className="theme-tile-icon">
                    <Icon name="key" />
                  </span>
                  <h3>Your library</h3>
                  <p>Keep your keys, downloads, and setup files in one place.</p>
                  <span className="theme-why-meta geist-mono">Everything stays with you</span>
                </article>
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
