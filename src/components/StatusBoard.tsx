"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "./Icon";
import { productMeta, productOrder, statusLabel } from "@/lib/products";

/** "Know before you play." tile with the "Available only" switch. */
export default function StatusBoard() {
  const [availableOnly, setAvailableOnly] = useState(false);

  return (
    <article className="theme-tile theme-board">
      <div className="theme-tile-top">
        <span className="theme-board-title">
          <i className="theme-tile-icon">
            <Icon name="pulse" />
          </i>
          <strong>Know before you play.</strong>
        </span>
        <label className="theme-switch">
          <input
            type="checkbox"
            checked={availableOnly}
            onChange={(e) => setAvailableOnly(e.target.checked)}
            aria-label="Available only"
          />
          <span className="theme-switch-track" />
          <span>Available only</span>
        </label>
      </div>
      <p>See the current status of every product before launching.</p>
      <ul className="theme-board-list">
        {productOrder.map((slug) => {
          const meta = productMeta[slug];
          const available = meta.status === "undetected" || meta.status === "testing";
          return (
            <li
              key={slug}
              className={`tone-st-${meta.status}`}
              hidden={availableOnly && !available}
            >
              <Link href={`/products/${slug}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/images/products/${slug}.jpg`}
                  alt={meta.title}
                  loading="lazy"
                  width={52}
                  height={52}
                />
                <span>{meta.title}</span>
              </Link>
              <span className="theme-board-status">
                <i />
                {statusLabel(meta.status)}
              </span>
            </li>
          );
        })}
      </ul>
      <Link className="btn theme-board-btn" href="/status">
        <span className="theme-board-btn-icon">
          <Icon name="pulse" />
        </span>
        Check status
        <Icon name="arrow-right" />
      </Link>
    </article>
  );
}
