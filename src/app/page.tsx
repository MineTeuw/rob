import Link from "next/link";
import { Icon, Stars } from "@/components/Icon";
import FlickerGrid from "@/components/FlickerGrid";
import PicksCarousel from "@/components/PicksCarousel";
import Voices from "@/components/Voices";
import LazyVideo from "@/components/LazyVideo";
import StatusBoard from "@/components/StatusBoard";
import { avatarDataUri } from "@/data/reviews";

export default function HomePage() {
  return (
    <>
      <section className="theme-hero" id="theme-hero">
        <div className="theme-header-backdrop" aria-hidden="true">
          <div className="theme-glow theme-glow-left" />
          <div className="theme-glow theme-glow-right" />
          <FlickerGrid />
        </div>

        <div className="wrap">
          <div className="theme-hero-intro">
            <div className="theme-hero-badge">
              <div className="sys">
                <span /> Trusted by Thousands
              </div>
              <hr />
              <span>Instant Delivery</span>
            </div>
            <h1 className="theme-hero-title">
              Premium Cheats
              <br /> Built to <span className="t-gradient">Dominate.</span>
            </h1>
            <p className="theme-hero-text">
              Get instant access to premium products trusted by thousands, backed by frequent
              updates and reliable service.
            </p>
            <div className="theme-hero-actions">
              <Link href="/products" className="btn theme-board-btn theme-hero-cta">
                <span className="theme-board-btn-icon">
                  <Icon name="grid" />
                </span>
                Browse Products
                <Icon name="arrow-right" />
              </Link>

              <Link className="theme-hero-proof" href="/reviews">
                <span className="theme-hero-proof-faces" aria-hidden="true">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={avatarDataUri("U", "#6283c4")} alt="" width={34} height={34} loading="lazy" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={avatarDataUri("G", "#626fc4")} alt="" width={34} height={34} loading="lazy" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={avatarDataUri("U", "#6bc462")} alt="" width={34} height={34} loading="lazy" />
                </span>
                <span className="theme-hero-proof-copy">
                  <span className="theme-hero-proof-top">
                    <Stars count={5} label="4.8/5" />
                    <b>4.8</b>
                  </span>
                  <small>from 343 verified reviews</small>
                </span>
              </Link>
            </div>
          </div>

          <div className="theme-hero-video" data-hero-video>
            <div className="theme-hero-video-glow" aria-hidden="true" />
            <div className="theme-hero-video-frame">
              <div
                className="theme-hero-video-stage is-playing"
                data-hero-stage
                data-label="Product video"
              >
                <video
                  src="/videos/hero.mp4"
                  muted
                  autoPlay
                  loop
                  playsInline
                  preload="auto"
                  aria-label="Product video"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <main id="main">
        <div id="ipsLayout_mainArea">
          <section className="theme-stats-band">
            <div className="wrap theme-stats">
              <div className="theme-stats-row">
                <div className="number">
                  99.98<span>%</span>
                </div>
                <div className="type">Uptime, Last 90 Days</div>
              </div>
              <div className="theme-stats-row">
                <div className="number">
                  24/<span>7</span>
                </div>
                <div className="type">Automatic Delivery</div>
              </div>
              <div className="theme-stats-row">
                <div className="number">
                  74k<span>+</span>
                </div>
                <div className="type">Happy Customers</div>
              </div>
              <div className="theme-stats-row">
                <div className="number">
                  4.8<span>/5</span>
                </div>
                <div className="type">From 343+ Reviews</div>
              </div>
            </div>
          </section>

          <PicksCarousel />

          <div className="theme-games" role="group" aria-label="Games we cover">
            <div className="wrap">
              <ul className="theme-games-list">
                <li>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/images/games/robrun.png" alt="ROB RUN External" loading="lazy" />
                </li>
              </ul>
            </div>
          </div>

          <section className="theme-sec theme-details">
            <div className="wrap">
              <div className="section-head">
                <div>
                  <div className="eyebrow">EVERYTHING, SIMPLIFIED</div>
                  <h2>
                    Fast access.
                    <br />
                    <span>Everything in one place.</span>
                  </h2>
                </div>
                <p className="theme-sec-lead">
                  From your first key to your next renewal.
                  <br />
                  Everything you need, right where it belongs.
                </p>
              </div>

              <div className="theme-details-grid">
                <article className="theme-tile theme-loadout">
                  <div className="theme-tile-top">
                    <span className="theme-tile-eyebrow">Always within reach</span>
                    <span className="theme-tile-icon">
                      <Icon name="key" />
                    </span>
                  </div>
                  <h3>
                    Everything you purchased.
                    <br /> All in one place.
                  </h3>
                  <p>
                    Your keys, downloads, setup guides, and invoices stay organized and ready
                    whenever you need them.
                  </p>
                  <Link className="btn theme-loadout-btn" href="/products">
                    Browse Products <Icon name="arrow-right" />
                  </Link>
                  <div className="theme-mock" aria-hidden="true">
                    <div className="theme-mock-bar">
                      <span>
                        <Icon name="link" /> Your purchases
                      </span>
                      <Icon name="user" />
                    </div>
                    <div className="theme-mock-body">
                      <span className="theme-tile-eyebrow">Your library</span>
                      <strong>Pick up where you left off.</strong>
                      <div className="theme-mock-item">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src="/images/products/rob-run-external.jpg"
                          alt="ROB RUN External"
                          loading="lazy"
                          width={96}
                          height={96}
                        />
                        <div>
                          <b>ROB RUN External</b>
                          <small>License &amp; downloads</small>
                        </div>
                        <span className="theme-tile-icon">
                          <Icon name="key" />
                        </span>
                      </div>
                      <div className="theme-mock-key">
                        <span className="theme-tile-eyebrow">License Key</span>
                        <div>
                          <span className="geist-mono">•••• — •••• — ••••</span>
                          <Icon name="lock" />
                        </div>
                      </div>
                      <div className="theme-mock-actions">
                        <span>
                          <Icon name="download" /> Downloads
                        </span>
                        <span>
                          <Icon name="book" /> Setup guide
                        </span>
                        <span>
                          <Icon name="receipt" /> Invoices
                        </span>
                      </div>
                      <div className="theme-mock-foot">
                        <span>
                          <Icon name="shield" /> Your account. Your access.
                        </span>
                        <span>Account preview</span>
                      </div>
                    </div>
                  </div>
                </article>

                <div className="theme-details-side">
                  <article className="theme-tile theme-speed">
                    <div className="theme-tile-top">
                      <span className="theme-tile-eyebrow has-icon">
                        <i>
                          <Icon name="bolt" />
                        </i>{" "}
                        Automatic Delivery
                      </span>
                    </div>
                    <div className="theme-speed-body">
                      <div>
                        <div className="theme-speed-number">
                          &lt;20<small>sec</small>
                        </div>
                        <strong>Less waiting. More playing.</strong>
                        <p>Your purchase is delivered automatically after payment clears.</p>
                      </div>
                      <span className="theme-speed-orb" aria-hidden="true">
                        <i />
                        <Icon name="bolt" />
                      </span>
                    </div>
                    <div className="theme-speed-line">
                      <span>
                        <Icon name="check" /> Payment cleared
                      </span>
                      <i />
                      <span>
                        <Icon name="key" /> Key delivered
                      </span>
                    </div>
                  </article>

                  <StatusBoard />
                </div>

                </div>
              </div>
          </section>

          <Voices />

          <section className="theme-cta">
            <LazyVideo src="/videos/footer.mp4" poster="/images/products/rob-run-external.jpg" />
            <div className="theme-cta-shade" aria-hidden="true" />
            <div className="wrap theme-cta-inner">
              <span className="theme-cta-chip">
                <span className="theme-pill is-status tone-st-undetected">
                  <Icon name="check" />
                  Undetected
                </span>
                <em>Ready to drop in?</em>
              </span>
              <h2>Get ROB RUN External today.</h2>
              <p>
                Choose your plan and start cheating in minutes. <b>From $4.99.</b>
              </p>
              <div className="actions">
                <Link className="btn theme-cta-btn" href="/products/rob-run-external-cheat">
                  <Icon name="bolt" /> Purchase now
                </Link>
                <Link className="btn secondary" href="/products">
                  All products
                </Link>
              </div>
              <ul className="theme-cta-facts">
                <li>
                  <Icon name="bolt" /> Instant delivery
                </li>
                <li>
                  <Icon name="pulse" /> Live status
                </li>
              </ul>
            </div>
          </section>

        </div>
      </main>
    </>
  );
}
