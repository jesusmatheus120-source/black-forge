import { createClient } from "@/lib/supabase/server";
import { toArray } from "@/features/quiz/lib/compat";
import { requireAdminContext } from "./auth";
import type {
  DashboardMetrics,
  ProfileWithSubscription,
  SubscriptionWithProfile,
  SiteSetting,
  QuizStats,
  QuizStepStat,
  Profile,
  Plan,
  UserStatus,
  SubscriptionStatus,
  BillingCycle,
  UserRole,
  UsersQueryParams,
  PageResult,
  UserDetail,
  QuizResponsesQueryParams,
  QuizResponseWithProfile,
  QuizQuestionStat,
  AuditLogEntry,
  AuditLogQueryParams,
} from "./types";

const QUIZ_STEP_LABELS = [
  'Sexo', 'Idade', 'Objetivo', 'Corpo Atual', 'Corpo Desejado', 'Experiência',
  'Local Treino', 'Frequência', 'Duração', 'Áreas de Foco', 'Limitações',
  'Água', 'Obstáculo', 'Compromisso', 'Email',
];

function daysAgoIso(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d.toISOString();
}

// Toda função aqui exige admin — E-1 da AUDITORIA.md era exatamente isto em
// falta: queries.ts nunca verificava o role, dependia inteiramente de quem
// chamava já o ter feito.

export async function getDashboardMetrics(): Promise<DashboardMetrics> {
  await requireAdminContext();
  try {
    const supabase = await createClient();

    const since7 = daysAgoIso(7);
    const since30 = daysAgoIso(30);

    const [
      { count: totalUsers },
      { count: newUsers7d },
      { count: newUsers30d },
      { data: quizData },
      { data: activeSubs },
      { data: wheelSpins },
      { data: recentProfiles },
    ] = await Promise.all([
      supabase.from('profiles').select('*', { count: 'exact', head: true }),
      supabase.from('profiles').select('*', { count: 'exact', head: true }).gte('created_at', since7),
      supabase.from('profiles').select('*', { count: 'exact', head: true }).gte('created_at', since30),
      supabase.from('quiz_responses').select('completed, current_step'),
      supabase.from('subscriptions').select('amount, plan').eq('status', 'active'),
      supabase.from('wheel_spins').select('result_percent'),
      supabase.from('profiles').select('created_at').gte('created_at', since30),
    ]);

    const responses = quizData ?? [];
    const quizStarted = responses.length;
    const quizCompleted = responses.filter((r: { completed: boolean }) => r.completed).length;
    const quizConversionRate = quizStarted > 0 ? quizCompleted / quizStarted : 0;

    const stepStats: QuizStepStat[] = QUIZ_STEP_LABELS.map((label, i) => {
      const step = i + 1;
      const reached = responses.filter(
        (r: { completed: boolean; current_step: number }) => r.completed || r.current_step >= step
      ).length;
      return { step, label, reached, rate: quizStarted > 0 ? reached / quizStarted : 0 };
    });

    const mrr = (activeSubs ?? []).reduce((sum: number, s: { amount: number }) => sum + Number(s.amount), 0);
    const planCounts = {
      recruta: (activeSubs ?? []).filter((s: { plan: string }) => s.plan === 'recruta').length,
      elite: (activeSubs ?? []).filter((s: { plan: string }) => s.plan === 'elite').length,
      comando: (activeSubs ?? []).filter((s: { plan: string }) => s.plan === 'comando').length,
    };

    const tierCounts = new Map<5 | 10 | 15, number>([[5, 0], [10, 0], [15, 0]]);
    for (const s of wheelSpins ?? []) {
      const percent = s.result_percent as 5 | 10 | 15;
      tierCounts.set(percent, (tierCounts.get(percent) ?? 0) + 1);
    }
    const wheelDiscountsByTier = [5, 10, 15].map((percent) => ({
      percent: percent as 5 | 10 | 15,
      count: tierCounts.get(percent as 5 | 10 | 15) ?? 0,
    }));

    // Registos por dia, últimos 30 dias — só os dias com pelo menos um
    // registo aparecem (nunca inventa zeros para dias sem dados).
    const dayCounts = new Map<string, number>();
    for (const p of recentProfiles ?? []) {
      const day = (p.created_at as string).slice(0, 10);
      dayCounts.set(day, (dayCounts.get(day) ?? 0) + 1);
    }
    const registrationsByDay = Array.from(dayCounts.entries())
      .map(([date, count]) => ({ date, count }))
      .sort((a, b) => a.date.localeCompare(b.date));

    return {
      totalUsers: totalUsers ?? 0,
      newUsers7d: newUsers7d ?? 0,
      newUsers30d: newUsers30d ?? 0,
      quizStarted,
      quizCompleted,
      quizConversionRate,
      stepStats,
      wheelDiscountsByTier,
      registrationsByDay,
      activeSubscriptions: (activeSubs ?? []).length,
      mrr,
      planCounts,
    };
  } catch (e) {
    console.error('[admin] getDashboardMetrics:', e);
    return {
      totalUsers: 0, newUsers7d: 0, newUsers30d: 0, quizStarted: 0, quizCompleted: 0,
      quizConversionRate: 0,
      stepStats: QUIZ_STEP_LABELS.map((label, i) => ({ step: i + 1, label, reached: 0, rate: 0 })),
      wheelDiscountsByTier: [{ percent: 5, count: 0 }, { percent: 10, count: 0 }, { percent: 15, count: 0 }],
      registrationsByDay: [],
      activeSubscriptions: 0, mrr: 0,
      planCounts: { recruta: 0, elite: 0, comando: 0 },
    };
  }
}

