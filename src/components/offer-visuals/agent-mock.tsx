import { RotateCw } from "lucide-react";

import { FlowRow } from "@/components/ui-kit/flow-row";
import type { ToolLogoId } from "@/lib/tools";
import { cn } from "@/lib/utils";

import { MOCK_CARD, MockCheck } from "./mock-parts";

export type FlowLogLine = { label: string; time: string; retry?: boolean };

export function AgentMock({
  from,
  to,
  agentLabel,
  title,
  total,
  lines,
}: {
  from: readonly ToolLogoId[];
  to: readonly ToolLogoId[];
  agentLabel: string;
  title: string;
  total: string;
  lines: FlowLogLine[];
}) {
  return (
    <div className="flex w-full flex-col gap-3">
      <div className={cn(MOCK_CARD, "px-3 py-4")}>
        <FlowRow from={from} to={to} agentLabel={agentLabel} />
      </div>
      <div className={cn(MOCK_CARD, "flex flex-col gap-3 px-4 py-4 sm:px-5")}>
        <span className="flex items-baseline justify-between gap-3">
          <span className="text-text text-[0.8125rem] font-semibold">
            {title}
          </span>
          <span className="text-text-3 text-[0.6875rem] whitespace-nowrap tabular-nums">
            {total}
          </span>
        </span>
        <span className="border-line flex flex-col gap-2.5 border-t pt-3">
          {lines.map((line) => (
            <span
              key={line.label}
              className="text-text-2 flex items-center gap-2.5 text-[0.8125rem]"
            >
              {line.retry ? (
                <span className="bg-surface-2 text-text-3 grid size-[18px] shrink-0 place-items-center rounded-full">
                  <RotateCw className="size-[10px]" strokeWidth={2.5} />
                </span>
              ) : (
                <MockCheck />
              )}
              <span className="min-w-0 flex-1">{line.label}</span>
              <span className="text-text-3 font-mono text-[0.6875rem] tabular-nums">
                {line.time}
              </span>
            </span>
          ))}
        </span>
      </div>
    </div>
  );
}
