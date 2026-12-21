"use client";

import { useEffect, useRef, useState } from "react";
import type { SavedMessage } from "@/data/chats";
import { getMockReply, initialChatState, type ChatState } from "@/data/mockChat";
import { ChatMessage, type ChatRole } from "./ChatMessage";
import { Composer } from "./Composer";

type Message = { id: number; role: ChatRole; text: string };

const suggestions = [
  "Prep me for the Frontend Engineer interview at Acme Fintech",
  "Run a 15-minute mock HR round",
  "Tailor my resume for a Data Analyst job",
  "What should I fix in my profile?",
];

const TYPING_DELAY_MS = 700;

/**
 * The main chat area. Replies come from the mock assistant (getMockReply)
 * until the AI is connected; swap that call for the chat API later.
 */
export function ChatWorkspace({
  userName,
  initialPrompt,
  initialMessages = [],
}: {
  userName: string;
  initialPrompt?: string;
  initialMessages?: SavedMessage[];
}) {
  const [messages, setMessages] = useState<Message[]>(() => initialMessages.map((m, i) => ({ id: i, ...m })));
  const [typing, setTyping] = useState(false);
  const chatState = useRef<ChatState>(initialChatState);
  const nextId = useRef(initialMessages.length);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [messages, typing]);

  useEffect(() => () => clearTimeout(timer.current), []);

  function send(text: string) {
    if (typing) return;
    setMessages((m) => [...m, { id: nextId.current++, role: "user", text }]);
    setTyping(true);
    timer.current = setTimeout(() => {
      const { reply, state } = getMockReply(text, chatState.current);
      chatState.current = state;
      setMessages((m) => [...m, { id: nextId.current++, role: "assistant", text: reply }]);
      setTyping(false);
    }, TYPING_DELAY_MS);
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
                      disabled={typing}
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
              {typing && (
                // Hidden from screen readers: the reply itself is announced by the log region.
                <p aria-hidden="true" className="mt-5 flex items-center gap-2 text-sm text-ink-600">
                  <span className="flex gap-1">
                    <span className="size-1.5 rounded-full bg-ink-600 motion-safe:animate-pulse" />
                    <span className="size-1.5 rounded-full bg-ink-600 motion-safe:animate-pulse [animation-delay:150ms]" />
                    <span className="size-1.5 rounded-full bg-ink-600 motion-safe:animate-pulse [animation-delay:300ms]" />
                  </span>
                  Assistant is typing…
                </p>
              )}
            </>
          )}
          <div ref={endRef} />
        </div>
      </div>
      <div className="mx-auto w-full max-w-3xl px-4 pb-4">
        <Composer key={initialPrompt} onSend={send} initialDraft={initialPrompt} busy={typing} />
      </div>
    </div>
  );
}
