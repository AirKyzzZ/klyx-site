import type { CSSProperties } from "react";

import { getTranslations } from "next-intl/server";

import { PageSection } from "@/components/ui-kit/page-section";
import { SectionHeader } from "@/components/ui-kit/section-header";
import type { Locale } from "@/i18n/routing";
import { CONTENT_RESULTS } from "@/lib/offer-block-data";
import { cn } from "@/lib/utils";

import { InView } from "./in-view";

import "./content.css";

const METRICS = ["views", "followers"] as const;

export async function ContentResults({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "content.results" });
  const number = new Intl.NumberFormat(locale);

  return (
    <PageSection id="resultats">
      <SectionHeader title={t("title")} intro={t("intro")} />
      <InView className="mt-12 grid gap-5 md:grid-cols-2">
        {METRICS.map((metric, m) => {
          const max = Math.max(...CONTENT_RESULTS.map((row) => row[metric]));
          return (
            <div
              key={metric}
              className="border-line bg-surface-1 shadow-panel rounded-[18px] border p-6"
            >
              <p className="text-text-3 text-sm font-medium">
                {t(`metrics.${metric}`)}
              </p>
              <ul className="mt-6 flex flex-col gap-5">
                {CONTENT_RESULTS.map((row, r) => (
                  <li key={row.key} className="flex flex-col gap-2">
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="text-text-2 text-[0.9375rem]">
                        {t(`rows.${row.key}`)}
                      </span>
                      <span className="text-text text-2xl font-semibold tracking-[-0.6px] tabular-nums">
                        {number.format(row[metric])}
                      </span>
                    </div>
                    <div className="bg-surface-2 h-3 overflow-hidden rounded-full">
                      <span
                        className={cn(
                          "cx-meter block h-full rounded-full",
                          row.key === "scene" ? "bg-accent" : "bg-text-3/50",
                        )}
                        style={
                          {
                            "--w": `${Math.max((row[metric] / max) * 100, 2)}%`,
                            "--d": `${m * 300 + r * 150}ms`,
                          } as CSSProperties
                        }
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </InView>
      <p className="text-text-3 mt-5 max-w-[720px] text-sm leading-normal">
        {t("note")}
      </p>
    </PageSection>
  );
}
