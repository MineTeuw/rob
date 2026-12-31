"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { blogCards, blogMonths, type BlogCard } from "@/data/blogs";

const NEW_BADGE_DAYS = 14;

function slug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

type SortedCard = BlogCard & { order: number; ts: number; game: string; dated: boolean };

/** Sort newest first; guides without a date sit with the guide above them. */
function buildCards(): { cards: SortedCard[]; newest: number } {
  const parsed: SortedCard[] = blogCards.map((card, i) => {
    const d = card.date ? new Date(card.date + "T00:00:00") : null;
    const dated = !!d && !isNaN(d.getTime());
    return { ...card, order: i, ts: dated && d ? d.getTime() : 0, game: card.tag || "Other", dated };
  });

  // Assign undated cards the date of the next dated card below them.
  let below = 0;
  for (let i = parsed.length - 1; i >= 0; i--) {
    if (parsed[i].dated) below = parsed[i].ts;
    else parsed[i].ts = below;
  }

  const cards = [...parsed].sort((a, b) => b.ts - a.ts || a.order - b.order);
  let newest = 0;
  cards.forEach((c) => {
    if (c.dated && c.ts > newest) newest = c.ts;
  });
  return { cards, newest };
}

export default function BlogHub() {
  const { cards, newest } = useMemo(buildCards, []);
  const total = cards.length;

  const games = useMemo(() => {
    const counts: Record<string, number> = {};
    cards.forEach((c) => {
      counts[c.game] = (counts[c.game] || 0) + 1;
    });
    return Object.keys(counts)
      .sort()
      .map((name) => ({ key: slug(name), name, count: counts[name] }));
  }, [cards]);

  const [active, setActive] = useState("all");
  const [query, setQuery] = useState("");
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const fromHash = () => {
      const key = slug(window.location.hash.replace("#", ""));
      const valid = games.some((g) => g.key === key);
      setActive(valid ? key : "all");
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [games]);

  const setGame = (key: string, updateUrl: boolean) => {
    const valid = games.some((g) => g.key === key);
    const next = valid ? key : "all";
    setActive(next);
    if (updateUrl && window.history && window.history.replaceState) {
      window.history.replaceState(
        null,
        "",
        next === "all" ? window.location.pathname + window.location.search : "#" + next,
      );
    }
  };

  const terms = query.toLowerCase().split(" ").filter(Boolean);
  const matches = (c: SortedCard) => {
    const gameOk = active === "all" || slug(c.game) === active;
    if (!gameOk) return false;
    if (terms.length === 0) return true;
    const text = `${c.tag} ${c.title} ${c.desc} ${c.dateLabel} ${c.read}`.toLowerCase();
    return terms.every((t) => text.indexOf(t) !== -1);
  };
  const shown = cards.filter(matches).length;

  const updatedLabel = useMemo(() => {
    if (!newest) return "";
    const d = new Date(newest);
    return "Updated " + d.getDate() + " " + blogMonths[d.getMonth()] + " " + d.getFullYear();
  }, [newest]);

  const isNew = (c: SortedCard) =>
    now !== null && c.dated && now - c.ts >= 0 && now - c.ts < NEW_BADGE_DAYS * 864e5;

  return (
    <article className="dc-blog-hub" id="dcBlogHub">
      <header className="dc-blog-hub__hero">
        <div className="dc-blog-hub__badge">
          <span className="dc-blog-hub__dot" />
          <span data-hub-count>{total + (total === 1 ? " guide" : " guides")}</span>
          <span className="dc-blog-hub__sep" />
          <span data-hub-updated>{updatedLabel}</span>
        </div>

        <h1>
          RobRunCheats <em>Blogs &amp; Guides</em>
        </h1>

        <p className="dc-blog-hub__lede">
          Setup help, feature explainers and quick fixes for every ROB RUN feature.
        </p>
      </header>

      <div className="dc-blog-hub__head">
        <div>
          <span className="dc-blog-hub__kicker">The library</span>
          <h2>
            Every guide. <span>One place.</span>
          </h2>
        </div>

        <input
          className="dc-blog-hub__search"
          type="search"
          placeholder="Search guides, e.g. ESP, recoil, EAC"
          aria-label="Search guides"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="dc-blog-hub__chips" role="group" aria-label="Filter guides by game">
        <button
          type="button"
          className="dc-blog-hub__chip"
          data-game="all"
          aria-pressed={active === "all"}
          onClick={() => setGame("all", true)}
        >
          All guides <span>{total}</span>
        </button>
        {games.map((g) => (
          <button
            key={g.key}
            type="button"
            className="dc-blog-hub__chip"
            data-game={g.key}
            aria-pressed={active === g.key}
            onClick={() => setGame(g.key, true)}
          >
            {g.name} <span>{g.count}</span>
          </button>
        ))}
      </div>

      <p className="dc-blog-hub__result" aria-live="polite">
        {shown === total ? "" : `Showing ${shown} of ${total} guides`}
      </p>

      <div className="dc-blog-hub__grid">
        {cards.map((c) => {
          const visible = matches(c);
          return (
            <a
              key={c.href}
              className={`dc-blog-hub__card${isNew(c) ? " is-new" : ""}`}
              href={c.href}
              target="_blank"
              rel="noopener"
              hidden={!visible}
            >
              <span className="dc-blog-hub__tag">{c.tag}</span>
              <h3>{c.title}</h3>
              <p>{c.desc}</p>
              <span className="dc-blog-hub__date">
                {c.date ? (
                  <>
                    <time dateTime={c.date}>{c.dateLabel}</time> · {c.read}
                  </>
                ) : (
                  c.read
                )}
              </span>
            </a>
          );
        })}
      </div>

      <div className="dc-blog-hub__empty" hidden={shown !== 0}>
        <p>No guides match that search.</p>
        <button
          className="dc-blog-hub__button"
          type="button"
          onClick={() => {
            setQuery("");
            setGame("all", true);
          }}
        >
          Show all guides
        </button>
      </div>

      <section className="dc-blog-hub__cta">
        <span className="dc-blog-hub__cta-kicker">Ready to drop in?</span>

        <h2>Put the guides to work.</h2>

        <p>Choose your plan, check the live status and get your key delivered automatically.</p>

        <div className="dc-blog-hub__actions">
          <Link className="dc-blog-hub__button" href="/products">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m13 2-9 12h7l-1 8 10-13h-8z" />
            </svg>
            Browse products
          </Link>

          <Link className="dc-blog-hub__button dc-blog-hub__button--ghost" href="/status">
            Check live status
          </Link>
        </div>

        <ul className="dc-blog-hub__facts">
          <li>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m13 2-9 12h7l-1 8 10-13h-8z" />
            </svg>
            Instant delivery
          </li>
          <li>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M2 12h5l3-8 4 16 3-8h5" />
            </svg>
            Live status
          </li>
        </ul>
      </section>
    </article>
  );
}
