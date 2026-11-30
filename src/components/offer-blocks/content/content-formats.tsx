import { getTranslations } from "next-intl/server";

import { PageSection } from "@/components/ui-kit/page-section";
import { SectionHeader } from "@/components/ui-kit/section-header";
import { messageStrings, type Translate } from "@/i18n/message-list";
import type { Locale } from "@/i18n/routing";
import {
  CONTENT_POST_STATS,
  CONTENT_REELS,
  CONTENT_SLIDES,
} from "@/lib/offer-block-data";

import { FormatTabs } from "./format-tabs";

export async function ContentFormats({ locale }: { locale: Locale }) {
  const t = (await getTranslations({
    locale,
    namespace: "content.formats",
  })) as Translate;
  const number = new Intl.NumberFormat(locale);

  return (
    <PageSection id="formats">
      <SectionHeader title={t("title")} intro={t("intro")} />
      <FormatTabs
        tabs={{
          post: t("tabs.post"),
          carousel: t("tabs.carousel"),
          video: t("tabs.video"),
        }}
        captions={{
          post: t("post.caption"),
          carousel: t("carousel.caption"),
          video: t("video.caption"),
        }}
        post={{
          author: t("post.author"),
          role: t("post.role"),
          time: t("post.time"),
          paragraphs: messageStrings(t, "post.paragraphs"),
          more: t("post.more"),
          less: t("post.less"),
          impressions: t("post.impressions", {
            count: number.format(CONTENT_POST_STATS.impressions),
          }),
          reactions: CONTENT_POST_STATS.reactions,
          comments: CONTENT_POST_STATS.comments,
        }}
        carousel={{
          slides: CONTENT_SLIDES.map((slide) => ({
            src: slide.src,
            alt: t(`carousel.slides.${slide.key}`),
          })),
          prev: t("carousel.prev"),
          next: t("carousel.next"),
        }}
        videos={CONTENT_REELS.map((reel) => ({
          src: reel.src,
          poster: reel.poster,
          title: t(`video.items.${reel.key}`),
        }))}
      />
    </PageSection>
  );
}
