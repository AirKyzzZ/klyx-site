import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { Eyebrow } from "./eyebrow";

export function SectionHeader({
  title,
  eyebrow,
  intro,
  as: Heading = "h2",
  children,
  className,
}: {
  title: ReactNode;
  eyebrow?: string;
  intro?: string;
  as?: "h1" | "h2";
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between lg:gap-16",
        className,
      )}
    >
      <div className="flex flex-col gap-5">
        {eyebrow && <Eyebrow label={eyebrow} />}
        <Heading
          className={cn(
            "max-w-[680px]",
            Heading === "h1" ? "type-hero" : "type-section",
          )}
        >
          {title}
        </Heading>
      </div>
      {(intro || children) && (
        <div
          className={cn(
            "flex flex-col gap-5 lg:w-[400px] lg:shrink-0",
            eyebrow ? "lg:pt-[54px]" : "lg:pt-1.5",
          )}
        >
          {intro && <p className="type-intro text-text-2">{intro}</p>}
          {children}
        </div>
      )}
    </div>
  );
}
