import type { OfferId } from "./offers";
import type { SectorKey } from "./sector-pages";

export type OfferPageKey =
  | "sites"
  | "agents"
  | "fde"
  | "audit"
  | "automation"
  | "geo"
  | "content"
  | "identity";

export type OfferPathname =
  | "/services/creation-site-web"
  | "/services/agents-ia"
  | "/forward-deployed-engineer"
  | "/services/audit-ia"
  | "/services/automatisation-ia"
  | "/services/geo-referencement-ia"
  | "/services/creation-contenu-ia"
  | "/services/identite-numerique";

export type OfferBlock =
  | "trace"
  | "lighthouse"
  | "fde-definition"
  | "audit-document"
  | "automation-examples"
  | "geo-visibility"
  | "content-review"
  | "identity-trust";

export type OfferAction = "book" | "quote";

export type OfferPageConfig = {
  key: OfferPageKey;
  pathname: OfferPathname;
  namespace: OfferPageKey;
  tiers: OfferId[];
  anchor: OfferId;
  block: OfferBlock;
  proofSlugs: string[];
  stack?: true;
  cta: [OfferAction, OfferAction];
  sectors: SectorKey[];
  local: "faq" | "link";
  art: { hero: string; detail: string; tone: string };
};

export const offerPages: Record<OfferPageKey, OfferPageConfig> = {
  sites: {
    key: "sites",
    pathname: "/services/creation-site-web",
    namespace: "sites",
    tiers: ["landing", "site-ia", "site-custom"],
    anchor: "landing",
    block: "lighthouse",
    proofSlugs: ["pkba", "vertiflow"],
    cta: ["quote", "book"],
    sectors: ["agencies"],
    local: "faq",
    art: {
      hero: "/images/offers/sites-hero.jpg",
      detail: "/images/offers/sites-detail.jpg",
      tone: "/images/offers/sites-tone.jpg",
    },
  },
  agents: {
    key: "agents",
    pathname: "/services/agents-ia",
    namespace: "agents",
    tiers: ["audit-ia", "sprint-ia", "retainer"],
    anchor: "sprint-ia",
    block: "trace",
    stack: true,
    proofSlugs: ["hop-hop-immo", "citeme"],
    cta: ["book", "quote"],
    sectors: ["realEstate", "agencies"],
    local: "link",
    art: {
      hero: "/images/offers/agents-hero.jpg",
      detail: "/images/offers/agents-detail.jpg",
      tone: "/images/offers/agents-tone.jpg",
    },
  },
  fde: {
    key: "fde",
    pathname: "/forward-deployed-engineer",
    namespace: "fde",
    tiers: ["fde"],
    anchor: "fde",
    block: "fde-definition",
    proofSlugs: [],
    cta: ["book", "quote"],
    sectors: ["agencies"],
    local: "link",
    art: {
      hero: "/images/offers/fde-hero.jpg",
      detail: "/images/offers/fde-detail.jpg",
      tone: "/images/offers/fde-tone.jpg",
    },
  },
  audit: {
    key: "audit",
    pathname: "/services/audit-ia",
    namespace: "audit",
    tiers: ["audit-ia", "automation", "sprint-ia"],
    anchor: "audit-ia",
    block: "audit-document",
    proofSlugs: [],
    cta: ["book", "quote"],
    sectors: ["services", "realEstate"],
    local: "link",
    art: {
      hero: "/images/offers/audit-hero.jpg",
      detail: "/images/offers/audit-detail.jpg",
      tone: "/images/offers/audit-tone.jpg",
    },
  },
  automation: {
    key: "automation",
    pathname: "/services/automatisation-ia",
    namespace: "automation",
    tiers: ["automation", "automation-care", "sprint-ia"],
    anchor: "automation",
    block: "automation-examples",
    stack: true,
    proofSlugs: [],
    cta: ["book", "quote"],
    sectors: ["services", "realEstate"],
    local: "link",
    art: {
      hero: "/images/offers/automation-hero.jpg",
      detail: "/images/offers/automation-detail.jpg",
      tone: "/images/offers/automation-tone.jpg",
    },
  },
  geo: {
    key: "geo",
    pathname: "/services/geo-referencement-ia",
    namespace: "geo",
    tiers: ["geo", "geo-care", "site-ia"],
    anchor: "geo",
    block: "geo-visibility",
    proofSlugs: ["citeme"],
    cta: ["book", "quote"],
    sectors: ["agencies"],
    local: "link",
    art: {
      hero: "/images/offers/geo-hero.jpg",
      detail: "/images/offers/geo-detail.jpg",
      tone: "/images/offers/geo-tone.jpg",
    },
  },
  content: {
    key: "content",
    pathname: "/services/creation-contenu-ia",
    namespace: "content",
    tiers: ["content-setup", "content", "content-video"],
    anchor: "content",
    block: "content-review",
    proofSlugs: [],
    cta: ["book", "quote"],
    sectors: ["services", "agencies"],
    local: "link",
    art: {
      hero: "/images/offers/content-hero.jpg",
      detail: "/images/offers/content-detail.jpg",
      tone: "/images/offers/content-tone.jpg",
    },
  },
  identity: {
    key: "identity",
    pathname: "/services/identite-numerique",
    namespace: "identity",
    tiers: ["identity-scoping", "identity-pilot", "identity-dev"],
    anchor: "identity-scoping",
    block: "identity-trust",
    proofSlugs: ["2060-io"],
    cta: ["book", "quote"],
    sectors: [],
    local: "link",
    art: {
      hero: "/images/offers/identity-hero.jpg",
      detail: "/images/offers/identity-detail.jpg",
      tone: "/images/offers/identity-tone.jpg",
    },
  },
};

export const OFFER_PAGE_KEYS = Object.keys(offerPages) as OfferPageKey[];
