import { afterEach, describe, expect, it, vi } from "vitest";

const NOW = new Date("2026-12-07T10:00:00Z").getTime();
const KEY = "klyx-analytics-consent";

async function freshStore() {
  vi.resetModules();
  return import("./consent");
}

function monthsBefore(months: number, from = NOW) {
  const date = new Date(from);
  date.setMonth(date.getMonth() - months);
  return date.getTime();
}

function clearCookies() {
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.split("=")[0].trim();
    if (name) document.cookie = `${name}=; Max-Age=0; path=/`;
  }
}

describe("consent store", () => {
  afterEach(() => {
    localStorage.clear();
    clearCookies();
  });

  it("has no choice until the visitor makes one", async () => {
    const { getConsent } = await freshStore();
    expect(getConsent(NOW)).toBeNull();
    expect(localStorage.length).toBe(0);
  });

  it("stores an accept with its timestamp and reads it back on the next visit", async () => {
    const { setConsent } = await freshStore();
    setConsent("granted", NOW);

    expect(JSON.parse(localStorage.getItem(KEY) ?? "")).toEqual({
      choice: "granted",
      at: NOW,
    });
    const { getConsent } = await freshStore();
    expect(getConsent(NOW + 1000)).toEqual({ choice: "granted", at: NOW });
  });

  it("stores a refusal the same way", async () => {
    const { setConsent } = await freshStore();
    setConsent("denied", NOW);

    const { getConsent } = await freshStore();
    expect(getConsent(NOW)).toEqual({ choice: "denied", at: NOW });
  });

  it.each(["granted", "denied"] as const)(
    "asks again once a %s choice is 6 months old",
    async (choice) => {
      localStorage.setItem(
        KEY,
        JSON.stringify({ choice, at: monthsBefore(6) + 60_000 }),
      );
      expect((await freshStore()).getConsent(NOW)).toEqual({
        choice,
        at: monthsBefore(6) + 60_000,
      });

      localStorage.setItem(
        KEY,
        JSON.stringify({ choice, at: monthsBefore(6) }),
      );
      expect((await freshStore()).getConsent(NOW)).toBeNull();
      expect(localStorage.getItem(KEY)).toBeNull();
    },
  );

  it("drops a malformed record", async () => {
    localStorage.setItem(KEY, JSON.stringify({ choice: "maybe", at: NOW }));
    const { getConsent } = await freshStore();

    expect(getConsent(NOW)).toBeNull();
    expect(localStorage.getItem(KEY)).toBeNull();
  });

  it("withdraws an accept, renews the timestamp and notifies subscribers", async () => {
    const { getConsent, setConsent, subscribeConsent } = await freshStore();
    const onChange = vi.fn();
    const unsubscribe = subscribeConsent(onChange);

    setConsent("granted", NOW);
    setConsent("denied", NOW + 5000);

    expect(onChange).toHaveBeenCalledTimes(2);
    expect(getConsent()).toEqual({ choice: "denied", at: NOW + 5000 });
    expect(JSON.parse(localStorage.getItem(KEY) ?? "")).toEqual({
      choice: "denied",
      at: NOW + 5000,
    });

    unsubscribe();
    setConsent("granted", NOW + 6000);
    expect(onChange).toHaveBeenCalledTimes(2);
  });

  it("picks up a choice made in another tab", async () => {
    const { getConsent, subscribeConsent } = await freshStore();
    const onChange = vi.fn();
    subscribeConsent(onChange);
    expect(getConsent(NOW)).toBeNull();

    localStorage.setItem(KEY, JSON.stringify({ choice: "granted", at: NOW }));
    window.dispatchEvent(new StorageEvent("storage", { key: KEY }));

    expect(onChange).toHaveBeenCalledOnce();
    expect(getConsent(NOW)).toEqual({ choice: "granted", at: NOW });
  });

  it("reopens the banner through the settings event", async () => {
    const { onConsentSettingsOpen, openConsentSettings } = await freshStore();
    const onOpen = vi.fn();
    const stop = onConsentSettingsOpen(onOpen);

    openConsentSettings();
    stop();
    openConsentSettings();

    expect(onOpen).toHaveBeenCalledOnce();
  });

  it("removes the Google Analytics cookies and keeps the others", async () => {
    document.cookie = "_ga=GA1.1.123; path=/";
    document.cookie = "_ga_ABC123=GS1.1.456; path=/";
    document.cookie = "NEXT_LOCALE=fr; path=/";
    const { removeGaCookies } = await freshStore();

    removeGaCookies();

    expect(document.cookie).toBe("NEXT_LOCALE=fr");
  });
});
