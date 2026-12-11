"use client";

import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

export type PriceNavItem = { id: string; label: string };

export function PriceNav({
  label,
  items,
  className,
}: {
  label: string;
  items: PriceNavItem[];
  className?: string;
}) {
  const [active, setActive] = useState(items[0]?.id);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    for (const { id } of items) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [items]);

  useEffect(() => {
    const list = listRef.current;
    const link = list?.querySelector<HTMLElement>(`[data-target="${active}"]`);
    if (!list || !link || list.scrollWidth <= list.clientWidth) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    list.scrollTo({
      left: link.offsetLeft - (list.clientWidth - link.offsetWidth) / 2,
      behavior: reduce.matches ? "auto" : "smooth",
    });
  }, [active]);

  return (
    <nav
      aria-label={label}
      data-price-nav
      className={cn("sticky top-[76px] z-20 lg:top-[84px]", className)}
    >
      <ul
        ref={listRef}
        className="border-line bg-nav-fill shadow-nav relative flex w-fit max-w-full [scrollbar-width:none] gap-1 overflow-x-auto rounded-[14px] border p-1.5 backdrop-blur-[16px]"
      >
        {items.map((item) => (
          <li key={item.id} className="shrink-0">
            <a
              href={`#${item.id}`}
              data-target={item.id}
              aria-current={active === item.id ? "true" : undefined}
              className={cn(
                "block rounded-[10px] px-3.5 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-(--d-fast)",
                active === item.id
                  ? "bg-inverse text-inverse-ink"
                  : "text-text-2 hover:bg-surface-2 hover:text-text",
              )}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
