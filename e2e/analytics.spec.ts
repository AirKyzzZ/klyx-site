import { expect, type Page, test } from "@playwright/test";

const POSTHOG_HOST = /posthog\.com$/;
const GOOGLE_HOST = /(^|\.)(googletagmanager|google-analytics)\.com$/;
const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const GTAG_STUB = `document.cookie = "_ga=GA1.1.stub; path=/; max-age=3600";`;

test.use({ viewport: { width: 1440, height: 900 } });

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    window.__klyxEvents = [];
  });
});

function events(page: Page) {
  return page.evaluate(() => window.__klyxEvents ?? []);
}

async function waitForRuntime(page: Page) {
  await expect(page.locator("[data-track-seen]").first()).toBeAttached({
    timeout: 10_000,
  });
}

test("without a key, analytics makes no request and stores nothing", async ({
  page,
  context,
}) => {
  const posthogRequests: string[] = [];
  page.on("request", (request) => {
    if (POSTHOG_HOST.test(new URL(request.url()).hostname)) {
      posthogRequests.push(request.url());
    }
  });

  await page.goto("/services/agents-ia");
  await waitForRuntime(page);
  await page.locator("[data-track-view]").first().scrollIntoViewIfNeeded();
  await page
    .locator("header")
    .locator('[data-track="cta_book_call_click"]')
    .first()
    .click();
  await page.waitForLoadState("networkidle");

  expect(posthogRequests).toEqual([]);
  const cookies = (await context.cookies()).map((cookie) => cookie.name);
  expect(cookies.filter((name) => name !== "NEXT_LOCALE")).toEqual([]);
  expect(
    await page.evaluate(() => [localStorage.length, sessionStorage.length]),
  ).toEqual([0, 0]);
  await expect(page.locator('script[src*="posthog"]')).toHaveCount(0);
});

test("CTA clicks and the offer price ledger reach the tracker", async ({
  page,
}) => {
  await page.goto("/services/agents-ia");
  await waitForRuntime(page);

  await page.locator("[data-track-view]").first().scrollIntoViewIfNeeded();
  await expect
    .poll(() => events(page))
    .toContainEqual(["pricing_view", { location: "offer_page" }]);

  await page
    .locator('main [data-track="cta_quote_click"]')
    .first()
    .click({ modifiers: ["ControlOrMeta"] });
  await page
    .locator("header")
    .locator('[data-track="cta_book_call_click"]')
    .first()
    .click();

  await expect
    .poll(() => events(page))
    .toEqual(
      expect.arrayContaining([
        ["$pageview", undefined],
        ["cta_quote_click", { location: "offer_page" }],
        ["cta_book_call_click", { location: "header" }],
      ]),
    );
});

test("client-side navigation to pricing sends a pageview and pricing_view", async ({
  page,
}) => {
  await page.goto("/en");
  await expect
    .poll(() => events(page))
    .toContainEqual(["$pageview", undefined]);

  await page.evaluate(() => {
    window.__klyxEvents = [];
  });
  await page
    .getByRole("link", { name: "Pricing", exact: true })
    .first()
    .click();
  await expect(page).toHaveURL(/\/en\/pricing$/);

  await expect
    .poll(() => events(page))
    .toEqual([
      ["$pageview", undefined],
      ["pricing_view", { location: "pricing_page" }],
    ]);
});

test("contact_submit carries the status only, never the form content", async ({
  page,
}) => {
  await page.goto("/contact");
  await page.locator("#contact-form form").evaluate((form) => {
    if (!(form instanceof HTMLFormElement)) throw new Error("no form");
    const name = form.elements.namedItem("name");
    if (name instanceof HTMLInputElement) name.value = "Jane Test";
    form.noValidate = true;
    form.requestSubmit();
  });

  await expect
    .poll(() => events(page))
    .toContainEqual(["contact_submit", { status: "error" }]);
  const submits = (await events(page)).filter(
    ([event]) => event === "contact_submit",
  );
  expect(JSON.stringify(submits)).not.toContain("Jane");
});

function googleRequests(page: Page) {
  const urls: string[] = [];
  page.on("request", (request) => {
    if (GOOGLE_HOST.test(new URL(request.url()).hostname)) {
      urls.push(request.url());
    }
  });
  return urls;
}

function dataLayer(page: Page) {
  return page.evaluate(() =>
    (window.dataLayer ?? []).map((entry) =>
      Array.from(entry as ArrayLike<unknown>),
    ),
  );
}

test("without a GA id there is no banner and no request to Google", async ({
  page,
}) => {
  test.skip(Boolean(GA_ID), "built with a GA measurement id");
  const requests = googleRequests(page);

  await page.goto("/services/agents-ia");
  await waitForRuntime(page);
  await page.waitForLoadState("networkidle");

  expect(requests).toEqual([]);
  await expect(page.locator("[data-consent-banner]")).toHaveCount(0);
  await expect(page.locator("footer button")).toHaveCount(0);
  expect(await page.evaluate(() => typeof window.gtag)).toBe("undefined");
});

