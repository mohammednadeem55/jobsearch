"use client";

import Link from "next/link";
import { Button, EmptyState, Icon, toast } from "@/components/ui";
import { attention } from "@/data/dashboard";
import { attentionStore, setAttention, snoozeAttention } from "@/data/userState";
import { useLocalStore } from "@/lib/useLocalStore";
import { useNow } from "@/lib/useNow";

/** Things to act on. Each can be marked done or snoozed for a day, with Undo. */
export function AttentionList() {
  const states = useLocalStore(attentionStore);
  const now = useNow();
  const hidden = (id: string) => {
    const s = states[id];
    return !!s && (s.status === "done" || s.until > now);
  };
  const shown = attention.filter((a) => !hidden(a.id));
  const hiddenCount = attention.length - shown.length;

  function act(id: string, title: string, kind: "done" | "snoozed") {
    if (kind === "done") setAttention(id, { status: "done" });
    else snoozeAttention(id);
    toast(kind === "done" ? `Marked “${title}” as done.` : `Snoozed “${title}” until tomorrow.`, {
      action: { label: "Undo", onClick: () => setAttention(id, null) },
    });
    // Keep keyboard focus in the list when the row disappears.
    requestAnimationFrame(() => document.getElementById("dash-attention-list")?.querySelector<HTMLElement>("a, button")?.focus());
  }

  return (
    <div className="space-y-2">
      {shown.length === 0 ? (
        <EmptyState icon="check" title="All caught up">
          Nothing needs your attention right now.
        </EmptyState>
      ) : (
        <ul id="dash-attention-list" className="divide-y divide-border overflow-hidden rounded-[var(--radius-card)] border border-border bg-white">
          {shown.map((a) => (
            <li key={a.id} className="flex gap-3 px-3 py-3 animate-enter">
              <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-warning-50 text-warning-700">
                <Icon name={a.icon} className="size-4" />
              </span>
              <div className="min-w-0 flex-1">
                <Link href={a.href} className="group inline-flex min-h-7 items-center gap-1 text-small font-semibold text-ink-900 hover:text-brand-700">
                  {a.title}
                  <Icon name="chevron" className="size-4 text-ink-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-brand-700" />
                </Link>
                <p className="text-xs leading-[1.125rem] text-ink-600">{a.detail}</p>
                <div className="-ml-2 mt-1 flex gap-1">
                  <Button size="sm" variant="ghost" className="min-h-8 px-2 text-xs" aria-label={`Mark “${a.title}” done`} onClick={() => act(a.id, a.title, "done")}>
                    <Icon name="check" className="size-3.5" />
                    Done
                  </Button>
                  <Button size="sm" variant="ghost" className="min-h-8 px-2 text-xs" aria-label={`Snooze “${a.title}” until tomorrow`} onClick={() => act(a.id, a.title, "snoozed")}>
                    <Icon name="clock" className="size-3.5" />
                    Snooze
                  </Button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
      {hiddenCount > 0 && (
        <p className="flex items-center justify-between text-xs text-ink-600">
          <span>
            {hiddenCount} done or snoozed
          </span>
          <button
            type="button"
            onClick={() => attentionStore.write({})}
            className="min-h-8 rounded-md px-2 font-semibold text-brand-700 hover:bg-subtle"
          >
            Show all
          </button>
        </p>
      )}
    </div>
  );
}
