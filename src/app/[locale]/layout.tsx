import { Suspense } from "react";

import type { Metadata, Viewport } from "next";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import { notFound } from "next/navigation";

import { AnalyticsConsent } from "@/components/analytics/analytics-consent";
import { AnalyticsIsland } from "@/components/analytics/analytics-island";
import { JsonLd } from "@/components/json-ld";
import { MachineView } from "@/components/machine-view/machine-view";
import { Rails } from "@/components/rails";
import { CtaBar } from "@/components/cta-bar/cta-bar";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ThemeScript } from "@/components/theme/theme-script";
import { routing } from "@/i18n/routing";
import { organizationJsonLd, websiteJsonLd } from "@/lib/json-ld";
import { site } from "@/lib/site";
import { THEME_COLORS } from "@/lib/theme";

import { mono, sans } from "../fonts";
import "../globals.css";

type LayoutProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export const viewport: Viewport = {
  themeColor: THEME_COLORS.light,
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: Pick<LayoutProps, "params">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    metadataBase: new URL(site.url),
    title: t("title"),
    description: t("description"),
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const { machine } = await getMessages();

  return (
    <html
      lang={locale}
      data-theme="light"
      suppressHydrationWarning
      className={`${sans.variable} ${mono.variable}`}
    >
      <head>
        <ThemeScript />
      </head>
      <body>
        <JsonLd data={[organizationJsonLd(locale), websiteJsonLd(locale)]} />
        <NextIntlClientProvider messages={{ machine }}>
          <div className="relative isolate">
            <Rails />
            <AnalyticsConsent />
            <SiteHeader />
            <main className="relative">{children}</main>
            <SiteFooter />
            <CtaBar />
            <MachineView />
            <Suspense fallback={null}>
              <AnalyticsIsland />
            </Suspense>
          </div>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
