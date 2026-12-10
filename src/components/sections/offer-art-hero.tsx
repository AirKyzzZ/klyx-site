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
}: {
  title: string;
  subtitle: string;
  actions: ReactNode;
  image: string;
  priceLabel?: string;
  price: string;
  unit?: string;
  duration: string;
}) {
  return (
    <section data-shot="hero" className="relative z-1 p-2 sm:p-3">
      <div className="bg-accent relative isolate flex min-h-[calc(100svh-1rem)] flex-col overflow-hidden rounded-[20px] text-[#fbfaf8] sm:min-h-[calc(100svh-1.5rem)] sm:rounded-[28px]">
        <div className="relative min-h-[42svh] flex-1 max-lg:order-last lg:absolute lg:inset-x-0 lg:top-24 lg:bottom-0 lg:-z-10">
          <Image
            src={image}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[78%_50%] max-lg:object-[88%_35%]"
          />
        </div>
        <div className="container flex w-full flex-col pt-32 md:pt-36 lg:flex-1 lg:justify-end lg:pb-16">
          <div className="flex max-w-[600px] flex-col justify-between gap-12 lg:min-h-[calc(100svh-14.5rem)]">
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
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
