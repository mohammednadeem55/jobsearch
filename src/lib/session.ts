"use client";

import { useSyncExternalStore } from "react";

/**
 * Mock session kept in localStorage until there is a real backend.
 * Nothing is sent anywhere; clearing it signs the user out.
 */
export type Session = { name: string; email: string };

const KEY = "jobsearch.session";
const CHANGE_EVENT = "jobsearch:session";

export const demoUser: Session = { name: "Demo User", email: "demo@jobsearch.app" };

export function setSession(session: Session) {
  localStorage.setItem(KEY, JSON.stringify(session));
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function clearSession() {
  localStorage.removeItem(KEY);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

// Return the raw string so the snapshot is stable between renders.
function getSnapshot() {
  return localStorage.getItem(KEY);
}

function getServerSnapshot() {
  return null;
}

function parse(raw: string | null): Session {
  if (!raw) return demoUser;
  try {
    const value = JSON.parse(raw) as Partial<Session>;
    return {
      name: value.name?.trim() || demoUser.name,
      email: value.email?.trim() || demoUser.email,
    };
  } catch {
    return demoUser;
  }
}

/** The signed-in user, or the demo user when nothing is stored. */
export function useSession(): Session {
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return parse(raw);
}

export function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  return (parts.length > 1 ? parts[0][0] + parts[parts.length - 1][0] : parts[0]?.[0] ?? "?").toUpperCase();
}

export function firstName(name: string) {
  return name.trim().split(/\s+/)[0] || demoUser.name;
}
