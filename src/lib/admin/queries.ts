import { createClient } from "@/lib/supabase/server";
import type {
  DashboardStats,
  ProfileWithSubscription,
  SubscriptionWithProfile,
  SiteSetting,
  SettingKey,
  QuizStats,
  Profile,
  Plan,
  UserStatus,
  SubscriptionStatus,
  BillingCycle,
  UserRole,
} from "./types";

const QUIZ_STEP_LABELS = [
  'Sexo',
  'Idade',
  'Objetivo',
  'Corpo Atual',
  'Corpo Desejado',
  'Experiência',
  'Local Treino',
  'Frequência',
  'Duração',
  'Áreas de Foco',
  'Limitações',
  'Água',
  'Obstáculo',
  'Compromisso',
  'Email',
];

export async function getDashboardStats(): Promise<DashboardStats> {
  try {
    const supabase = await createClient();

    const [
      { count: totalUsers },
      { data: activeSubs },
      { data: quizData },
    ] = await Promise.all([
      supabase.from('profiles').select('*', { count: 'exact', head: true }),
      supabase
        .from('subscriptions')
        .select('amount, plan')
        .eq('status', 'active'),
      supabase.from('quiz_responses').select('completed'),
    ]);

    const mrr =
      activeSubs?.reduce((sum: number, s: { amount: number }) => sum + Number(s.amount), 0) ?? 0;
    const activeSubscriptions = activeSubs?.length ?? 0;

    const totalQuiz = quizData?.length ?? 0;
    const completedQuiz = quizData?.filter((r: { completed: boolean }) => r.completed).length ?? 0;
    const quizConversionRate = totalQuiz > 0 ? completedQuiz / totalQuiz : 0;

    const planCounts = {
      recruta: activeSubs?.filter((s: { plan: string }) => s.plan === 'recruta').length ?? 0,
      elite: activeSubs?.filter((s: { plan: string }) => s.plan === 'elite').length ?? 0,
      comando: activeSubs?.filter((s: { plan: string }) => s.plan === 'comando').length ?? 0,
    };

    return {
      totalUsers: totalUsers ?? 0,
      activeSubscriptions,
      mrr,
      quizConversionRate,
      planCounts,
    };
  } catch (e) {
    console.error('[admin] getDashboardStats:', e);
    return {
      totalUsers: 0,
      activeSubscriptions: 0,
      mrr: 0,
      quizConversionRate: 0,
      planCounts: { recruta: 0, elite: 0, comando: 0 },
    };
  }
}

export async function getUsers(): Promise<ProfileWithSubscription[]> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from('profiles')
      .select(`
        id, email, full_name, avatar_url, role, status,
        created_at, updated_at, last_sign_in_at,
        marketing_consent, marketing_consent_at, locale,
        subscriptions(
          id, user_id, plan, billing_cycle, status, amount,
          started_at, next_billing_at, cancelled_at, created_at
        )
      `)
      .order('created_at', { ascending: false })
      .limit(200);

    if (error) throw error;

    return (data ?? []).map((row: Record<string, unknown>) => {
      const subs = (row.subscriptions as Subscription[]) ?? [];
      const activeSub = subs.find((s) => s.status === 'active') ?? subs[0] ?? null;
      return {
        id: row.id as string,
        email: row.email as string,
        full_name: row.full_name as string | null,
        avatar_url: row.avatar_url as string | null,
        role: row.role as UserRole,
        status: row.status as UserStatus,
        created_at: row.created_at as string,
        updated_at: row.updated_at as string,
        last_sign_in_at: row.last_sign_in_at as string | null,
        marketing_consent: row.marketing_consent as boolean,
        marketing_consent_at: row.marketing_consent_at as string | null,
        locale: row.locale as string,
        subscription: activeSub,
      };
    });
  } catch (e) {
    console.error('[admin] getUsers:', e);
    return [];
  }
}

type Subscription = {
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
};

export async function getSubscriptions(): Promise<SubscriptionWithProfile[]> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from('subscriptions')
      .select(`
        id, user_id, plan, billing_cycle, status, amount,
        started_at, next_billing_at, cancelled_at, created_at,
        profile:profiles!subscriptions_user_id_fkey(email, full_name)
      `)
      .order('created_at', { ascending: false })
      .limit(200);

    if (error) throw error;

    return (data ?? []).map((row: Record<string, unknown>) => ({
      id: row.id as string,
      user_id: row.user_id as string,
      plan: row.plan as Plan,
      billing_cycle: row.billing_cycle as BillingCycle,
      status: row.status as SubscriptionStatus,
      amount: Number(row.amount),
      started_at: row.started_at as string,
      next_billing_at: row.next_billing_at as string | null,
      cancelled_at: row.cancelled_at as string | null,
      created_at: row.created_at as string,
      profile: (row.profile as { email: string; full_name: string | null } | null) ?? null,
    }));
  } catch (e) {
    console.error('[admin] getSubscriptions:', e);
    return [];
  }
}

export async function getSiteSettings(): Promise<SiteSetting[]> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from('site_settings')
      .select('key, value, updated_at, updated_by');

    if (error) throw error;

    return (data ?? []).map((row: Record<string, unknown>) => ({
      key: row.key as SettingKey,
      value: row.value as string,
      updated_at: row.updated_at as string,
      updated_by: row.updated_by as string | null,
    }));
  } catch (e) {
    console.error('[admin] getSiteSettings:', e);
    return [];
  }
}

export async function getQuizStats(): Promise<QuizStats> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from('quiz_responses')
      .select('completed, current_step');

    if (error) throw error;

    const responses = data ?? [];
    const totalStarted = responses.length;
    const totalCompleted = responses.filter(
      (r: { completed: boolean }) => r.completed
    ).length;
    const completionRate = totalStarted > 0 ? totalCompleted / totalStarted : 0;

    const stepStats = QUIZ_STEP_LABELS.map((label, i) => {
      const step = i + 1;
      const reached = responses.filter(
        (r: { completed: boolean; current_step: number }) =>
          r.completed || r.current_step >= step
      ).length;
      return {
        step,
        label,
        reached,
        rate: totalStarted > 0 ? reached / totalStarted : 0,
      };
    });

    return { totalStarted, totalCompleted, completionRate, stepStats };
  } catch (e) {
    console.error('[admin] getQuizStats:', e);
    return {
      totalStarted: 0,
      totalCompleted: 0,
      completionRate: 0,
      stepStats: QUIZ_STEP_LABELS.map((label, i) => ({
        step: i + 1,
        label,
        reached: 0,
        rate: 0,
      })),
    };
  }
}

export async function getAdminUsers(): Promise<
  Pick<Profile, 'id' | 'email' | 'full_name' | 'role' | 'created_at'>[]
> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from('profiles')
      .select('id, email, full_name, role, created_at')
      .in('role', ['admin', 'super_admin', 'suporte'])
      .order('created_at', { ascending: true });

    if (error) throw error;

    return (data ?? []).map((row: Record<string, unknown>) => ({
      id: row.id as string,
      email: row.email as string,
      full_name: row.full_name as string | null,
      role: row.role as UserRole,
      created_at: row.created_at as string,
    }));
  } catch (e) {
    console.error('[admin] getAdminUsers:', e);
    return [];
  }
}
