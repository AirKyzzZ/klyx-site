import { ArrowUpRight } from "lucide-react";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@/i18n/routing";
import {
  formatDay,
  getLighthouseProof,
  LIGHTHOUSE_KEYS,
  pageSpeedUrl,
} from "@/lib/offer-block-data";
import { offerPages } from "@/lib/offer-pages";

import { ArtStage } from "./art-stage";

export async function LighthouseBlock({ locale }: { locale: Locale }) {
  const source = getLighthouseProof();
  if (!source) return null;
  const t = await getTranslations({ locale, namespace: "sites.block" });
  const page = await getTranslations({ locale, namespace: "offerPage" });
  const date = formatDay(locale, source.date);

  return (
    <ArtStage
      id="mesure"
      eyebrow={page("eyebrows.detail")}
      title={t("title")}
      intro={t("intro")}
      image={offerPages.sites.art.detail}
      notes={[
        {
          title: t("measured", { host: new URL(source.url).host, date }),
          body: (
            <a
              href={pageSpeedUrl(source.url)}
              target="_blank"
              rel="noopener"
              className="text-text hover:text-accent-text inline-flex items-center gap-1 font-medium underline decoration-1 underline-offset-[3px] transition-colors duration-(--d-fast)"
            >
              {t("verify")}
              <ArrowUpRight aria-hidden="true" className="size-3.5" />
            </a>
          ),
        },
      ]}
    >
      <ul className="bg-line grid grid-cols-2 gap-px sm:grid-cols-4">
        {LIGHTHOUSE_KEYS.map((key) => (
          <li key={key} className="bg-surface-1 flex flex-col gap-3 px-5 py-6">
            <p className="text-text-2 text-[0.875rem] font-medium">
              {t(`scores.${key}`)}
            </p>
            <p className="text-text mt-auto text-[2.5rem] leading-none font-semibold tracking-[-1.5px] tabular-nums">
              {source.scores[key]}
            </p>
            <span
              aria-hidden="true"
              className="bg-surface-2 block h-1 overflow-hidden rounded-full"
            >
              <span
                className="bg-ui-ok block h-full rounded-full"
                style={{ width: `${source.scores[key]}%` }}
              />
            </span>
          </li>
        ))}
      </ul>
    </ArtStage>
  );
}
