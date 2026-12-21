/**
 * A tiny value store kept in localStorage, shared across components and tabs.
 * Used for the mock data the user can change (read notifications, applied
 * jobs, profile) until there is a backend. Read it in client components
 * with useLocalStore (src/lib/useLocalStore.ts). Safe to import on the server.
 */
export type LocalStore<T> = ReturnType<typeof createLocalStore<T>>;

export function createLocalStore<T>(key: string, fallback: T, parse: (value: unknown) => T = (v) => v as T) {
  const eventName = `jobsearch:${key}`;
  let lastRaw: string | null | undefined;
  let lastValue = fallback;

  function read(): T {
    if (typeof window === "undefined") return fallback;
    const raw = localStorage.getItem(key);
    if (raw !== lastRaw) {
      lastRaw = raw;
      try {
        lastValue = raw ? parse(JSON.parse(raw)) : fallback;
      } catch {
        lastValue = fallback;
      }
    }
    return lastValue;
  }

  function write(value: T) {
    localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new Event(eventName));
  }

  function subscribe(onChange: () => void) {
    window.addEventListener("storage", onChange);
    window.addEventListener(eventName, onChange);
    return () => {
      window.removeEventListener("storage", onChange);
      window.removeEventListener(eventName, onChange);
    };
  }

  return { read, write, subscribe, fallback };
}
