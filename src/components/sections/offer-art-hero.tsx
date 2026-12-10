import type { ReactNode } from "react";

import Image from "next/image";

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
      className="relative z-1 px-2 pt-[76px] pb-2 sm:px-3 sm:pb-3 lg:pt-[84px]"
    >
      <div className="bg-accent relative isolate flex min-h-[calc(100svh-84px)] flex-col overflow-hidden rounded-[20px] text-[#fbfaf8] sm:rounded-[28px] lg:min-h-[calc(100svh-96px)]">
        <div className="relative min-h-[42svh] flex-1 max-lg:order-last lg:absolute lg:inset-0 lg:-z-10">
          <Image
            src={image}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[78%_50%] max-lg:object-[88%_35%]"
          />
        </div>
        <div className="container flex w-full flex-col pt-12 md:pt-16 lg:flex-1 lg:justify-center lg:py-16">
          <div className="flex max-w-[600px] flex-col gap-10">
            <div className="flex flex-col">
              <h1 className="type-hero">{title}</h1>
              <p className="type-subtitle mt-6 max-w-[520px] text-pretty">
                {subtitle}
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                {actions}
              </div>
            </div>
            <div data-price-card className="flex flex-col gap-1">
              {priceLabel && <p className="text-[0.875rem]">{priceLabel}</p>}
              <p className="flex flex-wrap items-baseline text-[2.5rem] leading-none font-semibold tracking-[-1.4px]">
                {price}
                {unit && (
                  <span className="ml-1.5 text-base font-normal tracking-normal">
                    {unit}
                  </span>
                )}
              </p>
              <p className="pt-1.5 text-[0.9375rem]">{duration}</p>
              {note && (
                <p className="mt-3 max-w-[420px] text-[0.9375rem] leading-[1.5] opacity-85">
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
