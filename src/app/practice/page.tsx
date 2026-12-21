import type { Metadata } from "next";
import { ChatPanel } from "@/components/chat";
import { PageHeader } from "@/components/layout";
import { Container } from "@/components/ui";

export const metadata: Metadata = { title: "Practice" };

export default function PracticePage() {
  return (
    <Container className="space-y-8">
      <PageHeader
        title="Practice"
        description="A preview of the mock interview. Answers stay in your browser."
      />
      <ChatPanel />
    </Container>
  );
}
