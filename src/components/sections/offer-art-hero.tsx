import type { ReactNode } from "react";

import Image from "next/image";

import { CropMarks } from "@/components/ui-kit/crop-marks";
import { HalftoneCanvas } from "@/components/ui-kit/halftone-canvas";

import { TwoTone } from "@/components/ui-kit/two-tone";

export function OfferArtHero({
  title,
  subtitle,
  actions,
  image,
  tone,
  priceLabel,
  price,
  unit,
  duration,
  note,
}: {
  title: string;
  subtitle: string;
  actions: ReactNode;
  image: string;
  tone: string;
  priceLabel?: string;
  price: string;
  unit?: string;
  duration: string;
  note?: string;
}) {
  return (
    <section
      data-shot="hero"
      className="relative z-1 px-2 pt-[76px] pb-2 sm:px-3 sm:pb-3 lg:pt-[84px]"
    >
      <div className="bg-accent relative isolate flex min-h-[calc(100svh-84px)] flex-col overflow-hidden rounded-[20px] text-[#fbfaf8] sm:rounded-[28px] lg:min-h-[calc(100svh-96px)]">
        <CropMarks />
        <div className="relative min-h-[42svh] flex-1 max-lg:order-last lg:absolute lg:inset-0 lg:-z-10">
          <Image
            src={image}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[78%_50%] max-lg:object-[88%_35%]"
          />
          <HalftoneCanvas
            tone={tone}
            focus={[0.78, 0.5]}
            mobileFocus={[0.88, 0.35]}
          />
        </div>
        <div className="container flex w-full flex-col pt-12 md:pt-16 lg:flex-1 lg:justify-center lg:py-16">
          <div className="flex max-w-[600px] flex-col gap-10">
            <div className="flex flex-col">
              <h1 className="type-hero">
                <TwoTone
                  text={title}
                  allowComma
                  restClassName="text-[#1a1917]"
                />
              </h1>
              <p className="type-subtitle mt-6 max-w-[520px] text-pretty">
                {subtitle}
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                {actions}
              </div>
            </div>
            <div
              data-price-card
              className="grid gap-5 border-t border-[#fbfaf8]/35 pt-6 sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-0"
            >
              <div className="flex flex-col gap-1 sm:pr-8">
                {priceLabel && <p className="text-[0.875rem]">{priceLabel}</p>}
                <p className="flex flex-wrap items-baseline text-[2.5rem] leading-none font-semibold tracking-[-1.4px]">
                  {price}
                  {unit && (
                    <span className="ml-1.5 text-base font-normal tracking-normal">
                      {unit}
                    </span>
                  )}
                </p>
              </div>
              <div className="flex flex-col gap-1.5 sm:border-l sm:border-[#fbfaf8]/35 sm:pl-8">
                <p className="text-[0.9375rem] font-semibold">{duration}</p>
                {note && (
                  <p className="max-w-[340px] text-[0.9375rem] leading-[1.5] text-[#1a1917]">
                    {note}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
