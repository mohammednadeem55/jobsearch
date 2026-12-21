"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import type { SavedMessage } from "@/data/chats";
import { getMockReply, initialChatState, interviewInfo, type ChatCard, type ChatState } from "@/data/mockChat";
import { Button, Icon, Kbd, toast, Tooltip, type IconName } from "@/components/ui";
import { ASK_EVENT, ASK_KEY } from "@/lib/events";
import { cn } from "@/lib/cn";
import { ChatCardView, type CardActions } from "./ChatCards";
import { AssistantMark, MessageText, type ChatRole } from "./ChatMessage";
import { Composer } from "./Composer";
import { InterviewBar } from "./InterviewBar";

type Message = {
  id: number;
  role: ChatRole;
  text: string;
  cards?: ChatCard[];
  quick?: string[];
  /** For user messages: the chat state before it was sent, so it can be edited and resent. */
  stateBefore?: ChatState;
  rating?: "up" | "down";
};

const suggestions: { text: string; icon: IconName }[] = [
  { text: "Prep me for the Frontend Engineer interview at Acme Fintech", icon: "target" },
  { text: "Start a mock interview", icon: "mic" },
  { text: "Tailor my resume for a Data Analyst job", icon: "file" },
  { text: "Find jobs that match me", icon: "briefcase" },
];

const tips: { icon: IconName; text: React.ReactNode }[] = [
  { icon: "search", text: <>Press <Kbd>⌘</Kbd> <Kbd>K</Kbd> (or <Kbd>Ctrl</Kbd> <Kbd>K</Kbd>) to jump anywhere.</> },
  { icon: "mic", text: <>In a mock interview, answer out loud with the mic.</> },
  { icon: "check", text: <>Tick off topics in a prep pack; your progress is saved.</> },
];

const focusComposer = () => document.getElementById("composer")?.focus();

