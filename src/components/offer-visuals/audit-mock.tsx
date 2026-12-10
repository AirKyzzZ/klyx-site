import { FileText } from "lucide-react";

import { cn } from "@/lib/utils";

import { MOCK_CARD, MockTag } from "./mock-parts";

export type PlanRow = {
  process: string;
  hours: string;
  share: number;
  offer: string;
  when: string;
};

export function AuditMock({
  heading,
  company,
  sample,
  rows,
}: {
  heading: string;
  company: string;
  sample: string;
  rows: PlanRow[];
}) {
  return (
    <div className={cn(MOCK_CARD, "w-full overflow-hidden")}>
      <span className="border-line flex items-start gap-3 border-b px-4 py-3.5 sm:px-5">
        <span className="bg-accent-tint text-accent-text grid size-9 shrink-0 place-items-center rounded-[9px]">
          <FileText className="size-[18px]" />
        </span>
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="text-text text-sm font-semibold">{heading}</span>
          <span className="text-text-3 text-[0.6875rem] leading-snug">
            {company}
          </span>
        </span>
        <MockTag>{sample}</MockTag>
      </span>
      <span className="divide-line flex flex-col divide-y">
        {rows.map((row, i) => (
          <span
            key={row.process}
            className="flex flex-col gap-2 px-4 py-3 sm:px-5"
          >
            <span className="flex items-center justify-between gap-3">
              <span className="text-text text-[0.8125rem] font-medium">
                {row.process}
              </span>
              <span
                className={cn(
                  "shrink-0 rounded-full px-2 py-0.5 text-[0.6875rem] font-medium",
                  i === 0
                    ? "bg-accent text-accent-ink"
                    : "bg-surface-2 text-text-2",
                )}
              >
                {row.when}
              </span>
            </span>
            <span className="flex items-center gap-2.5">
              <span className="bg-surface-2 h-1.5 flex-1 overflow-hidden rounded-full">
                <span
                  className="bg-accent block h-full rounded-full"
                  style={{ width: `${Math.round(row.share * 100)}%` }}
                />
              </span>
              <span className="text-text-2 w-[76px] shrink-0 text-right text-[0.6875rem] tabular-nums">
                {row.hours}
              </span>
            </span>
            <span className="text-text-3 text-[0.6875rem]">{row.offer}</span>
          </span>
        ))}
      </span>
    </div>
  );
}
