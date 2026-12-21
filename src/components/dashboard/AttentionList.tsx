import Link from "next/link";
import { Icon } from "@/components/ui";
import { attention } from "@/data/dashboard";

export function AttentionList() {
  if (attention.length === 0) {
    return <p className="text-small text-ink-600">Nothing needs your attention right now.</p>;
  }
  return (
    <ul className="space-y-2">
      {attention.map((a) => (
        <li key={a.id}>
          <Link
            href={a.href}
            className="group flex items-start gap-3 rounded-[var(--radius-card)] border border-border bg-white p-3 text-small text-ink-900 shadow-[var(--shadow-xs)] transition-[border-color,box-shadow] duration-200 hover:border-brand-200 hover:shadow-[var(--shadow-md)]"
          >
            <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700">
              <Icon name="alert" className="size-4" />
            </span>
            <span className="flex-1">{a.text}</span>
            <Icon name="chevron" className="mt-1 size-4 shrink-0 text-ink-600 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
