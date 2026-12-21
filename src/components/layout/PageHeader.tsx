import type { ReactNode } from "react";
import { Icon, type IconName } from "@/components/ui";

/** The single h1 for a page: an optional caption label, the title, a description and right-aligned actions. */
export function PageHeader({
  title,
  description,
  actions,
  eyebrow,
  icon,
}: {
  title: string;
  description?: ReactNode;
  actions?: ReactNode;
  eyebrow?: string;
  icon?: IconName;
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="space-y-2">
        {eyebrow && (
          <p className="caption flex items-center gap-1.5">
            {icon && <Icon name={icon} className="size-4" />}
            {eyebrow}
          </p>
        )}
        <h1 className="text-h1">{title}</h1>
        {description && <p className="max-w-2xl text-body text-ink-600">{description}</p>}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap gap-2">{actions}</div>}
    </div>
  );
}