type SubscriptionRow = {
  id: string; user_id: string; plan: Plan; billing_cycle: BillingCycle;
  status: SubscriptionStatus; amount: number; started_at: string;
  next_billing_at: string | null; cancelled_at: string | null; created_at: string;
};

function mapProfileRow(row: Record<string, unknown>): ProfileWithSubscription {
  const subs = (row.subscriptions as SubscriptionRow[]) ?? [];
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
}

const USERS_SELECT = `
  id, email, full_name, avatar_url, role, status,
  created_at, updated_at, last_sign_in_at,
  marketing_consent, marketing_consent_at, locale,
  subscriptions(
    id, user_id, plan, billing_cycle, status, amount,
    started_at, next_billing_at, cancelled_at, created_at
  )
`;

// Paginação, pesquisa, filtros e ordenação executados na base de dados —
// nunca carrega todos os utilizadores (E-4 da AUDITORIA.md).
export async function getUsersPage(params: UsersQueryParams): Promise<PageResult<ProfileWithSubscription>> {
  await requireAdminContext();
  const { page, pageSize, search, role, status, dateFrom, dateTo, sortBy = 'created_at', sortDir = 'desc' } = params;
  try {
    const supabase = await createClient();
    let query = supabase.from('profiles').select(USERS_SELECT, { count: 'exact' });

    if (search && search.trim()) {
      const q = search.trim();
      query = query.or(`email.ilike.%${q}%,full_name.ilike.%${q}%`);
    }
    if (role && role !== 'all') query = query.eq('role', role);
    if (status && status !== 'all') query = query.eq('status', status);
    if (dateFrom) query = query.gte('created_at', dateFrom);
    if (dateTo) query = query.lte('created_at', dateTo);

    query = query.order(sortBy, { ascending: sortDir === 'asc' });

    const from = (page - 1) * pageSize;
    const to = from + pageSize - 1;
    query = query.range(from, to);

    const { data, error, count } = await query;
    if (error) throw error;

    return {
      rows: (data ?? []).map((row) => mapProfileRow(row as Record<string, unknown>)),
      total: count ?? 0,
      page,
      pageSize,
    };
  } catch (e) {
    console.error('[admin] getUsersPage:', e);
    return { rows: [], total: 0, page, pageSize };
  }
}

