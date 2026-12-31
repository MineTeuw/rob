"use client";

import { Icon } from "./Icon";

export default function BackToTopClient() {
  return (
    <button
      type="button"
      className="theme-foot-pill"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      Back to top <Icon name="chevron-right" className="icon up" />
    </button>
  );
}
