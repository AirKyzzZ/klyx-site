"use client";

import { useEffect, useRef, useState } from "react";

import Image from "next/image";

import { cn } from "@/lib/utils";

type Language = { key: string; flag: string; name: string; hook: string };

const ROTATE_MS = 3200;

export function LanguageSwitch({
  languages,
  label,
}: {
  languages: Language[];
  label: string;
}) {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [running, setRunning] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!auto) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const node = root.current;
    if (!node) return;
    let timer: number | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      window.clearInterval(timer);
      setRunning(Boolean(entry?.isIntersecting));
      if (!entry?.isIntersecting) return;
      timer = window.setInterval(
        () => setActive((index) => (index + 1) % languages.length),
        ROTATE_MS,
      );
    });
    observer.observe(node);
    return () => {
      window.clearInterval(timer);
      observer.disconnect();
    };
  }, [auto, languages.length]);

  const pick = (index: number) => {
    setAuto(false);
    setActive(index);
  };

  const current = languages[active]!;

  return (
    <div ref={root} className="flex flex-col gap-5">
      <div role="tablist" aria-label={label} className="flex flex-wrap gap-2">
        {languages.map((language, index) => (
          <button
            key={language.key}
            type="button"
            role="tab"
            aria-selected={index === active}
            onClick={() => pick(index)}
            className={cn(
              "flex h-9 items-center gap-2 rounded-full border px-3 text-sm font-medium transition-[background-color,border-color,color] duration-(--d-fast)",
              index === active
                ? "border-text bg-text text-surface-1"
                : "border-line bg-surface-1 text-text-2 hover:border-text-3",
            )}
          >
            <Image
              src={`/content/flags/${language.flag}.svg`}
              alt=""
              width={20}
              height={15}
              unoptimized
              className="h-[15px] w-5 rounded-[3px] object-cover shadow-[0_0_0_1px_rgb(0_0_0/0.08)]"
            />
            <span lang={language.key}>{language.name}</span>
          </button>
        ))}
      </div>
      <div
        role="tabpanel"
        aria-live="polite"
        className="border-line bg-surface-2 relative min-h-[148px] overflow-hidden rounded-[16px] border p-5"
      >
        <div key={current.key} className="cx-panel flex items-start gap-4">
          <Image
            src={`/content/flags/${current.flag}.svg`}
            alt=""
            width={44}
            height={33}
            unoptimized
            className="mt-1 h-[33px] w-11 shrink-0 rounded-[6px] object-cover shadow-[0_0_0_1px_rgb(0_0_0/0.08)]"
          />
          <p
            lang={current.key}
            className="text-text text-lg leading-[1.45] font-medium tracking-[-0.2px]"
          >
            {current.hook}
          </p>
        </div>
        {auto && running ? (
          <span
            key={`bar-${active}`}
            aria-hidden="true"
            className="cx-countdown bg-accent absolute bottom-0 left-0 h-0.5"
            style={{ "--t": `${ROTATE_MS}ms` } as React.CSSProperties}
          />
        ) : null}
      </div>
    </div>
  );
}
