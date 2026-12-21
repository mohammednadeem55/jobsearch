import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Icon } from "@/components/ui";

export type ChatRole = "assistant" | "user";

/** Turns [label](/path) into in-app links; everything else stays plain text. */
function inline(text: string, isUser: boolean): ReactNode[] {
  const parts: ReactNode[] = [];
  const re = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  while ((match = re.exec(text))) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    parts.push(
      <Link
        key={match.index}
        href={match[2]}
        className={cn("font-semibold text-brand-700 underline decoration-brand-200 underline-offset-4 hover:decoration-brand-700", isUser && "text-brand-800")}
      >
        {match[1]}
      </Link>,
    );
    last = re.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

/**
 * Simple formatting: blank lines split paragraphs, single line breaks are kept,
 * and runs of "- " lines become a bulleted list.
 */
function Formatted({ text, isUser }: { text: string; isUser: boolean }) {
  const blocks: ReactNode[] = [];
  let lines: string[] = [];
  let bullets: string[] = [];

  const flushLines = () => {
    if (lines.length) {
      blocks.push(
        <p key={blocks.length} className="whitespace-pre-wrap">
          {inline(lines.join("\n"), isUser)}
        </p>,
      );
      lines = [];
    }
  };
  const flushBullets = () => {
    if (bullets.length) {
      blocks.push(
        <ul key={blocks.length} className="list-disc space-y-1 pl-5 marker:text-ink-400">
          {bullets.map((b, i) => (
            <li key={i}>{inline(b, isUser)}</li>
          ))}
        </ul>,
      );
      bullets = [];
    }
  };

  for (const line of text.split("\n")) {
    if (line.startsWith("- ")) {
      flushLines();
      bullets.push(line.slice(2));
    } else if (!line.trim()) {
      flushLines();
      flushBullets();
    } else {
      flushBullets();
      lines.push(line);
    }
  }
  flushLines();
  flushBullets();
  return <div className="space-y-3">{blocks}</div>;
}

/** Formatted message text (paragraphs, bullets, in-app links). */
export function MessageText({ text, isUser = false }: { text: string; isUser?: boolean }) {
  return <Formatted text={text} isUser={isUser} />;
}

/** The assistant's mark next to its messages. */
export function AssistantMark() {
  return (
    <span aria-hidden="true" className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-lg bg-brand-700 text-white shadow-[var(--shadow-xs)]">
      <Icon name="sparkle" className="size-4" />
    </span>
  );
}

/** A simple read-only message (used for saved chats and previews). */
export function ChatMessage({ role, text }: { role: ChatRole; text: string }) {
  const isUser = role === "user";
  return isUser ? (
    <li className="flex justify-end animate-enter">
      <div className="max-w-[85%] rounded-2xl rounded-br-md bg-subtle px-4 py-2.5 text-ink-900">
        <p className="sr-only">You said:</p>
        <Formatted text={text} isUser />
      </div>
    </li>
  ) : (
    <li className="flex gap-3 animate-enter">
      <AssistantMark />
      <div className="min-w-0 flex-1 text-ink-900">
        <p className="sr-only">Assistant said:</p>
        <Formatted text={text} isUser={false} />
      </div>
    </li>
  );
}
