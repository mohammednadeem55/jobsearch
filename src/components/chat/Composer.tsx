"use client";

import { useLayoutEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { Button, Icon, Kbd, toast } from "@/components/ui";
import { cn } from "@/lib/cn";
import { useSpeech } from "@/lib/useSpeech";

const MAX_LINES = 6;

/**
 * Message box. Enter sends, Shift+Enter adds a new line. The mic dictates
 * into the box (where the browser supports speech recognition); nothing is
 * sent until you press Send.
 */
export function Composer({
  onSend,
  initialDraft = "",
  busy = false,
  placeholder = "Ask anything, or paste a job posting…",
}: {
  onSend: (text: string) => void;
  initialDraft?: string;
  /** True while the assistant is replying: typing is allowed, sending is not. */
  busy?: boolean;
  placeholder?: string;
}) {
  const [draft, setDraft] = useState(initialDraft);
  const box = useRef<HTMLTextAreaElement>(null);
  const base = useRef("");
  const speech = useSpeech(
    (heard) => setDraft(base.current ? `${base.current} ${heard}` : heard),
    (message) => toast(message, { tone: "info" }),
  );

  // Grow with the text, up to about six lines, then scroll inside the box.
  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const lineHeight = parseFloat(getComputedStyle(el).lineHeight) || 24;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, lineHeight * MAX_LINES + 16)}px`;
  }, [draft]);

  function send() {
    const text = draft.trim();
    if (!text || busy) return;
    if (speech.listening) speech.stop();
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

  function toggleMic() {
    if (!speech.supported) {
      toast("Voice input needs Chrome, Edge or Safari. You can type your answer instead.", { tone: "info" });
      return;
    }
    if (speech.listening) {
      speech.stop();
    } else {
      base.current = draft.trim();
      speech.start();
    }
    box.current?.focus();
  }

  return (
    <form
      onSubmit={onSubmit}
      className={cn(
        "rounded-[14px] border bg-white p-2 shadow-[var(--shadow-md)] transition-[box-shadow,border-color] duration-150",
        speech.listening ? "border-danger-700/50" : "border-border-mid focus-within:border-brand-700",
      )}
    >
      <label htmlFor="composer" className="sr-only">
        Message
      </label>
      <textarea
        id="composer"
        ref={box}
        rows={1}
        value={draft}
        onChange={(e) => setDraft(e.currentTarget.value)}
        onKeyDown={onKeyDown}
        placeholder={speech.listening ? "Listening…" : placeholder}
        aria-describedby="composer-hint"
        className="block max-h-48 min-h-10 w-full resize-none bg-transparent px-2.5 py-2 text-body text-ink-900 placeholder:text-ink-600 focus:outline-none"
      />
      <div className="flex items-center justify-between gap-2 pl-2.5">
        <p id="composer-hint" className="flex min-w-0 items-center gap-1.5 text-xs text-ink-600">
          {/* Always in the DOM so screen readers announce the change to "Listening". */}
          <span role="status" className={speech.listening ? "inline-flex items-center gap-2 font-semibold text-danger-700" : "sr-only"}>
            {speech.listening && (
              <>
                <span aria-hidden="true" className="size-2 rounded-full bg-danger-700 motion-safe:animate-pulse-ring" />
                Listening… speak, then press Send
              </>
            )}
          </span>
          {!speech.listening && (
            <span className="hidden items-center gap-1.5 sm:inline-flex">
              <Kbd>Enter</Kbd> to send, <Kbd>Shift</Kbd> + <Kbd>Enter</Kbd> for a new line
            </span>
          )}
        </p>
        <div className="flex items-center gap-1.5">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleMic}
            aria-pressed={speech.supported ? speech.listening : undefined}
            aria-disabled={!speech.supported || undefined}
            aria-label={
              !speech.supported ? "Voice input (not supported in this browser)" : speech.listening ? "Stop voice input" : "Dictate with your voice"
            }
            title={!speech.supported ? "Voice input needs Chrome, Edge or Safari" : undefined}
            className={speech.listening ? "bg-danger-50 text-danger-700 hover:bg-danger-50 hover:text-danger-700" : undefined}
          >
            <Icon name="mic" className="size-5" />
          </Button>
          <Button type="submit" disabled={!draft.trim() || busy}>
            <Icon name="send" className="size-4" />
            Send
          </Button>
        </div>
      </div>
    </form>
  );
}
