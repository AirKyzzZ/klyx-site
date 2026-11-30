import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function PhoneFrame({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative aspect-[9/16] overflow-hidden rounded-[30px] border-[6px] border-[#141414] bg-[#141414] shadow-[0_30px_60px_-20px_rgb(31_23_13/0.45)]",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="absolute top-2 left-1/2 z-10 h-[18px] w-[72px] -translate-x-1/2 rounded-full bg-[#141414]"
      />
      {children}
    </div>
  );
}