// Todas as linhas que respeitam os filtros, sem paginação — só para
// exportação CSV (chamado a partir de um route handler, nunca no primeiro
// carregamento da secção).
export async function getAllFilteredUsers(
  params: Omit<UsersQueryParams, 'page' | 'pageSize'>
): Promise<ProfileWithSubscription[]> {
  await requireAdminContext();
  try {
    const supabase = await createClient();
    let query = supabase.from('profiles').select(USERS_SELECT);

    if (params.search && params.search.trim()) {
      const q = params.search.trim();
      query = query.or(`email.ilike.%${q}%,full_name.ilike.%${q}%`);
    }
    if (params.role && params.role !== 'all') query = query.eq('role', params.role);
    if (params.status && params.status !== 'all') query = query.eq('status', params.status);
    if (params.dateFrom) query = query.gte('created_at', params.dateFrom);
    if (params.dateTo) query = query.lte('created_at', params.dateTo);
    query = query.order(params.sortBy ?? 'created_at', { ascending: (params.sortDir ?? 'desc') === 'asc' });

    const { data, error } = await query;
    if (error) throw error;
    return (data ?? []).map((row) => mapProfileRow(row as Record<string, unknown>));
  } catch (e) {
    console.error('[admin] getAllFilteredUsers:', e);
    return [];
  }
}

export async function getUserDetail(userId: string): Promise<UserDetail | null> {
  await requireAdminContext();
  try {
    const supabase = await createClient();
    const [{ data: profileRow, error }, { data: quizRow }, { data: spinRow }] = await Promise.all([
      supabase.from('profiles').select(USERS_SELECT).eq('id', userId).single(),
      supabase
        .from('quiz_responses')
        .select('id, user_id, session_id, current_step, completed, answers, sensitive_answers, special_consent, special_consent_at, special_consent_version, special_consent_locale, special_consent_origin, created_at, updated_at')
        .eq('user_id', userId)
        .maybeSingle(),
      supabase.from('wheel_spins').select('result_percent, code, spun_at').eq('user_id', userId).maybeSingle(),
    ]);
    if (error || !profileRow) return null;

    return {
      ...mapProfileRow(profileRow as Record<string, unknown>),
      quizResponse: quizRow ?? null,
      wheelSpin: spinRow ?? null,
    };
  } catch (e) {
    console.error('[admin] getUserDetail:', e);
    return null;
  }
}

export async function getSubscriptions(): Promise<SubscriptionWithProfile[]> {
  await requireAdminContext();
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
  await requireAdminContext();
  try {
    const supabase = await createClient();
    const { data, error } = await supabase.from('site_settings').select('key, value, updated_at, updated_by');
    if (error) throw error;
    return (data ?? []) as SiteSetting[];
  } catch (e) {
    console.error('[admin] getSiteSettings:', e);
    return [];
  }
}

export async function getQuizStats(): Promise<QuizStats> {
  await requireAdminContext();
  try {
    const supabase = await createClient();
    const { data, error } = await supabase.from('quiz_responses').select('completed, current_step');
    if (error) throw error;
    const responses = data ?? [];
    const totalStarted = responses.length;
    const totalCompleted = responses.filter((r: { completed: boolean }) => r.completed).length;
    const completionRate = totalStarted > 0 ? totalCompleted / totalStarted : 0;
    const stepStats = QUIZ_STEP_LABELS.map((label, i) => {
      const step = i + 1;
      const reached = responses.filter(
        (r: { completed: boolean; current_step: number }) => r.completed || r.current_step >= step
      ).length;
      return { step, label, reached, rate: totalStarted > 0 ? reached / totalStarted : 0 };
    });
    return { totalStarted, totalCompleted, completionRate, stepStats };
  } catch (e) {
    console.error('[admin] getQuizStats:', e);
    return {
      totalStarted: 0, totalCompleted: 0, completionRate: 0,
      stepStats: QUIZ_STEP_LABELS.map((label, i) => ({ step: i + 1, label, reached: 0, rate: 0 })),
    };
  }
}

const QUIZ_SELECT = `
  id, user_id, session_id, current_step, completed, answers, sensitive_answers,
  special_consent, special_consent_at, special_consent_version, special_consent_locale,
  special_consent_origin, created_at, updated_at,
  profile:profiles(email, full_name)
`;

