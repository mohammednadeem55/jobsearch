"use client";

import { useEffect, useRef, useState } from "react";
import type { SavedMessage } from "@/data/chats";
import { getMockReply, initialChatState, type ChatState } from "@/data/mockChat";
import { Icon } from "@/components/ui";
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

  // Keep the newest message in view; smooth unless the user prefers reduced motion.
  useEffect(() => {
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    endRef.current?.scrollIntoView({ block: "end", behavior: smooth ? "smooth" : "auto" });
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
            <div className="space-y-6 pt-[8vh] text-center animate-enter">
              <span
                aria-hidden="true"
                className="mx-auto grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-600 to-navy-800 text-white shadow-[var(--shadow-md)]"
              >
                <Icon name="sparkle" className="size-6" />
              </span>
              <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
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
                      className="group flex min-h-11 w-full items-center gap-3 rounded-[var(--radius-card)] border border-border bg-white px-4 py-3 text-left text-sm text-ink-900 shadow-[var(--shadow-xs)] transition-[border-color,box-shadow,transform,background-color] duration-200 ease-[var(--ease-out)] hover:border-brand-200 hover:bg-brand-50/60 hover:shadow-[var(--shadow-md)] motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-[0.99] disabled:opacity-60"
                    >
                      <span className="flex-1">{s}</span>
                      <Icon name="chevron" className="size-4 shrink-0 text-brand-700 opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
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
                <div className="mt-5 flex items-center gap-3 animate-enter">
                  <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand-600 to-navy-800 text-xs font-semibold text-white">
                    J
                  </span>
                  <span className="flex items-center gap-1 rounded-2xl rounded-tl-md border border-border bg-white px-4 py-3.5 shadow-[var(--shadow-xs)]">
                    <span aria-hidden="true" className="size-2 rounded-full bg-brand-700 motion-safe:animate-dot" />
                    <span aria-hidden="true" className="size-2 rounded-full bg-brand-700 motion-safe:animate-dot [animation-delay:160ms]" />
                    <span aria-hidden="true" className="size-2 rounded-full bg-brand-700 motion-safe:animate-dot [animation-delay:320ms]" />
                    <span className="sr-only">Assistant is typing</span>
                  </span>
                </div>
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
