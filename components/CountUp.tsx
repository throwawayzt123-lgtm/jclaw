"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "./motion";

const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

/** Animates a number like "1,200" up from 0 once it scrolls into view. Preserves thousands separators. */
export default function CountUp({
  value,
  duration = 1600,
  delay = 0,
}: {
  value: string;
  duration?: number;
  delay?: number;
}) {
  const [ref, inView] = useInView<HTMLSpanElement>();
  const [display, setDisplay] = useState(() =>
    typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ? value : "0",
  );
  const played = useRef(false);

  const target = Number(value.replace(/,/g, ""));
  const hasGrouping = value.includes(",");

  useEffect(() => {
    if (!inView || played.current) return;
    played.current = true;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !Number.isFinite(target)) {
      setDisplay(value);
      return;
    }

    let raf = 0;
    const start = performance.now() + delay;
    const tick = (now: number) => {
      const elapsed = now - start;
      if (elapsed < 0) {
        raf = requestAnimationFrame(tick);
        return;
      }
      const t = Math.min(1, elapsed / duration);
      const n = Math.round(easeOutExpo(t) * target);
      setDisplay(hasGrouping ? n.toLocaleString("en-US") : String(n));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, duration, delay, hasGrouping, value]);

  return (
    <span ref={ref} aria-hidden="true" className="tabular-nums">
      {display}
    </span>
  );
}
