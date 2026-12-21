"use client";

import { useSyncExternalStore } from "react";

/**
 * Collapsed/expanded state of the sidebar and the home dashboard (desktop).
 * Stored in localStorage and mirrored on <html data-sidebar / data-dashboard>,
 * which CSS reads (the sidebar-collapsed: and dash-collapsed: variants), so
 * the saved layout shows on first paint with no flash. See panelScript.
 */
export type Panel = "sidebar" | "dashboard";

const key = (panel: Panel) => `jobsearch.${panel}`;

export function isCollapsed(panel: Panel) {
  return document.documentElement.getAttribute(`data-${panel}`) === "collapsed";
}

export function setCollapsed(panel: Panel, collapsed: boolean) {
  const value = collapsed ? "collapsed" : "expanded";
  document.documentElement.setAttribute(`data-${panel}`, value);
  try {
    localStorage.setItem(key(panel), value);
  } catch {
    // Storage can be blocked; the layout still changes for this visit.
  }
}

export const togglePanel = (panel: Panel) => setCollapsed(panel, !isCollapsed(panel));

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-sidebar", "data-dashboard"] });
  return () => observer.disconnect();
}

/** True while the panel is collapsed. False on the server and during hydration. */
export function usePanelCollapsed(panel: Panel) {
  return useSyncExternalStore(subscribe, () => isCollapsed(panel), () => false);
}
