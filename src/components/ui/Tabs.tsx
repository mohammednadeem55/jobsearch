"use client";

import Link from "next/link";
import { useRef, type KeyboardEvent } from "react";
import { cn } from "@/lib/cn";

type Item = { id: string; label: string; count?: number; href: string };

/**
 * Underline tabs that filter a list by URL. They are links (each filter has
 * its own URL), marked with aria-current, so no ARIA tab pattern is needed.
 * Arrow keys move between them as a convenience.
 */
export function UnderlineTabs({ items, current, label }: { items: Item[]; current: string; label: string }) {
  const list = useRef<HTMLUListElement>(null);
  function onKeyDown(e: KeyboardEvent) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const links = [...(list.current?.querySelectorAll("a") ?? [])];
    const i = links.indexOf(document.activeElement as HTMLAnchorElement);
    if (i < 0) return;
    e.preventDefault();
    links[(i + (e.key === "ArrowRight" ? 1 : links.length - 1)) % links.length]?.focus();
  }
  return (
    <nav aria-label={label} className="border-b border-border">
      <ul ref={list} onKeyDown={onKeyDown} className="-mb-px flex gap-6 overflow-x-auto">
        {items.map((t) => {
          const active = t.id === current;
          return (
            <li key={t.id}>
              <Link
                href={t.href}
                scroll={false}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex min-h-11 items-center gap-2 border-b-2 text-small font-semibold transition-colors duration-150",
                  active ? "border-brand-700 text-ink-900" : "border-transparent text-ink-600 hover:border-border-mid hover:text-ink-900",
                )}
              >
                {t.label}
                {t.count !== undefined && (
                  <span className={cn("rounded-full px-1.5 text-xs tabular-nums", active ? "bg-subtle text-ink-900" : "bg-canvas text-ink-600 ring-1 ring-border")}>
                    {t.count}
                  </span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** A small single-choice switch (radio group under the hood). */
export function SegmentedControl<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <fieldset className="inline-flex rounded-[var(--radius-control)] bg-canvas p-1 ring-1 ring-border">
      <legend className="sr-only">{label}</legend>
      {options.map((o) => (
        <label
          key={o.value}
          className={cn(
            "relative inline-flex min-h-8 cursor-pointer items-center rounded-md px-3 text-small font-semibold transition-colors duration-150 has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-brand-700",
            value === o.value ? "bg-white text-ink-900 shadow-[var(--shadow-sm)]" : "text-ink-600 hover:text-ink-900",
          )}
        >
          <input type="radio" name={label} value={o.value} checked={value === o.value} onChange={() => onChange(o.value)} className="sr-only" />
          {o.label}
        </label>
      ))}
    </fieldset>
  );
}
