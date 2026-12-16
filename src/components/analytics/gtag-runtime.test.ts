import { afterEach, describe, expect, it, vi } from "vitest";

const ID = "G-TEST123";

async function freshRuntime() {
  vi.resetModules();
  const runtime = await import("./gtag-runtime");
  const tracker = await import("@/lib/analytics/track");
  return { ...runtime, ...tracker };
}

function dataLayer() {
  return (window.dataLayer ?? []).map((entry) =>
    Array.from(entry as ArrayLike<unknown>),
  );
}

describe("gtag runtime", () => {
  afterEach(() => {
    delete window.dataLayer;
    delete window.gtag;
    Reflect.deleteProperty(window, `ga-disable-${ID}`);
    document.head.replaceChildren();
  });

  it("maps track events to GA4 events", async () => {
    const { gtagEvents } = await freshRuntime();

    expect(gtagEvents("$pageview")).toEqual([
      [
        "page_view",
        { page_location: "http://localhost:3000/", page_title: "" },
      ],
    ]);
    expect(gtagEvents("contact_submit", { status: "success" })).toEqual([
      ["contact_submit", { status: "success" }],
      ["generate_lead"],
    ]);
    expect(gtagEvents("contact_submit", { status: "error" })).toEqual([
      ["contact_submit", { status: "error" }],
    ]);
    expect(gtagEvents("cta_quote_click", { location: "hero" })).toEqual([
      ["cta_quote_click", { location: "hero" }],
    ]);
  });

  it("loads gtag.js with analytics granted and every ad signal denied", async () => {
    const { grantGtag } = await freshRuntime();

    grantGtag(ID);

    expect(document.head.querySelector("script")?.getAttribute("src")).toBe(
      `https://www.googletagmanager.com/gtag/js?id=${ID}`,
    );
    expect(dataLayer().slice(0, 2)).toEqual([
      [
        "consent",
        "default",
        {
          analytics_storage: "denied",
          ad_storage: "denied",
          ad_user_data: "denied",
          ad_personalization: "denied",
        },
      ],
      ["consent", "update", { analytics_storage: "granted" }],
    ]);
  });

  it("leaves the first page view to gtag.js and sends the next ones", async () => {
    const { grantGtag, track } = await freshRuntime();
    const pageViews = () =>
      dataLayer().filter(([, name]) => name === "page_view");

    grantGtag(ID);
    expect(pageViews()).toEqual([]);
    expect(dataLayer()).toContainEqual([
      "config",
      ID,
      expect.not.objectContaining({ send_page_view: false }),
    ]);

    track("$pageview");
    expect(pageViews()).toHaveLength(1);
  });

  it("forwards track() while granted and stops once revoked", async () => {
    const { grantGtag, revokeGtag, track } = await freshRuntime();
    grantGtag(ID);

    track("cta_book_call_click", { location: "header" });
    revokeGtag(ID);
    track("cta_quote_click", { location: "hero" });

    const events = dataLayer().filter(([command]) => command === "event");
    expect(events.map(([, name]) => name)).toEqual(["cta_book_call_click"]);
    expect(Reflect.get(window, `ga-disable-${ID}`)).toBe(true);
    expect(dataLayer().at(-1)).toEqual([
      "consent",
      "update",
      { analytics_storage: "denied" },
    ]);
  });

  it("re-grants without loading the script twice", async () => {
    const { grantGtag, revokeGtag } = await freshRuntime();

    grantGtag(ID);
    revokeGtag(ID);
    grantGtag(ID);

    expect(document.head.querySelectorAll("script")).toHaveLength(1);
    expect(Reflect.has(window, `ga-disable-${ID}`)).toBe(false);
  });
});
