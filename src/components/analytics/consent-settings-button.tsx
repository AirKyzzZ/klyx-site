"use client";

import { openConsentSettings } from "@/lib/analytics/consent";

export function ConsentSettingsButton({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  return (
    <button type="button" className={className} onClick={openConsentSettings}>
      {label}
    </button>
  );
}
