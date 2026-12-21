import { Container } from "@/components/ui";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-border bg-surface-muted">
      <Container className="py-6 text-sm text-ink-600">
        <p>
          {site.name}: interview prep for IT roles in India. Early preview.
        </p>
      </Container>
    </footer>
  );
}
