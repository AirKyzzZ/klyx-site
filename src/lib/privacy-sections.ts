import { GA_MEASUREMENT_ID, GA_PRIVACY_ANCHOR } from "@/lib/analytics/consent";

type PrivacySection = { key: string; id: string; paragraphs: string[] };

export function getPrivacySections(
  measurementId = GA_MEASUREMENT_ID,
): PrivacySection[] {
  return [
    { key: "contactForm", id: "formulaire", paragraphs: ["body"] },
    { key: "booking", id: "rendez-vous", paragraphs: ["body"] },
    {
      key: "analytics",
      id: "cookies",
      paragraphs: [
        "body",
        "purpose",
        "retention",
        "optOut",
        measurementId ? "cookiesWithGa" : "cookies",
      ],
    },
    ...(measurementId
      ? [
          {
            key: "googleAnalytics",
            id: GA_PRIVACY_ANCHOR,
            paragraphs: [
              "body",
              "cookies",
              "purpose",
              "processor",
              "retention",
              "withdraw",
            ],
          },
        ]
      : []),
    { key: "hosting", id: "hebergement", paragraphs: ["body"] },
  ];
}

export function privacyValues(
  email: string,
  measurementId = GA_MEASUREMENT_ID,
) {
  return {
    email,
    gaCookie: `_ga_${measurementId?.replace(/^G-/, "") ?? ""}`,
  };
}
