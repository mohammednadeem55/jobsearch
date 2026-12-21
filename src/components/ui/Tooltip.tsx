import { useId, type ReactElement, type ReactNode, cloneElement } from "react";
import { cn } from "@/lib/cn";

/**
 * A short hint shown on hover and keyboard focus. The trigger gets
 * aria-describedby, so screen readers hear it too. It never holds the only
 * label: icon-only triggers still need aria-label.
 */
export function Tooltip({ content, children, side = "top" }: { content: ReactNode; children: ReactElement<{ "aria-describedby"?: string }>; side?: "top" | "bottom" | "left" }) {
  const id = useId();
  return (
    <span className="group/tip relative inline-flex">
      {cloneElement(children, { "aria-describedby": id })}
      <span
        role="tooltip"
        id={id}
        className={cn(
          "pointer-events-none absolute z-50 whitespace-nowrap rounded-md bg-ink-900 px-2 py-1 text-xs font-medium text-white opacity-0 shadow-[var(--shadow-md)] transition-opacity duration-150",
          "group-hover/tip:opacity-100 group-focus-within/tip:opacity-100",
          side === "left" ? "right-full top-1/2 mr-2 -translate-y-1/2" : "left-1/2 -translate-x-1/2",
          side === "top" && "bottom-full mb-1.5",
          side === "bottom" && "top-full mt-1.5",
        )}
      >
        {content}
      </span>
    </span>
  );
}
