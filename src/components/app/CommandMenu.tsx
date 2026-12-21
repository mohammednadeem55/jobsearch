"use client";

import { useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { Icon, Kbd, toast, type IconName } from "@/components/ui";
import { applicationHref, jobFor } from "@/data/applications";
import { useAllApplications } from "@/data/hooks";
import { jobs } from "@/data/jobs";
import { markRead, notifications } from "@/data/notifications";
import { cn } from "@/lib/cn";
import { askChat, NEW_CHAT_EVENT, OPEN_COMMAND_EVENT, OPEN_SHORTCUTS_EVENT } from "@/lib/events";
import { features } from "@/lib/features";
import { togglePanel } from "@/lib/panels";

type Item = { id: string; group: string; label: string; hint?: string; icon: IconName; run: () => void };

const featureIcons: Record<string, IconName> = {
  "mock-interviews": "mic",
  "domain-knowledge": "book",
  "interview-communication": "chat",
  "job-prep-packs": "target",
  "skill-gaps": "compass",
  "resume-builder": "file",
};

/**
 * Cmd/Ctrl+K command menu: jump to any page, job or application, or run an
 * action. A modal <dialog> (focus stays inside, Escape closes) holding a
 * combobox whose options are picked with the arrow keys and Enter.
 */
export function CommandMenu() {
  const router = useRouter();
  const apps = useAllApplications();
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const listId = useId();

  const items = useMemo<Item[]>(() => {
    const go = (href: string) => () => router.push(href);
    return [
      { id: "new-chat", group: "Actions", label: "New chat", icon: "plus", run: () => { router.push("/home"); window.dispatchEvent(new Event(NEW_CHAT_EVENT)); } },
      { id: "mock", group: "Actions", label: "Start mock interview", icon: "mic", run: () => askChat("Start a mock interview", router.push) },
      { id: "match", group: "Actions", label: "Find jobs that match me", icon: "briefcase", run: () => askChat("Find jobs that match me", router.push) },
      {
        id: "read-all",
        group: "Actions",
        label: "Mark all notifications read",
        icon: "check",
        run: () => {
          markRead(notifications.map((n) => n.id));
          toast("All notifications marked as read.");
        },
      },
      { id: "sidebar", group: "Actions", label: "Collapse or expand sidebar", hint: "⌘B", icon: "panelLeft", run: () => togglePanel("sidebar") },
      { id: "dashboard", group: "Actions", label: "Hide or show dashboard", hint: "⌘.", icon: "panelRight", run: () => togglePanel("dashboard") },
      { id: "shortcuts", group: "Actions", label: "Keyboard shortcuts", icon: "keyboard", run: () => window.dispatchEvent(new Event(OPEN_SHORTCUTS_EVENT)) },
      { id: "p-home", group: "Pages", label: "Home", icon: "home", run: go("/home") },
      { id: "p-notifications", group: "Pages", label: "Notifications", icon: "bell", run: go("/notifications") },
      { id: "p-applications", group: "Pages", label: "Applications", icon: "inbox", run: go("/applications") },
      { id: "p-jobs", group: "Pages", label: "Jobs", icon: "briefcase", run: go("/jobs") },
      { id: "p-profile", group: "Pages", label: "Profile", icon: "user", run: go("/profile") },
      ...features.map((f) => ({ id: `f-${f.slug}`, group: "Prepare", label: f.label, icon: featureIcons[f.slug] ?? "sparkle", run: go(`/prepare/${f.slug}`) })),
      ...jobs.map((j) => ({ id: `j-${j.id}`, group: "Jobs", label: j.title, hint: `${j.company} · ${j.location}`, icon: "briefcase" as IconName, run: go(`/jobs/${j.id}`) })),
      ...apps.map((a) => {
        const job = jobFor(a);
        return { id: `a-${a.id}`, group: "Applications", label: `${job.title} at ${job.company}`, hint: a.stage === "interview" ? "Interview scheduled" : "Pending", icon: "inbox" as IconName, run: go(applicationHref(a)) };
      }),
    ];
  }, [router, apps]);

  const shown = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    const matches = items.filter((i) => words.every((w) => `${i.label} ${i.hint ?? ""} ${i.group}`.toLowerCase().includes(w)));
    // Without a query, keep the list short: actions and pages only.
    return words.length ? matches.slice(0, 12) : matches.filter((i) => i.group === "Actions" || i.group === "Pages");
  }, [items, query]);

  useEffect(() => {
    const show = () => {
      returnFocus.current = document.activeElement as HTMLElement | null;
      setQuery("");
      setActive(0);
      setOpen(true);
    };
    const onKey = (e: globalThis.KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialog.current?.open) dialog.current.close();
        else show();
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_COMMAND_EVENT, show);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_COMMAND_EVENT, show);
    };
  }, []);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      input.current?.focus();
    } else if (!open && d.open) {
      d.close();
    }
  }, [open]);

  function close() {
    setOpen(false);
    returnFocus.current?.focus?.();
  }

  function pick(item: Item | undefined) {
    if (!item) return;
    setOpen(false);
    item.run();
  }

  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    const last = shown.length - 1;
    if (e.key === "ArrowDown") setActive((i) => (i >= last ? 0 : i + 1));
    else if (e.key === "ArrowUp") setActive((i) => (i <= 0 ? last : i - 1));
    else if (e.key === "Home") setActive(0);
    else if (e.key === "End") setActive(last);
    else if (e.key === "Enter") pick(shown[active]);
    else return;
    e.preventDefault();
  }

  useEffect(() => {
    document.getElementById(`${listId}-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [active, listId]);

  const groups = [...new Set(shown.map((i) => i.group))];

  return (
    <dialog
      ref={dialog}
      aria-label="Command menu"
      onClose={close}
      onClick={(e) => e.target === dialog.current && close()}
      className="m-auto mt-[12vh] w-[min(92vw,600px)] overflow-hidden rounded-[14px] border border-border bg-white p-0 text-ink-700 shadow-[var(--shadow-lg)] backdrop:bg-ink-900/25 open:animate-pop"
    >
      <div className="flex items-center gap-3 border-b border-border px-4">
        <Icon name="search" className="size-5 shrink-0 text-ink-500" />
        <input
          ref={input}
          role="combobox"
          aria-expanded="true"
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={shown.length ? `${listId}-${active}` : undefined}
          aria-label="Search pages, jobs and actions"
          placeholder="Search pages, jobs, applications or actions…"
          value={query}
          onChange={(e) => {
            setQuery(e.currentTarget.value);
            setActive(0);
          }}
          onKeyDown={onKeyDown}
          className="h-14 flex-1 bg-transparent text-body text-ink-900 placeholder:text-ink-600 focus:outline-none"
        />
        <Kbd>Esc</Kbd>
      </div>
      <div id={listId} role="listbox" aria-label="Results" className="max-h-[min(60vh,420px)] overflow-y-auto p-2">
        {shown.length === 0 && <p className="px-3 py-8 text-center text-small text-ink-600">No results for “{query}”.</p>}
        {groups.map((g) => (
          <div key={g} role="group" aria-labelledby={`${listId}-${g}`} className="pb-1">
            <p id={`${listId}-${g}`} className="caption px-3 pb-1 pt-2">
              {g}
            </p>
            {shown.map((item, i) =>
              item.group !== g ? null : (
                <div
                  key={item.id}
                  id={`${listId}-${i}`}
                  role="option"
                  aria-selected={i === active}
                  onMouseMove={() => setActive(i)}
                  onClick={() => pick(item)}
                  className={cn(
                    "flex min-h-10 cursor-pointer items-center gap-3 rounded-[var(--radius-control)] px-3 text-small",
                    i === active ? "bg-subtle text-ink-900" : "text-ink-700",
                  )}
                >
                  <Icon name={item.icon} className={cn("size-4 shrink-0", i === active ? "text-brand-700" : "text-ink-500")} />
                  <span className="flex-1 truncate font-medium">{item.label}</span>
                  {item.hint && <span className="truncate text-xs text-ink-600">{item.hint}</span>}
                </div>
              ),
            )}
          </div>
        ))}
      </div>
      <div className="flex items-center gap-4 border-t border-border bg-canvas px-4 py-2 text-xs text-ink-600">
        <span className="inline-flex items-center gap-1">
          <Kbd>↑</Kbd>
          <Kbd>↓</Kbd> to move
        </span>
        <span className="inline-flex items-center gap-1">
          <Kbd>Enter</Kbd> to open
        </span>
      </div>
    </dialog>
  );
}
