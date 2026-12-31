"use client";

import { useEffect, useRef } from "react";

/**
 * Animated dot-matrix backdrop at the bottom of the hero.
 * Draws a blue-tinted dot grid that slowly flickers, like the reference theme.
 */
export default function FlickerGrid() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const W = canvas.width;
    const H = canvas.height;
    const step = 30;
    const cols = Math.ceil(W / step);
    const rows = Math.ceil(H / step);
    let raf = 0;
    let flickerTimer = 0;
    let visible = true;
    let last = 0;

    const drawBase = () => {
      ctx.clearRect(0, 0, W, H);
      for (let r = 0; r < rows; r++) {
        const y = r * step;
        const fade = Math.pow(r / rows, 1.6);
        for (let c = 0; c < cols; c++) {
          const x = c * step;
          const noise = Math.random();
          const alpha = Math.max(0, fade * (0.08 + noise * 0.5));
          const blue = noise > 0.7;
          ctx.fillStyle = blue
            ? `rgb(112, 169, 255, ${alpha})`
            : `rgba(200, 198, 225, ${alpha * 0.55})`;
          const size = noise > 0.94 ? 4 : 2;
          ctx.fillRect(x, y, size, size);
        }
      }
    };

    drawBase();

    const scheduleFlicker = () => {
      window.clearTimeout(flickerTimer);
      if (reduce || !visible) return;
      flickerTimer = window.setTimeout(() => {
        // Re-randomise a sparse set of dots.
        const count = 140;
        for (let i = 0; i < count; i++) {
          const c = Math.floor(Math.random() * cols);
          const r = Math.floor(Math.random() * rows);
          const y = r * step;
          const fade = Math.pow(r / rows, 1.6);
          const bright = Math.random();
          ctx.fillStyle = `rgba(0,0,0,${0.25 * fade})`;
          ctx.fillRect(c * step, y, 5, 5);
          if (bright > 0.4) {
            ctx.fillStyle = `rgb(130, 173, 255, ${fade * bright * 0.9})`;
            ctx.fillRect(c * step, y, bright > 0.9 ? 4 : 2, bright > 0.9 ? 4 : 2);
          }
        }
        scheduleFlicker();
      }, 60 + Math.random() * 140);
    };
    scheduleFlicker();

    const onVis = () => {
      visible = !document.hidden;
      if (!visible) {
        window.clearTimeout(flickerTimer);
        cancelAnimationFrame(raf);
      } else {
        scheduleFlicker();
      }
    };
    document.addEventListener("visibilitychange", onVis);

    let observer: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          visible = entries[entries.length - 1].isIntersecting && !document.hidden;
          if (visible) scheduleFlicker();
          else window.clearTimeout(flickerTimer);
        },
        { threshold: 0 },
      );
      observer.observe(canvas);
    }

    last = performance.now();
    return () => {
      window.clearTimeout(flickerTimer);
      cancelAnimationFrame(raf);
      observer?.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      void last;
    };
  }, []);

  return (
    <div id="FlickerGrid" className="theme-flicker-grid">
      <canvas ref={ref} id="FlickerCanvas" width={5000} height={850} aria-hidden="true" />
    </div>
  );
}
