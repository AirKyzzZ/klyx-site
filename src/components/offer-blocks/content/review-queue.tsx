"use client";

import { useState } from "react";

import { Check } from "lucide-react";

import type { ContentState } from "@/lib/offer-block-data";
import { cn } from "@/lib/utils";

const STATE_STYLES: Record<ContentState, string> = {
  review: "border border-text-3",
  approved: "bg-ui-ok",
  scheduled: "bg-text-3",
};

export type QueueItem = {
  key: string;
  format: string;
  source: string;
  title: string;
  state: ContentState;
};

export function ReviewQueue({
  items,
  states,
  approve,
  summary,
  done,
}: {
  items: QueueItem[];
  states: Record<ContentState, string>;
  approve: string;
  summary: string;
  done: string;
}) {
  const [queue, setQueue] = useState(items);
  const pending = queue.filter((item) => item.state === "review").length;

  const approveItem = (key: string) =>
    setQueue((current) =>
      current.map((item) =>
        item.key === key ? { ...item, state: "approved" } : item,
      ),
    );

  return (
    <>
      <ul className="divide-line divide-y">
        {queue.map((item) => (
          <li
            key={item.key}
            className={cn(
              "flex flex-col gap-2 px-5 py-4 transition-colors duration-(--d-swap) sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-6",
              item.state === "review" && "bg-accent-tint/40",
            )}
          >
            <div className="flex min-w-0 flex-col gap-1">
              <p className="text-text-3 text-xs">
                {item.format} · {item.source}
              </p>
              <p className="text-text text-[0.9375rem] leading-snug">
                {item.title}
              </p>
            </div>
            {item.state === "review" ? (
              <button
                type="button"
                onClick={() => approveItem(item.key)}
                className="bg-accent text-accent-ink hover:bg-accent-hover flex h-8 w-fit shrink-0 items-center gap-1.5 rounded-full px-3.5 text-sm font-medium transition-colors duration-(--d-fast)"
              >
                <Check
                  aria-hidden="true"
                  className="size-3.5"
                  strokeWidth={3}
                />
                {approve}
              </button>
            ) : (
              <span className="cx-state text-text-2 flex shrink-0 items-center gap-2 text-sm font-medium">
                <span
                  aria-hidden="true"
                  className={cn(
                    "size-2 shrink-0 rounded-full",
                    STATE_STYLES[item.state],
                  )}
                />
                {states[item.state]}
              </span>
            )}
          </li>
        ))}
      </ul>
      <p
        aria-live="polite"
        className="border-line bg-surface-2 text-text-2 border-t px-5 py-3.5 text-[0.875rem] font-medium sm:px-6"
      >
        {pending === 0 ? done : summary.replace("{review}", String(pending))}
      </p>
    </>
  );
}
