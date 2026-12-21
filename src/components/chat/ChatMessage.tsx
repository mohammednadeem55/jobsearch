import { cn } from "@/lib/cn";

export type ChatRole = "assistant" | "user";

export function ChatMessage({ role, text }: { role: ChatRole; text: string }) {
  const isUser = role === "user";
  return (
    <li className={cn("flex gap-3", isUser && "flex-row-reverse")}>
      <span
        aria-hidden="true"
        className={cn(
          "grid size-8 shrink-0 place-items-center rounded-full text-xs font-semibold",
          isUser ? "bg-brand-100 text-brand-800" : "bg-brand-700 text-white",
        )}
      >
        {isUser ? "You" : "J"}
      </span>
      <div
        className={cn(
          "max-w-[80%] rounded-2xl px-4 py-3",
          isUser ? "bg-brand-700 text-white" : "border border-border bg-surface-muted text-ink-900",
        )}
      >
        <p className="sr-only">{isUser ? "You said:" : "Assistant said:"}</p>
        <p className="whitespace-pre-wrap">{text}</p>
      </div>
    </li>
  );
}
