import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { routing } from "@/i18n/routing";
import {
  formatPrice,
  getGroupPriceFloors,
  getOffer,
  PRICE_GROUPS,
} from "@/lib/offers";
import { PRICE_GROUP_ANCHORS } from "@/lib/price-anchors";

import { PriceOverview } from "./price-overview";

describe("getGroupPriceFloors", () => {
  it("returns the lowest public price per unit of each group", () => {
    for (const group of PRICE_GROUPS) {
      const prices = group.offers.flatMap((id) => {
        const { unit, priceFrom } = getOffer(id);
        return priceFrom === null ? [] : [{ unit, priceFrom }];
      });
      const floors = getGroupPriceFloors(group.key);
      expect(floors.map((floor) => floor.unit).sort()).toEqual(
        [...new Set(prices.map((p) => p.unit))].sort(),
      );
      for (const { unit, price } of floors) {
        expect(price).toBe(
          Math.min(
            ...prices.filter((p) => p.unit === unit).map((p) => p.priceFrom),
          ),
        );
      }
    }
  });
});

describe.each(routing.locales)("PriceOverview (%s)", (locale) => {
  it("links each need to its group with its price floors", () => {
    const { container } = render(<PriceOverview locale={locale} />);
    const cards = [
      ...container.querySelectorAll<HTMLAnchorElement>("[data-need-card]"),
    ];
    expect(cards).toHaveLength(PRICE_GROUPS.length);
    for (const [i, group] of PRICE_GROUPS.entries()) {
      const card = cards[i];
      expect(card.dataset.needCard).toBe(group.key);
      expect(card).toHaveAttribute(
        "href",
        `#${PRICE_GROUP_ANCHORS[group.key]}`,
      );
      for (const { price } of getGroupPriceFloors(group.key)) {
        expect(card.textContent).toContain(formatPrice(price, locale));
      }
    }
  });
});
