import { cn } from "@/lib/cn";

export type ChatRole = "interviewer" | "candidate";

export function ChatMessage({ role, text }: { role: ChatRole; text: string }) {
  const isCandidate = role === "candidate";
  return (
    <li className={cn("flex", isCandidate ? "justify-end" : "justify-start")}>
      <div
        className={cn(
          "max-w-[85%] rounded-2xl px-4 py-3",
          isCandidate
            ? "bg-brand-700 text-white"
            : "border border-border bg-surface-muted text-ink-900",
        )}
      >
        <p className={cn("mb-1 text-xs font-semibold", isCandidate ? "text-brand-100" : "text-ink-600")}>
          {isCandidate ? "You" : "Interviewer"}
        </p>
        <p>{text}</p>
      </div>
    </li>
  );
}
