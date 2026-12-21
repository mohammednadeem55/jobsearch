"use client";

import { useState, type FormEvent } from "react";
import { Button, TextField } from "@/components/ui";
import { ChatMessage, type ChatRole } from "./ChatMessage";

type Message = { id: number; role: ChatRole; text: string };

const opening: Message[] = [
  {
    id: 0,
    role: "interviewer",
    text: "Hi! Let's warm up. Tell me about a project you're proud of and the part you owned.",
  },
];

/**
 * Chat shell for mock interviews. Replies are placeholders until the
 * AI interviewer is connected. New messages are announced politely to
 * screen readers through the log role.
 */
export function ChatPanel() {
  const [messages, setMessages] = useState<Message[]>(opening);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState<string>();

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = draft.trim();
    if (!text) {
      setError("Type an answer before sending.");
      return;
    }
    setError(undefined);
    setMessages((current) => [
      ...current,
      { id: current.length, role: "candidate", text },
      {
        id: current.length + 1,
        role: "interviewer",
        text: "Thanks. The AI interviewer isn't connected yet, so this is a placeholder reply.",
      },
    ]);
    setDraft("");
  }

  return (
    <section aria-labelledby="chat-heading" className="flex flex-col gap-4">
      <h2 id="chat-heading" className="text-xl font-semibold">
        Mock interview
      </h2>
      <div
        role="log"
        aria-live="polite"
        aria-label="Conversation"
        tabIndex={0}
        className="max-h-[28rem] overflow-y-auto rounded-[var(--radius-card)] border border-border p-4"
      >
        <ol className="flex flex-col gap-3">
          {messages.map((m) => (
            <ChatMessage key={m.id} role={m.role} text={m.text} />
          ))}
        </ol>
      </div>
      <form onSubmit={onSubmit} className="flex flex-col gap-3" noValidate>
        <TextField
          label="Your answer"
          hint="Press Send when you're ready. Voice answers are coming later."
          multiline
          rows={3}
          value={draft}
          error={error}
          onChange={(e) => setDraft(e.currentTarget.value)}
        />
        <div>
          <Button type="submit">Send</Button>
        </div>
      </form>
    </section>
  );
}
