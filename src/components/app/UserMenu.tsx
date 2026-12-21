"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { Avatar, Icon, Kbd } from "@/components/ui";
import { OPEN_SHORTCUTS_EVENT } from "@/lib/events";
import { clearSession, initials, useSession } from "@/lib/session";

const itemClass =
  "flex min-h-10 w-full items-center gap-2.5 rounded-md px-2.5 text-left text-small font-medium text-ink-700 transition-colors hover:bg-subtle hover:text-ink-900";

/**
 * The signed-in user at the bottom of the sidebar. A disclosure button opens a
 * small menu above it; Escape or clicking elsewhere closes it.
 */
export function UserMenu({ onNavigate }: { onNavigate?: () => void }) {
  const user = useSession();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const close = () => {
    setOpen(false);
    onNavigate?.();
  };

  return (
    <div
      ref={root}
      className="relative"
      onBlur={(e) => !root.current?.contains(e.relatedTarget as Node) && setOpen(false)}
    >
      {open && (
        <div id={menuId} className="absolute inset-x-0 bottom-full mb-2 md:sidebar-collapsed:right-auto md:sidebar-collapsed:w-56 rounded-[var(--radius-card)] border border-border bg-white p-1.5 shadow-[var(--shadow-lg)] animate-pop">
          <ul className="space-y-px">
            <li>
              <Link href="/profile" onClick={close} className={itemClass}>
                <Icon name="user" className="size-4" /> Profile
              </Link>
            </li>
            <li>
              <button
                type="button"
                onClick={() => {
                  close();
                  window.dispatchEvent(new Event(OPEN_SHORTCUTS_EVENT));
                }}
                className={itemClass}
              >
                <Icon name="keyboard" className="size-4" />
                <span className="flex-1">Keyboard shortcuts</span>
                <Kbd>?</Kbd>
              </button>
            </li>
            <li className="my-1 border-t border-border" role="separator" />
            <li>
              <button
                type="button"
                onClick={() => {
                  close();
                  clearSession();
                  router.push("/");
                }}
                className={itemClass}
              >
                <Icon name="logout" className="size-4" /> Log out
              </button>
            </li>
          </ul>
        </div>
      )}
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((v) => !v)}
        data-tip={user.name}
        className="flex min-h-12 w-full items-center gap-2.5 rounded-[var(--radius-control)] px-2 text-left transition-colors hover:bg-subtle md:sidebar-collapsed:justify-center md:sidebar-collapsed:px-0"
      >
        <Avatar initials={initials(user.name)} />
        <span className="min-w-0 flex-1 md:sidebar-collapsed:sr-only">
          <span className="block truncate text-small font-semibold text-ink-900">{user.name}</span>
          <span className="block truncate text-xs text-ink-600">{user.email}</span>
        </span>
        <Icon name="chevron" className={`size-4 text-ink-600 md:sidebar-collapsed:hidden transition-transform duration-150 ${open ? "rotate-90" : "-rotate-90"}`} />
        <span className="sr-only">Account menu</span>
      </button>
    </div>
  );
}
