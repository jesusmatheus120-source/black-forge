export type UserRole = 'user' | 'admin' | 'super_admin' | 'suporte';
export type UserStatus = 'active' | 'suspended' | 'cancelled';
export type Plan = 'recruta' | 'elite' | 'comando';
export type BillingCycle = 'monthly' | 'annual';
export type SubscriptionStatus = 'active' | 'cancelled' | 'past_due';
export type SettingKey =
  | 'quiz_active'
  | 'plans_page_public'
  | 'maintenance_mode'
  | 'wheel_active'
  | 'new_registrations';

export type AdminSection =
  | 'dashboard'
  | 'users'
  | 'subscriptions'
  | 'quiz'
  | 'settings'
  | 'permissions'
  | 'audit'
  | 'emails'
  | 'ai';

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

// Corresponde ao schema real criado pela migração 0005_quiz_responses.sql
// (o tipo anterior tinha started_at/completed_at, que nunca existiram).
export interface QuizResponse {
  id: string;
  user_id: string | null;
  session_id: string;
  current_step: number;
  completed: boolean;
  answers: Record<string, unknown>;
  sensitive_answers: Record<string, unknown>;
  special_consent: boolean;
  special_consent_at: string | null;
  special_consent_version: string | null;
  special_consent_locale: string | null;
  special_consent_origin: string;
  created_at: string;
  updated_at: string;
}

export interface QuizResponseWithProfile extends QuizResponse {
  profile: { email: string; full_name: string | null } | null;
}

export interface SiteSetting {
  key: SettingKey;
  value: string;
  updated_at: string;
  updated_by: string | null;
}

export interface DashboardMetrics {
  totalUsers: number;
  newUsers7d: number;
  newUsers30d: number;
  quizStarted: number;
  quizCompleted: number;
  quizConversionRate: number;
  stepStats: QuizStepStat[];
  wheelDiscountsByTier: { percent: 5 | 10 | 15; count: number }[];
  registrationsByDay: { date: string; count: number }[];
  activeSubscriptions: number;
  mrr: number;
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

// ── Paginação/filtros server-side ──────────────────────────────────────

export interface PageResult<T> {
  rows: T[];
  total: number;
  page: number;
  pageSize: number;
}

export type UserSortColumn = 'created_at' | 'last_sign_in_at' | 'email' | 'full_name';
export type SortDirection = 'asc' | 'desc';

export interface UsersQueryParams {
  page: number;
  pageSize: number;
  search?: string;
  role?: UserRole | 'all';
  status?: UserStatus | 'all';
  dateFrom?: string;
  dateTo?: string;
  sortBy?: UserSortColumn;
  sortDir?: SortDirection;
}

export interface UserDetail extends ProfileWithSubscription {
  quizResponse: QuizResponse | null;
  wheelSpin: { result_percent: 5 | 10 | 15; code: string; spun_at: string } | null;
}

export type QuizAssociationFilter = 'all' | 'anonymous' | 'associated';
export type QuizCompletionFilter = 'all' | 'completed' | 'incomplete';

export interface QuizResponsesQueryParams {
  page: number;
  pageSize: number;
  completion?: QuizCompletionFilter;
  association?: QuizAssociationFilter;
  dateFrom?: string;
  dateTo?: string;
}

export interface QuizQuestionStat {
  field: string;
  label: string;
  distribution: { value: string; label: string; count: number }[];
  totalAnswered: number;
}

// ── Log de auditoria ──────────────────────────────────────────────────

export interface AuditLogEntry {
  id: string;
  actor_id: string | null;
  actor_email: string;
  action: string;
  target_type: string;
  target_id: string | null;
  target_label: string | null;
  before: Record<string, unknown> | null;
  after: Record<string, unknown> | null;
  success: boolean;
  error_message: string | null;
  created_at: string;
}

export interface AuditLogQueryParams {
  page: number;
  pageSize: number;
  action?: string;
  actorEmail?: string;
  dateFrom?: string;
  dateTo?: string;
}
