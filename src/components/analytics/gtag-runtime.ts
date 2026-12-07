import {
  type AnalyticsClient,
  connectGtag,
  type EventProps,
} from "@/lib/analytics/track";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const GTAG_SRC = "https://www.googletagmanager.com/gtag/js";

let loadedId: string | undefined;

export function gtagEvents(
  event: string,
  props?: EventProps,
): [name: string, params?: EventProps][] {
  if (event === "$pageview") {
    const { origin, pathname, search } = window.location;
    return [
      [
        "page_view",
        {
          page_location: `${origin}${pathname}${search}`,
          page_title: document.title,
        },
      ],
    ];
  }
  if (event === "contact_submit" && props?.status === "success") {
    return [[event, props], ["generate_lead"]];
  }
  return [[event, props]];
}

const gtagClient: AnalyticsClient = {
  capture(event, props) {
    for (const [name, params] of gtagEvents(event, props)) {
      window.gtag?.("event", name, params);
    }
  },
};

function install(id: string) {
  window.dataLayer ??= [];
  window.gtag = function gtag() {
    // gtag.js only reads Arguments objects from the dataLayer, not arrays.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer?.push(arguments);
  };
  window.gtag("consent", "default", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  window.gtag("consent", "update", { analytics_storage: "granted" });
  window.gtag("js", new Date());
  window.gtag("config", id, {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
  const script = document.createElement("script");
  script.async = true;
  script.src = `${GTAG_SRC}?id=${encodeURIComponent(id)}`;
  document.head.append(script);
}

export function grantGtag(id: string) {
  Reflect.deleteProperty(window, `ga-disable-${id}`);
  if (loadedId === id) {
    window.gtag?.("consent", "update", { analytics_storage: "granted" });
    connectGtag(gtagClient);
    return;
  }
  loadedId = id;
  install(id);
  connectGtag(gtagClient);
  gtagClient.capture("$pageview");
}

export function revokeGtag(id: string) {
  connectGtag(null);
  Reflect.set(window, `ga-disable-${id}`, true);
  window.gtag?.("consent", "update", { analytics_storage: "denied" });
}