test.describe("with a GA4 measurement id", () => {
  test.skip(!GA_ID, "set NEXT_PUBLIC_GA_MEASUREMENT_ID to build with GA4");

  test.beforeEach(async ({ page }) => {
    await page.route(
      (url) => GOOGLE_HOST.test(url.hostname),
      (route) =>
        route.request().url().includes("/gtag/js")
          ? route.fulfill({
              contentType: "application/javascript",
              body: GTAG_STUB,
            })
          : route.fulfill({ status: 204 }),
    );
  });

  test("nothing reaches Google before consent or after a refusal", async ({
    page,
    context,
  }) => {
    const requests = googleRequests(page);

    await page.goto("/services/agents-ia");
    const banner = page.getByRole("dialog", { name: "Mesure d'audience" });
    await expect(banner).toBeVisible();
    await expect(banner).not.toBeFocused();
    await waitForRuntime(page);
    await page.waitForLoadState("networkidle");

    expect(requests).toEqual([]);
    expect(
      (await context.cookies()).filter((c) => c.name.startsWith("_ga")),
    ).toEqual([]);
    expect(await page.evaluate(() => localStorage.length)).toBe(0);
    await expect(page.locator('script[src*="googletagmanager"]')).toHaveCount(
      0,
    );

    const accept = banner.getByRole("button", { name: "Accepter" });
    const refuse = banner.getByRole("button", { name: "Refuser" });
    const [acceptBox, refuseBox] = await Promise.all([
      accept.boundingBox(),
      refuse.boundingBox(),
    ]);
    expect(acceptBox?.width).toBe(refuseBox?.width);
    expect(acceptBox?.height).toBe(refuseBox?.height);

    await refuse.click();
    await expect(banner).toBeHidden();
    expect(
      await page.evaluate(() =>
        JSON.parse(localStorage.getItem("klyx-analytics-consent") ?? "{}"),
      ),
    ).toMatchObject({ choice: "denied", at: expect.any(Number) });

    await page
      .getByRole("link", { name: "Tarifs", exact: true })
      .first()
      .click();
    await expect(page).toHaveURL(/\/tarifs$/);
    await page.goto("/services/agents-ia");
    await waitForRuntime(page);
    await page.waitForLoadState("networkidle");

    await expect(page.locator("[data-consent-banner]")).toHaveCount(0);
    expect(requests).toEqual([]);
    expect(await page.evaluate(() => typeof window.gtag)).toBe("undefined");
  });

  test("gtag loads after accept, forwards events, and stops on withdrawal", async ({
    page,
    context,
  }) => {
    const requests = googleRequests(page);

    await page.goto("/en");
    const banner = page.getByRole("dialog", { name: "Audience measurement" });
    await banner.getByRole("button", { name: "Accept" }).click();
    await expect(banner).toBeHidden();

    await expect
      .poll(() => requests.some((url) => url.includes("/gtag/js")))
      .toBe(true);
    const layer = await dataLayer(page);
    expect(layer[0]).toEqual([
      "consent",
      "default",
      {
        analytics_storage: "denied",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
      },
    ]);
    expect(layer[1]).toEqual([
      "consent",
      "update",
      { analytics_storage: "granted" },
    ]);
    expect(layer).toContainEqual([
      "event",
      "page_view",
      expect.objectContaining({
        page_location: expect.stringMatching(/\/en$/),
      }),
    ]);

    await page
      .getByRole("link", { name: "Pricing", exact: true })
      .first()
      .click();
    await expect(page).toHaveURL(/\/en\/pricing$/);
    await expect
      .poll(() => dataLayer(page))
      .toContainEqual([
        "event",
        "page_view",
        expect.objectContaining({
          page_location: expect.stringMatching(/\/en\/pricing$/),
        }),
      ]);
    await expect
      .poll(() => dataLayer(page))
      .toContainEqual(["event", "pricing_view", { location: "pricing_page" }]);
    expect((await context.cookies()).map((c) => c.name)).toContain("_ga");

    const settings = page
      .locator("footer")
      .getByRole("button", { name: "Cookie settings" });
    await settings.click();
    await expect(banner).toBeFocused();
    const reloaded = page.waitForEvent("load");
    await banner.getByRole("button", { name: "Decline" }).click();
    await reloaded;
    await expect(banner).toBeHidden();

    await expect
      .poll(async () => (await context.cookies()).map((c) => c.name))
      .not.toContain("_ga");
    expect(await page.evaluate(() => Reflect.has(window, "gtag"))).toBe(false);

    const gtagLoadsBefore = requests.filter((url) =>
      url.includes("/gtag/js"),
    ).length;
    await page
      .locator("header")
      .locator('[data-track="cta_book_call_click"]')
      .first()
      .click();
    await expect
      .poll(() => events(page))
      .toContainEqual(["cta_book_call_click", { location: "header" }]);
    expect(await dataLayer(page)).toEqual([]);
    expect(requests.filter((url) => url.includes("/gtag/js"))).toHaveLength(
      gtagLoadsBefore,
    );
  });
});
