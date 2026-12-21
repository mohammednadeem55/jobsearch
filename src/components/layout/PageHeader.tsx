import type { ReactNode } from "react";

/** The single h1 for a page, with an optional intro line. */
export function PageHeader({
  title,
  description,
  actions,
}: {
  title: string;
  description?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight text-ink-900">
          {title}
        </h1>
        {description && <p className="max-w-2xl text-ink-600">{description}</p>}
      </div>
      {actions}
    </div>
  );
}
