import type { ReactNode } from "react";

import {
  CalendarDays,
  Clock,
  type LucideIcon,
  Package,
  Plus,
  Repeat,
} from "lucide-react";

import { FOUNDER_PHOTO } from "@/components/sections/founder-panel";
import {
  AgentIllustration,
  SiteIllustration,
  TeamIllustration,
} from "@/components/ui-kit/offer-illustrations";
import {
  ContentIllustration,
  IdentityIllustration,
} from "@/components/ui-kit/price-illustrations";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { getStaticTranslator } from "@/i18n/static-translator";
import { getOfferCopy } from "@/lib/offer-copy";
import {
  type CatalogueEntry,
  formatPrice,
  getOffer,
  getOfferPrice,
  type Offer,
  PRICE_CATALOGUE,
  type PriceGroupKey,
} from "@/lib/offers";
import { PRICE_GROUP_ANCHORS } from "@/lib/price-anchors";
import { cn } from "@/lib/utils";

import { PriceNav } from "./price-nav";

const KIND_ICONS: Record<Offer["unit"], LucideIcon> = {
  project: Package,
  day: CalendarDays,
  month: Repeat,
};

export function PriceCatalogue({
  locale,
  notes,
  asides,
  className,
}: {
  locale: Locale;
  notes?: Partial<Record<PriceGroupKey, ReactNode>>;
  asides?: Partial<Record<PriceGroupKey, ReactNode>>;
  className?: string;
}) {
  const t = getStaticTranslator(locale, "pricing");
  const home = getStaticTranslator(locale, "home");
  const illustrations: Record<PriceGroupKey, ReactNode> = {
    sites: <SiteIllustration domain={home("offers.art.domain")} />,
    ai: (
      <AgentIllustration
        from="gmail"
        to="hubspot"
        label={home("offers.art.agent")}
        caption={home("offers.art.agentCaption")}
      />
    ),
    content: <ContentIllustration caption={t("needs.art.content")} />,
    identity: <IdentityIllustration caption={t("needs.art.identity")} />,
    fde: (
      <TeamIllustration
        photo={FOUNDER_PHOTO}
        caption={home("offers.art.teamCaption")}
      />
    ),
  };

  return (
    <div className={cn("flex flex-col gap-6 lg:gap-8", className)}>
      <PriceNav
        label={t("catalogue.nav")}
        items={PRICE_CATALOGUE.map(({ key }) => ({
          id: PRICE_GROUP_ANCHORS[key],
          label: t(`catalogue.groups.${key}`),
        }))}
      />
      {PRICE_CATALOGUE.map((group) => {
        const anchor = PRICE_GROUP_ANCHORS[group.key];
        const aside = asides?.[group.key];
        return (
          <div
            key={group.key}
            id={anchor}
            data-price-group={group.key}
            className="border-line bg-surface-1 grid scroll-mt-36 overflow-clip rounded-[20px] border lg:scroll-mt-40 lg:grid-cols-[340px_minmax(0,1fr)]"
          >
            <div className="border-line border-b p-6 sm:p-8 lg:border-r lg:border-b-0">
              <div className="flex flex-col gap-3 lg:sticky lg:top-40">
                <div
                  aria-hidden="true"
                  className="bg-surface-2 relative mb-3 h-[150px] overflow-hidden rounded-[12px] max-lg:hidden"
                >
                  {illustrations[group.key]}
                </div>
                <p className="text-text-3 text-[0.8125rem]">
                  {t(`catalogue.groups.${group.key}`)}
                </p>
                <h3 className="text-text text-[1.625rem] leading-[1.15] font-semibold tracking-[-0.6px]">
                  {t(`needs.items.${group.key}.title`)}
                </h3>
                <p className="text-text-2 text-[0.9375rem] leading-normal">
                  {t(`needs.items.${group.key}.body`)}
                </p>
                {notes?.[group.key] && (
                  <p className="text-text-2 text-sm leading-normal">
                    {notes[group.key]}
                  </p>
                )}
              </div>
            </div>
            <ul className="divide-line flex flex-col divide-y">
              {group.cards.map((entry) => (
                <li key={entry.id}>
                  <PriceRow locale={locale} entry={entry} />
                </li>
              ))}
              {aside && <li className="grid flex-1">{aside}</li>}
            </ul>
          </div>
        );
      })}
    </div>
  );
}

function PriceRow({
  locale,
  entry,
}: {
  locale: Locale;
  entry: CatalogueEntry;
}) {
  const t = getStaticTranslator(locale, "pricing");
  const home = getStaticTranslator(locale, "home");
  const offersT = getStaticTranslator(locale, "offers");
  const offer = getOffer(entry.id);
  const copy = getOfferCopy(offersT, locale, entry.id);
  const care = entry.care && getOfferCopy(offersT, locale, entry.care);
  const KindIcon = KIND_ICONS[offer.unit];

  return (
    <article
      data-offer-card
      className="hover:bg-surface-2/50 relative grid gap-x-8 gap-y-4 p-6 transition-colors duration-(--d-fast) sm:grid-cols-[minmax(0,1fr)_auto] lg:px-8"
    >
      <div className="flex min-w-0 flex-col gap-1.5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <h4 className="text-text text-[1.1875rem] leading-tight font-semibold tracking-[-0.4px]">
            {copy.name}
          </h4>
          <p className="border-line text-text-2 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium">
            <KindIcon aria-hidden="true" className="size-3.5" />
            {t(`catalogue.kinds.${offer.unit}`)}
          </p>
        </div>
        <p className="text-text mt-0.5 text-[0.9375rem] leading-snug font-medium">
          {t(`catalogue.audience.${offer.durationKey}`)}
        </p>
        <p className="text-text-2 text-sm leading-normal">{copy.summary}</p>
        {care && (
          <div
            data-price-option
            className="bg-surface-2 mt-2.5 flex items-start gap-3 rounded-[12px] px-4 py-3 text-sm"
          >
            <Plus
              aria-hidden="true"
              className="text-accent mt-0.5 size-4 shrink-0"
            />
            <div className="flex flex-col gap-0.5">
              <p className="text-text">
                <span className="text-text-3">{t("catalogue.option")}</span>
                {" · "}
                <span className="font-medium">{care.name}</span>
              </p>
              <p className="text-text-2">
                {care.price} · {care.duration}
              </p>
            </div>
          </div>
        )}
      </div>
      <div className="flex flex-col items-start gap-1 sm:row-span-2 sm:min-w-[184px] sm:items-end sm:text-right">
        <p className="text-text-3 text-[0.8125rem]">{home("offers.from")}</p>
        <p className="text-text flex flex-wrap items-baseline text-[1.625rem] leading-none font-semibold tracking-[-0.8px] sm:justify-end">
          {formatPrice(getOfferPrice(entry.id), locale)}
          {offer.unit !== "project" && (
            <span className="text-text-2 ml-1 text-[0.9375rem] font-normal tracking-normal">
              {t(`catalogue.units.${offer.unit}`)}
            </span>
          )}
        </p>
        <p className="text-text-2 flex items-center gap-1.5 pt-1 text-sm">
          <Clock aria-hidden="true" className="size-3.5 shrink-0" />
          {copy.duration}
        </p>
      </div>
      <Link
        href={offer.page}
        className="text-accent-text w-fit self-end text-sm font-medium underline decoration-1 underline-offset-[3px] after:absolute after:inset-0 hover:decoration-2 sm:col-start-1 sm:row-start-2"
      >
        {home("offers.link")}
      </Link>
    </article>
  );
}
