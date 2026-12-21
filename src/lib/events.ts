/** Window events used to signal between parts of the app that don't share state. */

/** "New chat": the home chat resets even when the URL doesn't change. */
export const NEW_CHAT_EVENT = "jobsearch:new-chat";
/** Opens the command menu (also Cmd/Ctrl+K). */
export const OPEN_COMMAND_EVENT = "jobsearch:open-command";
/** Opens the keyboard shortcuts list (also "?"). */
export const OPEN_SHORTCUTS_EVENT = "jobsearch:open-shortcuts";
/** Asks the home chat to send a message; the text waits in sessionStorage. */
export const ASK_EVENT = "jobsearch:ask";
export const ASK_KEY = "jobsearch.pendingAsk";

/** Send a message to the home chat, from anywhere. Navigates to /home if needed. */
export function askChat(text: string, navigate: (href: string) => void) {
  sessionStorage.setItem(ASK_KEY, text);
  if (window.location.pathname === "/home" && !new URLSearchParams(window.location.search).get("chat")) {
    window.dispatchEvent(new Event(ASK_EVENT));
  } else {
    navigate("/home");
  }
}

/** True when the platform uses ⌘ rather than Ctrl for shortcuts. */
export const isMac = () => typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform);
