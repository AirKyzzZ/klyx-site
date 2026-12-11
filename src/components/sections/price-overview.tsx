import {
  ArrowDown,
  Bot,
  Fingerprint,
  Globe,
  type LucideIcon,
  PenLine,
  UserPlus,
} from "lucide-react";

import type { Locale } from "@/i18n/routing";
import { getStaticTranslator } from "@/i18n/static-translator";
import {
  formatPrice,
  getGroupPriceFloors,
  PRICE_CATALOGUE,
  type PriceGroupKey,
} from "@/lib/offers";
import { PRICE_GROUP_ANCHORS } from "@/lib/price-anchors";

const GROUP_ICONS: Record<PriceGroupKey, LucideIcon> = {
  sites: Globe,
  ai: Bot,
  content: PenLine,
  identity: Fingerprint,
  fde: UserPlus,
};

export function PriceOverview({
  locale,
  className,
}: {
  locale: Locale;
  className?: string;
}) {
  const t = getStaticTranslator(locale, "pricing");

  return (
    <nav aria-labelledby="price-overview-label" className={className}>
      <p id="price-overview-label" className="text-text-3 mb-4 text-sm">
        {t("needs.label")}
      </p>
      <ul className="border-line bg-line grid gap-px overflow-hidden rounded-[16px] border sm:grid-cols-2 lg:grid-cols-5 sm:[&>li:last-child:nth-child(odd)]:col-span-2 lg:[&>li:last-child:nth-child(odd)]:col-span-1">
        {PRICE_CATALOGUE.map(({ key }) => {
          const Icon = GROUP_ICONS[key];
          return (
            <li key={key} className="bg-surface-1 flex">
              <a
                href={`#${PRICE_GROUP_ANCHORS[key]}`}
                data-need-card={key}
                className="group hover:bg-surface-2 flex flex-1 gap-4 p-5 transition-colors duration-(--d-fast) sm:flex-col lg:p-6"
              >
                <span className="flex items-start justify-between">
                  <span className="bg-accent-tint text-accent grid size-10 place-items-center rounded-[10px]">
                    <Icon
                      aria-hidden="true"
                      className="size-5"
                      strokeWidth={1.75}
                    />
                  </span>
                  <ArrowDown
                    aria-hidden="true"
                    className="text-text-3 group-hover:text-text size-4 transition-[color,translate] duration-(--d-fast) group-hover:translate-y-0.5 max-sm:hidden"
                  />
                </span>
                <div className="flex flex-1 flex-col gap-3">
                  <span className="flex flex-col gap-1">
                    <span className="text-text text-[1.0625rem] leading-tight font-semibold tracking-[-0.3px]">
                      {t(`needs.items.${key}.title`)}
                    </span>
                    <span className="text-text-3 text-[0.8125rem]">
                      {t(`catalogue.groups.${key}`)}
                    </span>
                  </span>
                  <dl className="border-line mt-auto flex flex-col gap-1 border-t pt-3 text-sm">
                    {getGroupPriceFloors(key).map(({ unit, price }) => (
                      <div
                        key={unit}
                        className="flex flex-wrap items-baseline justify-between gap-x-3"
                      >
                        <dt className="text-text-2">
                          {t(`catalogue.kinds.${unit}`)}
                        </dt>
                        <dd className="text-text font-medium">
                          {t("needs.from", {
                            price: formatPrice(price, locale),
                          })}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
