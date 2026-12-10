import { hasLocale } from "next-intl";
import { getLocale, getTranslations } from "next-intl/server";

import { routing } from "@/i18n/routing";

import { CtaBarClient } from "./cta-bar-client";

export async function CtaBar() {
  const current = await getLocale();
  const locale = hasLocale(routing.locales, current)
    ? current
    : routing.defaultLocale;
  const t = await getTranslations({ locale, namespace: "ctaBar" });

  return (
    <CtaBarClient
      labels={{
        label: t("label"),
        short: t("short"),
        action: t("action"),
        close: t("close"),
      }}
    />
  );
}
