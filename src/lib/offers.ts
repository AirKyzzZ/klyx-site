import type { Locale } from "@/i18n/routing";

import type { OfferPathname } from "./offer-pages";

export type OfferId =
  | "landing"
  | "site-ia"
  | "site-custom"
  | "audit-ia"
  | "sprint-ia"
  | "retainer"
  | "fde"
  | "automation"
  | "automation-care"
  | "geo"
  | "geo-care"
  | "content-setup"
  | "content"
  | "content-video"
  | "identity-scoping"
  | "identity-pilot"
  | "identity-dev";

export type Offer = {
  id: OfferId;
  page: OfferPathname;
  priceFrom: number | null;
  unit: "project" | "day" | "month";
  durationKey: string;
};

export const offers: Offer[] = [
  {
    id: "landing",
    page: "/services/creation-site-web",
    priceFrom: 900,
    unit: "project",
    durationKey: "landing",
  },
  {
    id: "site-ia",
    page: "/services/creation-site-web",
    priceFrom: 2900,
    unit: "project",
    durationKey: "siteIa",
  },
  {
    id: "site-custom",
    page: "/services/creation-site-web",
    priceFrom: 5700,
    unit: "project",
    durationKey: "siteCustom",
  },
  {
    id: "audit-ia",
    page: "/services/audit-ia",
    priceFrom: 1500,
    unit: "project",
    durationKey: "auditIa",
  },
  {
    id: "sprint-ia",
    page: "/services/agents-ia",
    priceFrom: 4500,
    unit: "project",
    durationKey: "sprintIa",
  },
  {
    id: "retainer",
    page: "/services/agents-ia",
    priceFrom: null,
    unit: "month",
    durationKey: "retainer",
  },
  {
    id: "fde",
    page: "/forward-deployed-engineer",
    priceFrom: 350,
    unit: "day",
    durationKey: "fde",
  },
  {
    id: "automation",
    page: "/services/automatisation-ia",
    priceFrom: 2400,
    unit: "project",
    durationKey: "automation",
  },
  {
    id: "automation-care",
    page: "/services/automatisation-ia",
    priceFrom: 190,
    unit: "month",
    durationKey: "automationCare",
  },
  {
    id: "geo",
    page: "/services/geo-referencement-ia",
    priceFrom: 1200,
    unit: "project",
    durationKey: "geo",
  },
  {
    id: "geo-care",
    page: "/services/geo-referencement-ia",
    priceFrom: 590,
    unit: "month",
    durationKey: "geoCare",
  },
  {
    id: "content-setup",
    page: "/services/creation-contenu-ia",
    priceFrom: 900,
    unit: "project",
    durationKey: "contentSetup",
  },
  {
    id: "content",
    page: "/services/creation-contenu-ia",
    priceFrom: 690,
    unit: "month",
    durationKey: "content",
  },
  {
    id: "content-video",
    page: "/services/creation-contenu-ia",
    priceFrom: 1290,
    unit: "month",
    durationKey: "contentVideo",
  },
  {
    id: "identity-scoping",
    page: "/services/identite-numerique",
    priceFrom: 1500,
    unit: "project",
    durationKey: "identityScoping",
  },
  {
    id: "identity-pilot",
    page: "/services/identite-numerique",
    priceFrom: 8000,
    unit: "project",
    durationKey: "identityPilot",
  },
  {
    id: "identity-dev",
    page: "/services/identite-numerique",
    priceFrom: 550,
    unit: "day",
    durationKey: "identityDev",
  },
];

export type PriceGroupKey = "sites" | "ai" | "content" | "identity" | "fde";

export type CatalogueEntry = { id: OfferId; care?: OfferId };

export const PRICE_CATALOGUE: {
  key: PriceGroupKey;
  cards: CatalogueEntry[];
}[] = [
  {
    key: "sites",
    cards: [
      { id: "landing" },
      { id: "site-ia" },
      { id: "site-custom" },
      { id: "geo", care: "geo-care" },
    ],
  },
  {
    key: "ai",
    cards: [
      { id: "audit-ia" },
      { id: "automation", care: "automation-care" },
      { id: "sprint-ia", care: "retainer" },
    ],
  },
  {
    key: "content",
    cards: [
      { id: "content-setup" },
      { id: "content" },
      { id: "content-video" },
    ],
  },
  {
    key: "identity",
    cards: [
      { id: "identity-scoping" },
      { id: "identity-pilot" },
      { id: "identity-dev" },
    ],
  },
  { key: "fde", cards: [{ id: "fde" }] },
];

export const PRICE_GROUPS: { key: PriceGroupKey; offers: OfferId[] }[] =
  PRICE_CATALOGUE.map(({ key, cards }) => ({
    key,
    offers: cards.flatMap(({ id, care }) => (care ? [id, care] : [id])),
  }));

const UNIT_ORDER: Offer["unit"][] = ["project", "month", "day"];

export function getGroupPriceFloors(
  key: PriceGroupKey,
): { unit: Offer["unit"]; price: number }[] {
  const group = PRICE_GROUPS.find((g) => g.key === key);
  if (!group) throw new Error(`Unknown price group: ${key}`);
  const groupOffers = group.offers.map(getOffer);
  return UNIT_ORDER.flatMap((unit) => {
    const prices = groupOffers.flatMap((offer) =>
      offer.unit === unit && offer.priceFrom !== null ? [offer.priceFrom] : [],
    );
    return prices.length ? [{ unit, price: Math.min(...prices) }] : [];
  });
}

export function formatPrice(amount: number, locale: Locale): string {
  const formatted = new Intl.NumberFormat(locale === "fr" ? "fr-FR" : "en-GB", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  })
    .format(amount)
    .replaceAll("\u202f", "\u00a0");
  return locale === "fr" ? `${formatted}\u00a0HT` : `${formatted} excl. VAT`;
}

export const FDE_MIN_DAYS_PER_WEEK = 2;
export const FDE_MIN_WEEKS = 4;

export function getOffer(id: OfferId): Offer {
  const offer = offers.find((o) => o.id === id);
  if (!offer) throw new Error(`Unknown offer: ${id}`);
  return offer;
}

export function getOfferPrice(id: OfferId): number {
  const { priceFrom } = getOffer(id);
  if (priceFrom === null) throw new Error(`Offer ${id} has no public price`);
  return priceFrom;
}

export function getPriceValues(locale: Locale) {
  const price = (id: OfferId) => formatPrice(getOfferPrice(id), locale);
  return {
    landingPrice: price("landing"),
    siteIaPrice: price("site-ia"),
    siteCustomPrice: price("site-custom"),
    auditPrice: price("audit-ia"),
    sprintPrice: price("sprint-ia"),
    automationPrice: price("automation"),
    automationCarePrice: price("automation-care"),
    geoPrice: price("geo"),
    geoCarePrice: price("geo-care"),
    contentSetupPrice: price("content-setup"),
    contentPrice: price("content"),
    contentVideoPrice: price("content-video"),
    identityScopingPrice: price("identity-scoping"),
    identityPilotPrice: price("identity-pilot"),
    identityDayPrice: price("identity-dev"),
    fdeDayPrice: price("fde"),
    fdeMinimum: formatPrice(
      getOfferPrice("fde") * FDE_MIN_DAYS_PER_WEEK * FDE_MIN_WEEKS,
      locale,
    ),
  };
}