function mapQuizRow(row: Record<string, unknown>): QuizResponseWithProfile {
  return {
    id: row.id as string,
    user_id: row.user_id as string | null,
    session_id: row.session_id as string,
    current_step: row.current_step as number,
    completed: row.completed as boolean,
    answers: (row.answers as Record<string, unknown>) ?? {},
    sensitive_answers: (row.sensitive_answers as Record<string, unknown>) ?? {},
    special_consent: row.special_consent as boolean,
    special_consent_at: row.special_consent_at as string | null,
    special_consent_version: row.special_consent_version as string | null,
    special_consent_locale: row.special_consent_locale as string | null,
    special_consent_origin: row.special_consent_origin as string,
    created_at: row.created_at as string,
    updated_at: row.updated_at as string,
    profile: (row.profile as { email: string; full_name: string | null } | null) ?? null,
  };
}

export async function getQuizResponsesPage(
  params: QuizResponsesQueryParams
): Promise<PageResult<QuizResponseWithProfile>> {
  await requireAdminContext();
  const { page, pageSize, completion = 'all', association = 'all', dateFrom, dateTo } = params;
  try {
    const supabase = await createClient();
    let query = supabase.from('quiz_responses').select(QUIZ_SELECT, { count: 'exact' });

    if (completion === 'completed') query = query.eq('completed', true);
    if (completion === 'incomplete') query = query.eq('completed', false);
    if (association === 'anonymous') query = query.is('user_id', null);
    if (association === 'associated') query = query.not('user_id', 'is', null);
    if (dateFrom) query = query.gte('created_at', dateFrom);
    if (dateTo) query = query.lte('created_at', dateTo);

    query = query.order('created_at', { ascending: false });

    const from = (page - 1) * pageSize;
    const to = from + pageSize - 1;
    query = query.range(from, to);

    const { data, error, count } = await query;
    if (error) throw error;

    return { rows: (data ?? []).map((r) => mapQuizRow(r as Record<string, unknown>)), total: count ?? 0, page, pageSize };
  } catch (e) {
    console.error('[admin] getQuizResponsesPage:', e);
    return { rows: [], total: 0, page, pageSize };
  }
}

export async function getAllFilteredQuizResponses(
  params: Omit<QuizResponsesQueryParams, 'page' | 'pageSize'>
): Promise<QuizResponseWithProfile[]> {
  await requireAdminContext();
  try {
    const supabase = await createClient();
    let query = supabase.from('quiz_responses').select(QUIZ_SELECT);
    if (params.completion === 'completed') query = query.eq('completed', true);
    if (params.completion === 'incomplete') query = query.eq('completed', false);
    if (params.association === 'anonymous') query = query.is('user_id', null);
    if (params.association === 'associated') query = query.not('user_id', 'is', null);
    if (params.dateFrom) query = query.gte('created_at', params.dateFrom);
    if (params.dateTo) query = query.lte('created_at', params.dateTo);
    query = query.order('created_at', { ascending: false });
    const { data, error } = await query;
    if (error) throw error;
    return (data ?? []).map((r) => mapQuizRow(r as Record<string, unknown>));
  } catch (e) {
    console.error('[admin] getAllFilteredQuizResponses:', e);
    return [];
  }
}

export async function getQuizResponseDetail(id: string): Promise<QuizResponseWithProfile | null> {
  await requireAdminContext();
  try {
    const supabase = await createClient();
    const { data, error } = await supabase.from('quiz_responses').select(QUIZ_SELECT).eq('id', id).single();
    if (error || !data) return null;
    return mapQuizRow(data as Record<string, unknown>);
  } catch (e) {
    console.error('[admin] getQuizResponseDetail:', e);
    return null;
  }
}

