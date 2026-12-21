"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { createPortal } from "react-dom";
import { Avatar, Icon, Kbd } from "@/components/ui";
import { cn } from "@/lib/cn";
import { OPEN_SHORTCUTS_EVENT } from "@/lib/events";
import { clearSession, initials, useSession } from "@/lib/session";

const itemBase =
  "flex min-h-10 w-full items-center gap-2.5 rounded-md px-2.5 text-left text-small font-medium outline-none transition-colors focus-visible:outline-none";
const itemClass = `${itemBase} text-ink-700 hover:bg-subtle hover:text-ink-900 focus-visible:bg-subtle focus-visible:text-ink-900`;
const dangerItemClass = `${itemBase} text-danger-700 hover:bg-danger-50 focus-visible:bg-danger-50`;

type Place = { left: number; bottom: number; width: number };

/**
 * The signed-in user at the bottom of the sidebar, with an account menu.
 * The menu renders in a portal with fixed positioning, so the sidebar's
 * scroll and overflow never clip it: above the trigger when the sidebar is
 * expanded, to the right of the rail when it is collapsed.
 * Keyboard: menu button pattern (arrows, Home/End, Escape returns focus).
 */
export function UserMenu({ onNavigate }: { onNavigate?: () => void }) {
  const user = useSession();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [place, setPlace] = useState<Place | null>(null);
  const button = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  // Which item to focus when the menu opens: first, last, or none (mouse).
  const focusOnOpen = useRef<"first" | "last" | null>(null);
  const menuId = useId();
  const buttonId = useId();

  const items = () => Array.from(menu.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? []);

  function openMenu(focus: "first" | "last" | null) {
    focusOnOpen.current = focus;
    setOpen(true);
  }

  function closeMenu(returnFocus = true) {
    setOpen(false);
    if (returnFocus) button.current?.focus();
  }

  // Position against the trigger, and follow it on resize or sidebar toggle.
  useLayoutEffect(() => {
    if (!open) return;
    const measure = () => {
      const r = button.current!.getBoundingClientRect();
      const rail = r.width < 100;
      setPlace(
        rail
          ? { left: (button.current!.closest("aside")?.getBoundingClientRect().right ?? r.right) + 8, bottom: window.innerHeight - r.bottom, width: 240 }
          : { left: r.left, bottom: window.innerHeight - r.top + 8, width: Math.max(240, r.width) },
      );
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(button.current!);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [open]);

  useEffect(() => {
    if (!open || !place) return;
    const which = focusOnOpen.current;
    if (which) {
      const list = items();
      (which === "first" ? list[0] : list[list.length - 1])?.focus();
      focusOnOpen.current = null;
    }
  }, [open, place]);

  // Click outside closes without stealing focus back.
  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!menu.current?.contains(t) && !button.current?.contains(t)) closeMenu(false);
    };
    window.addEventListener("pointerdown", onPointer);
    return () => window.removeEventListener("pointerdown", onPointer);
  }, [open]);

  function onMenuKey(e: ReactKeyboardEvent) {
    const list = items();
    const i = list.indexOf(document.activeElement as HTMLElement);
    const go = (n: number) => list[(n + list.length) % list.length]?.focus();
    if (e.key === "ArrowDown") go(i + 1);
    else if (e.key === "ArrowUp") go(i - 1);
    else if (e.key === "Home") go(0);
    else if (e.key === "End") go(list.length - 1);
    else if (e.key === "Escape") {
      // Close only the menu, not the mobile drawer around it.
      e.stopPropagation();
      closeMenu();
    }
    else if (e.key === "Tab") closeMenu(false);
    else return;
    if (e.key !== "Tab") e.preventDefault();
  }

  const done = () => {
    closeMenu(false);
    onNavigate?.();
  };

  return (
    <>
      <button
        ref={button}
        id={buttonId}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => (open ? closeMenu(false) : openMenu(null))}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            openMenu(e.key === "ArrowDown" ? "first" : "last");
          } else if ((e.key === "Enter" || e.key === " ") && !open) {
            e.preventDefault();
            openMenu("first");
          }
        }}
        data-tip={user.name}
        className={cn(
          "flex min-h-12 w-full items-center gap-2.5 rounded-[var(--radius-control)] px-2 text-left transition-colors hover:bg-subtle md:sidebar-collapsed:justify-center md:sidebar-collapsed:px-0",
          open && "bg-subtle",
        )}
      >
        <Avatar initials={initials(user.name)} />
        <span className="min-w-0 flex-1 md:sidebar-collapsed:sr-only">
          <span className="block truncate text-small font-semibold text-ink-900">{user.name}</span>
          <span className="block truncate text-xs text-ink-600">{user.email}</span>
          <span className="sr-only">, account menu</span>
        </span>
        <Icon name="chevron" className={cn("size-4 text-ink-500 transition-transform duration-150 md:sidebar-collapsed:hidden", open ? "rotate-90" : "-rotate-90")} />
      </button>

      {open &&
        place &&
        createPortal(
          <div
            ref={menu}
            id={menuId}
            role="menu"
            aria-labelledby={buttonId}
            onKeyDown={onMenuKey}
            style={{ left: place.left, bottom: place.bottom, width: place.width }}
            className="fixed z-[80] origin-bottom-left rounded-xl border border-border bg-white p-2 shadow-[var(--shadow-lg)] animate-pop"
          >
            <div className="flex items-center gap-3 px-2.5 pb-3 pt-1.5">
              <Avatar initials={initials(user.name)} />
              <div className="min-w-0">
                <p className="truncate text-small font-semibold text-ink-900">{user.name}</p>
                <p className="truncate text-xs text-ink-600">{user.email}</p>
              </div>
            </div>
            <div role="separator" className="-mx-2 mb-2 border-t border-border" />
            <Link href="/profile" role="menuitem" tabIndex={-1} onClick={done} className={itemClass}>
              <Icon name="user" className="size-4 text-ink-500" /> Profile
            </Link>
            <button
              type="button"
              role="menuitem"
              tabIndex={-1}
              onClick={() => {
                done();
                window.dispatchEvent(new Event(OPEN_SHORTCUTS_EVENT));
              }}
              className={itemClass}
            >
              <Icon name="keyboard" className="size-4 text-ink-500" />
              <span className="flex-1">Keyboard shortcuts</span>
              <Kbd>?</Kbd>
            </button>
            <div role="separator" className="-mx-2 my-2 border-t border-border" />
            <button
              type="button"
              role="menuitem"
              tabIndex={-1}
              onClick={() => {
                done();
                clearSession();
                router.push("/");
              }}
              className={dangerItemClass}
            >
              <Icon name="logout" className="size-4" /> Log out
            </button>
          </div>,
          document.body,
        )}
    </>
  );
}
