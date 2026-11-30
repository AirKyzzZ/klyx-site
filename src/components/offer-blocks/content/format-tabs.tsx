"use client";

import { useRef, useState } from "react";

import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Repeat2,
  ThumbsUp,
} from "lucide-react";

import { cn } from "@/lib/utils";

import { PhoneFrame } from "./phone-frame";
import { ReelVideo } from "./reel-video";

type Tab = "post" | "carousel" | "video";

export type FormatTabsProps = {
  tabs: Record<Tab, string>;
  captions: Record<Tab, string>;
  post: {
    author: string;
    role: string;
    time: string;
    paragraphs: string[];
    more: string;
    less: string;
    impressions: string;
    reactions: number;
    comments: number;
  };
  carousel: {
    slides: { src: string; alt: string }[];
    prev: string;
    next: string;
  };
  videos: { src: string; poster: string; title: string }[];
};

const TABS: Tab[] = ["post", "carousel", "video"];

export function FormatTabs({
  tabs,
  captions,
  post,
  carousel,
  videos,
}: FormatTabsProps) {
  const [active, setActive] = useState<Tab>("post");
  const [expanded, setExpanded] = useState(false);
  const [slide, setSlide] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  const goTo = (index: number) => {
    const next = (index + carousel.slides.length) % carousel.slides.length;
    setSlide(next);
    const node = track.current;
    if (node)
      node.scrollTo({ left: node.clientWidth * next, behavior: "smooth" });
  };

  const onKey = (event: React.KeyboardEvent, index: number) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    const next =
      (index + (event.key === "ArrowRight" ? 1 : -1) + TABS.length) %
      TABS.length;
    setActive(TABS[next]!);
    buttons.current[next]?.focus();
  };

  const visible = expanded ? post.paragraphs : post.paragraphs.slice(0, 2);

  return (
    <div className="mt-12">
      <div
        role="tablist"
        className="bg-surface-2 border-line mx-auto flex w-fit gap-1 rounded-full border p-1"
      >
        {TABS.map((tab, i) => (
          <button
            key={tab}
            ref={(el) => {
              buttons.current[i] = el;
            }}
            role="tab"
            type="button"
            id={`format-tab-${tab}`}
            aria-selected={active === tab}
            aria-controls={`format-panel-${tab}`}
            tabIndex={active === tab ? 0 : -1}
            onClick={() => setActive(tab)}
            onKeyDown={(event) => onKey(event, i)}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium transition-colors duration-(--d-ui) sm:px-5",
              active === tab
                ? "bg-surface-1 text-text shadow-panel"
                : "text-text-3 hover:text-text",
            )}
          >
            {tabs[tab]}
          </button>
        ))}
      </div>

      <div className="relative mt-10">
        {active === "post" && (
          <div
            role="tabpanel"
            id="format-panel-post"
            aria-labelledby="format-tab-post"
            className="cx-panel mx-auto max-w-[560px]"
          >
            <article className="border-line bg-surface-1 shadow-float rounded-[18px] border">
              <header className="flex items-center gap-3 px-5 pt-5">
                <Image
                  src="/team/maxime-mansiet.jpg"
                  alt=""
                  width={48}
                  height={48}
                  className="size-12 rounded-full object-cover"
                />
                <div className="flex flex-col">
                  <p className="text-text text-[0.9375rem] font-semibold">
                    {post.author}
                  </p>
                  <p className="text-text-3 text-xs">{post.role}</p>
                  <p className="text-text-3 text-xs">{post.time}</p>
                </div>
              </header>
              <div className="text-text flex flex-col gap-3 px-5 pt-4 text-[0.9375rem] leading-[1.55]">
                {visible.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                <button
                  type="button"
                  onClick={() => setExpanded((value) => !value)}
                  aria-expanded={expanded}
                  className="text-text-3 hover:text-text w-fit text-sm font-medium"
                >
                  {expanded ? post.less : post.more}
                </button>
              </div>
              <footer className="border-line text-text-3 mt-4 flex items-center gap-4 border-t px-5 py-3 text-xs">
                <span className="flex items-center gap-1.5">
                  <ThumbsUp aria-hidden="true" className="size-3.5" />
                  {post.reactions}
                </span>
                <span className="flex items-center gap-1.5">
                  <MessageCircle aria-hidden="true" className="size-3.5" />
                  {post.comments}
                </span>
                <Repeat2 aria-hidden="true" className="size-3.5" />
                <span className="ml-auto">{post.impressions}</span>
              </footer>
            </article>
            <p className="text-text-3 mt-4 text-center text-sm">
              {captions.post}
            </p>
          </div>
        )}

        {active === "carousel" && (
          <div
            role="tabpanel"
            id="format-panel-carousel"
            aria-labelledby="format-tab-carousel"
            className="cx-panel mx-auto max-w-[420px]"
          >
            <div className="border-line shadow-float relative overflow-hidden rounded-[18px] border bg-white">
              <div
                ref={track}
                onScroll={(event) => {
                  const node = event.currentTarget;
                  setSlide(Math.round(node.scrollLeft / node.clientWidth));
                }}
                className="flex snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto [&::-webkit-scrollbar]:hidden"
              >
                {carousel.slides.map((item) => (
                  <Image
                    key={item.src}
                    src={item.src}
                    alt={item.alt}
                    width={864}
                    height={1080}
                    sizes="420px"
                    className="aspect-[4/5] w-full shrink-0 snap-center object-cover"
                  />
                ))}
              </div>
              <button
                type="button"
                aria-label={carousel.prev}
                onClick={() => goTo(slide - 1)}
                className="bg-surface-1/90 text-text shadow-panel absolute top-1/2 left-3 flex size-9 -translate-y-1/2 items-center justify-center rounded-full backdrop-blur"
              >
                <ChevronLeft aria-hidden="true" className="size-4" />
              </button>
              <button
                type="button"
                aria-label={carousel.next}
                onClick={() => goTo(slide + 1)}
                className="bg-surface-1/90 text-text shadow-panel absolute top-1/2 right-3 flex size-9 -translate-y-1/2 items-center justify-center rounded-full backdrop-blur"
              >
                <ChevronRight aria-hidden="true" className="size-4" />
              </button>
            </div>
            <div
              className="mt-4 flex justify-center gap-1.5"
              aria-hidden="true"
            >
              {carousel.slides.map((item, i) => (
                <span
                  key={item.src}
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-(--d-ui)",
                    i === slide ? "bg-accent w-5" : "bg-text-3/40 w-1.5",
                  )}
                />
              ))}
            </div>
            <p className="text-text-3 mt-4 text-center text-sm">
              {captions.carousel}
            </p>
          </div>
        )}

        {active === "video" && (
          <div
            role="tabpanel"
            id="format-panel-video"
            aria-labelledby="format-tab-video"
            className="cx-panel"
          >
            <div className="-mx-5 flex snap-x snap-mandatory [scrollbar-width:none] gap-5 overflow-x-auto px-5 pb-2 sm:mx-0 sm:justify-center sm:overflow-visible sm:px-0">
              {videos.map((video, i) => (
                <figure
                  key={video.src}
                  className={cn(
                    "w-[220px] shrink-0 snap-center",
                    i === 1 && "sm:-translate-y-6",
                  )}
                >
                  <PhoneFrame>
                    <ReelVideo
                      src={video.src}
                      poster={video.poster}
                      label={video.title}
                    />
                  </PhoneFrame>
                  <figcaption className="text-text-2 mt-3 text-center text-sm font-medium">
                    {video.title}
                  </figcaption>
                </figure>
              ))}
            </div>
            <p className="text-text-3 mt-4 text-center text-sm">
              {captions.video}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
