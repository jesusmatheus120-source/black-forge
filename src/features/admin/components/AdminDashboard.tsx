"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ToastProvider } from "./ToastProvider";
import { AdminSidebar } from "./AdminSidebar";
import { AdminTopBar } from "./AdminTopBar";
import { DashboardSection } from "./sections/DashboardSection";
import { UsersSection } from "./sections/UsersSection";
import { SubscriptionsSection } from "./sections/SubscriptionsSection";
import { QuizSection } from "./sections/QuizSection";
import { SettingsSection } from "./sections/SettingsSection";
import { PermissionsSection } from "./sections/PermissionsSection";
import type { AdminDashboardProps, AdminSection } from "@/features/admin/lib/types";

export function AdminDashboard({
  adminProfile,
  initialStats,
  initialSettings,
  initialUsers,
  initialSubscriptions,
  initialQuizStats,
  initialAdminUsers,
}: AdminDashboardProps) {
  const [activeSection, setActiveSection] = useState<AdminSection>('dashboard');

  return (
    <ToastProvider>
      <div className="fixed inset-0 z-0 flex bg-[#050507] text-branco-cinza">
        <AdminSidebar
          activeSection={activeSection}
          onSectionChange={setActiveSection}
          adminProfile={adminProfile}
        />
        <div className="flex flex-col flex-1 min-w-0">
          <AdminTopBar section={activeSection} adminProfile={adminProfile} />
          <main className="flex-1 overflow-y-auto">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeSection}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
                className="p-6 min-h-full"
              >
                {activeSection === 'dashboard' && (
                  <DashboardSection
                    stats={initialStats}
                    settings={initialSettings}
                  />
                )}
                {activeSection === 'users' && (
                  <UsersSection users={initialUsers} />
                )}
                {activeSection === 'subscriptions' && (
                  <SubscriptionsSection subscriptions={initialSubscriptions} />
                )}
                {activeSection === 'quiz' && (
                  <QuizSection quizStats={initialQuizStats} />
                )}
                {activeSection === 'settings' && (
                  <SettingsSection settings={initialSettings} />
                )}
                {activeSection === 'permissions' && (
                  <PermissionsSection
                    adminUsers={initialAdminUsers}
                    currentUserId={adminProfile.id}
                    currentUserRole={adminProfile.role}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
      </div>
    </ToastProvider>
  );
}
