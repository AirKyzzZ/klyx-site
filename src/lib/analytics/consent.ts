export type ConsentChoice = "granted" | "denied";
export type ConsentRecord = { choice: ConsentChoice; at: number };

export const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || undefined;
export const GA_PRIVACY_ANCHOR = "google-analytics";
export const CONSENT_STORAGE_KEY = "klyx-analytics-consent";
export const CONSENT_MAX_AGE_MONTHS = 6;

const CHANGE_EVENT = "klyx:consent-change";
const OPEN_EVENT = "klyx:consent-open";

let snapshot: ConsentRecord | null | undefined;

export function consentExpiresAt(at: number) {
  const date = new Date(at);
  date.setMonth(date.getMonth() + CONSENT_MAX_AGE_MONTHS);
  return date.getTime();
}

function isConsentRecord(value: unknown): value is ConsentRecord {
  return (
    typeof value === "object" &&
    value !== null &&
    "choice" in value &&
    (value.choice === "granted" || value.choice === "denied") &&
    "at" in value &&
    typeof value.at === "number" &&
    Number.isFinite(value.at)
  );
}

export function parseConsent(
  raw: string | null,
  now: number,
): ConsentRecord | null {
  if (!raw) return null;
  let value: unknown;
  try {
    value = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!isConsentRecord(value) || now >= consentExpiresAt(value.at)) {
    return null;
  }
  return { choice: value.choice, at: value.at };
}

function writeStored(value: string | null) {
  try {
    if (value === null) localStorage.removeItem(CONSENT_STORAGE_KEY);
    else localStorage.setItem(CONSENT_STORAGE_KEY, value);
  } catch {
    return;
  }
}

function readStored(): string | null {
  try {
    return localStorage.getItem(CONSENT_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function getConsent(now = Date.now()): ConsentRecord | null {
  if (snapshot !== undefined) return snapshot;
  const raw = readStored();
  snapshot = parseConsent(raw, now);
  if (raw !== null && snapshot === null) {
    writeStored(null);
  }
  return snapshot;
}

export function setConsent(choice: ConsentChoice, now = Date.now()) {
  snapshot = { choice, at: now };
  window.dispatchEvent(new Event(CHANGE_EVENT));
  writeStored(JSON.stringify(snapshot));
}

export function subscribeConsent(onChange: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key !== null && event.key !== CONSENT_STORAGE_KEY) return;
    snapshot = undefined;
    onChange();
  };
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onStorage);
  };
}

export function openConsentSettings() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function onConsentSettingsOpen(callback: () => void) {
  window.addEventListener(OPEN_EVENT, callback);
  return () => window.removeEventListener(OPEN_EVENT, callback);
}

export function removeGaCookies() {
  const names = document.cookie
    .split(";")
    .map((cookie) => cookie.split("=")[0].trim())
    .filter((name) => name.startsWith("_ga"));
  if (names.length === 0) return;
  const labels = window.location.hostname.split(".");
  const domains = [
    "",
    ...labels.slice(0, -1).map((_, index) => labels.slice(index).join(".")),
  ];
  for (const name of names) {
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${domain ? `; domain=.${domain}` : ""}`;
    }
  }
}
