import { ToggleSwitch } from "../ToggleSwitch";
import type { SiteSetting, SettingKey } from "@/features/admin/lib/types";
import { PLAN_PRICING_LIST, formatPriceCents } from '@/lib/pricing';

interface Props {
  settings: SiteSetting[];
}

const SETTING_TOGGLES: {
  key: SettingKey;
  label: string;
  description: string;
  warning?: boolean;
}[] = [
  {
    key: 'maintenance_mode',
    label: 'Modo de manutenção',
    description: 'Visitantes não-admin são redirecionados para uma página de manutenção. Admins continuam a passar.',
    warning: true,
  },
  {
    key: 'new_registrations',
    label: 'Novos registos',
    description: 'Permite novos registos por email/password (não cobre OAuth — ver relatório)',
  },
  {
    key: 'quiz_active',
    label: 'Questionário ativo',
    description: 'Permite que utilizadores iniciem o quiz — desligado, /questionario mostra uma mensagem',
  },
  {
    key: 'plans_page_public',
    label: 'Página de planos pública',
    description: 'Desligado, /planos mostra uma mensagem em vez dos preços',
  },
  {
    key: 'wheel_active',
    label: 'Roleta de desconto ativa',
    description: 'Desligado, o popup não aparece e /api/wheel/spin recusa',
  },
];

// Lê do mesmo módulo que a página /planos e o paywall do passo 18 — este
// painel mostrava um quarto preçário, com os escalões antigos, e afirmava
// que os preços eram geridos pelo Stripe (não são: o Stripe não existe).
const PERIOD_LABELS: Record<string, string> = {
  monthly: 'Mensal',
  quarterly: 'Trimestral',
  yearly: 'Anual',
};

export function SettingsSection({ settings }: Props) {
  const settingsMap = Object.fromEntries(settings.map((s) => [s.key, s.value]));
  const isProd = process.env.NODE_ENV === 'production';
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? '';
  const maskedUrl = supabaseUrl
    ? supabaseUrl.replace(/^(https?:\/\/[^.]{4})[^.]+/, '$1****')
    : '—';

  return (
    <div className="space-y-6">
      {/* Configurações */}
      <div className="rounded-superficie border border-aco/20 bg-fundo p-5">
        <p className="text-xs font-bold uppercase tracking-widest text-aco mb-4">
          Configurações do Site
        </p>
        <div className="space-y-3">
          {SETTING_TOGGLES.map((toggle) => (
            <ToggleSwitch
              key={toggle.key}
              settingKey={toggle.key}
              initialValue={settingsMap[toggle.key] ?? 'true'}
              label={toggle.label}
              description={toggle.description}
              warning={toggle.warning}
            />
          ))}
        </div>
        {settingsMap['maintenance_mode'] === 'true' && (
          <div className="mt-4 flex items-start gap-3 rounded-superficie border border-brasa/25 bg-[var(--color-superficie-alta)] px-4 py-3">
            <svg
              className="mt-0.5 shrink-0 text-brasa"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
              <line x1="12" y1="9" x2="12" y2="13" />
              <line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>
            <p className="text-xs text-brasa-texto leading-relaxed">
              O modo de manutenção está <strong>ativo</strong>. Os utilizadores não conseguem aceder ao site.
            </p>
          </div>
        )}
      </div>

      {/* Preços */}
      <div className="rounded-superficie border border-aco/20 bg-fundo p-5">
        <p className="text-xs font-bold uppercase tracking-widest text-aco mb-4">
          Preços Ativos
        </p>
        <div className="divide-y divide-aco/10">
          {PLAN_PRICING_LIST.map((period) => (
            <div key={period.id} className="flex items-center justify-between py-3">
              <span className="text-sm font-bold uppercase tracking-wide text-branco-cinza">
                {PERIOD_LABELS[period.id]}
              </span>
              <div className="text-right">
                <p className="text-sm font-semibold text-branco-cinza">
                  {formatPriceCents(period.amountCents, 'pt')}
                </p>
                <p className="text-xs text-aco">
                  ≈ {formatPriceCents(period.perMonthCents, 'pt')}/mês
                  {period.savingPct !== null ? ` · poupa ${period.savingPct}%` : ''}
                </p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-aco">
          Um produto, tudo incluído, três periodicidades. Fonte de verdade:
          <code className="mx-1 text-dourado">src/lib/pricing.ts</code>.
          Ainda não existe processador de pagamentos — estes preços não cobram nada.
        </p>
      </div>

      {/* Sistema */}
      <div className="rounded-superficie border border-aco/20 bg-fundo p-5">
        <p className="text-xs font-bold uppercase tracking-widest text-aco mb-4">
          Sistema
        </p>
        <div className="divide-y divide-aco/10">
          <div className="flex items-center justify-between py-3">
            <span className="text-sm text-aco">Ambiente</span>
            <span
              className={`rounded-full px-2.5 py-0.5 text-xs font-bold border ${
                isProd
                  ? 'bg-brasa/10 border-brasa/25 text-brasa-texto'
                  : 'bg-[var(--color-superficie-alta)] border-verde/25 text-verde'
              }`}
            >
              {isProd ? 'Production' : 'Development'}
            </span>
          </div>
          <div className="flex items-center justify-between py-3">
            <span className="text-sm text-aco">Versão</span>
            <span className="text-sm font-mono text-branco-cinza">0.1.0</span>
          </div>
          <div className="flex items-center justify-between py-3">
            <span className="text-sm text-aco">Supabase URL</span>
            <span className="text-sm font-mono text-aco">{maskedUrl}</span>
          </div>
          <div className="flex items-center justify-between py-3">
            <span className="text-sm text-aco">Next.js</span>
            <span className="text-sm font-mono text-branco-cinza">16.x</span>
          </div>
        </div>
      </div>
    </div>
  );
}
