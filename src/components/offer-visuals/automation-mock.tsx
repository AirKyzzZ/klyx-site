import { FileText, Sparkles } from "lucide-react";

import { FlowRow } from "@/components/ui-kit/flow-row";
import type { ToolLogoId } from "@/lib/tools";
import { cn } from "@/lib/utils";

import { MOCK_CARD, MockTag } from "./mock-parts";

export function AutomationMock({
  from,
  to,
  stepLabel,
  file,
  sample,
  fields,
  pending,
  approve,
}: {
  from: readonly ToolLogoId[];
  to: readonly ToolLogoId[];
  stepLabel: string;
  file: string;
  sample: string;
  fields: { label: string; value: string }[];
  pending: string;
  approve: string;
}) {
  return (
    <div className="flex w-full flex-col gap-3">
      <div className={cn(MOCK_CARD, "px-3 py-4")}>
        <FlowRow from={from} to={to} agentLabel={stepLabel} />
      </div>
      <div className={cn(MOCK_CARD, "flex flex-col gap-3 px-4 py-4 sm:px-5")}>
        <span className="flex items-center gap-2.5">
          <span className="bg-accent-tint text-accent-text grid size-8 shrink-0 place-items-center rounded-[8px]">
            <FileText className="size-4" />
          </span>
          <span className="text-text min-w-0 flex-1 text-[0.8125rem] font-semibold">
            {file}
          </span>
          <MockTag>{sample}</MockTag>
        </span>
        <span className="border-line grid grid-cols-2 gap-2 border-t pt-3">
          {fields.map((field) => (
            <span
              key={field.label}
              className="bg-surface-2 flex flex-col gap-0.5 rounded-[8px] px-2.5 py-2"
            >
              <span className="text-text-3 flex items-center gap-1 text-[0.625rem]">
                <Sparkles className="text-accent-text size-2.5" />
                {field.label}
              </span>
              <span className="text-text text-[0.8125rem] font-medium tabular-nums">
                {field.value}
              </span>
            </span>
          ))}
        </span>
        <span className="flex items-center justify-between gap-3">
          <span className="text-text-2 flex items-center gap-1.5 text-xs">
            <span className="border-accent size-2 rounded-full border-2" />
            {pending}
          </span>
          <span className="bg-accent text-accent-ink rounded-[6px] px-2.5 py-1 text-xs font-medium">
            {approve}
          </span>
        </span>
      </div>
    </div>
  );
}
