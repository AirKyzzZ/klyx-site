import type { CSSProperties } from "react";

import { getTranslations } from "next-intl/server";

import { PageSection } from "@/components/ui-kit/page-section";
import { SectionHeader } from "@/components/ui-kit/section-header";
import type { Locale } from "@/i18n/routing";
import { CONTENT_CHANNELS, CONTENT_LANGUAGES } from "@/lib/offer-block-data";

import { BrandIcon } from "./brand-icons";
import { InView } from "./in-view";
import { LanguageSwitch } from "./language-switch";

import "./content.css";

export async function ContentChannels({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "content.channels" });

  return (
    <PageSection id="reseaux">
      <SectionHeader title={t("title")} intro={t("intro")} />
      <div className="mt-12 grid gap-5 lg:grid-cols-2">
        <div className="border-line bg-surface-1 shadow-panel rounded-[20px] border p-5 sm:p-6">
          <p className="text-text-3 text-sm font-medium">
            {t("platformsTitle")}
          </p>
          <InView className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {CONTENT_CHANNELS.map((channel, index) => (
              <div
                key={channel.key}
                className="cx-step border-line bg-surface-2 group flex flex-col gap-3 rounded-[14px] border p-4 transition-[translate,box-shadow] duration-(--d-ui) ease-(--ease-out) hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-14px_var(--brand)]"
                style={
                  {
                    "--d": `${index * 80}ms`,
                    "--brand": channel.color ?? "rgb(0 0 0 / 0.4)",
                  } as CSSProperties
                }
              >
                <span
                  className="bg-surface-1 text-text shadow-panel flex size-10 items-center justify-center rounded-[11px]"
                  style={channel.color ? { color: channel.color } : undefined}
                >
                  <BrandIcon brand={channel.key} className="size-5" />
                </span>
                <span className="flex flex-col gap-0.5">
                  <span className="text-text text-[0.9375rem] font-semibold">
                    {t(`items.${channel.key}.name`)}
                  </span>
                  <span className="text-text-3 text-[0.8125rem] leading-snug">
                    {t(`items.${channel.key}.formats`)}
                  </span>
                </span>
              </div>
            ))}
          </InView>
        </div>
        <div className="border-line bg-surface-1 shadow-panel flex flex-col rounded-[20px] border p-5 sm:p-6">
          <p className="text-text-3 mb-5 text-sm font-medium">
            {t("languagesTitle")}
          </p>
          <LanguageSwitch
            languages={CONTENT_LANGUAGES.map((language) => ({ ...language }))}
            label={t("languagesTitle")}
          />
          <p className="text-text-3 mt-auto pt-5 text-sm leading-normal">
            {t("note")}
          </p>
        </div>
      </div>
    </PageSection>
  );
}