/**
 * The main chat. Replies come from the mock assistant (getMockReply) until
 * the AI is connected; swap that call for the chat API later.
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
  const [chatState, setChatState] = useState<ChatState>(initialChatState);
  const [editing, setEditing] = useState<{ id: number; draft: string } | null>(null);
  const stateRef = useRef<ChatState>(initialChatState);
  const nextId = useRef(initialMessages.length);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const endRef = useRef<HTMLDivElement>(null);

  const interview = interviewInfo(chatState);

  // Keep the newest message in view; smooth unless the user prefers reduced motion.
  useEffect(() => {
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    endRef.current?.scrollIntoView({ block: "end", behavior: smooth ? "smooth" : "auto" });
  }, [messages, typing]);

  useEffect(() => () => clearTimeout(timer.current), []);

  function setState(next: ChatState) {
    stateRef.current = next;
    setChatState(next);
  }

  function send(text: string, { refocus = true } = {}) {
    if (typing) return;
    setMessages((m) => [...m, { id: nextId.current++, role: "user", text, stateBefore: stateRef.current }]);
    setTyping(true);
    if (refocus) focusComposer();
    timer.current = setTimeout(() => {
      const { reply, state, cards, quick } = getMockReply(text, stateRef.current);
      setState(state);
      setMessages((m) => [...m, { id: nextId.current++, role: "assistant", text: reply, cards, quick }]);
      setTyping(false);
    }, 650 + Math.random() * 350);
  }

  // Messages sent from elsewhere (command menu, dashboard) wait in sessionStorage.
  const sendRef = useRef(send);
  useEffect(() => {
    sendRef.current = send;
  });
  useEffect(() => {
    const take = () => {
      const text = sessionStorage.getItem(ASK_KEY);
      if (!text) return;
      sessionStorage.removeItem(ASK_KEY);
      sendRef.current(text);
    };
    // Deferred so React's dev double-mount doesn't send twice or cancel the reply.
    const id = setTimeout(take, 0);
    window.addEventListener(ASK_EVENT, take);
    return () => {
      clearTimeout(id);
      window.removeEventListener(ASK_EVENT, take);
    };
  }, []);

  function resend(id: number, text: string) {
    const index = messages.findIndex((m) => m.id === id);
    const before = messages[index]?.stateBefore ?? initialChatState;
    setEditing(null);
    setMessages((m) => m.slice(0, index));
    setState(before);
    send(text);
  }

  function rate(id: number, rating: "up" | "down") {
    setMessages((list) => list.map((m) => (m.id === id ? { ...m, rating: m.rating === rating ? undefined : rating } : m)));
    const current = messages.find((m) => m.id === id)?.rating;
    if (current !== rating) toast(rating === "up" ? "Thanks! Glad that helped." : "Thanks for telling me. I'll do better.");
  }

  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      toast("Copied to clipboard.");
    } catch {
      toast("Couldn't copy. Select the text and copy it instead.", { tone: "info" });
    }
  }

  const lastUserId = [...messages].reverse().find((m) => m.role === "user")?.id;
  const lastAssistantId = [...messages].reverse().find((m) => m.role === "assistant")?.id;

  function onEditKey(e: KeyboardEvent<HTMLTextAreaElement>, id: number) {
    if (e.key === "Escape") {
      setEditing(null);
    } else if (e.key === "Enter" && !e.shiftKey && editing?.draft.trim()) {
      e.preventDefault();
      resend(id, editing.draft.trim());
    }
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      {interview && <InterviewBar job={interview.job} step={interview.step} total={interview.total} onEnd={() => send("End interview")} />}

      <div role="log" aria-live="polite" aria-label="Conversation" tabIndex={0} className="scroll-area min-h-0 flex-1 overflow-y-auto focus-visible:-outline-offset-3">
        <div className="mx-auto w-full max-w-[720px] px-4 py-8">
          {messages.length === 0 ? (
            <div className="space-y-8 pt-[6vh] animate-enter">
              <div className="space-y-3 text-center">
                <span aria-hidden="true" className="mx-auto grid size-11 place-items-center rounded-xl bg-brand-700 text-white shadow-[var(--shadow-sm)]">
                  <Icon name="sparkle" className="size-5" />
                </span>
                <h1 className="text-h1">Hi {userName}, what are we preparing for?</h1>
                <p className="text-ink-600">Tell me about a job you&apos;re going for, or start with one of these.</p>
              </div>
              <ul className="grid gap-2 sm:grid-cols-2">
                {suggestions.map((s) => (
                  <li key={s.text}>
                    <button
                      type="button"
                      onClick={() => send(s.text)}
                      disabled={typing}
                      className="group flex min-h-14 w-full items-center gap-3 rounded-[var(--radius-card)] border border-border bg-white px-4 py-3 text-left text-small font-medium text-ink-900 transition-[border-color,box-shadow,background-color] duration-150 hover:border-border-mid hover:shadow-[var(--shadow-md)] disabled:opacity-60"
                    >
                      <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-canvas text-ink-500 ring-1 ring-border transition-colors group-hover:bg-subtle">
                        <Icon name={s.icon} className="size-4" />
                      </span>
                      <span className="flex-1">{s.text}</span>
                      <Icon name="chevron" className="size-4 shrink-0 text-ink-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-ink-700" />
                    </button>
                  </li>
                ))}
              </ul>
              <div className="rounded-[var(--radius-card)] border border-border bg-canvas/70 px-4 py-3">
                <h2 className="caption mb-2">Tips</h2>
                <ul className="grid gap-2 text-small text-ink-700 sm:grid-cols-3">
                  {tips.map((t, i) => (
                    <li key={i} className="flex gap-2">
                      <Icon name={t.icon} className="mt-0.5 size-4 shrink-0 text-ink-600" />
                      <span>{t.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <>
              <h1 className="sr-only">Chat</h1>
              <ol className="space-y-6">
                {messages.map((m) => {
                  if (m.role === "user") {
                    const canEdit = m.id === lastUserId && !typing;
                    const isEditing = editing?.id === m.id;
                    return (
                      <li key={m.id} className="flex flex-col items-end gap-1 animate-enter">
                        {isEditing ? (
                          <form
                            className="w-full max-w-[85%] space-y-2 rounded-2xl border border-brand-700 bg-white p-2 shadow-[var(--shadow-sm)]"
                            onSubmit={(e) => {
                              e.preventDefault();
                              if (editing.draft.trim()) resend(m.id, editing.draft.trim());
                            }}
                          >
                            <label htmlFor={`edit-${m.id}`} className="sr-only">
                              Edit your message
                            </label>
                            <textarea
                              id={`edit-${m.id}`}
                              autoFocus
                              rows={3}
                              value={editing.draft}
                              onChange={(e) => setEditing({ id: m.id, draft: e.currentTarget.value })}
                              onKeyDown={(e) => onEditKey(e, m.id)}
                              className="block w-full resize-none rounded-md px-2 py-1.5 text-body text-ink-900 focus:outline-none"
                            />
                            <div className="flex justify-end gap-2">
                              <Button size="sm" variant="ghost" onClick={() => setEditing(null)}>
                                Cancel
                              </Button>
                              <Button size="sm" type="submit" disabled={!editing.draft.trim()}>
                                Save and resend
                              </Button>
                            </div>
                          </form>
                        ) : (
                          <div className="max-w-[85%] rounded-2xl rounded-br-md bg-subtle px-4 py-2.5 text-ink-900">
                            <p className="sr-only">You said:</p>
                            <MessageText text={m.text} isUser />
                          </div>
                        )}
                        {canEdit && !isEditing && (
                          <Button size="sm" variant="ghost" className="min-h-8 px-2 text-xs text-ink-600" onClick={() => setEditing({ id: m.id, draft: m.text })}>
                            <Icon name="edit" className="size-3.5" />
                            Edit
                          </Button>
                        )}
                      </li>
                    );
                  }

                  const before = m.cards?.filter((c) => c.kind === "feedback") ?? [];
                  const after = m.cards?.filter((c) => c.kind !== "feedback") ?? [];
                  const latest = m.id === lastAssistantId;
                  const actions: CardActions = {
                    send,
                    focusComposer,
                    canRetry: latest && chatState.mode === "interview" && (chatState.step ?? 0) > 0,
                  };
                  return (
                    <li key={m.id} className="flex gap-3 animate-enter">
                      <AssistantMark />
                      <div className="min-w-0 flex-1 space-y-3">
                        <p className="sr-only">Assistant said:</p>
                        {before.map((c, i) => (
                          <ChatCardView key={`b${i}`} card={c} actions={actions} />
                        ))}
                        <div className="text-ink-900">
                          <MessageText text={m.text} />
                        </div>
                        {after.map((c, i) => (
                          <ChatCardView key={`a${i}`} card={c} actions={actions} />
                        ))}
                        <div className="-ml-2 flex items-center gap-0.5 text-ink-600">
                          <Tooltip content="Copy">
                            <Button size="icon-sm" variant="ghost" aria-label="Copy message" onClick={() => copy(m.text)}>
                              <Icon name="copy" className="size-4" />
                            </Button>
                          </Tooltip>
                          <Tooltip content="Helpful">
                            <Button size="icon-sm" variant="ghost" aria-label="Helpful" aria-pressed={m.rating === "up"} onClick={() => rate(m.id, "up")} className={cn(m.rating === "up" && "text-brand-700")}>
                              <Icon name="thumbUp" className="size-4" fill={m.rating === "up" ? "currentColor" : "none"} fillOpacity={0.15} />
                            </Button>
                          </Tooltip>
                          <Tooltip content="Not helpful">
                            <Button size="icon-sm" variant="ghost" aria-label="Not helpful" aria-pressed={m.rating === "down"} onClick={() => rate(m.id, "down")} className={cn(m.rating === "down" && "text-brand-700")}>
                              <Icon name="thumbDown" className="size-4" fill={m.rating === "down" ? "currentColor" : "none"} fillOpacity={0.15} />
                            </Button>
                          </Tooltip>
                        </div>
                        {latest && !typing && m.quick?.length ? (
                          <div role="group" aria-label="Suggested replies" className="flex flex-wrap gap-2">
                            {m.quick.map((q) => (
                              <button
                                key={q}
                                type="button"
                                onClick={() => send(q)}
                                className="inline-flex min-h-9 items-center rounded-full border border-border-mid bg-white px-3.5 text-small font-medium text-ink-900 shadow-[var(--shadow-xs)] transition-colors duration-150 hover:border-border-strong hover:bg-subtle"
                              >
                                {q}
                              </button>
                            ))}
                          </div>
                        ) : null}
                      </div>
                    </li>
                  );
                })}
              </ol>
              {typing && (
                <div className="mt-6 flex items-center gap-3 animate-enter">
                  <AssistantMark />
                  <span className="flex items-center gap-1 py-2">
                    <span aria-hidden="true" className="size-1.5 rounded-full bg-ink-400 motion-safe:animate-dot" />
                    <span aria-hidden="true" className="size-1.5 rounded-full bg-ink-400 motion-safe:animate-dot [animation-delay:160ms]" />
                    <span aria-hidden="true" className="size-1.5 rounded-full bg-ink-400 motion-safe:animate-dot [animation-delay:320ms]" />
                    <span className="sr-only">Assistant is typing</span>
                  </span>
                </div>
              )}
            </>
          )}
          <div ref={endRef} />
        </div>
      </div>
      <div className="mx-auto w-full max-w-[720px] px-4 pb-4">
        <Composer
          key={initialPrompt}
          onSend={(t) => send(t, { refocus: false })}
          initialDraft={initialPrompt}
          busy={typing}
          placeholder={interview ? "Type your answer, or use the mic to dictate…" : undefined}
        />
      </div>
    </div>
  );
}
