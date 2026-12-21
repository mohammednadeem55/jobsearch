import type { Metadata } from "next";
import { AppPage } from "@/components/app";
import { ProfileCompletion } from "@/components/dashboard";
import { ProfileForm } from "@/components/profile/ProfileForm";
import { Card } from "@/components/ui";

export const metadata: Metadata = { title: "Profile" };

export default function ProfilePage() {
  return (
    <AppPage
      title="Profile"
      description="Optional, but the more we know, the better your prep and resumes. Saved in this browser only."
    >
      <Card>
        <ProfileCompletion showLink={false} />
      </Card>
      <ProfileForm />
    </AppPage>
  );
}
