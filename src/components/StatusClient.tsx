"use client";

import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Icon } from "./Icon";
import { statusProducts, statusUpdates, type StatusProduct } from "@/data/status";

type TabName = "status" | "updates";
type TipTone = "" | "tone-st-undetected" | "tone-st-testing" | "tone-st-maintenance" | "tone-st-down";

type TipState = {
  day: string;
  label: string;
  note: string;
  tone: TipTone;
  left: number;
  top: number;
  visible: boolean;
};

const UPDATES_SEEN_KEY = "statusUpdatesSeen";
const DAY = 86400;

function CalendarIcon() {
  return (
    <svg className="icon" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </svg>
  );
}

function ClockPillIcon() {
  return (
    <svg className="icon" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 6v6l4 2" />
    </svg>
  );
}

export default function StatusClient() {
  const [tab, setTab] = useState<TabName>("status");
  const [freshCount, setFreshCount] = useState(0);
  const [seenUpdates, setSeenUpdates] = useState(false);
  const [copied, setCopied] = useState(false);
  const [tip, setTip] = useState<TipState>({
    day: "",
    label: "",
    note: "",
    tone: "",
    left: 0,
    top: 0,
    visible: false,
  });

  const statusWrapRef = useRef<HTMLDivElement>(null);
  const updatesWrapRef = useRef<HTMLDivElement>(null);
  const tipRef = useRef<HTMLDivElement>(null);
  const pendingBarRef = useRef<HTMLElement | null>(null);
  const copyTimer = useRef<number | null>(null);

  // Deep link support: /status/#updates opens the Updates tab.
  useEffect(() => {
    const applyHash = () => {
      if (window.location.hash === "#updates" || window.location.hash === "#recentUpdates") {
        setTab("updates");
      }
    };
    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => window.removeEventListener("hashchange", applyHash);
  }, []);

  // "New updates" badge, persisted like the reference (localStorage timestamp).
  useEffect(() => {
    let seen = 0;
    try {
      seen = parseInt(window.localStorage.getItem(UPDATES_SEEN_KEY) || "0", 10) || 0;
    } catch {
      /* storage unavailable */
    }
    if (!seen) seen = Math.floor(Date.now() / 1000) - 7 * DAY;
    const fresh = statusUpdates.filter((u) => u.timestamp > seen).length;
    setFreshCount(fresh);
    setSeenUpdates(false);
    if (window.location.hash === "#updates" || window.location.hash === "#recentUpdates") {
      markUpdatesRead();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const markUpdatesRead = useCallback(() => {
    try {
      window.localStorage.setItem(UPDATES_SEEN_KEY, String(Math.floor(Date.now() / 1000)));
    } catch {
      /* storage unavailable */
    }
    setSeenUpdates(true);
  }, []);

  const showTab = useCallback((name: TabName) => {
    setTab(name);
    if (window.history && window.history.replaceState) {
      window.history.replaceState(
        null,
        "",
        name === "updates" ? "#updates" : window.location.pathname + window.location.search,
      );
    }
  }, []);

  const onTabClick = (name: TabName) => {
    showTab(name);
    if (name === "updates") markUpdatesRead();
  };

  const onCopy = () => {
    const value = `${window.location.origin}${window.location.pathname}#updates`;
    const done = () => {
      setCopied(true);
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
      copyTimer.current = window.setTimeout(() => setCopied(false), 1800);
    };
    const fallback = () => {
      try {
        const area = document.createElement("textarea");
        area.value = value;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        document.execCommand("copy");
        document.body.removeChild(area);
      } catch {
        /* ignore */
      }
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).then(done, () => {
        fallback();
        done();
      });
    } else {
      fallback();
      done();
    }
  };

  // --- Status bar tooltip -------------------------------------------------
  const placeTip = useCallback((bar: HTMLElement) => {
    const wrap = statusWrapRef.current;
    const el = tipRef.current;
    if (!wrap || !el) return;
    const home = wrap.getBoundingClientRect();
    const box = bar.getBoundingClientRect();
    let left = box.left - home.left + box.width / 2 - el.offsetWidth / 2;
    left = Math.max(0, Math.min(left, home.width - el.offsetWidth));
    const top = box.top - home.top - el.offsetHeight - 10;
    setTip((prev) => ({ ...prev, left, top }));
  }, []);

  const showTip = (bar: HTMLElement, product: StatusProduct, index: number) => {
    const d = product.days[index];
    const tone = `tone-st-${d.tone}` as TipTone;
    pendingBarRef.current = bar;
    setTip({
      day: d.day,
      label: d.label,
      note: d.note,
      tone,
      left: 0,
      top: 0,
      visible: true,
    });
  };

  useLayoutEffect(() => {
    if (tip.visible && pendingBarRef.current) {
      placeTip(pendingBarRef.current);
    }
  }, [tip.visible, tip.day, tip.label, tip.note, placeTip]);

  const hideTip = () => {
    pendingBarRef.current = null;
    setTip((prev) => ({ ...prev, visible: false }));
  };

  const onBarKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    const bar = e.currentTarget;
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return;
    const bars = Array.from(bar.parentElement?.querySelectorAll<HTMLElement>("[data-bar-label]") || []);
    const idx = bars.indexOf(bar);
    const step = e.key === "ArrowRight" ? 1 : -1;
    const next = e.key === "Home" ? bars[0] : e.key === "End" ? bars[bars.length - 1] : bars[idx + step];
    if (!next) return;
    e.preventDefault();
    bar.tabIndex = -1;
    next.tabIndex = 0;
    next.focus();
  };

  return (
    <>
      <section className="theme-status-head">
        <div className="wrap">
          <div className="page-heading center-heading">
            <div className="eyebrow">Stay in the loop</div>
            <div className="theme-status-title">
              <span className="theme-status-beat">
                <svg viewBox="0 0 460 120" width="460" height="120" fill="none" aria-hidden="true">
                  <path
                    className="theme-status-beat-soft"
                    d="M0 60h150l12-9 12 9h46l16-46 18 84 15-58 11 20h180"
                  />
                  <path d="M0 60h150l12-9 12 9h46l16-46 18 84 15-58 11 20h180" />
                </svg>
              </span>
              <h1>Product status</h1>
              <span className="theme-status-beat is-end">
                <svg viewBox="0 0 460 120" width="460" height="120" fill="none" aria-hidden="true">
                  <path
                    className="theme-status-beat-soft"
                    d="M0 60h150l12-9 12 9h46l16-46 18 84 15-58 11 20h180"
                  />
                  <path d="M0 60h150l12-9 12 9h46l16-46 18 84 15-58 11 20h180" />
                </svg>
              </span>
            </div>
            <p>Check the current status of all products and browse the latest updates.</p>
          </div>
          <div className="theme-status-tabs" role="tablist" aria-label="Status and updates">
            <a
              href="#status"
              className={tab === "status" ? "is-active" : undefined}
              role="tab"
              id="status-tab-status"
              aria-controls="status"
              aria-selected={tab === "status"}
              onClick={(e) => {
                e.preventDefault();
                onTabClick("status");
              }}
            >
              <Icon name="pulse" />
              <span>Status</span>
            </a>
            <a
              href="#updates"
              className={tab === "updates" ? "is-active" : undefined}
              role="tab"
              id="status-tab-updates"
              aria-controls="updates"
              aria-selected={tab === "updates"}
              onClick={(e) => {
                e.preventDefault();
                onTabClick("updates");
              }}
            >
              <svg className="icon" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                <path d="M3 3v5h5M12 7v5l3 2" />
              </svg>
              <span>Updates</span>
              <b
                className={!seenUpdates && freshCount > 0 ? "is-new" : undefined}
                aria-label={
                  !seenUpdates && freshCount > 0 ? `${freshCount} New updates` : undefined
                }
              >
                {!seenUpdates && freshCount > 0 ? freshCount : statusUpdates.length}
              </b>
            </a>
          </div>
        </div>
      </section>

      <section
        className="theme-sec theme-status"
        id="status"
        role="tabpanel"
        aria-labelledby="status-tab-status"
        hidden={tab !== "status"}
      >
        <div className="wrap" ref={statusWrapRef}>
          <div className="theme-status-toolbar">
            <p className="theme-status-count">{statusProducts.length} products</p>
          </div>

          <div
            className={`theme-status-tip${tip.tone ? " " + tip.tone : ""}`}
            ref={tipRef}
            hidden={!tip.visible}
            style={{ left: tip.left, top: tip.top }}
          >
            <span>{tip.day}</span>
            <strong>
              <i />
              <span>{tip.label}</span>
            </strong>
            <em hidden={!tip.note}>{tip.note}</em>
          </div>

          <div className="theme-status-board">
            <div className="theme-status-row is-head" aria-hidden="true">
              <span>PRODUCT</span>
              <span>AVAILABILITY</span>
              <span>Last 30 days</span>
              <span>DETAILS</span>
            </div>

            {statusProducts.map((p) => (
              <div className="theme-status-row" key={p.slug}>
                <Link className="theme-status-product" href={`/products/${p.slug}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.image} alt={p.name} loading="lazy" width={52} height={52} />
                  <span>
                    <strong>{p.name}</strong>
                    <small>{p.category}</small>
                  </span>
                </Link>
                <span>
                  <span className={`theme-pill is-status tone-st-${p.tone}`}>
                    <Icon name="check" />
                    {p.label}
                  </span>
                </span>
                <span className="theme-status-bars" role="img" aria-label={p.label}>
                  {p.days.map((d, i) => (
                    <i
                      key={d.day}
                      className={`tone-st-${d.tone}`}
                      tabIndex={i === p.days.length - 1 ? 0 : -1}
                      data-bar-tone={`tone-st-${d.tone}`}
                      data-bar-day={d.day}
                      data-bar-label={d.label}
                      data-bar-note={d.note}
                      onMouseEnter={(e) => showTip(e.currentTarget, p, i)}
                      onMouseLeave={hideTip}
                      onFocus={(e) => showTip(e.currentTarget, p, i)}
                      onBlur={hideTip}
                      onKeyDown={onBarKeyDown}
                    />
                  ))}
                </span>
                <span className="theme-status-link">
                  <Link className="theme-status-go" href={`/products/${p.slug}`}>
                    <span>Product details</span>
                    <Icon name="arrow-right" />
                  </Link>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="theme-sec theme-status-updates"
        id="updates"
        role="tabpanel"
        aria-labelledby="status-tab-updates"
        hidden={tab !== "updates"}
      >
        <div className="wrap" ref={updatesWrapRef}>
          <div className="theme-status-toolbar">
            <p className="theme-status-count">Recent updates</p>
            <div className="theme-status-tools">
              <button
                type="button"
                className={`btn secondary${copied ? " is-copied" : ""}`}
                onClick={onCopy}
                data-copy={`#updates`}
              >
                <svg className="icon" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1.2 1.2" />
                  <path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1.2-1.2" />
                </svg>
                <span className="copy-label">{copied ? "Copied" : "Copy Link"}</span>
              </button>
            </div>
          </div>

          <div className="theme-update-list">
            {statusUpdates.map((u, i) => (
              <article
                className={`theme-update-row${!seenUpdates ? " is-new" : ""}`}
                data-update-time={u.timestamp}
                key={`${u.datetime}-${i}`}
              >
                {u.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    className="theme-update-art"
                    src={u.image}
                    alt={u.product}
                    loading="lazy"
                    width={112}
                    height={112}
                  />
                ) : (
                  <span className="theme-update-art is-plain" aria-hidden="true">
                    <Icon name="pulse" />
                  </span>
                )}
                <div className="theme-update-main">
                  <div className="theme-update-head">
                    <h3>
                      {u.slug ? <Link href={`/products/${u.slug}`}>{u.product}</Link> : u.product}
                    </h3>
                    <time className="theme-update-when" dateTime={u.datetime} title={u.datetime}>
                      <CalendarIcon />
                      {u.when}
                    </time>
                  </div>
                  <p className="theme-update-text">
                    {u.text.split("\n").map((line, li) => (
                      <span key={li}>
                        {li > 0 && <br />}
                        {line}
                      </span>
                    ))}
                  </p>
                  {u.tags.length > 0 && (
                    <div className="theme-update-tags">
                      {u.tags.map((t) => (
                        <span className="theme-pill is-status is-comp" key={t}>
                          <ClockPillIcon />
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
