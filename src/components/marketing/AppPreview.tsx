import { Icon } from "@/components/ui";

/**
 * A small, static picture of the app (chat plus dashboard) for the landing
 * hero. Decorative: the hero text already says what the product does.
 */
export function AppPreview() {
  return (
    <div aria-hidden="true" className="overflow-hidden rounded-xl border border-border bg-white shadow-[var(--shadow-lg)] motion-safe:animate-enter">
      <div className="flex items-center gap-1.5 border-b border-border px-4 py-3">
        <span className="size-2.5 rounded-full bg-border-mid" />
        <span className="size-2.5 rounded-full bg-border-mid" />
        <span className="size-2.5 rounded-full bg-border-mid" />
        <span className="ml-3 text-xs text-ink-500">jobsearch.app/home</span>
      </div>
      <div className="grid sm:grid-cols-[1fr_10rem]">
        <div className="space-y-3 p-4 text-small">
          <div className="ml-auto max-w-[85%] rounded-xl bg-subtle px-3.5 py-2.5 text-ink-900">
            I have a Frontend Engineer interview at Acme Fintech on Tuesday.
          </div>
          <div className="flex gap-2.5">
            <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-brand-700 text-white">
              <Icon name="sparkle" className="size-3.5" />
            </span>
            <div className="space-y-2.5 pt-1 text-ink-900">
              <p>They focus on React performance and accessibility. Want a 4-question mock round?</p>
              <div className="flex flex-wrap gap-1.5">
                <span className="rounded-full border border-border-mid px-2.5 py-1 text-xs font-medium text-ink-900">Start mock interview</span>
                <span className="rounded-full border border-border-mid px-2.5 py-1 text-xs font-medium text-ink-900">Prep pack</span>
              </div>
            </div>
          </div>
          <div className="rounded-lg border border-border p-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-ink-900">Question 2 of 4</span>
              <span className="text-ink-500">Score 4/5</span>
            </div>
            <div className="mt-2 h-1.5 rounded-full bg-subtle">
              <div className="h-full w-1/2 rounded-full bg-brand-700" />
            </div>
          </div>
        </div>
        <div className="hidden space-y-2 border-l border-border p-3 sm:block">
          <p className="caption">Dashboard</p>
          <div className="rounded-lg border border-border p-2.5">
            <p className="text-h3 tabular-nums text-ink-900">6</p>
            <p className="text-xs text-ink-600">Applied</p>
          </div>
          <div className="rounded-lg border border-border p-2.5">
            <p className="flex items-center gap-1 text-xs font-medium text-ink-900">
              <Icon name="calendar" className="size-3.5 text-ink-500" /> Interview
            </p>
            <p className="text-xs text-ink-600">Tue, 11:00 AM</p>
          </div>
          <div className="flex items-center gap-1.5 rounded-lg border border-border p-2.5 text-xs text-ink-700">
            <Icon name="clock" className="size-3.5 text-warning-700" /> Needs prep
          </div>
        </div>
      </div>
    </div>
  );
}
