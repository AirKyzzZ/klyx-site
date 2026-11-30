import type { CSSProperties } from "react";

import { getTranslations } from "next-intl/server";
import { Check, Mic, PenLine, Send, UserCheck } from "lucide-react";

import { PageSection } from "@/components/ui-kit/page-section";
import { SectionHeader } from "@/components/ui-kit/section-header";
import type { Locale } from "@/i18n/routing";
import { PIPELINE_STEPS } from "@/lib/offer-block-data";

import { InView } from "./in-view";

import "./content.css";

const ICONS = { voice: Mic, draft: PenLine, review: UserCheck, publish: Send };
const WAVE = [
  0.35, 0.7, 0.5, 0.95, 0.6, 0.8, 0.4, 0.9, 0.55, 0.75, 0.3, 0.65, 0.85, 0.45,
  0.7, 0.5,
];
const LINES = ["92%", "78%", "86%", "54%"];
const CHECKS = ["voice", "facts", "ai"] as const;

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export async function ContentPipeline({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "content.pipeline" });

  return (
    <PageSection id="chaine">
      <SectionHeader title={t("title")} intro={t("intro")} />
      <InView className="cx-pipeline mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {PIPELINE_STEPS.map((step, i) => {
          const Icon = ICONS[step];
          return (
            <div
              key={step}
              className="cx-step border-line bg-surface-1 shadow-panel relative flex flex-col rounded-[18px] border p-5"
              style={delay(i * 450)}
            >
              {i < PIPELINE_STEPS.length - 1 && (
                <span
                  aria-hidden="true"
                  className="cx-wire bg-accent absolute top-[38px] -right-4 z-10 hidden h-[2px] w-4 xl:block"
                  style={delay(i * 450 + 380)}
                />
              )}
              <div className="flex items-center gap-2.5">
                <span className="bg-accent-tint text-accent-text flex size-8 items-center justify-center rounded-full">
                  <Icon aria-hidden="true" className="size-4" />
                </span>
                <span className="text-text-3 text-xs font-medium">
                  {t(`steps.${step}.label`)}
                </span>
              </div>

              <div className="bg-surface-2 mt-4 flex h-[118px] flex-col justify-center rounded-[12px] px-4">
                {step === "voice" && (
                  <div className="flex items-center gap-3">
                    <span className="bg-accent text-accent-ink flex size-8 shrink-0 items-center justify-center rounded-full">
                      <Mic aria-hidden="true" className="size-4" />
                    </span>
                    <div
                      aria-hidden="true"
                      className="flex h-10 flex-1 items-center gap-[3px]"
                    >
                      {WAVE.map((h, j) => (
                        <span
                          key={j}
                          className="cx-bar bg-accent/70 w-full rounded-full"
                          style={
                            {
                              height: `${h * 100}%`,
                              "--d": `${j * 70}ms`,
                            } as CSSProperties
                          }
                        />
                      ))}
                    </div>
                    <span className="text-text-3 text-xs tabular-nums">
                      {t("steps.voice.duration")}
                    </span>
                  </div>
                )}
                {step === "draft" && (
                  <div aria-hidden="true" className="flex flex-col gap-2.5">
                    {LINES.map((width, j) => (
                      <span
                        key={j}
                        className="cx-line bg-text-3/35 h-2 rounded-full"
                        style={
                          {
                            "--w": width,
                            "--d": `${i * 450 + 200 + j * 260}ms`,
                          } as CSSProperties
                        }
                      />
                    ))}
                    <span className="cx-caret bg-accent h-3.5 w-[2px]" />
                  </div>
                )}
                {step === "review" && (
                  <ul className="flex flex-col gap-2">
                    {CHECKS.map((check, j) => (
                      <li
                        key={check}
                        className="text-text-2 flex items-center gap-2 text-[0.8125rem]"
                      >
                        <span
                          className="cx-tick bg-ui-ok flex size-4 items-center justify-center rounded-full text-white"
                          style={delay(i * 450 + 250 + j * 220)}
                        >
                          <Check
                            aria-hidden="true"
                            className="size-2.5"
                            strokeWidth={3.5}
                          />
                        </span>
                        {t(`steps.review.checks.${check}`)}
                      </li>
                    ))}
                  </ul>
                )}
                {step === "publish" && (
                  <div
                    className="cx-published flex flex-col gap-1.5"
                    style={delay(i * 450 + 300)}
                  >
                    <span className="text-text text-[0.8125rem] font-semibold">
                      {t("steps.publish.when")}
                    </span>
                    <span className="text-text-3 text-xs">
                      {t("steps.publish.where")}
                    </span>
                    <span className="bg-ui-ok/15 text-text mt-1 flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium">
                      <span className="bg-ui-ok size-1.5 rounded-full" />
                      {t("steps.publish.status")}
                    </span>
                  </div>
                )}
              </div>

              <h3 className="text-text mt-5 text-lg leading-tight font-semibold tracking-[-0.3px]">
                {t(`steps.${step}.title`)}
              </h3>
              <p className="text-text-2 mt-1.5 text-[0.9375rem] leading-[1.55]">
                {t(`steps.${step}.body`)}
              </p>
            </div>
          );
        })}
      </InView>
    </PageSection>
  );
}
