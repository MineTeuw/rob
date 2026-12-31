import Link from "next/link";
import { Icon } from "./Icon";
import { siteReviewSummary } from "@/data/siteReviews";

const payments = [{ src: "/images/payments/litecoin.svg", alt: "Litecoin" }];

import BackToTopClient from "./BackToTopClient";

export default function Footer() {
  return (
    <footer className="theme-foot">
      <div className="theme-foot-glow" aria-hidden="true" />
      <span className="theme-foot-wm" aria-hidden="true">
        robruncheats.top
      </span>
      <div className="wrap theme-foot-body">
        <div className="theme-foot-top">
          <div className="theme-foot-brand">
            <Link className="brand" href="/" aria-label="robruncheats.top">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/logo.png" alt="robruncheats.top Logo" width={34} height={34} />
              <span>
                robruncheats<span className="t-gradient">.top</span>
              </span>
            </Link>
            <p>
              RobRunCheats provides a premium ROB RUN external cheat with a focus on
              reliable features, fast updates, and instant delivery.
              Explore our ROB RUN product and check live status.
            </p>
            <ul className="theme-foot-trust">
              <li>
                <Icon name="check" />
                <span>#1 Trusted Cheats</span>
              </li>
              <li>
                <Icon name="check" />
                <span>Instant Delivery</span>
              </li>
              <li>
                <Icon name="check" />
                <span>Litecoin payments</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="theme-foot-grid" style={{ ["--foot-cols" as string]: 3 }}>
          <nav className="theme-foot-col" aria-label="Supported Games">
            <p>Supported Games</p>
            <ul>
              <li>
                <Link href="/products/rob-run-external-cheat">Rob Run Cheats</Link>
              </li>
            </ul>
          </nav>
          <nav className="theme-foot-col" aria-label="Resources">
            <p>Resources</p>
            <ul>
              <li>
                <Link href="/reviews">Reviews</Link>
              </li>
              <li>
                <Link href="/status">Status</Link>
              </li>
            </ul>
          </nav>
          <nav className="theme-foot-col" aria-label="Community &amp; Information">
            <p>Community &amp; Information</p>
            <ul>
              <li>
                <Link href="/blogs">Blogs</Link>
              </li>
              <li>
                <Link href="/terms-of-service">Terms</Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="theme-foot-line" aria-hidden="true" />

        <div className="theme-foot-pay">
          <p>Accepted payment method</p>
          <div className="theme-foot-pay-list">
            {payments.map((p) => (
              <span className="ltc-chip" key={p.alt}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.src}
                  alt={p.alt}
                  title={p.alt}
                  width={34}
                  height={34}
                  loading="lazy"
                  decoding="async"
                />
                <span>
                  <b>Litecoin</b>
                  <small>LTC</small>
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="theme-foot-bar">
        <div className="wrap theme-foot-bottom">
          <div className="theme-foot-left">
            <Link className="theme-foot-status" href="/status">
              <i />
              All systems operational
            </Link>
            <span>© 2026 robruncheats.top</span>
            <Link className="theme-foot-rating" href="/reviews">
              <Icon name="star" /> {siteReviewSummary.average} &middot; {siteReviewSummary.total} verified reviews
            </Link>
          </div>
          <div className="theme-foot-pills">
            <span className="theme-foot-pill is-static">
              <Icon name="lock" /> SSL secured
            </span>
            <BackToTopClient />
          </div>
        </div>
      </div>
    </footer>
  );
}
