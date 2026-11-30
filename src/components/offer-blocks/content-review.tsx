import { getTranslations } from "next-intl/server";

import { PageSection } from "@/components/ui-kit/page-section";
import { SectionHeader } from "@/components/ui-kit/section-header";
import type { Locale } from "@/i18n/routing";
import { CONTENT_QUEUE } from "@/lib/offer-block-data";

import { ContentChannels } from "./content/content-channels";
import { ContentFormats } from "./content/content-formats";
import { ContentPipeline } from "./content/content-pipeline";
import { ContentResults } from "./content/content-results";
import { ReviewQueue } from "./content/review-queue";
import { InfoCard, SampleBadge } from "./info-card";

import "./content/content.css";

export async function ContentReview({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "content.block" });
  const page = await getTranslations({ locale, namespace: "offerPage" });

  return (
    <>
      <ContentPipeline locale={locale} />
      <ContentFormats locale={locale} />
      <ContentChannels locale={locale} />
      <PageSection id="validation">
        <SectionHeader title={t("title")} intro={t("intro")} />
        <div className="mt-12 grid gap-5 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-start">
          <div className="border-line bg-surface-1 shadow-panel overflow-hidden rounded-[20px] border">
            <div className="border-line flex items-start justify-between gap-4 border-b px-5 py-4 sm:px-6">
              <div className="flex flex-col gap-0.5">
                <p className="text-text text-base font-semibold">
                  {t("card.client")}
                </p>
                <p className="text-text-3 text-[0.8125rem]">
                  {t("card.label")}
                </p>
              </div>
              <SampleBadge label={page("sample")} />
            </div>
            <ReviewQueue
              items={CONTENT_QUEUE.map((item) => ({
                key: item.key,
                state: item.state,
                format: t(`card.formats.${item.format}`),
                source: t(`card.items.${item.key}.source`),
                title: t(`card.items.${item.key}.title`),
              }))}
              states={{
                review: t("card.states.review"),
                approved: t("card.states.approved"),
                scheduled: t("card.states.scheduled"),
              }}
              approve={t("card.approve")}
              summary={t.raw("card.pending") as string}
              done={t("card.done")}
            />
          </div>
          <InfoCard title={t("disclosure.title")} body={t("disclosure.body")} />
        </div>
      </PageSection>
      <ContentResults locale={locale} />
    </>
  );
}
