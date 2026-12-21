import { Icon } from "@/components/ui";

/**
 * A small, static picture of the app (chat plus a dashboard stat) for the
 * landing hero. Decorative: the hero text already says what the product does.
 */
export function AppPreview() {
  return (
    <div aria-hidden="true" className="relative">
      <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-tr from-brand-200/60 via-brand-50/0 to-brand-100/70 blur-2xl" />
      <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-[var(--shadow-lg)] motion-safe:animate-enter">
        <div className="flex items-center gap-2 border-b border-border bg-canvas px-4 py-2.5">
          <span className="size-2.5 rounded-full bg-[#f87171]" />
          <span className="size-2.5 rounded-full bg-[#fbbf24]" />
          <span className="size-2.5 rounded-full bg-[#34d399]" />
          <span className="ml-3 rounded-md bg-white px-2.5 py-0.5 text-xs text-ink-600 ring-1 ring-border">jobsearch.app/home</span>
        </div>
        <div className="grid grid-cols-[1fr_9.5rem]">
          <div className="space-y-3 p-4 text-sm">
            <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-md bg-brand-700 px-3.5 py-2.5 text-white">
              I have a Frontend Engineer interview at Acme Fintech on Tuesday.
            </div>
            <div className="flex gap-2">
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand-600 to-navy-800 text-[10px] font-semibold text-white">
                J
              </span>
              <div className="rounded-2xl rounded-tl-md border border-border bg-white px-3.5 py-2.5 text-ink-900 shadow-[var(--shadow-xs)]">
                They focus on React performance and accessibility. Start a 4-question mock round?
              </div>
            </div>
            <div className="flex gap-2 pl-9">
              <span className="rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-medium text-brand-800">Start mock interview</span>
              <span className="rounded-full border border-border bg-white px-3 py-1 text-xs text-ink-700">Prep pack</span>
            </div>
          </div>
          <div className="space-y-2 border-l border-border bg-canvas p-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-600">Dashboard</p>
            <div className="rounded-xl border border-border bg-white p-2.5 shadow-[var(--shadow-xs)]">
              <p className="text-xl font-semibold text-brand-700">6</p>
              <p className="text-xs font-medium text-navy-900">Applied</p>
            </div>
            <div className="rounded-xl border border-border bg-white p-2.5 shadow-[var(--shadow-xs)]">
              <p className="flex items-center gap-1 text-xs font-medium text-navy-900">
                <Icon name="calendar" className="size-3.5 text-brand-700" /> Interview
              </p>
              <p className="text-xs text-ink-600">Tue, 11:00 AM</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
