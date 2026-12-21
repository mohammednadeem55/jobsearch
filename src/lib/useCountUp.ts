"use client";

import { useEffect, useState } from "react";

/**
 * Counts from 0 up to `value` once, the first time it is shown (~600 ms).
 * Under prefers-reduced-motion it shows the final number straight away.
 * After that it always returns the live value. Pair the animated number
 * with the real value for screen readers (the animated one is aria-hidden).
 */
export function useCountUp(value: number, duration = 600) {
  // Fraction of the way through the animation; null once it has finished.
  const [progress, setProgress] = useState<number | null>(0);

  useEffect(() => {
    let frame = 0;
    // Animation frames pause in background tabs, so always land on the real
    // number shortly after the animation should have ended.
    const done = setTimeout(() => setProgress(null), duration + 150);
    if (document.hidden || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      frame = requestAnimationFrame(() => setProgress(null));
    } else {
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        setProgress(t < 1 ? 1 - Math.pow(1 - t, 3) : null);
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(done);
    };
  }, [duration]);

  return progress === null ? value : Math.round(value * progress);
}
