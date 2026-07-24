import { requireAdminContext } from "@/features/admin/lib/auth";
import { getSiteSettings } from "@/features/admin/lib/queries";
import { SettingsSection } from "@/features/admin/components/sections/SettingsSection";

export default async function AdminSettingsPage() {
  await requireAdminContext();
  const settings = await getSiteSettings();
  return <SettingsSection settings={settings} />;
}
