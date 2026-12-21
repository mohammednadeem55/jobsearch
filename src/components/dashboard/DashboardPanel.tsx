import type { ReactNode } from "react";
import { AttentionList } from "./AttentionList";
import { ProfileCompletion } from "./ProfileCompletion";
import { StatGrid } from "./StatGrid";

function Block({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="space-y-3">
      <h3 id={id} className="text-xs font-semibold uppercase tracking-[0.08em] text-ink-600">
        {title}
      </h3>
      {children}
    </section>
  );
}

/** Right-hand dashboard on the chat home. */
export function DashboardPanel() {
  return (
    <div className="space-y-7 p-5">
      <h2 className="text-lg font-semibold tracking-tight">Your dashboard</h2>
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
