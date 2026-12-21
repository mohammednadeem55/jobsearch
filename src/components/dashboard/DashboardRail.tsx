"use client";

import { Button, Icon, Tooltip, type IconName } from "@/components/ui";
import { matchesStatus, statuses, type StatusId } from "@/data/applications";
import { useAllApplications } from "@/data/hooks";

const icons: Record<StatusId, IconName> = { applied: "send", pending: "clock", prep: "target", interview: "calendar" };

/** The collapsed dashboard: a slim rail of stat icons with counts. Any of them expands the panel. */
export function DashboardRail({ onExpand }: { onExpand: () => void }) {
  const apps = useAllApplications();
  return (
    <div className="flex flex-col items-center gap-2 py-4">
      <Tooltip content="Show dashboard (⌘.)" side="left">
        <Button size="icon-sm" variant="ghost" aria-label="Show dashboard" aria-expanded={false} aria-controls="dashboard" onClick={onExpand}>
          <Icon name="panelRight" className="size-[18px]" />
        </Button>
      </Tooltip>
      <div aria-hidden="true" className="my-1 w-6 border-t border-border" />
      {statuses.map((s) => {
        const count = apps.filter((a) => matchesStatus(a, s.id)).length;
        return (
          <Tooltip key={s.id} content={`${s.label}: ${count}`} side="left">
            <Button size="icon" variant="ghost" aria-label={`${s.label}: ${count}. Show dashboard`} onClick={onExpand} className="relative text-ink-500">
              <Icon name={icons[s.id]} className="size-[18px]" />
              <span aria-hidden="true" className="absolute right-0.5 top-0.5 min-w-4 rounded-full bg-subtle px-1 text-center text-xs font-semibold leading-4 tabular-nums text-ink-900 ring-1 ring-border">
                {count}
              </span>
            </Button>
          </Tooltip>
        );
      })}
    </div>
  );
}
