import type { CSSProperties, ReactNode } from "react";

import { Check, X } from "lucide-react";
import Image from "next/image";

import { AsciiField } from "@/components/ui-kit/ascii-field";
import { DashedFrame } from "@/components/ui-kit/dashed-frame";
import { Eyebrow } from "@/components/ui-kit/eyebrow";
import { PlayOnView } from "@/components/ui-kit/play-on-view";

import { SectionHeader } from "@/components/ui-kit/section-header";
import { TwoTone } from "@/components/ui-kit/two-tone";

import "./offer-art.css";

type Problem = { title: string; before: string; after: string };

export function ProblemComparison({
  eyebrow,
  title,
  intro,
  items,
  labels,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  items: Problem[];
  labels: { before: string; after: string };
}) {
  return (
    <>
      <SectionHeader
        eyebrow={eyebrow}
        title={<TwoTone text={title} />}
        intro={intro}
      />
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

export function OfferArtCta({
  eyebrow,
  image,
  title,
  body,
  actions,
}: {
  eyebrow: string;
  image: string;
  title: string;
  body: string;
  actions: ReactNode;
}) {
  return (
    <section
      id="contact"
      className="relative z-1 px-2 pt-8 pb-16 sm:px-3 lg:pb-24"
    >
      <div className="offer-dusk-panel relative isolate grid overflow-hidden rounded-[20px] text-[#fbfaf8] sm:rounded-[28px] lg:min-h-[520px] lg:grid-cols-2">
        <AsciiField className="-z-10" />
        <DashedFrame />
        <div className="flex flex-col justify-center px-6 py-12 sm:px-12 sm:py-14 lg:py-20 lg:pr-4 lg:pl-16">
          <Eyebrow label={eyebrow} tone="dark" className="mb-5" />
          <h2 className="type-cta max-w-[520px]">
            <TwoTone text={title} allowComma restClassName="opacity-50" />
          </h2>
          <p className="type-subtitle mt-5 max-w-[460px]">{body}</p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            {actions}
          </div>
        </div>
        <div className="relative min-h-[340px] lg:absolute lg:inset-y-0 lg:-right-[8%] lg:left-[38%] lg:-z-10">
          <Image
            src={image}
            alt=""
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-[46%_10%]"
          />
        </div>
      </div>
    </section>
  );
}
