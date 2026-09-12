import { iniciarOAuth } from "@/features/auth/lib/actions";

type Provider = "google" | "apple";

// Providers ativos, por ordem de aparição. Apple fica de fora até a conta
// Apple Developer estar configurada no Supabase — sem isto, mostrar o
// botão seria um placeholder que falha ao clicar.
const ENABLED_PROVIDERS: Provider[] = ["google"];

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.9c1.7-1.57 2.7-3.88 2.7-6.62Z"
      />
      <path
        fill="#34A853"
        d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.9-2.26c-.81.54-1.85.86-3.06.86-2.35 0-4.34-1.59-5.05-3.72H.95v2.33A9 9 0 0 0 9 18Z"
      />
      <path
        fill="#FBBC05"
        d="M3.95 10.7A5.4 5.4 0 0 1 3.67 9c0-.59.1-1.17.28-1.7V4.97H.95A9 9 0 0 0 0 9c0 1.45.35 2.83.95 4.03l3-2.33Z"
      />
      <path
        fill="#EA4335"
        d="M9 3.58c1.32 0 2.5.46 3.44 1.35l2.58-2.58C13.46.89 11.43 0 9 0A9 9 0 0 0 .95 4.97l3 2.33C4.66 5.17 6.65 3.58 9 3.58Z"
      />
    </svg>
  );
}

function AppleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16.365 1.43c0 1.14-.462 2.192-1.215 2.988-.845.9-2.235 1.593-3.348 1.5-.135-1.11.417-2.28 1.155-3.03.837-.855 2.28-1.5 3.408-1.458ZM20.64 17.16c-.435.99-.945 1.905-1.53 2.76-.81 1.185-1.815 2.655-3.135 2.67-1.17.015-1.47-.765-3.06-.75-1.59.015-1.92.765-3.09.75-1.32-.015-2.265-1.335-3.075-2.52-2.13-3.12-2.4-6.78-1.05-8.73.945-1.365 2.46-2.19 3.87-2.19 1.44 0 2.34.795 3.54.795 1.155 0 1.86-.795 3.54-.795 1.26 0 2.595.69 3.54 1.875-3.12 1.71-2.61 6.15.45 6.135Z" />
    </svg>
  );
}

const ICONS: Record<Provider, () => React.JSX.Element> = {
  google: GoogleIcon,
  apple: AppleIcon,
};

interface Props {
  locale: string;
  dividerLabel: string;
  labels: Record<Provider, string>;
}

export function SocialAuthButtons({ locale, dividerLabel, labels }: Props) {
  if (ENABLED_PROVIDERS.length === 0) return null;

  return (
    <div className="mt-7">
      <div className="flex items-center gap-3">
        <span className="h-px flex-1 bg-aco/25" />
        <span className="text-xs uppercase tracking-widest text-aco">{dividerLabel}</span>
        <span className="h-px flex-1 bg-aco/25" />
      </div>

      <div className={`mt-5 grid gap-3 ${ENABLED_PROVIDERS.length > 1 ? "grid-cols-2" : "grid-cols-1"}`}>
        {ENABLED_PROVIDERS.map((provider) => {
          const Icon = ICONS[provider];
          return (
            <form key={provider} action={iniciarOAuth.bind(null, locale, provider)}>
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-superficie border border-aco/25 py-3 text-sm font-medium text-branco-cinza transition-colors duration-200 hover:border-dourado/50 hover:bg-dourado/5"
              >
                <Icon />
                {labels[provider]}
              </button>
            </form>
          );
        })}
      </div>
    </div>
  );
}
