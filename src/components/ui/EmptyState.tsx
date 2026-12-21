import type { ReactNode } from "react";
import { Icon, type IconName } from "./Icon";

/** Shown when a list has nothing in it: an icon, what's missing, and what to do next. */
export function EmptyState({ icon, title, children, action }: { icon: IconName; title: string; children?: ReactNode; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-[var(--radius-card)] border border-dashed border-border-mid bg-white px-6 py-10 text-center">
      <span className="grid size-10 place-items-center rounded-full bg-canvas text-ink-600 ring-1 ring-border">
        <Icon name={icon} className="size-5" />
      </span>
      <div className="space-y-1">
        <p className="text-body font-semibold text-ink-900">{title}</p>
        {children && <p className="max-w-sm text-small text-ink-600">{children}</p>}
      </div>
      {action}
    </div>
  );
}
