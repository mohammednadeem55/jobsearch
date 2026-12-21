import Link from "next/link";
import { attention } from "@/data/dashboard";

export function AttentionList() {
  if (attention.length === 0) {
    return <p className="text-sm text-ink-600">Nothing needs your attention right now.</p>;
  }
  return (
    <ul className="space-y-2">
      {attention.map((a) => (
        <li key={a.id}>
          <Link
            href={a.href}
            className="block rounded-[var(--radius-control)] border border-border border-l-4 border-l-brand-700 bg-white p-3 text-sm text-ink-900 hover:bg-brand-50"
          >
            {a.text}
          </Link>
        </li>
      ))}
    </ul>
  );
}
