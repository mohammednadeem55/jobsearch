import Link from "next/link";
import type { ReactNode } from "react";
import { PageHeader } from "@/components/layout";
import { Icon, type IconName } from "@/components/ui";

/** Scrollable <main> for signed-in pages other than the chat home. Content is at most 1080 px wide. */
export function AppPage({
  title,
  description,
  eyebrow,
  icon,
  actions,
  back,
  children,
}: {
  title: string;
  description?: string;
  eyebrow?: string;
  icon?: IconName;
  actions?: ReactNode;
  /** A link back to the parent list, shown above the header. */
  back?: { href: string; label: string };
  children: ReactNode;
}) {
  return (
    <main id="main" tabIndex={-1} className="scroll-area min-h-0 flex-1 overflow-y-auto focus:outline-none">
      <div className="mx-auto max-w-[1080px] space-y-8 px-4 py-8 animate-enter sm:px-8 sm:py-10">
        {back && (
          <Link href={back.href} className="-mb-4 inline-flex min-h-8 items-center gap-1 rounded-md text-small font-medium text-ink-600 transition-colors hover:text-ink-900">
            <Icon name="chevron" className="size-4 rotate-180" />
            {back.label}
          </Link>
        )}
        <PageHeader title={title} description={description} eyebrow={eyebrow} icon={icon} actions={actions} />
        {children}
      </div>
    </main>
  );
}
