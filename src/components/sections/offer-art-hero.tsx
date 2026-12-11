import type { ReactNode } from "react";

import Image from "next/image";

import { AsciiField } from "@/components/ui-kit/ascii-field";
import { DashedFrame } from "@/components/ui-kit/dashed-frame";
import { TwoTone } from "@/components/ui-kit/two-tone";

import "./offer-art.css";

export function OfferArtHero({
  title,
  subtitle,
  actions,
  image,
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
  priceLabel?: string;
  price: string;
  unit?: string;
  duration: string;
  note?: string;
}) {
  return (
    <section
      data-shot="hero"
      className="relative z-1 px-2 pt-[76px] sm:px-3 lg:pt-[84px]"
    >
      <div className="offer-dusk relative isolate flex min-h-[calc(100svh-84px)] flex-col overflow-hidden rounded-t-[20px] text-[#fbfaf8] sm:rounded-t-[28px]">
        <AsciiField className="-z-10" />
        <DashedFrame open />
        <div className="relative h-[46svh] max-lg:order-last max-lg:-mt-2 lg:absolute lg:inset-y-[3%] lg:-right-[10%] lg:left-[22%] lg:-z-10 lg:h-auto">
          <Image
            src={image}
            alt=""
            fill
            preload
            fetchPriority="high"
            sizes="(min-width: 1024px) 90vw, 100vw"
            className="object-cover object-[52%_top] max-lg:object-[80%_top]"
          />
        </div>
        <div className="container flex w-full flex-col pt-10 md:pt-16 lg:flex-1 lg:pt-20 lg:pb-40">
          <div className="flex max-w-[600px] flex-col gap-9 sm:gap-10">
            <div className="flex flex-col">
              <h1 className="type-hero">
                <TwoTone text={title} allowComma restClassName="opacity-45" />
              </h1>
              <p className="type-subtitle mt-5 max-w-[500px] text-pretty sm:mt-6">
                {subtitle}
              </p>
              <div className="mt-8 grid gap-3 sm:mt-9 sm:flex sm:flex-wrap sm:items-center">
                {actions}
              </div>
            </div>
            <div
              data-price-card
              className="grid grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] gap-x-6 gap-y-3 border-t border-[#fbfaf8]/35 pt-5 [grid-template-areas:'price_duration'_'note_note'] sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-x-0 sm:gap-y-0 sm:pt-6 sm:[grid-template-areas:'price_duration'_'price_note']"
            >
              <div className="flex flex-col gap-1 [grid-area:price] sm:pr-8">
                {priceLabel && <p className="text-[0.875rem]">{priceLabel}</p>}
                <p className="flex flex-wrap items-baseline text-[2rem] leading-none font-semibold tracking-[-1.2px] sm:text-[2.5rem] sm:tracking-[-1.4px]">
                  {price}
                  {unit && (
                    <span className="ml-1.5 text-base font-normal tracking-normal">
                      {unit}
                    </span>
                  )}
                </p>
              </div>
              <p className="self-end border-l border-[#fbfaf8]/35 pl-6 text-[0.9375rem] font-semibold [grid-area:duration] sm:self-start sm:pl-8">
                {duration}
              </p>
              {note && (
                <p className="max-w-[420px] text-[0.9375rem] leading-[1.5] text-[#fbfaf8]/80 [grid-area:note] sm:border-l sm:border-[#fbfaf8]/35 sm:pt-1.5 sm:pl-8">
                  {note}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
