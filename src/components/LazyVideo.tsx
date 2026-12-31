"use client";

import { useEffect, useRef } from "react";

/** Background video that mounts its source when it nears the viewport (CTA band). */
export default function LazyVideo({
  src,
  poster,
  className = "theme-cta-art",
}: {
  src: string;
  poster: string;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const vid = ref.current;
    if (!vid) return;
    const mount = () => {
      if (!vid.src) {
        vid.src = src;
        const p = vid.play();
        if (p && p.catch) p.catch(() => {});
      }
    };
    if (!("IntersectionObserver" in window)) {
      mount();
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            observer.unobserve(entry.target);
            mount();
          }
        });
      },
      { rootMargin: "600px 0px" },
    );
    observer.observe(vid);
    return () => observer.disconnect();
  }, [src]);

  return (
    <video
      ref={ref}
      className={className}
      muted
      loop
      playsInline
      preload="none"
      poster={poster}
      aria-hidden="true"
      disablePictureInPicture
    />
  );
}
