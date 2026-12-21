"use client";

import { useEffect, useRef, useState } from "react";
import { ChatMessage, type ChatRole } from "./ChatMessage";
import { Composer } from "./Composer";

type Message = { id: number; role: ChatRole; text: string };

const suggestions = [
  "Prep me for the Frontend Engineer interview at Acme Fintech",
  "Run a 15-minute mock HR round",
  "Tailor my resume for a Data Analyst job",
  "What should I fix in my profile?",
];

/**
 * The main chat area. Replies are placeholders until the AI is connected;
 * replace `reply()` with a call to the chat API.
 */
export function ChatWorkspace({ userName, initialPrompt }: { userName: string; initialPrompt?: string }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [messages]);

  function reply(text: string) {
    return `Got it: "${text}". The AI assistant isn't connected yet, so this is a placeholder reply.`;
  }

  function send(text: string) {
    setMessages((m) => [
      ...m,
      { id: m.length, role: "user", text },
      { id: m.length + 1, role: "assistant", text: reply(text) },
    ]);
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div role="log" aria-live="polite" aria-label="Conversation" tabIndex={0} className="min-h-0 flex-1 overflow-y-auto">
        <div className="mx-auto w-full max-w-3xl px-4 py-8">
          {messages.length === 0 ? (
            <div className="space-y-6 pt-[8vh] text-center">
              <h1 className="text-3xl font-semibold tracking-tight">
                Hi {userName}, what are we preparing for today?
              </h1>
              <p className="text-ink-600">
                Tell me about a job you&apos;re going for, or pick a suggestion.
              </p>
              <ul className="mx-auto grid max-w-2xl gap-2 sm:grid-cols-2">
                {suggestions.map((s) => (
                  <li key={s}>
                    <button
                      type="button"
                      onClick={() => send(s)}
                      className="min-h-11 w-full rounded-[var(--radius-card)] border border-border bg-white px-4 py-3 text-left text-sm text-ink-900 hover:border-brand-700 hover:bg-brand-50"
                    >
                      {s}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <>
              <h1 className="sr-only">Chat</h1>
              <ol className="space-y-5">
                {messages.map((m) => (
                  <ChatMessage key={m.id} role={m.role} text={m.text} />
                ))}
              </ol>
            </>
          )}
          <div ref={endRef} />
        </div>
      </div>
      <div className="mx-auto w-full max-w-3xl px-4 pb-4">
        <Composer key={initialPrompt} onSend={send} initialDraft={initialPrompt} />
      </div>
    </div>
  );
}
