import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { AdminDashboard } from "@/components/admin/AdminDashboard";
import { AccessDenied } from "@/components/admin/AccessDenied";
import {
  getDashboardStats,
  getUsers,
  getSiteSettings,
  getSubscriptions,
  getQuizStats,
  getAdminUsers,
} from "@/lib/admin/queries";
import type { UserRole } from "@/lib/admin/types";

export default async function AdminPage() {
  const supabase = await createClient();
  const { data: claimsData } = await supabase.auth.getClaims();

  if (!claimsData?.claims) {
    redirect('/pt/login');
  }

  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('id, email, full_name, role')
    .eq('id', claimsData.claims.sub as string)
    .single();

  if (
    profileError ||
    !profile ||
    !['admin', 'super_admin'].includes(profile.role as string)
  ) {
    return <AccessDenied />;
  }

  const [stats, users, settings, subscriptions, quizStats, adminUsers] =
    await Promise.all([
      getDashboardStats(),
      getUsers(),
      getSiteSettings(),
      getSubscriptions(),
      getQuizStats(),
      getAdminUsers(),
    ]);

  return (
    <AdminDashboard
      adminProfile={{
        id: profile.id as string,
        email: profile.email as string,
        full_name: profile.full_name as string | null,
        role: profile.role as UserRole,
      }}
      initialStats={stats}
      initialSettings={settings}
      initialUsers={users}
      initialSubscriptions={subscriptions}
      initialQuizStats={quizStats}
      initialAdminUsers={adminUsers}
    />
  );
}
