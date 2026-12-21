import { Skeleton } from "@/components/ui";

type Variant = "list" | "detail" | "form" | "home";

/**
 * Route-level loading placeholder, shaped like the page it stands in for so
 * nothing jumps when the content arrives. Announced once as "Loading…".
 */
export function PageSkeleton({ variant = "list" }: { variant?: Variant }) {
  if (variant === "home") {
    return (
      <div role="status" aria-label="Loading" className="flex min-h-0 flex-1">
        <div className="flex flex-1 flex-col items-center px-4 pt-20 sm:px-6">
          <Skeleton className="size-11 rounded-xl" />
          <Skeleton className="mt-6 h-8 w-full max-w-md" />
          <Skeleton className="mt-3 w-full max-w-xs" />
          <div className="mt-10 grid w-full max-w-[720px] gap-3 sm:grid-cols-2">
            {[0, 1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-16 rounded-[var(--radius-card)]" />
            ))}
          </div>
          <Skeleton className="mt-auto mb-4 h-24 w-full max-w-[720px] rounded-[var(--radius-card)]" />
        </div>
        <div className="hidden w-80 shrink-0 space-y-4 border-l border-border p-5 xl:block xl:dash-collapsed:hidden">
          <Skeleton className="h-6 w-40" />
          <Skeleton className="h-40 rounded-[var(--radius-card)]" />
          <div className="grid grid-cols-2 gap-2">
            {[0, 1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-22 rounded-[var(--radius-card)]" />
            ))}
          </div>
        </div>
        <span className="sr-only">Loading…</span>
      </div>
    );
  }

  return (
    <div role="status" aria-label="Loading" className="min-h-0 flex-1 overflow-hidden">
      <div className="mx-auto w-full max-w-[1080px] px-4 py-8 sm:px-8 sm:py-10">
        <Skeleton className="h-3 w-24" />
        <Skeleton className="mt-3 h-8 w-72 max-w-full" />
        <Skeleton className="mt-3 w-96 max-w-full" />
        <div className="mt-8">
          {variant === "list" && (
            <div className="divide-y divide-border rounded-[var(--radius-card)] border border-border">
              {[0, 1, 2, 3, 4].map((i) => (
                <div key={i} className="flex items-center gap-4 p-4">
                  <Skeleton className="size-10 rounded-lg" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="w-1/3" />
                    <Skeleton className="h-3 w-1/4" />
                  </div>
                  <Skeleton className="h-6 w-24 rounded-full" />
                </div>
              ))}
            </div>
          )}
          {variant === "detail" && (
            <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
              <div className="space-y-3">
                {[100, 92, 96, 70, 88, 60].map((w, i) => (
                  <Skeleton key={i} className="h-4" style={{ width: `${w}%` }} />
                ))}
              </div>
              <Skeleton className="h-48 rounded-[var(--radius-card)]" />
            </div>
          )}
          {variant === "form" && (
            <div className="space-y-6">
              {[0, 1].map((i) => (
                <div key={i} className="space-y-4 rounded-[var(--radius-card)] border border-border p-6">
                  <Skeleton className="h-5 w-40" />
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Skeleton className="h-10" />
                    <Skeleton className="h-10" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <span className="sr-only">Loading…</span>
    </div>
  );
}
