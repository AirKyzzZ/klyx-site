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
    <section data-shot="hero" className="relative z-1">
      <div className="container pt-24 pb-16 md:pt-28 lg:pb-24">
        <div className="bg-accent relative isolate flex overflow-hidden rounded-[28px] text-[#fbfaf8] max-lg:flex-col lg:min-h-[680px]">
          <div className="relative aspect-[4/3] w-full max-lg:order-last lg:absolute lg:inset-0 lg:-z-10 lg:aspect-auto">
            <Image
              src={image}
              alt=""
              fill
              priority
              sizes="(min-width: 1280px) 1240px, 100vw"
              className="object-cover object-[78%_50%] max-lg:object-[88%_40%]"
            />
          </div>
          <div className="flex w-full max-w-[640px] flex-col justify-between gap-12 p-7 pb-2 sm:p-10 sm:pb-2 lg:p-14 lg:pb-14">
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
