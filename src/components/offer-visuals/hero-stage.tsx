import type { ReactNode } from "react";

export function HeroStage({
  visual,
  priceCard,
}: {
  visual: ReactNode;
  priceCard: ReactNode;
}) {
  return (
    <div data-hero-visual className="flex min-w-0 flex-col">
      <div
        aria-hidden="true"
        className="border-line bg-surface-2 relative isolate overflow-hidden rounded-[24px] border px-4 pt-7 pb-14 sm:px-8 sm:pt-9"
      >
        <div className="absolute inset-0 -z-1 bg-[radial-gradient(var(--line-strong)_1px,transparent_1px)] mask-[radial-gradient(70%_70%_at_50%_40%,black,transparent)] bg-size-[18px_18px] opacity-70" />
        <div className="absolute inset-x-10 top-6 bottom-10 -z-1 rounded-full bg-[radial-gradient(55%_55%_at_50%_45%,var(--accent-soft),transparent_70%)]" />
        <div className="mx-auto flex w-full max-w-[380px] flex-col items-center">
          {visual}
        </div>
      </div>
      <div className="relative z-1 -mt-9 px-3 sm:px-6 lg:mr-6 lg:ml-auto lg:w-[340px] lg:px-0">
        {priceCard}
      </div>
    </div>
  );
}
