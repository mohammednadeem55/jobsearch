"use client";

/** Client hooks for the mock data the user can change (stored in this browser). */
import { useLocalStore } from "@/lib/useLocalStore";
import { applications, appliedJobsStore, userApplications, type Application } from "./applications";
import { readNotificationsStore, withReadState } from "./notifications";
import { profileStore, profileTasksFor } from "./profile";

/** Mock applications plus the ones the user made in this browser, newest first. */
export function useAllApplications(): Application[] {
  return [...userApplications(useLocalStore(appliedJobsStore)), ...applications];
}

export function useAppliedJobs() {
  return useLocalStore(appliedJobsStore);
}

/** Notifications with their live unread state. */
export function useNotifications() {
  return withReadState(useLocalStore(readNotificationsStore));
}

export function useProfile() {
  return useLocalStore(profileStore);
}

export function useProfileTasks() {
  return profileTasksFor(useProfile());
}
