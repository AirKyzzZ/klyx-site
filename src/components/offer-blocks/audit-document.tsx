import { ArrowUpRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import Image from "next/image";

import { PageSection } from "@/components/ui-kit/page-section";
import { messageKeys } from "@/i18n/message-list";
import type { Locale } from "@/i18n/routing";
import { offerPages } from "@/lib/offer-pages";
import { cn } from "@/lib/utils";

import { SampleBadge } from "./info-card";

export async function AuditDocument({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "audit.block" });
  const page = await getTranslations({ locale, namespace: "offerPage" });
  const rows = messageKeys(t.raw("document.rows"));
  const detail = offerPages.audit.art?.detail;

  return (
    <PageSection id="livrable">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-center lg:gap-16">
        <div className="flex flex-col">
          <h2 className="type-section text-text">{t("title")}</h2>
          <p className="type-intro text-text-2 mt-5 max-w-[460px]">
            {t("intro")}
          </p>
          <dl className="mt-10 flex flex-col">
            <div className="border-line border-t py-5">
              <dt className="text-text font-semibold">{t("credit.title")}</dt>
              <dd className="text-text-2 mt-1.5 text-[0.9375rem] leading-[1.55]">
                {t("credit.body")}
              </dd>
            </div>
            <div className="border-line border-t py-5">
              <dt className="text-text font-semibold">
                {t("bpifrance.title")}
              </dt>
              <dd className="text-text-2 mt-1.5 text-[0.9375rem] leading-[1.55]">
                {t("bpifrance.body")}{" "}
                <a
                  href={t("bpifrance.url")}
                  target="_blank"
                  rel="noopener"
                  className="text-text hover:text-accent-text inline-flex items-center gap-0.5 font-medium underline decoration-1 underline-offset-[3px] transition-colors duration-(--d-fast)"
                >
                  {t("bpifrance.source")}
                  <ArrowUpRight aria-hidden="true" className="size-3.5" />
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <div className="bg-accent relative isolate overflow-hidden rounded-[28px] p-4 pt-[44%] sm:p-8 sm:pt-[40%]">
          {detail && (
            <Image
              src={detail}
              alt=""
              fill
              sizes="(min-width: 1024px) 720px, 100vw"
              className="-z-10 object-cover object-top"
            />
          )}
          <div className="bg-surface-1 shadow-panel overflow-hidden rounded-[18px]">
            <div className="border-line flex items-start justify-between gap-4 border-b px-5 py-4">
              <div className="flex flex-col gap-0.5">
                <p className="text-text font-semibold">
                  {t("document.heading")}
                </p>
                <p className="text-text-3 text-[0.8125rem]">
                  {t("document.company")}
                </p>
              </div>
              <SampleBadge label={page("sample")} />
            </div>
            <table className="w-full text-left text-[0.9375rem]">
              <thead className="sr-only">
                <tr>
                  <th scope="col">{t("document.columns.process")}</th>
                  <th scope="col">{t("document.columns.hours")}</th>
                  <th scope="col">{t("document.columns.when")}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, i) => (
                  <tr
                    key={row}
                    className="border-line border-t first:border-t-0"
                  >
                    <td className="py-3.5 pr-3 pl-5">
                      <span className="text-text block font-medium">
                        {t(`document.rows.${row}.process`)}
                      </span>
                      <span className="text-text-3 text-[0.8125rem]">
                        {t(`document.rows.${row}.offer`)}
                      </span>
                    </td>
                    <td className="text-text-2 px-3 py-3.5 whitespace-nowrap tabular-nums">
                      {t(`document.rows.${row}.hours`)}
                    </td>
                    <td className="py-3.5 pr-5 pl-3 text-right">
                      <span
                        className={cn(
                          "rounded-full px-2.5 py-1 text-[0.8125rem] font-medium whitespace-nowrap",
                          i === 0
                            ? "bg-accent text-accent-ink"
                            : "bg-surface-2 text-text-2",
                        )}
                      >
                        {t(`document.rows.${row}.when`)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="border-line bg-surface-2 text-text-3 border-t px-5 py-3 text-[0.8125rem]">
              {t("document.note")}
            </p>
          </div>
        </div>
      </div>
    </PageSection>
  );
}
