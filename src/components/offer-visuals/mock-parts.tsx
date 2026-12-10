import type { ReactNode } from "react";

import { Check } from "lucide-react";

import { cn } from "@/lib/utils";

export const MOCK_CARD =
  "border-line bg-surface-1 shadow-float rounded-[16px] border";

export function MockCheck({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "bg-surface-2 text-ui-ok grid size-[18px] shrink-0 place-items-center rounded-full",
        className,
      )}
    >
      <Check className="size-[11px]" strokeWidth={2.5} />
    </span>
  );
}

export function MockTag({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "bg-surface-2 text-text-2 shrink-0 rounded-full px-2 py-0.5 text-[0.6875rem] font-medium",
        className,
      )}
    >
      {children}
    </span>
  );
}
