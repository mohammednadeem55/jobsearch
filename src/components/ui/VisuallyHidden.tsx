import type { ComponentProps } from "react";

/** Hidden on screen, still read by screen readers. */
export function VisuallyHidden(props: ComponentProps<"span">) {
  return <span className="sr-only" {...props} />;
}
