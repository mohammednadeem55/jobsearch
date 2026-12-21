"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";

const TOAST_EVENT = "jobsearch:toast";

type ToastAction = { label: string; onClick: () => void };
type ToastDetail = { message: string; action?: ToastAction; tone?: "success" | "info" };

/** Show a short toast, e.g. after a mock action. Pass an action for "Undo" or "View". */
export function toast(message: string, options: { action?: ToastAction; tone?: "success" | "info" } = {}) {
  window.dispatchEvent(new CustomEvent<ToastDetail>(TOAST_EVENT, { detail: { message, ...options } }));
}

type Item = ToastDetail & { id: number };

/**
 * Toasts sit in a polite live region (role="status"), so each message is
 * announced once. They close after 4 s (8 s with an action), wait while the
 * pointer or focus is on them, and can be closed with their button. Every
 * action in a toast can also be done elsewhere, so nothing depends on timing.
 */
export function Toaster() {
  const [items, setItems] = useState<Item[]>([]);
  const nextId = useRef(0);
  const paused = useRef(false);
  const timers = useRef(new Map<number, ReturnType<typeof setTimeout>>());

  const remove = (id: number) => {
    clearTimeout(timers.current.get(id));
    timers.current.delete(id);
    setItems((list) => list.filter((t) => t.id !== id));
  };

  const schedule = (item: Item) => {
    const run = () => {
      if (paused.current) {
        timers.current.set(item.id, setTimeout(run, 1000));
      } else {
        remove(item.id);
      }
    };
    timers.current.set(item.id, setTimeout(run, item.action ? 8000 : 4000));
  };

  useEffect(() => {
    const onToast = (e: Event) => {
      const item = { id: nextId.current++, ...(e as CustomEvent<ToastDetail>).detail };
      setItems((list) => [...list.slice(-2), item]);
      schedule(item);
    };
    const all = timers.current;
    window.addEventListener(TOAST_EVENT, onToast);
    return () => {
      window.removeEventListener(TOAST_EVENT, onToast);
      all.forEach(clearTimeout);
    };
    // schedule only uses refs and setState, so it never goes stale.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      role="status"
      aria-live="polite"
      onPointerEnter={() => (paused.current = true)}
      onPointerLeave={() => (paused.current = false)}
      onFocus={() => (paused.current = true)}
      onBlur={() => (paused.current = false)}
      className="pointer-events-none fixed inset-x-4 bottom-4 z-[60] flex flex-col items-center gap-2 sm:inset-x-auto sm:right-6 sm:bottom-6 sm:items-end"
    >
      {items.map((t) => (
        <div
          key={t.id}
          className="pointer-events-auto flex min-h-12 w-full max-w-sm items-center gap-3 rounded-[var(--radius-card)] bg-ink-900 py-1.5 pl-4 pr-1.5 text-small text-white shadow-[var(--shadow-lg)] animate-toast sm:w-auto"
        >
          <Icon name={t.tone === "info" ? "sparkle" : "check"} className="size-4 shrink-0 text-[#86efac]" />
          <span className="flex-1 py-1.5">{t.message}</span>
          {t.action && (
            <button
              type="button"
              onClick={() => {
                t.action!.onClick();
                remove(t.id);
              }}
              className="min-h-9 rounded-md px-2.5 font-semibold text-[#bcd0fb] hover:bg-white/10 hover:text-white focus-visible:outline-white"
            >
              {t.action.label}
            </button>
          )}
          <button
            type="button"
            onClick={() => remove(t.id)}
            aria-label="Dismiss"
            className="grid size-9 place-items-center rounded-md text-white/70 hover:bg-white/10 hover:text-white focus-visible:outline-white"
          >
            <Icon name="close" className="size-4" />
          </button>
        </div>
      ))}
    </div>
  );
}
