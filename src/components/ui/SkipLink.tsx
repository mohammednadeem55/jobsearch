/** First focusable element on every page (WCAG 2.4.1 Bypass Blocks). */
export function SkipLink({ href = "#main" }: { href?: string }) {
  return (
    <a
      href={href}
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[var(--radius-control)] focus:bg-brand-700 focus:px-4 focus:py-3 focus:text-white"
    >
      Skip to main content
    </a>
  );
}
