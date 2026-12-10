"use client";

import { useSyncExternalStore } from "react";

import { X } from "lucide-react";

import { ActionButton } from "@/components/action-button";
import { KlyxMark } from "@/components/brand/klyx-mark";

const STORAGE_KEY = "klyx-cta-bar";
const CHANGE_EVENT = "klyx-cta-bar-change";

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => window.removeEventListener(CHANGE_EVENT, onChange);
}

function isHidden() {
  return sessionStorage.getItem(STORAGE_KEY) === "hidden";
}

function hide() {
  sessionStorage.setItem(STORAGE_KEY, "hidden");
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export type CtaBarLabels = {
  label: string;
  short: string;
  action: string;
  close: string;
};

export function CtaBarClient({ labels }: { labels: CtaBarLabels }) {
  const hidden = useSyncExternalStore(subscribe, isHidden, () => true);
  if (hidden) return null;

  return (
    <aside
      aria-label={labels.label}
      data-cta-bar=""
      className="animate-in fade-in slide-in-from-bottom-3 fixed bottom-4 left-1/2 z-40 -translate-x-1/2 duration-500 motion-reduce:animate-none max-sm:w-[calc(100%-1.5rem)] sm:bottom-6 [body:has([data-consent-banner])_&]:max-sm:hidden"
    >
      <div className="bg-surface-1 border-line shadow-window flex h-14 items-center rounded-[16px] border pr-1.5 pl-4 sm:pl-5">
        <KlyxMark className="text-text size-6 shrink-0" />
        <p className="text-text ml-3 grow text-[0.9375rem] font-semibold tracking-[-0.01em] whitespace-nowrap sm:mr-5">
          <span className="max-sm:hidden">{labels.label}</span>
          <span className="sm:hidden">{labels.short}</span>
        </p>
        <ActionButton
          action="book"
          size="md"
          trackLocation="cta_bar"
          className="h-10 rounded-[11px] px-4"
        >
          {labels.action}
        </ActionButton>
        <span aria-hidden="true" className="bg-line mx-1.5 h-7 w-px" />
        <button
          type="button"
          onClick={hide}
          aria-label={labels.close}
          className="text-text-3 hover:text-text hover:bg-surface-2 grid size-10 place-items-center rounded-[11px] transition-colors duration-(--d-fast)"
        >
          <X aria-hidden="true" className="size-4.5" />
        </button>
      </div>
    </aside>
  );
}
