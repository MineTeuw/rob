"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";
import { useCart } from "./CartProvider";

type NavEntry = { href: string; label: string; icon: string };

const primaryNav: NavEntry[] = [
  { href: "/store", label: "Store", icon: "store" },
  { href: "/status", label: "Status", icon: "pulse" },
  { href: "/reviews", label: "Reviews", icon: "reviews" },
];

const extraNav: NavEntry[] = [
  { href: "/products", label: "Products", icon: "grid" },
  { href: "/blogs", label: "Blogs", icon: "book" },
  { href: "/terms-of-service", label: "Terms", icon: "receipt" },
];

function Brand() {
  return (
    <Link className="brand" href="/" aria-label="robruncheats.xyz">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/logo.png" alt="robruncheats.xyz Logo" width={34} height={34} />
      <span>
        robruncheats<span className="t-gradient">.xyz</span>
      </span>
    </Link>
  );
}

export default function Header() {
  const pathname = usePathname();
  const { count, ready, toast, dismissToast } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [overflow, setOverflow] = useState<NavEntry[]>([]);
  const [hiddenHrefs, setHiddenHrefs] = useState<string[]>([]);
  const navRef = useRef<HTMLElement>(null);
  const moreRef = useRef<HTMLDivElement>(null);

  const isActive = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(href + "/"));

  // Collapse nav items that do not fit into the "More" dropdown.
  const fitNav = useCallback(() => {
    const nav = navRef.current;
    if (!nav) return;
    setHiddenHrefs([]);
    setOverflow([]);
    setMoreOpen(false);
    if (window.matchMedia("(max-width: 979px)").matches) return;
    // Measure with all entries visible on the next frame.
    requestAnimationFrame(() => {
      if (nav.scrollWidth <= nav.clientWidth + 1) return;
      const extra: NavEntry[] = [];
      const hidden: string[] = [];
      for (let i = primaryNav.length - 1; i >= 0; i--) {
        if (nav.scrollWidth <= nav.clientWidth + 1) break;
        extra.unshift(primaryNav[i]);
        hidden.push(primaryNav[i].href);
        setHiddenHrefs([...hidden]);
      }
      setOverflow(extra);
    });
  }, []);

  useEffect(() => {
    fitNav();
    // Re-measure once the web fonts are ready, since text width can change.
    document.fonts?.ready.then(fitNav).catch(() => {});
    let timer = 0;
    const onResize = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(fitNav, 120);
    };
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      window.clearTimeout(timer);
    };
  }, [fitNav]);

  useEffect(() => {
    setMenuOpen(false);
    setMoreOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMoreOpen(false);
        setMenuOpen(false);
      }
    };
    document.addEventListener("click", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div id="theme-header" className="theme-header">
      <header className="theme-header-bar">
        <div className="wrap nav">
          <div className="theme-brand-group">
            <Brand />
            <span className="online-pill" title="People on the site right now">
              <i />
              <span data-online-count>447</span> Online
            </span>
          </div>

          <nav
            className={`navlinks${menuOpen ? " open" : ""}`}
            id="navlinks"
            aria-label="Open navigation"
            ref={navRef}
          >
            {primaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={isActive(item.href) ? "active" : undefined}
                hidden={hiddenHrefs.includes(item.href)}
                onClick={() => setMenuOpen(false)}
              >
                <span className="theme-nav-icon">
                  <Icon name={item.icon} />
                </span>
                {item.label}
              </Link>
            ))}

            <div
              className="theme-nav-menu theme-nav-more"
              data-nav-more
              hidden={overflow.length === 0}
              ref={moreRef}
            >
              <a
                href="#"
                className={`theme-nav-trigger${moreOpen ? " active" : ""}`}
                role="button"
                aria-haspopup="true"
                aria-expanded={moreOpen}
                onClick={(e) => {
                  e.preventDefault();
                  setMoreOpen((v) => !v);
                }}
              >
                <span className="theme-nav-icon">
                  <Icon name="menu" />
                </span>
                More
                <span className="theme-nav-caret" aria-hidden="true">
                  <Icon name="chevron-right" />
                </span>
              </a>
              <div className="theme-nav-dropdown" hidden={!moreOpen}>
                {overflow.map((item) => (
                  <Link
                    key={item.href}
                    className="theme-nav-sub"
                    href={item.href}
                    onClick={() => setMoreOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
                {overflow.length === 0 &&
                  extraNav.map((item) => (
                    <Link
                      key={item.href}
                      className="theme-nav-sub"
                      href={item.href}
                      onClick={() => setMoreOpen(false)}
                    >
                      {item.label}
                    </Link>
                  ))}
              </div>
            </div>

            <Link className="mobile-only" href="/products" onClick={() => setMenuOpen(false)}>
              Products
            </Link>
            <Link className="mobile-only" href="/blogs" onClick={() => setMenuOpen(false)}>
              Blogs
            </Link>
          </nav>

          <div className="nav-actions">
            <Link
              className="icon-btn"
              href="/cart"
              aria-label="Shopping cart"
              hidden={!ready || count === 0}
            >
              <Icon name="cart" />
              <span className="cart-count">{count}</span>
            </Link>

            <Link className="btn small" href="/products">
              Get access <Icon name="arrow-up-right" />
            </Link>

            <button
              type="button"
              className="icon-btn mobile-toggle"
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              aria-controls="navlinks"
              onClick={() => setMenuOpen((v) => !v)}
            >
              <Icon name={menuOpen ? "close" : "menu"} />
            </button>
          </div>
        </div>
      </header>

      {toast && (
        <div className="cart-toast" role="status">
          <Icon name="check" />
          <span>{toast}</span>
          <button type="button" aria-label="Dismiss" onClick={dismissToast}>
            <Icon name="close" size={16} />
          </button>
        </div>
      )}
    </div>
  );
}
