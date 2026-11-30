import type { CSSProperties, ReactNode } from "react";

import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Check, MessageCircle, ThumbsUp } from "lucide-react";

import type { Locale } from "@/i18n/routing";
import {
  CONTENT_POST_STATS,
  CONTENT_REELS,
  CONTENT_SLIDES,
} from "@/lib/offer-block-data";

import { BrandIcon } from "./brand-icons";
import { PhoneFrame } from "./phone-frame";
import { ReelVideo } from "./reel-video";

import "./content.css";

const HERO_PLATFORMS = [
  { brand: "instagram", color: "#E4405F" },
  { brand: "tiktok", color: null },
  { brand: "youtube", color: "#FF0000" },
] as const;

const HERO_FLAGS = ["fr", "gb", "cn"] as const;

export async function ContentHeroShowcase({
  locale,
  priceCard,
}: {
  locale: Locale;
  priceCard: ReactNode;
}) {
  const t = await getTranslations({ locale, namespace: "content.showcase" });
  const number = new Intl.NumberFormat(locale);
  const [reel] = CONTENT_REELS;
  const [slide] = CONTENT_SLIDES;

  return (
    <div className="flex flex-col">
      <div className="cx-hero relative mx-auto h-[440px] w-full max-w-[460px] sm:h-[500px]">
        <div
          aria-hidden="true"
          className="absolute inset-x-6 top-10 bottom-4 rounded-[40px] bg-[radial-gradient(60%_60%_at_60%_40%,var(--accent-soft),transparent_70%)]"
        />
        <div
          className="cx-pop absolute top-0 right-4 w-[200px] sm:right-8 sm:w-[230px]"
          style={{ "--d": "120ms" } as CSSProperties}
        >
          <PhoneFrame className="cx-float">
            <ReelVideo
              src={reel.src}
              poster={reel.poster}
              label={t("reelLabel")}
            />
            <span className="absolute bottom-3 left-3 z-10 rounded-full bg-black/55 px-2.5 py-1 text-[0.6875rem] font-medium text-white backdrop-blur">
              {t("reelTag")}
            </span>
          </PhoneFrame>
          <div
            role="img"
            aria-label={t("platforms")}
            className="cx-float-slow border-line bg-surface-1 shadow-float absolute top-[62%] -right-5 z-10 flex flex-col gap-1.5 rounded-full border p-1.5"
          >
            {HERO_PLATFORMS.map(({ brand, color }) => (
              <span
                key={brand}
                className="bg-surface-2 text-text flex size-8 items-center justify-center rounded-full"
                style={color ? { color } : undefined}
              >
                <BrandIcon brand={brand} className="size-4" />
              </span>
            ))}
          </div>
        </div>

        <div
          className="cx-pop border-line bg-surface-1 shadow-float absolute top-8 left-0 w-[238px] rounded-[16px] border p-4 sm:w-[260px]"
          style={{ "--d": "260ms" } as CSSProperties}
        >
          <div className="flex items-center gap-2.5">
            <Image
              src="/team/maxime-mansiet.jpg"
              alt=""
              width={36}
              height={36}
              className="size-9 rounded-full object-cover"
            />
            <div className="flex min-w-0 flex-col">
              <p className="text-text truncate text-[0.8125rem] font-semibold">
                {t("postAuthor")}
              </p>
              <p className="text-text-3 truncate text-[0.6875rem]">
                {t("postRole")}
              </p>
            </div>
            <BrandIcon
              brand="linkedin"
              className="ml-auto size-[18px] shrink-0 self-start text-[#0A66C2]"
            />
          </div>
          <p className="text-text-2 mt-3 line-clamp-4 text-[0.8125rem] leading-[1.45]">
            {t("postExcerpt")}
          </p>
          <p className="border-line text-text-3 mt-3 flex items-center gap-3 border-t pt-2.5 text-[0.6875rem]">
            <span className="flex items-center gap-1">
              <ThumbsUp aria-hidden="true" className="size-3" />
              {CONTENT_POST_STATS.reactions}
            </span>
            <span className="flex items-center gap-1">
              <MessageCircle aria-hidden="true" className="size-3" />
              {CONTENT_POST_STATS.comments}
            </span>
            <span className="ml-auto">
              {t("impressions", {
                count: number.format(CONTENT_POST_STATS.impressions),
              })}
            </span>
          </p>
        </div>

        <div
          className="cx-pop absolute bottom-10 left-6 w-[132px] sm:left-10 sm:w-[150px]"
          style={{ "--d": "400ms" } as CSSProperties}
        >
          <div className="cx-float-slow border-line shadow-float -rotate-6 overflow-hidden rounded-[12px] border bg-white">
            <Image
              src={slide.src}
              alt={t("slideAlt")}
              width={300}
              height={375}
              className="h-auto w-full"
            />
          </div>
          <span className="bg-surface-1 border-line text-text-2 shadow-panel absolute -right-3 -bottom-3 rounded-full border px-2 py-0.5 text-[0.6875rem] font-medium">
            {t("slideTag")}
          </span>
          <span
            role="img"
            aria-label={t("languages")}
            className="bg-surface-1 border-line shadow-float absolute -top-4 -right-16 flex items-center gap-1 rounded-full border py-1 pr-2.5 pl-1.5"
          >
            {HERO_FLAGS.map((flag) => (
              <Image
                key={flag}
                src={`/content/flags/${flag}.svg`}
                alt=""
                width={20}
                height={15}
                unoptimized
                className="h-[15px] w-5 rounded-[3px] object-cover shadow-[0_0_0_1px_rgb(0_0_0/0.08)]"
              />
            ))}
            <span className="text-text-2 ml-1 text-[0.6875rem] font-semibold">
              FR · EN · 中文
            </span>
          </span>
        </div>

        <div
          className="cx-pop absolute top-[46%] right-0 sm:-right-2"
          style={{ "--d": "560ms" } as CSSProperties}
        >
          <span className="cx-approved bg-accent text-accent-ink flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold shadow-[0_10px_24px_-8px_rgb(245_78_0/0.6)]">
            <Check aria-hidden="true" className="size-3.5" strokeWidth={3} />
            {t("approved")}
          </span>
        </div>
      </div>
      <div className="relative z-10 -mt-6 w-full lg:ml-auto lg:max-w-[380px]">
        {priceCard}
      </div>
    </div>
  );
}
