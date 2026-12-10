import { ArrowDown, CircleCheck, CircleX, type LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

export type ProblemItem = {
  title: string;
  before: string;
  after: string;
  icon: LucideIcon;
};

export function ProblemContrast({
  items,
  labels,
  className,
}: {
  items: ProblemItem[];
  labels: { before: string; after: string };
  className?: string;
}) {
  return (
    <ul
      data-problem-contrast
      className={cn("grid gap-5 lg:grid-cols-3", className)}
    >
      {items.map(({ title, before, after, icon: Icon }) => (
        <li
          key={title}
          className="border-line bg-surface-1 shadow-panel flex flex-col gap-5 rounded-[16px] border p-5 sm:p-6"
        >
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="bg-accent-tint text-accent-text grid size-10 shrink-0 place-items-center rounded-[11px]"
            >
              <Icon className="size-5" strokeWidth={1.75} />
            </span>
            <h3 className="text-text text-[1.125rem] leading-tight font-semibold tracking-[-0.3px]">
              {title}
            </h3>
          </div>
          <div className="flex flex-1 flex-col">
            <div className="bg-surface-2 flex flex-1 flex-col gap-1.5 rounded-[12px] px-4 pt-3.5 pb-5">
              <p className="text-text-3 flex items-center gap-1.5 text-xs font-medium">
                <CircleX aria-hidden="true" className="size-3.5" />
                {labels.before}
              </p>
              <p className="text-text-2 text-[0.9375rem] leading-snug">
                {before}
              </p>
            </div>
            <div className="border-accent/25 bg-accent-tint relative mt-1.5 flex flex-col gap-1.5 rounded-[12px] border px-4 pt-5 pb-3.5">
              <ArrowDown
                aria-hidden="true"
                className="border-line bg-surface-1 text-text-3 absolute -top-[17px] left-1/2 box-content size-3.5 -translate-x-1/2 rounded-full border p-[6px]"
              />
              <p className="text-accent-text flex items-center gap-1.5 text-xs font-semibold">
                <CircleCheck aria-hidden="true" className="size-3.5" />
                {labels.after}
              </p>
              <p className="text-text text-[0.9375rem] leading-snug font-medium">
                {after}
              </p>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
