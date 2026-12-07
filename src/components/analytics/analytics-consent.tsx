import { hasLocale } from "next-intl";
import { getLocale, getTranslations } from "next-intl/server";

import { getPathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { GA_MEASUREMENT_ID, GA_PRIVACY_ANCHOR } from "@/lib/analytics/consent";

import { ConsentManager } from "./consent-manager";

export async function AnalyticsConsent() {
  if (!GA_MEASUREMENT_ID) return null;
  const current = await getLocale();
  const locale = hasLocale(routing.locales, current)
    ? current
    : routing.defaultLocale;
  const t = await getTranslations({ locale, namespace: "consent" });

  return (
    <ConsentManager
      measurementId={GA_MEASUREMENT_ID}
      privacyHref={`${getPathname({ locale, href: "/confidentialite" })}#${GA_PRIVACY_ANCHOR}`}
      labels={{
        title: t("title"),
        body: t("body"),
        more: t("more"),
        accept: t("accept"),
        refuse: t("refuse"),
      }}
    />
  );
}
