"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Button, Icon, Kbd } from "@/components/ui";
import { shortcutsStore } from "@/data/userState";
import { OPEN_SHORTCUTS_EVENT } from "@/lib/events";
import { useLocalStore } from "@/lib/useLocalStore";

const isTyping = (el: Element | null) =>
  !!el && (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement || el instanceof HTMLSelectElement || (el as HTMLElement).isContentEditable);

const rows: { keys: ReactNode; label: string; single?: boolean }[] = [
  { keys: <><Kbd>⌘</Kbd><Kbd>K</Kbd> or <Kbd>Ctrl</Kbd><Kbd>K</Kbd></>, label: "Open the command menu" },
  { keys: <><Kbd>⌘</Kbd><Kbd>B</Kbd> or <Kbd>Ctrl</Kbd><Kbd>B</Kbd></>, label: "Collapse or expand the sidebar" },
  { keys: <><Kbd>⌘</Kbd><Kbd>.</Kbd> or <Kbd>Ctrl</Kbd><Kbd>.</Kbd></>, label: "Hide or show the dashboard" },
  { keys: <Kbd>?</Kbd>, label: "Show keyboard shortcuts", single: true },
  { keys: <Kbd>/</Kbd>, label: "Jump to the message box", single: true },
  { keys: <Kbd>Enter</Kbd>, label: "Send a message" },
  { keys: <><Kbd>Shift</Kbd><Kbd>Enter</Kbd></>, label: "New line in a message" },
  { keys: <Kbd>Esc</Kbd>, label: "Close a menu or dialog, or cancel an edit" },
];

/**
 * "?" lists the shortcuts. Single-key shortcuts ("?" and "/") only work when
 * you're not typing, and can be turned off here (WCAG 2.1.4).
 */
export function ShortcutsDialog() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const enabled = useLocalStore(shortcutsStore);

  useEffect(() => {
    const show = () => setOpen(true);
    const onKey = (e: KeyboardEvent) => {
      if (!shortcutsStore.read() || e.metaKey || e.ctrlKey || e.altKey || isTyping(document.activeElement)) return;
      if (e.key === "?") {
        e.preventDefault();
        setOpen(true);
      } else if (e.key === "/") {
        const box = document.getElementById("composer");
        if (box) {
          e.preventDefault();
          box.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_SHORTCUTS_EVENT, show);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_SHORTCUTS_EVENT, show);
    };
  }, []);

  useEffect(() => {
    const d = dialog.current;
    if (open && d && !d.open) d.showModal();
    if (!open && d?.open) d.close();
  }, [open]);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="shortcuts-title"
      onClose={() => setOpen(false)}
      onClick={(e) => e.target === dialog.current && setOpen(false)}
      className="m-auto w-[min(92vw,480px)] rounded-[14px] border border-border bg-white p-0 text-ink-700 shadow-[var(--shadow-lg)] backdrop:bg-ink-900/25 open:animate-pop"
    >
      <div className="flex items-center justify-between border-b border-border px-5 py-3">
        <h2 id="shortcuts-title" className="flex items-center gap-2 text-h3">
          <Icon name="keyboard" className="size-5 text-ink-500" />
          Keyboard shortcuts
        </h2>
        <Button size="icon-sm" variant="ghost" aria-label="Close" onClick={() => setOpen(false)}>
          <Icon name="close" className="size-4" />
        </Button>
      </div>
      <dl className="divide-y divide-border px-5">
        {rows.map((r) => (
          <div key={r.label} className={`flex items-center justify-between gap-4 py-2.5 text-small ${r.single && !enabled ? "opacity-50" : ""}`}>
            <dt>{r.label}</dt>
            <dd className="flex shrink-0 items-center gap-1 text-xs text-ink-600">{r.keys}</dd>
          </div>
        ))}
      </dl>
      <div className="border-t border-border bg-canvas px-5 py-3">
        <label className="flex min-h-10 cursor-pointer items-center justify-between gap-4 text-small">
          <span>
            <span className="block font-semibold text-ink-900">Single-key shortcuts</span>
            <span className="block text-xs text-ink-600">Turn off if they get in the way of speech input or other tools.</span>
          </span>
          <input
            type="checkbox"
            role="switch"
            checked={enabled}
            onChange={(e) => shortcutsStore.write(e.currentTarget.checked)}
            className="h-5 w-9 shrink-0 cursor-pointer appearance-none rounded-full bg-border-mid transition-colors duration-150 before:block before:size-4 before:translate-x-0.5 before:rounded-full before:bg-white before:shadow-[var(--shadow-sm)] before:transition-transform before:duration-150 checked:bg-brand-700 checked:before:translate-x-[18px]"
          />
        </label>
      </div>
    </dialog>
  );
}
