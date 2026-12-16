import { describe, expect, it } from "vitest";

import { LOCAL_CASES } from "./bordeaux-page";
import { getCaseStudies, getPosts } from "./content";
import { offerPages } from "./offer-pages";
import {
  caseServices,
  followingItems,
  OFFER_POST_SLUGS,
  otherCases,
  RELATED_OFFERS,
} from "./related-content";

const items = ["a", "b", "c", "d"].map((slug) => ({ slug }));
const slugs = (list: { slug: string }[]) => list.map((item) => item.slug);

describe("followingItems", () => {
  it("wraps around the end of the list", () => {
    expect(slugs(followingItems(items, "c", 3))).toEqual(["d", "a", "b"]);
  });

  it("never returns the current item", () => {
    expect(slugs(followingItems(items, "a", 10))).toEqual(["b", "c", "d"]);
  });

  it("returns nothing for an unknown slug", () => {
    expect(followingItems(items, "z", 3)).toEqual([]);
  });
});

describe("OFFER_POST_SLUGS", () => {
  it.each(["fr", "en"] as const)(
    "points at published %s posts",
    async (locale) => {
      const published = slugs(await getPosts(locale));
      expect(published).toEqual(
        expect.arrayContaining(Object.values(OFFER_POST_SLUGS)),
      );
    },
  );
});

describe("RELATED_OFFERS", () => {
  it("never links an offer to itself", () => {
    for (const [key, related] of Object.entries(RELATED_OFFERS)) {
      expect(related, key).not.toContain(key);
    }
  });
});

describe("otherCases", () => {
  it.each(["fr", "en"] as const)(
    "links every listed %s case from at least one offer page",
    async (locale) => {
      const linked = Object.values(offerPages).flatMap((config) => [
        ...config.proofSlugs,
        ...otherCases(config.key),
      ]);
      expect(linked).toEqual(
        expect.arrayContaining(slugs(await getCaseStudies(locale))),
      );
    },
  );

  it("never repeats a case the page already features", () => {
    for (const { key, proofSlugs } of Object.values(offerPages)) {
      expect(otherCases(key).filter((s) => proofSlugs.includes(s))).toEqual([]);
    }
  });
});

describe("caseServices", () => {
  it.each(["fr", "en"] as const)(
    "links every listed %s case to a service page",
    async (locale) => {
      for (const study of await getCaseStudies(locale)) {
        expect(caseServices(study.slug).length, study.slug).toBeGreaterThan(0);
      }
    },
  );

  it("takes the services from the offer pages that feature the case", () => {
    expect(caseServices("citeme")).toEqual(["agents", "geo"]);
    expect(caseServices("pkba")).toEqual(["sites"]);
  });

  it("keeps only the Gironde websites for the website page", () => {
    expect(
      LOCAL_CASES.filter((slug) => caseServices(slug).includes("sites")),
    ).toEqual(["pkba", "vertiflow", "lady-gallery"]);
  });

  it("returns nothing for an unknown case", () => {
    expect(caseServices("nope")).toEqual([]);
  });
});
