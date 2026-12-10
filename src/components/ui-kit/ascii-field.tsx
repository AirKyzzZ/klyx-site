"use client";

import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

const GLYPHS = "+=-:xX=+X=:+XX-=";
const LINE = 15;
const FONT_SIZE = 11;
const FRAME_MS = 1000 / 30;

type Streak = {
  x: number;
  y: number;
  chars: string[];
  alpha: number;
  speed: number;
};

function glyph() {
  return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
}

function textZone(u: number) {
  return u < 0.1 || u > 0.6 ? 1 : 0.2;
}

function edgeWeight(x: number) {
  if (x < 0.3) return 1 - x / 0.3;
  if (x > 0.6) return (x - 0.6) / 0.4;
  return 0.12;
}

function streak(x: number, y: number, length: number, speed: number): Streak {
  return {
    x,
    y,
    chars: Array.from({ length }, glyph),
    alpha: 0.1 + Math.random() * 0.2,
    speed,
  };
}

function makeStreaks(width: number, height: number, density: number) {
  const streaks: Streak[] = [];
  const rows = Math.floor(height / LINE);
  const clusters = Math.round(((width * height) / 110_000) * density);
  for (let c = 0; c < clusters; c++) {
    let x = Math.random();
    while (Math.random() > edgeWeight(x)) x = Math.random();
    const top = Math.floor(Math.random() * rows);
    const depth = 3 + Math.floor(Math.random() * 9);
    const speed = (Math.random() - 0.5) * 6;
    for (let r = 0; r < depth && top + r < rows; r++) {
      const jitter = (Math.random() - 0.5) * 60;
      const length = 6 + Math.floor(Math.random() * 26);
      streaks.push(
        streak(x * width + jitter, (top + r + 1) * LINE, length, speed),
      );
    }
  }
  for (let y = LINE; y < height; y += LINE) {
    if (Math.random() > 0.25 * density) continue;
    const x = Math.random();
    if (Math.random() > edgeWeight(x)) continue;
    streaks.push(
      streak(
        x * width,
        y,
        3 + Math.floor(Math.random() * 10),
        (Math.random() - 0.5) * 8,
      ),
    );
  }
  return streaks;
}

export function AsciiField({
  density = 1,
  className,
}: {
  density?: number;
  className?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const family =
      getComputedStyle(document.body).getPropertyValue("--font-geist-mono") ||
      "ui-monospace";
    const mouse = { x: -1e4, y: -1e4 };
    let streaks: Streak[] = [];
    let width = 0;
    let charWidth = 7;
    let frame = 0;
    let last = 0;
    let visible = false;
    const start = performance.now();

    const draw = (now: number) => {
      frame = 0;
      if (!visible) return;
      if (now - last >= FRAME_MS || still) {
        last = now;
        const t = (now - start) / 1000;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, width, canvas.height / dpr);
        ctx.font = `${FONT_SIZE}px ${family}`;
        ctx.fillStyle = "#fbfaf8";
        for (const streak of streaks) {
          const span = streak.chars.length * charWidth;
          const x =
            ((((streak.x + streak.speed * t) % (width + span)) + width + span) %
              (width + span)) -
            span;
          const near =
            Math.abs(streak.y - mouse.y) < 140 &&
            mouse.x > x - 140 &&
            mouse.x < x + span + 140;
          if (!still && Math.random() < 0.08) {
            streak.chars[Math.floor(Math.random() * streak.chars.length)] =
              glyph();
          }
          const zone = textZone((x + span / 2) / width);
          if (!near) {
            ctx.globalAlpha = streak.alpha * zone;
            ctx.fillText(streak.chars.join(""), x, streak.y);
            continue;
          }
          streak.chars.forEach((char, i) => {
            const cx = x + i * charWidth;
            const d = Math.hypot(cx - mouse.x, streak.y - mouse.y);
            const boost = Math.max(0, 1 - d / 140);
            ctx.globalAlpha = Math.min(0.85, streak.alpha * zone + boost * 0.7);
            ctx.fillText(boost > 0.55 ? "X" : char, cx, streak.y);
          });
        }
      }
      if (!still) frame = requestAnimationFrame(draw);
    };

    const schedule = () => {
      if (!frame && visible && !document.hidden) {
        frame = requestAnimationFrame(draw);
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
      ctx.font = `${FONT_SIZE}px ${family}`;
      charWidth = ctx.measureText("X").width;
      streaks = makeStreaks(rect.width, rect.height, density);
      if (still) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
      schedule();
    };

    const onPointer = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = event.clientX - rect.left;
      mouse.y = event.clientY - rect.top;
    };

    const sizeObserver = new ResizeObserver(resize);
    sizeObserver.observe(canvas);
    const viewObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    viewObserver.observe(canvas);
    if (!still) addEventListener("pointermove", onPointer, { passive: true });
    document.addEventListener("visibilitychange", schedule);

    return () => {
      cancelAnimationFrame(frame);
      sizeObserver.disconnect();
      viewObserver.disconnect();
      removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, [density]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 size-full",
        className,
      )}
    />
  );
}
