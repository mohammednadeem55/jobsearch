import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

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
        className={cn("font-medium underline underline-offset-4", isUser ? "text-white" : "text-brand-700")}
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
        <ul key={blocks.length} className="list-disc space-y-1 pl-5">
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

export function ChatMessage({ role, text }: { role: ChatRole; text: string }) {
  const isUser = role === "user";
  return (
    <li className={cn("flex gap-3 animate-enter", isUser && "flex-row-reverse")}>
      <span
        aria-hidden="true"
        className={cn(
          "grid size-8 shrink-0 place-items-center rounded-full text-xs font-semibold",
          isUser ? "bg-brand-100 text-brand-800" : "bg-gradient-to-br from-brand-600 to-navy-800 text-white",
        )}
      >
        {isUser ? "You" : "J"}
      </span>
      <div
        className={cn(
          "max-w-[85%] rounded-2xl px-4 py-3 leading-relaxed sm:max-w-[80%]",
          isUser
            ? "rounded-tr-md bg-brand-700 text-white shadow-[var(--shadow-sm)]"
            : "rounded-tl-md border border-border bg-white text-ink-900 shadow-[var(--shadow-xs)]",
        )}
      >
        <p className="sr-only">{isUser ? "You said:" : "Assistant said:"}</p>
        <Formatted text={text} isUser={isUser} />
      </div>
    </li>
  );
}
