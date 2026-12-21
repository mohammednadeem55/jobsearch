"use client";

import { useSyncExternalStore } from "react";
import type { LocalStore } from "./localStore";

/** Current value of a local store; the fallback on the server and during hydration. */
export function useLocalStore<T>(store: LocalStore<T>): T {
  return useSyncExternalStore(store.subscribe, store.read, () => store.fallback);
}
