"use client";

import { useState, type FormEvent, type KeyboardEvent } from "react";
import { Button } from "@/components/ui";

/**
 * Message box. Enter sends, Shift+Enter adds a new line.
 * The mic button is a placeholder for voice input.
 */
export function Composer({
  onSend,
  initialDraft = "",
  busy = false,
}: {
  onSend: (text: string) => void;
  initialDraft?: string;
  /** True while the assistant is replying: typing is allowed, sending is not. */
  busy?: boolean;
}) {
  const [draft, setDraft] = useState(initialDraft);

  function send() {
    const text = draft.trim();
    if (!text || busy) return;
    onSend(text);
    setDraft("");
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    send();
  }

  function onKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      send();
    }
  }

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-border-strong bg-white p-2 shadow-sm focus-within:ring-2 focus-within:ring-brand-700">
      <label htmlFor="composer" className="sr-only">
        Message
      </label>
      <textarea
        id="composer"
        rows={2}
        value={draft}
        onChange={(e) => setDraft(e.currentTarget.value)}
        onKeyDown={onKeyDown}
        placeholder="Ask anything, or paste a job posting…"
        aria-describedby="composer-hint"
        className="block w-full resize-none bg-transparent px-2 py-1.5 text-base text-ink-900 placeholder:text-ink-600 focus:outline-none"
      />
      <div className="flex items-center justify-between gap-2">
        <p id="composer-hint" className="px-2 text-xs text-ink-600">
          Enter to send, Shift + Enter for a new line
        </p>
        <div className="flex gap-2">
          <Button variant="ghost" aria-disabled="true" title="Voice input is coming soon">
            <span aria-hidden="true">🎙️</span>
            <span className="sr-only">Voice input (coming soon)</span>
          </Button>
          <Button type="submit" disabled={!draft.trim() || busy}>
            Send
          </Button>
        </div>
      </div>
    </form>
  );
}
