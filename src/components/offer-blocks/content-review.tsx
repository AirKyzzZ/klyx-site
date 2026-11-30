import { getTranslations } from "next-intl/server";

import { PageSection } from "@/components/ui-kit/page-section";
import { SectionHeader } from "@/components/ui-kit/section-header";
import type { Locale } from "@/i18n/routing";
import {
  CONTENT_QUEUE,
  type ContentState,
  contentReviewCount,
} from "@/lib/offer-block-data";
import { cn } from "@/lib/utils";

import { InfoCard, SampleBadge } from "./info-card";

const STATE_STYLES: Record<ContentState, string> = {
  review: "border border-text-3",
  approved: "bg-ui-ok",
  scheduled: "bg-text-3",
};

export async function ContentReview({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "content.block" });
  const page = await getTranslations({ locale, namespace: "offerPage" });

  return (
    <PageSection id="validation">
      <SectionHeader title={t("title")} intro={t("intro")} />
      <div className="mt-12 grid gap-5 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-start">
        <div className="border-line bg-surface-1 shadow-panel overflow-hidden rounded-[20px] border">
          <div className="border-line flex items-start justify-between gap-4 border-b px-5 py-4 sm:px-6">
            <div className="flex flex-col gap-0.5">
              <p className="text-text text-base font-semibold">
                {t("card.client")}
              </p>
              <p className="text-text-3 text-[0.8125rem]">{t("card.label")}</p>
            </div>
            <SampleBadge label={page("sample")} />
          </div>
          <ul className="divide-line divide-y">
            {CONTENT_QUEUE.map((item) => (
              <li
                key={item.key}
                className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-6"
              >
                <div className="flex min-w-0 flex-col gap-1">
                  <p className="text-text-3 text-xs">
                    {t(`card.formats.${item.format}`)} ·{" "}
                    {t(`card.items.${item.key}.source`)}
                  </p>
                  <p className="text-text text-[0.9375rem] leading-snug">
                    {t(`card.items.${item.key}.title`)}
                  </p>
                </div>
                <span className="text-text-2 flex shrink-0 items-center gap-2 text-sm font-medium">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "size-2 shrink-0 rounded-full",
                      STATE_STYLES[item.state],
                    )}
                  />
                  {t(`card.states.${item.state}`)}
                </span>
              </li>
            ))}
          </ul>
          <p className="border-line bg-surface-2 text-text-2 border-t px-5 py-3.5 text-[0.875rem] font-medium sm:px-6">
            {t("card.summary", contentReviewCount())}
          </p>
        </div>
        <InfoCard title={t("disclosure.title")} body={t("disclosure.body")} />
      </div>
    </PageSection>
  );
}
