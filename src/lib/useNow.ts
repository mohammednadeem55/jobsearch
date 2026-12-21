"use client";

import { useSyncExternalStore } from "react";

// One shared clock that ticks every 30 s while something is listening.
let now = 0;
const listeners = new Set<() => void>();
let timer: ReturnType<typeof setInterval> | undefined;

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  if (!timer) {
    now = Date.now();
    timer = setInterval(() => {
      now = Date.now();
      listeners.forEach((l) => l());
    }, 30_000);
  }
  return () => {
    listeners.delete(onChange);
    if (!listeners.size) {
      clearInterval(timer);
      timer = undefined;
    }
  };
}

/** The current time in ms, refreshed every 30 s. 0 on the server and during hydration. */
export function useNow() {
  return useSyncExternalStore(subscribe, () => now || (now = Date.now()), () => 0);
}
