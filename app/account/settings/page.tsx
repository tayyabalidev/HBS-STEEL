import type { Metadata } from "next";
import { AccountSettingsPageView } from "@/components/auth/account-settings-form";

export const metadata: Metadata = {
  title: "Account Settings",
  description: "Manage your personal account settings for HBS Steel Solutions.",
};

export default function AccountSettingsPage() {
  return <AccountSettingsPageView />;
}
