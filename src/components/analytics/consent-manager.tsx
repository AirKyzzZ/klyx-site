"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

import dynamic from "next/dynamic";

import {
  type ConsentChoice,
  getConsent,
  onConsentSettingsOpen,
  removeGaCookies,
  setConsent,
  subscribeConsent,
} from "@/lib/analytics/consent";

import type { ConsentLabels } from "./consent-banner";
import { whenIdle } from "./when-idle";

const ConsentBanner = dynamic(
  () => import("./consent-banner").then((module) => module.ConsentBanner),
  { ssr: false },
);

type GtagRuntime = typeof import("./gtag-runtime");

type ConsentManagerProps = {
  measurementId: string;
  labels: ConsentLabels;
  privacyHref: string;
};

export function ConsentManager({
  measurementId,
  labels,
  privacyHref,
}: ConsentManagerProps) {
  const consent = useSyncExternalStore(
    subscribeConsent,
    () => getConsent(),
    () => undefined,
  );
  const [reopened, setReopened] = useState(false);
  const returnFocus = useRef<HTMLElement | null>(null);
  const gtagLoaded = useRef(false);
  const choice = consent?.choice;

  useEffect(
    () =>
      onConsentSettingsOpen(() => {
        returnFocus.current =
          document.activeElement instanceof HTMLElement
            ? document.activeElement
            : null;
        setReopened(true);
      }),
    [],
  );

  useEffect(() => {
    if (choice === "denied") {
      removeGaCookies();
      if (gtagLoaded.current) window.location.reload();
    }
    if (choice !== "granted") return;
    let active = true;
    let runtime: GtagRuntime | undefined;
    const cancel = whenIdle(() => {
      void import("./gtag-runtime").then((loaded) => {
        if (!active) return;
        runtime = loaded;
        gtagLoaded.current = true;
        loaded.grantGtag(measurementId);
      });
    });
    return () => {
      active = false;
      cancel();
      runtime?.revokeGtag(measurementId);
    };
  }, [choice, measurementId]);

  const close = useCallback(() => {
    setReopened(false);
    returnFocus.current?.focus();
    returnFocus.current = null;
  }, []);

  const choose = useCallback(
    (next: ConsentChoice) => {
      close();
      setConsent(next);
    },
    [close],
  );

  if (consent === undefined || (consent !== null && !reopened)) return null;

  return (
    <ConsentBanner
      labels={labels}
      privacyHref={privacyHref}
      onChoose={choose}
      onDismiss={reopened ? close : undefined}
    />
  );
}
