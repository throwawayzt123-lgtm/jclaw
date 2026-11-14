"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Wraps a photo/plate and drifts it a few pixels against normal scroll,
 * giving it a subtle sense of depth. Off for touch devices and reduced motion.
 */
export default function Parallax({
  children,
  strength = 24,
  className = "",
}: {
  children: ReactNode;
  /** Max drift in px at the edges of the viewport. */
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.matchMedia("(pointer: coarse)").matches
    ) {
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      // -1 when the element's center is at the bottom edge, +1 at the top edge.
      const centerOffset = (rect.top + rect.height / 2 - vh / 2) / vh;
      const y = Math.max(-1, Math.min(1, centerOffset)) * strength;
      el.style.setProperty("--parallax-y", `${y.toFixed(1)}px`);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [strength]);

  return (
    <div ref={ref} className={`parallax-layer ${className}`.trim()}>
      {children}
    </div>
  );
}
