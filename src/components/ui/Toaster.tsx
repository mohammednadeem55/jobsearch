"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";

const TOAST_EVENT = "jobsearch:toast";

/** Show a short confirmation toast, e.g. after a mock action. */
export function toast(message: string) {
  window.dispatchEvent(new CustomEvent(TOAST_EVENT, { detail: message }));
}

type Item = { id: number; message: string };

/**
 * Renders toasts in a polite live region (role="status"), so each message is
 * announced once. Toasts close after 4 s, or with their close button.
 */
export function Toaster() {
  const [items, setItems] = useState<Item[]>([]);
  const nextId = useRef(0);

  useEffect(() => {
    const onToast = (e: Event) => {
      const id = nextId.current++;
      setItems((list) => [...list.slice(-2), { id, message: (e as CustomEvent<string>).detail }]);
      setTimeout(() => setItems((list) => list.filter((t) => t.id !== id)), 4000);
    };
    window.addEventListener(TOAST_EVENT, onToast);
    return () => window.removeEventListener(TOAST_EVENT, onToast);
  }, []);

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-4 bottom-4 z-[60] flex flex-col items-center gap-2 sm:inset-x-auto sm:right-6 sm:bottom-6 sm:items-end"
    >
      {items.map((t) => (
        <div
          key={t.id}
          className="pointer-events-auto flex min-h-12 max-w-sm items-center gap-3 rounded-[var(--radius-card)] bg-navy-900 py-2 pl-4 pr-2 text-sm text-white shadow-[var(--shadow-lg)] animate-toast"
        >
          <span className="grid size-6 shrink-0 place-items-center rounded-full bg-success-700">
            <Icon name="check" className="size-4" />
          </span>
          <span className="flex-1">{t.message}</span>
          <button
            type="button"
            onClick={() => setItems((list) => list.filter((x) => x.id !== t.id))}
            className="grid size-11 place-items-center rounded-[var(--radius-control)] text-white/80 hover:bg-white/10 hover:text-white focus-visible:outline-white"
          >
            <Icon name="close" className="size-4" />
            <span className="sr-only">Dismiss</span>
          </button>
        </div>
      ))}
    </div>
  );
}
