import type { CSSProperties, ReactNode } from "react";

import { Check, X } from "lucide-react";
import Image from "next/image";

import { CropMarks } from "@/components/ui-kit/crop-marks";
import { HalftoneCanvas } from "@/components/ui-kit/halftone-canvas";
import { PlayOnView } from "@/components/ui-kit/play-on-view";

import { SectionHeader } from "@/components/ui-kit/section-header";
import { TwoTone } from "@/components/ui-kit/two-tone";

type Problem = { title: string; before: string; after: string };

export function ProblemComparison({
  title,
  intro,
  items,
  labels,
}: {
  title: string;
  intro: string;
  items: Problem[];
  labels: { before: string; after: string };
}) {
  return (
    <>
      <SectionHeader title={<TwoTone text={title} />} intro={intro} />
      <PlayOnView>
        <div
          className="relative isolate mt-12 grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)_minmax(0,1fr)]"
          style={{ gridTemplateRows: `repeat(${items.length + 1}, auto)` }}
        >
          <div
            aria-hidden="true"
            className="bg-accent-tint pointer-events-none -z-10 rounded-[22px] max-lg:hidden lg:col-start-3"
            style={{ gridRow: `1 / ${items.length + 2}` }}
          />
          <p className="text-text-3 row-start-1 px-6 pb-4 text-[0.875rem] font-medium max-lg:hidden lg:col-start-2 lg:pt-6">
            {labels.before}
          </p>
          <p className="text-accent-text row-start-1 px-6 pb-4 text-[0.875rem] font-semibold max-lg:hidden lg:col-start-3 lg:pt-6">
            {labels.after}
          </p>
          {items.map((item, i) => (
            <div
              key={item.title}
              className="border-line grid gap-3 border-t py-6 max-lg:first-of-type:border-t lg:col-span-3 lg:col-start-1 lg:grid-cols-subgrid lg:gap-0 lg:py-0"
              style={{ gridRow: `${i + 2}` }}
            >
              <h3 className="text-text text-lg leading-snug font-semibold tracking-[-0.3px] lg:py-6 lg:pr-6">
                {item.title}
              </h3>
              <p className="text-text-3 flex gap-3 text-[0.9375rem] leading-[1.55] lg:px-6 lg:py-6">
                <X aria-hidden="true" className="mt-1 size-4 shrink-0" />
                <span>
                  <span className="sr-only lg:hidden">{labels.before} : </span>
                  {item.before}
                </span>
              </p>
              <p
                data-step
                style={{ "--step": i } as CSSProperties}
                className="text-text flex gap-3 text-[0.9375rem] leading-[1.55] font-medium lg:px-6 lg:py-6"
              >
                <Check
                  aria-hidden="true"
                  className="text-accent mt-1 size-4 shrink-0"
                  strokeWidth={2.5}
                />
                <span>
                  <span className="sr-only lg:hidden">{labels.after} : </span>
                  {item.after}
                </span>
              </p>
            </div>
          ))}
        </div>
      </PlayOnView>
    </>
  );
}

export function ProcessPanel({
  id,
  title,
  intro,
  steps,
}: {
  id: string;
  title: string;
  intro: string;
  steps: { title: string; body: string }[];
}) {
  return (
    <section id={id} className="relative z-1 px-2 py-16 sm:px-3 lg:py-24">
      <div className="bg-inverse text-inverse-ink relative isolate overflow-hidden rounded-[20px] py-14 sm:rounded-[28px] lg:py-20">
        <HalftoneCanvas
          palette="ink"
          cell={7}
          className="-z-10 [mask-image:radial-gradient(ellipse_at_100%_100%,#000_0%,transparent_70%)]"
        />
        <div className="container">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
            <h2 className="type-section max-w-[680px]">
              <TwoTone text={title} restClassName="opacity-55" />
            </h2>
            <p className="type-intro opacity-70 lg:w-[400px] lg:shrink-0 lg:pt-1.5">
              {intro}
            </p>
          </div>
          <PlayOnView>
            <ol
              data-method-steps
              className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4"
            >
              {steps.map((step, i) => (
                <li
                  key={step.title}
                  style={{ "--step": i } as CSSProperties}
                  className="relative flex flex-col pt-6"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-px bg-current/15"
                  />
                  <span
                    aria-hidden="true"
                    data-step-line
                    className="bg-accent absolute inset-x-0 top-0 h-px origin-left"
                  />
                  <div data-step className="flex flex-col">
                    <span className="text-accent text-[3.5rem] leading-none font-semibold tracking-[-0.04em] tabular-nums">
                      {i + 1}
                    </span>
                    <h3 className="mt-8 text-xl leading-[1.2] font-semibold tracking-[-0.5px]">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-[0.9375rem] leading-[1.55] opacity-70">
                      {step.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </PlayOnView>
        </div>
      </div>
    </section>
  );
}

export function OfferArtCta({
  image,
  tone,
  title,
  body,
  actions,
}: {
  image: string;
  tone: string;
  title: string;
  body: string;
  actions: ReactNode;
}) {
  return (
    <section
      id="contact"
      className="relative z-1 px-2 pt-8 pb-16 sm:px-3 lg:pb-24"
    >
      <div className="bg-accent relative isolate grid overflow-hidden rounded-[20px] text-[#fbfaf8] sm:rounded-[28px] lg:min-h-[520px] lg:grid-cols-2">
        <CropMarks />
        <div className="flex flex-col justify-center px-6 py-12 sm:px-12 sm:py-14 lg:py-20 lg:pr-4 lg:pl-16">
          <h2 className="type-cta max-w-[520px]">
            <TwoTone text={title} allowComma restClassName="text-[#1a1917]" />
          </h2>
          <p className="type-subtitle mt-5 max-w-[460px]">{body}</p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            {actions}
          </div>
        </div>
        <div className="relative min-h-[320px] lg:absolute lg:inset-0 lg:-z-10">
          <Image
            src={image}
            alt=""
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-[82%_30%]"
          />
          <HalftoneCanvas tone={tone} focus={[0.82, 0.3]} reveal />
        </div>
      </div>
    </section>
  );
}
