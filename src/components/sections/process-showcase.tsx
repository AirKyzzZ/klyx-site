"use client";

import { type CSSProperties, useEffect, useRef, useState } from "react";

import Image from "next/image";

import { AsciiField } from "@/components/ui-kit/ascii-field";
import { DashedFrame } from "@/components/ui-kit/dashed-frame";
import { Eyebrow } from "@/components/ui-kit/eyebrow";
import { TwoTone } from "@/components/ui-kit/two-tone";
import { cn } from "@/lib/utils";

import "./offer-art.css";

const STEP_MS = 5000;

export function ProcessShowcase({
  id,
  eyebrow,
  title,
  intro,
  steps,
  image,
  stepOf,
}: {
  id: string;
  eyebrow: string;
  title: string;
  intro: string;
  steps: { title: string; body: string }[];
  image: string;
  stepOf: string[];
}) {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => setAuto(entry.isIntersecting),
      { threshold: 0.35 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const playing = auto && !paused;

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(
      () => setActive((i) => (i + 1) % steps.length),
      STEP_MS,
    );
    return () => clearTimeout(timer);
  }, [playing, active, steps.length]);

  const current = steps[active];

  return (
    <section
      ref={ref}
      id={id}
      className="relative z-1"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="container grid items-center gap-12 py-16 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16 lg:py-24">
        <div className="flex flex-col">
          <Eyebrow label={eyebrow} />
          <h2 className="type-section mt-5">
            <TwoTone text={title} />
          </h2>
          <p className="type-intro text-text-2 mt-5 max-w-[460px]">{intro}</p>
          <ol data-method-steps className="mt-10 flex flex-col">
            {steps.map((step, i) => {
              const on = i === active;
              return (
                <li
                  key={step.title}
                  className={cn(
                    "relative border-l-2 py-4 pl-5 transition-colors duration-(--d-ui)",
                    on ? "border-accent/25" : "border-line",
                  )}
                >
                  {on && playing && (
                    <span
                      aria-hidden="true"
                      key={active}
                      className="process-progress bg-accent absolute top-0 -left-[2px] h-full w-[2px] origin-top"
                      style={{ "--step-ms": `${STEP_MS}ms` } as CSSProperties}
                    />
                  )}
                  {on && !playing && (
                    <span
                      aria-hidden="true"
                      className="bg-accent absolute top-0 -left-[2px] h-full w-[2px]"
                    />
                  )}
                  <h3
                    className={cn(
                      "text-lg leading-snug font-semibold tracking-[-0.3px] transition-colors duration-(--d-ui)",
                      on ? "text-text" : "text-text-3",
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      aria-current={on ? "step" : undefined}
                      className="text-left after:absolute after:inset-0 focus-visible:outline-none [&:focus-visible]:after:rounded-[8px] [&:focus-visible]:after:ring-2 [&:focus-visible]:after:ring-current"
                    >
                      <span className="text-text-3 mr-3 font-mono text-[0.8125rem] font-normal tabular-nums">
                        0{i + 1}
                      </span>
                      {step.title}
                    </button>
                  </h3>
                  <p
                    className={cn(
                      "mt-1.5 text-[0.9375rem] leading-[1.55] transition-colors duration-(--d-ui)",
                      on ? "text-text-2" : "text-text-3",
                    )}
                  >
                    {step.body}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
        <div
          aria-hidden="true"
          className="offer-dusk-panel relative isolate min-h-[380px] overflow-hidden rounded-[20px] sm:min-h-[480px] sm:rounded-[28px] lg:min-h-[600px]"
        >
          <Image
            src={image}
            alt=""
            fill
            sizes="(min-width: 1024px) 720px, 100vw"
            className="-z-10 object-cover object-top"
          />
          <AsciiField className="-z-10" density={0.7} />
          <DashedFrame />
          <div className="absolute inset-x-5 bottom-5 sm:inset-x-auto sm:bottom-9 sm:left-9 sm:w-[340px]">
            <div
              key={active}
              className="process-card bg-surface-1 shadow-panel rounded-[16px] p-5"
            >
              <div className="flex items-center justify-between gap-4">
                <p className="text-text-3 text-[0.8125rem]">{stepOf[active]}</p>
                <div className="flex gap-1">
                  {steps.map((step, i) => (
                    <span
                      key={step.title}
                      className={cn(
                        "h-1 w-5 rounded-full",
                        i <= active ? "bg-accent" : "bg-surface-2",
                      )}
                    />
                  ))}
                </div>
              </div>
              <p className="text-accent mt-4 text-[3rem] leading-none font-semibold tracking-[-0.04em] tabular-nums">
                0{active + 1}
              </p>
              <p className="text-text mt-3 text-lg leading-snug font-semibold tracking-[-0.3px]">
                {current.title}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
