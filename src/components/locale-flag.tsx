import { useId } from "react";

import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

function FrenchFlag() {
  return (
    <svg viewBox="0 0 3 2" preserveAspectRatio="none" className="size-full">
      <rect width="1" height="2" fill="#002654" />
      <rect x="1" width="1" height="2" fill="#fff" />
      <rect x="2" width="1" height="2" fill="#ce1126" />
    </svg>
  );
}

function BritishFlag() {
  const id = useId();
  const diagonals = `${id}-diagonals`;
  return (
    <svg
      viewBox="0 0 60 30"
      preserveAspectRatio="xMidYMid slice"
      className="size-full"
    >
      <clipPath id={diagonals}>
        <path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" />
      </clipPath>
      <rect width="60" height="30" fill="#012169" />
      <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
      <path
        d="M0,0 L60,30 M60,0 L0,30"
        clipPath={`url(#${diagonals})`}
        stroke="#c8102e"
        strokeWidth="4"
      />
      <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
      <path d="M30,0 v30 M0,15 h60" stroke="#c8102e" strokeWidth="6" />
    </svg>
  );
}

const FLAGS: Record<Locale, () => React.JSX.Element> = {
  fr: FrenchFlag,
  en: BritishFlag,
};

export function LocaleFlag({
  locale,
  className,
}: {
  locale: Locale;
  className?: string;
}) {
  const Flag = FLAGS[locale];
  return (
    <span
      aria-hidden="true"
      className={cn(
        "ring-line inline-flex h-3 w-[18px] shrink-0 overflow-hidden rounded-[3px] ring-1",
        className,
      )}
    >
      <Flag />
    </span>
  );
}
