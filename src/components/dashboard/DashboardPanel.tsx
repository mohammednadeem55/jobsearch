import type { ReactNode } from "react";
import { AttentionList } from "./AttentionList";
import { ProfileCompletion } from "./ProfileCompletion";
import { StatGrid } from "./StatGrid";
import { UpcomingInterview } from "./UpcomingInterview";

function Block({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="space-y-2.5">
      <h3 id={id} className="caption">
        {title}
      </h3>
      {children}
    </section>
  );
}

/** Right-hand dashboard on the chat home. */
export function DashboardPanel({ action }: { action?: ReactNode }) {
  return (
    <div className="space-y-6 p-5">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-h3">Your dashboard</h2>
        {action}
      </div>
      <Block id="dash-next" title="Next interview">
        <UpcomingInterview />
      </Block>
      <Block id="dash-applications" title="Applications">
        <StatGrid />
      </Block>
      <Block id="dash-attention" title="Needs your attention">
        <AttentionList />
      </Block>
      <Block id="dash-profile" title="Profile">
        <ProfileCompletion />
      </Block>
    </div>
  );
}
