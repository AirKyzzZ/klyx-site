import { LogoTile } from "@/components/ui-kit/logo-tile";
import type { ToolLogoId } from "@/lib/tools";
import { cn } from "@/lib/utils";

import { MOCK_CARD, MockTag } from "./mock-parts";

export function GeoMock({
  engine,
  sample,
  prompt,
  answer,
  site,
  other,
  sourcesLabel,
  enginesLabel,
  engines,
}: {
  engine: string;
  sample: string;
  prompt: string;
  answer: string;
  site: string;
  other: string;
  sourcesLabel: string;
  enginesLabel: string;
  engines: readonly ToolLogoId[];
}) {
  return (
    <div className="flex w-full flex-col gap-3">
      <div className={cn(MOCK_CARD, "flex flex-col gap-3.5 px-4 py-4 sm:px-5")}>
        <span className="flex items-center gap-2">
          <LogoTile logo="openai" size="sm" />
          <span className="text-text flex-1 text-[0.8125rem] font-semibold">
            {engine}
          </span>
          <MockTag>{sample}</MockTag>
        </span>
        <span className="bg-surface-2 text-text ml-auto max-w-[85%] rounded-[14px] rounded-br-[4px] px-3 py-2 text-[0.8125rem] leading-snug">
          {prompt}
        </span>
        <span className="text-text-2 text-[0.8125rem] leading-[1.55]">
          {answer}{" "}
          <span className="bg-accent-tint text-accent-text rounded-[4px] px-1 py-px font-semibold">
            {site}
          </span>
          <sup className="text-accent-text ml-0.5 font-semibold">1</sup>
        </span>
        <span className="flex flex-col gap-1.5">
          <span className="bg-line-strong h-1.5 w-[92%] rounded-full" />
          <span className="bg-line-strong h-1.5 w-[70%] rounded-full" />
        </span>
        <span className="border-line flex flex-wrap items-center gap-1.5 border-t pt-3">
          <span className="text-text-3 mr-1 text-[0.6875rem]">
            {sourcesLabel}
          </span>
          <span className="border-accent/40 text-text rounded-full border px-2 py-0.5 text-[0.6875rem] font-medium">
            1 · {site}
          </span>
          <span className="border-line text-text-3 rounded-full border px-2 py-0.5 text-[0.6875rem]">
            2 · {other}
          </span>
        </span>
      </div>
      <div
        className={cn(
          MOCK_CARD,
          "flex items-center justify-between gap-3 px-4 py-2.5 sm:px-5",
        )}
      >
        <span className="text-text-2 text-xs font-medium">{enginesLabel}</span>
        <span className="flex gap-1.5">
          {engines.map((logo) => (
            <LogoTile key={logo} logo={logo} size="sm" />
          ))}
        </span>
      </div>
    </div>
  );
}
