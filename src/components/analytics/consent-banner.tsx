"use client";

import { useEffect, useId, useRef } from "react";

import Link from "next/link";

import { Button } from "@/components/ui/button";
import type { ConsentChoice } from "@/lib/analytics/consent";

export type ConsentLabels = {
  title: string;
  body: string;
  more: string;
  accept: string;
  refuse: string;
};

type ConsentBannerProps = {
  labels: ConsentLabels;
  privacyHref: string;
  onChoose: (choice: ConsentChoice) => void;
  onDismiss?: () => void;
};

export function ConsentBanner({
  labels,
  privacyHref,
  onChoose,
  onDismiss,
}: ConsentBannerProps) {
  const id = useId();
  const panel = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!onDismiss) return;
    panel.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onDismiss();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onDismiss]);

  return (
    <section
      ref={panel}
      role="dialog"
      aria-modal="false"
      aria-labelledby={`${id}-title`}
      aria-describedby={`${id}-body`}
      tabIndex={-1}
      data-consent-banner=""
      className="bg-popover border-line-strong shadow-window animate-in fade-in slide-in-from-bottom-2 fixed inset-x-3 bottom-3 z-50 rounded-lg border p-5 duration-(--d-ui) outline-none motion-reduce:animate-none sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-[380px]"
    >
      <h2
        id={`${id}-title`}
        className="text-text text-[0.9375rem] font-semibold tracking-[-0.01em]"
      >
        {labels.title}
      </h2>
      <p id={`${id}-body`} className="text-text-2 mt-2 text-sm leading-relaxed">
        {labels.body}{" "}
        <Link
          href={privacyHref}
          className="text-text hover:text-accent-text underline underline-offset-2 transition-colors duration-(--d-fast)"
        >
          {labels.more}
        </Link>
      </p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <Button variant="outline" onClick={() => onChoose("denied")}>
          {labels.refuse}
        </Button>
        <Button variant="outline" onClick={() => onChoose("granted")}>
          {labels.accept}
        </Button>
      </div>
    </section>
  );
}
