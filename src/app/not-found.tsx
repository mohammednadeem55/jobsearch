import { ButtonLink, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <main id="main" tabIndex={-1} className="flex-1 py-16 focus:outline-none">
      <Container className="space-y-4">
        <h1 className="text-3xl font-semibold">Page not found</h1>
        <p className="text-ink-600">That page doesn&apos;t exist or has moved.</p>
        <ButtonLink href="/">Go to the home page</ButtonLink>
      </Container>
    </main>
  );
}
