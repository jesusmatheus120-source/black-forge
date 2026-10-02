import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "../../../i18n/routing";
import { HtmlLang } from "../../components/ui/HtmlLang";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!(routing.locales as readonly string[]).includes(locale)) {
    notFound();
  }

  // Sem isto, os Server Components que chamam `getTranslations()` sem
  // idioma (Navbar, Footer, páginas) caíam no idioma por defeito: /en e
  // /es saíam com o nav e metade do texto em português.
  setRequestLocale(locale);

  const messages = await getMessages({ locale });

  return (
    <NextIntlClientProvider messages={messages} locale={locale}>
      <HtmlLang lang={locale} />
      {children}
    </NextIntlClientProvider>
  );
}
