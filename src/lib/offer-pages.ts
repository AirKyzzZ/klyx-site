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

export type OfferIcon =
  | "activity"
  | "badge-check"
  | "bell-off"
  | "calendar-check"
  | "calendar-x"
  | "chart-line"
  | "clipboard-list"
  | "code"
  | "compass"
  | "copy"
  | "eye-off"
  | "file-signature"
  | "file-text"
  | "flask"
  | "gauge"
  | "hammer"
  | "hourglass"
  | "key"
  | "layers"
  | "message-off"
  | "messages"
  | "mic"
  | "network"
  | "palette"
  | "pen"
  | "phone"
  | "pointer"
  | "presentation"
  | "refresh"
  | "rocket"
  | "search"
  | "shield-question"
  | "smartphone"
  | "trending-down"
  | "unplug"
  | "user-search"
  | "users";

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
  problemIcons: readonly OfferIcon[];
  processIcons: readonly OfferIcon[];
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
    problemIcons: ["gauge", "pointer", "eye-off"],
    processIcons: ["phone", "palette", "code", "rocket"],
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
    problemIcons: ["flask", "copy", "bell-off"],
    processIcons: ["phone", "clipboard-list", "hammer", "activity"],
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
    problemIcons: ["user-search", "hourglass", "presentation"],
    processIcons: ["phone", "file-signature", "key", "calendar-check"],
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
    problemIcons: ["copy", "flask", "layers"],
    processIcons: ["phone", "messages", "network", "presentation"],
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
    problemIcons: ["file-text", "calendar-x", "unplug"],
    processIcons: ["phone", "clipboard-list", "hammer", "rocket"],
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
    problemIcons: ["users", "message-off", "eye-off"],
    processIcons: ["phone", "search", "pen", "refresh"],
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
    problemIcons: ["message-off", "copy", "trending-down"],
    processIcons: ["phone", "mic", "pen", "chart-line"],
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
    problemIcons: ["layers", "smartphone", "shield-question"],
    processIcons: ["phone", "compass", "badge-check", "code"],
  },
};

export const OFFER_PAGE_KEYS = Object.keys(offerPages) as OfferPageKey[];
