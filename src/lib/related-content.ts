import { OFFER_PAGE_KEYS, type OfferPageKey, offerPages } from "./offer-pages";
import type { SectorKey } from "./sector-pages";

export const PRICING_POST_SLUG = "cout-agent-ia-pme";

export const OFFER_POST_SLUGS: Partial<Record<OfferPageKey, string>> = {
  agents: "cout-agent-ia-pme",
  fde: "forward-deployed-engineer-definition",
  audit: "integrer-ia-pme-methode",
  automation: "integrer-ia-pme-methode",
  geo: "etre-cite-par-chatgpt-perplexity",
};

export const RELATED_OFFERS: Record<OfferPageKey, OfferPageKey[]> = {
  sites: ["geo", "content"],
  agents: ["automation", "audit"],
  fde: ["agents", "identity"],
  audit: ["automation", "agents"],
  automation: ["agents", "audit"],
  geo: ["content", "sites"],
  content: ["geo", "automation"],
  identity: ["fde", "agents"],
};

const UNFEATURED_CASE_SERVICES: Partial<Record<string, OfferPageKey[]>> = {
  "2060-io": ["fde", "agents"],
  cronolyss: ["fde"],
  crealogique: ["sites"],
  kenzi: ["sites"],
  "lady-gallery": ["sites"],
  reciproq: ["sites"],
};

export const CASE_SECTORS: Partial<Record<string, SectorKey>> = {
  "hop-hop-immo": "realEstate",
};

export function caseServices(slug: string): OfferPageKey[] {
  const featured = OFFER_PAGE_KEYS.filter((key) =>
    offerPages[key].proofSlugs.includes(slug),
  );
  return [...new Set([...featured, ...(UNFEATURED_CASE_SERVICES[slug] ?? [])])];
}

export function otherCases(key: OfferPageKey): string[] {
  return Object.entries(UNFEATURED_CASE_SERVICES)
    .filter(([, services]) => services?.includes(key))
    .map(([slug]) => slug);
}

export function followingItems<T extends { slug: string }>(
  items: T[],
  slug: string,
  count: number,
): T[] {
  const index = items.findIndex((item) => item.slug === slug);
  if (index === -1) return [];
  return [...items.slice(index + 1), ...items.slice(0, index)].slice(0, count);
}
