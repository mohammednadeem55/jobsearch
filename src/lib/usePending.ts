"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Mock actions finish instantly; real ones won't. This runs `fn` after a short
 * delay and reports pending meanwhile, so buttons show a real busy state now
 * and the UI is ready for network calls later.
 */
export function usePending(delay = 600) {
  const [pending, setPending] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const run = useCallback(
    (fn: () => void) => {
      setPending(true);
      timer.current = setTimeout(() => {
        fn();
        setPending(false);
      }, delay);
    },
    [delay],
  );
  return [pending, run] as const;
}
