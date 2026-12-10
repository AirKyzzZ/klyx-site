import { Lock, PenLine } from "lucide-react";

import { cn } from "@/lib/utils";

import { MOCK_CARD } from "./mock-parts";

export type ScoreRing = { label: string; value: number };

function Ring({ label, value }: ScoreRing) {
  const radius = 15;
  const length = 2 * Math.PI * radius;
  return (
    <span className="flex flex-col items-center gap-1">
      <span className="relative grid size-10 place-items-center">
        <svg viewBox="0 0 36 36" className="absolute inset-0 -rotate-90">
          <circle
            cx="18"
            cy="18"
            r={radius}
            fill="none"
            strokeWidth="3"
            className="stroke-surface-2"
          />
          <circle
            cx="18"
            cy="18"
            r={radius}
            fill="none"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={`${(value / 100) * length} ${length}`}
            className="stroke-ui-ok"
          />
        </svg>
        <span className="text-text text-[0.6875rem] font-semibold tabular-nums">
          {value}
        </span>
      </span>
      <span className="text-text-3 max-w-[56px] text-center text-[0.5625rem] leading-tight">
        {label}
      </span>
    </span>
  );
}

export function SiteMock({
  domain,
  editLabel,
  score,
}: {
  domain: string;
  editLabel: string;
  score: { title: string; host: string; rings: ScoreRing[] } | null;
}) {
  return (
    <div className="relative w-full pb-[76px]">
      <div className={cn(MOCK_CARD, "overflow-hidden rounded-[12px]")}>
        <div className="border-line flex items-center gap-1.5 border-b px-3 py-2">
          {[0, 1, 2].map((dot) => (
            <span key={dot} className="bg-line-strong size-2 rounded-full" />
          ))}
          <span className="bg-surface-2 text-text-3 ml-2 flex items-center gap-1 rounded-md px-2 py-0.5 text-[0.6875rem]">
            <Lock className="size-2.5" />
            {domain}
          </span>
        </div>
        <div className="flex flex-col gap-4 px-4 pt-4 pb-5 sm:px-5">
          <div className="flex items-center justify-between">
            <span className="bg-text h-2.5 w-14 rounded-[3px]" />
            <span className="flex gap-2">
              {[0, 1, 2].map((link) => (
                <span
                  key={link}
                  className="bg-line-strong h-1.5 w-7 rounded-full"
                />
              ))}
            </span>
          </div>
          <div className="flex flex-col gap-2 pt-1">
            <span className="bg-text h-3.5 w-[78%] rounded-[4px]" />
            <span className="bg-text h-3.5 w-[52%] rounded-[4px]" />
            <span className="bg-line-strong mt-1 h-1.5 w-[86%] rounded-full" />
            <span className="bg-line-strong h-1.5 w-[64%] rounded-full" />
          </div>
          <div className="flex gap-2">
            <span className="bg-accent h-6 w-20 rounded-[6px]" />
            <span className="border-line-strong h-6 w-16 rounded-[6px] border" />
          </div>
          <div className="grid grid-cols-3 gap-2 pt-1">
            {[0, 1, 2].map((tile) => (
              <span
                key={tile}
                className="bg-surface-2 flex h-12 flex-col justify-end gap-1 rounded-[8px] p-2"
              >
                <span className="bg-line-strong h-1.5 w-3/4 rounded-full" />
                <span className="bg-line-strong h-1.5 w-1/2 rounded-full" />
              </span>
            ))}
          </div>
        </div>
      </div>
      <span
        className={cn(
          MOCK_CARD,
          "text-text absolute top-11 -right-2 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium sm:-right-5",
        )}
      >
        <PenLine className="text-accent-text size-3.5" />
        {editLabel}
      </span>
      {score && (
        <div
          className={cn(
            MOCK_CARD,
            "absolute bottom-0 left-1/2 flex w-max -translate-x-1/2 flex-col gap-2.5 px-4 py-3",
          )}
        >
          <span className="flex items-baseline justify-between gap-3">
            <span className="text-text text-xs font-semibold">
              {score.title}
            </span>
            <span className="text-text-3 text-[0.625rem]">{score.host}</span>
          </span>
          <span className="flex gap-3">
            {score.rings.map((ring) => (
              <Ring key={ring.label} {...ring} />
            ))}
          </span>
        </div>
      )}
    </div>
  );
}
