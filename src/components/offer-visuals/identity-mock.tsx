import { BadgeCheck, EyeOff, ShieldCheck } from "lucide-react";

import { cn } from "@/lib/utils";

import { MOCK_CARD, MockCheck } from "./mock-parts";

export function IdentityMock({
  kind,
  title,
  issuer,
  did,
  request,
  shared,
  hidden,
  hiddenLabel,
  trusted,
}: {
  kind: string;
  title: string;
  issuer: string;
  did: string;
  request: string;
  shared: string[];
  hidden: string;
  hiddenLabel: string;
  trusted: string;
}) {
  return (
    <div className="relative flex w-full flex-col items-center">
      <div className="relative isolate w-[88%] overflow-hidden rounded-[16px] border border-white/10 bg-[linear-gradient(140deg,#3a1d0c,#1a1917_62%)] px-4 pt-4 pb-5 text-white shadow-[0_18px_40px_-12px_rgb(0_0_0/0.45)]">
        <span className="bg-accent absolute -top-10 -right-8 -z-1 size-32 rounded-full opacity-40 blur-2xl" />
        <span className="flex items-center justify-between gap-3">
          <span className="text-[0.6875rem] font-medium text-white/70">
            {kind}
          </span>
          <BadgeCheck className="text-accent size-5" />
        </span>
        <span className="mt-3 block text-base leading-tight font-semibold">
          {title}
        </span>
        <span className="mt-1 block text-[0.75rem] text-white/70">
          {issuer}
        </span>
        <span className="mt-4 flex items-center justify-between gap-3">
          <span className="font-mono text-[0.625rem] text-white/55">{did}</span>
          <span className="grid grid-cols-3 gap-0.5">
            {Array.from({ length: 9 }, (_, cell) => (
              <span
                key={cell}
                className={cn(
                  "size-1.5 rounded-[1px]",
                  [0, 2, 4, 5, 6, 8].includes(cell)
                    ? "bg-white/70"
                    : "bg-white/15",
                )}
              />
            ))}
          </span>
        </span>
      </div>
      <div
        className={cn(
          MOCK_CARD,
          "relative -mt-3 flex w-full flex-col gap-2.5 px-4 py-4 sm:px-5",
        )}
      >
        <span className="text-text text-[0.8125rem] font-semibold">
          {request}
        </span>
        <span className="flex flex-col gap-2">
          {shared.map((item) => (
            <span
              key={item}
              className="text-text-2 flex items-center gap-2.5 text-[0.8125rem]"
            >
              <MockCheck />
              {item}
            </span>
          ))}
          <span className="text-text-3 flex items-center gap-2.5 text-[0.8125rem]">
            <span className="bg-surface-2 grid size-[18px] shrink-0 place-items-center rounded-full">
              <EyeOff className="size-[10px]" strokeWidth={2.5} />
            </span>
            <span className="flex-1">{hidden}</span>
            <span className="text-[0.6875rem]">{hiddenLabel}</span>
          </span>
        </span>
        <span className="bg-surface-2 text-text mt-1 flex items-center gap-2 rounded-[10px] px-3 py-2 text-xs font-medium">
          <ShieldCheck className="text-ui-ok size-4 shrink-0" />
          {trusted}
        </span>
      </div>
    </div>
  );
}
