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
  art: { statue: string; detail: string };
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
      statue: "/images/offers/sites-statue.webp",
      detail: "/images/offers/sites-statue-detail.webp",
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
      statue: "/images/offers/agents-statue.webp",
      detail: "/images/offers/agents-statue-detail.webp",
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
      statue: "/images/offers/fde-statue.webp",
      detail: "/images/offers/fde-statue-detail.webp",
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
      statue: "/images/offers/audit-statue.webp",
      detail: "/images/offers/audit-statue-detail.webp",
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
      statue: "/images/offers/automation-statue.webp",
      detail: "/images/offers/automation-statue-detail.webp",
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
      statue: "/images/offers/geo-statue.webp",
      detail: "/images/offers/geo-statue-detail.webp",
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
      statue: "/images/offers/content-statue.webp",
      detail: "/images/offers/content-statue-detail.webp",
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
      statue: "/images/offers/identity-statue.webp",
      detail: "/images/offers/identity-statue-detail.webp",
    },
  },
};

export const OFFER_PAGE_KEYS = Object.keys(offerPages) as OfferPageKey[];