// Estatísticas agregadas por pergunta — distribuição de respostas.
// Campos numéricos/texto livre (email) ficam de fora (não fazem sentido
// como contagem de categorias), mas continuam refletidos no step
// abandonment. Campos array (incluindo os que agora são multi-select)
// entram e contam CADA opção escolhida separadamente — ver
// getQuizQuestionStats: uma pessoa com 2 objetivos conta uma vez em cada,
// por isso a soma da distribuição pode exceder totalAnswered (o número de
// pessoas, não de escolhas). A UI (QuizSection.tsx) assinala isso.
//
// `secondaryField`: só o objetivo tem isto. Fica gravado como dois campos
// escalares (objetivo principal + objetivoSecundario), não como array — ver
// a decisão de tipos em plan/lib/types.ts. Para a distribuição fazer
// sentido ("quantas pessoas querem X, seja principal ou secundário"),
// conta-se os dois campos juntos.
const QUESTION_FIELDS: { field: string; label: string; sensitive: boolean; secondaryField?: string }[] = [
  { field: 'sexo', label: 'Sexo', sensitive: false },
  { field: 'idade', label: 'Idade', sensitive: false },
  { field: 'objetivo', label: 'Objetivo', sensitive: true, secondaryField: 'objetivoSecundario' },
  { field: 'tipoCorpoAtual', label: 'Corpo Atual', sensitive: true },
  { field: 'tipoCorpoDesejado', label: 'Corpo Desejado', sensitive: true },
  { field: 'experiencia', label: 'Experiência', sensitive: false },
  { field: 'localTreino', label: 'Local de Treino', sensitive: false },
  { field: 'agua', label: 'Água', sensitive: false },
  { field: 'motivacao', label: 'Obstáculo', sensitive: true },
  { field: 'compromisso', label: 'Compromisso', sensitive: false },
  { field: 'areasFoco', label: 'Áreas de Foco', sensitive: false },
  { field: 'limitacoes', label: 'Limitações', sensitive: true },
];

export async function getQuizQuestionStats(): Promise<QuizQuestionStat[]> {
  await requireAdminContext();
  try {
    const supabase = await createClient();
    const { data, error } = await supabase.from('quiz_responses').select('answers, sensitive_answers');
    if (error) throw error;
    const rows = data ?? [];

    return QUESTION_FIELDS.map(({ field, label, sensitive, secondaryField }) => {
      const counts = new Map<string, number>();
      let totalAnswered = 0;
      for (const row of rows) {
        const bucket = sensitive
          ? (row.sensitive_answers as Record<string, unknown> | null)
          : (row.answers as Record<string, unknown> | null);

        const values = toArray<string>(bucket?.[field]);
        if (secondaryField) values.push(...toArray<string>(bucket?.[secondaryField]));

        if (values.length === 0) continue;
        totalAnswered++; // conta a PESSOA, não cada opção — ver comentário acima
        for (const v of values) {
          counts.set(v, (counts.get(v) ?? 0) + 1);
        }
      }
      const distribution = Array.from(counts.entries())
        .map(([value, count]) => ({ value, label: value, count }))
        .sort((a, b) => b.count - a.count);
      return { field, label, distribution, totalAnswered };
    });
  } catch (e) {
    console.error('[admin] getQuizQuestionStats:', e);
    return [];
  }
}

export async function getAdminUsers(): Promise<
  Pick<Profile, 'id' | 'email' | 'full_name' | 'role' | 'created_at'>[]
> {
  await requireAdminContext();
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('profiles')
      .select('id, email, full_name, role, created_at')
      .in('role', ['admin', 'super_admin', 'suporte'])
      .order('created_at', { ascending: true });
    if (error) throw error;
    return (data ?? []) as Pick<Profile, 'id' | 'email' | 'full_name' | 'role' | 'created_at'>[];
  } catch (e) {
    console.error('[admin] getAdminUsers:', e);
    return [];
  }
}

export async function getAuditLogPage(params: AuditLogQueryParams): Promise<PageResult<AuditLogEntry>> {
  await requireAdminContext();
  const { page, pageSize, action, actorEmail, dateFrom, dateTo } = params;
  try {
    const supabase = await createClient();
    let query = supabase.from('admin_audit_log').select('*', { count: 'exact' });
    if (action) query = query.eq('action', action);
    if (actorEmail && actorEmail.trim()) query = query.ilike('actor_email', `%${actorEmail.trim()}%`);
    if (dateFrom) query = query.gte('created_at', dateFrom);
    if (dateTo) query = query.lte('created_at', dateTo);
    query = query.order('created_at', { ascending: false });
    const from = (page - 1) * pageSize;
    const to = from + pageSize - 1;
    query = query.range(from, to);
    const { data, error, count } = await query;
    if (error) throw error;
    return { rows: (data ?? []) as AuditLogEntry[], total: count ?? 0, page, pageSize };
  } catch (e) {
    console.error('[admin] getAuditLogPage:', e);
    return { rows: [], total: 0, page, pageSize };
  }
}
