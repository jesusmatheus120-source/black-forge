export type UserRole = 'user' | 'admin' | 'super_admin' | 'suporte';
export type UserStatus = 'active' | 'suspended' | 'cancelled';
export type Plan = 'recruta' | 'elite' | 'comando';
export type BillingCycle = 'monthly' | 'annual';
export type SubscriptionStatus = 'active' | 'cancelled' | 'past_due';
export type SettingKey =
  | 'banner_active'
  | 'quiz_active'
  | 'plans_page_public'
  | 'maintenance_mode'
  | 'new_registrations';

export type AdminSection =
  | 'dashboard'
  | 'users'
  | 'subscriptions'
  | 'quiz'
  | 'settings'
  | 'permissions';

export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  role: UserRole;
  status: UserStatus;
  created_at: string;
  updated_at: string;
  last_sign_in_at: string | null;
  marketing_consent: boolean;
  marketing_consent_at: string | null;
  locale: string;
}

export interface Subscription {
  id: string;
  user_id: string;
  plan: Plan;
  billing_cycle: BillingCycle;
  status: SubscriptionStatus;
  amount: number;
  started_at: string;
  next_billing_at: string | null;
  cancelled_at: string | null;
  created_at: string;
}

export interface SubscriptionWithProfile extends Subscription {
  profile: { email: string; full_name: string | null } | null;
}

export interface ProfileWithSubscription extends Profile {
  subscription: Subscription | null;
}

export interface QuizResponse {
  id: string;
  user_id: string | null;
  session_id: string;
  completed: boolean;
  current_step: number;
  answers: Record<string, unknown>;
  started_at: string;
  completed_at: string | null;
}

export interface SiteSetting {
  key: SettingKey;
  value: string;
  updated_at: string;
  updated_by: string | null;
}

export interface DashboardStats {
  totalUsers: number;
  activeSubscriptions: number;
  mrr: number;
  quizConversionRate: number;
  planCounts: { recruta: number; elite: number; comando: number };
}

export interface QuizStepStat {
  step: number;
  label: string;
  reached: number;
  rate: number;
}

export interface QuizStats {
  totalStarted: number;
  totalCompleted: number;
  completionRate: number;
  stepStats: QuizStepStat[];
}

export interface ActionResult {
  success: boolean;
  error?: string;
}

export interface AdminDashboardProps {
  adminProfile: Pick<Profile, 'id' | 'email' | 'full_name' | 'role'>;
  initialStats: DashboardStats;
  initialSettings: SiteSetting[];
  initialUsers: ProfileWithSubscription[];
  initialSubscriptions: SubscriptionWithProfile[];
  initialQuizStats: QuizStats;
  initialAdminUsers: Pick<Profile, 'id' | 'email' | 'full_name' | 'role' | 'created_at'>[];
}
