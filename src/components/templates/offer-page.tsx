import { Fragment, type JSX } from "react";

import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { ActionButton } from "@/components/action-button";
import { JsonLd } from "@/components/json-ld";
import { AgentLog } from "@/components/offer-blocks/agent-log";
import { AuditDocument } from "@/components/offer-blocks/audit-document";
import { AutomationUseCases } from "@/components/offer-blocks/automation-use-cases";
import { ContentReview } from "@/components/offer-blocks/content-review";
import { FdeDefinition } from "@/components/offer-blocks/fde-definition";
import { GeoVisibility } from "@/components/offer-blocks/geo-visibility";
import { IdentityTrust } from "@/components/offer-blocks/identity-trust";
import { LighthouseBlock } from "@/components/offer-blocks/lighthouse-block";
import { Faq } from "@/components/sections/faq";
import { OfferArtHero } from "@/components/sections/offer-art-hero";
import { ProcessShowcase } from "@/components/sections/process-showcase";
import {
  OfferArtCta,
  ProblemComparison,
} from "@/components/sections/offer-sections";
import { TermsCard, TierCards } from "@/components/sections/tier-cards";
import { CaseRow } from "@/components/ui-kit/case-row";
import { FaqList } from "@/components/ui-kit/faq-list";
import { PageSection } from "@/components/ui-kit/page-section";
import { SectionHeader } from "@/components/ui-kit/section-header";
import { ToolsStrip } from "@/components/ui-kit/tools-strip";
import {
  messageKeys,
  messageList,
  messageStrings,
  type Translate,
} from "@/i18n/message-list";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { LOCAL_CASES } from "@/lib/bordeaux-page";
import { type CaseStudyMeta, getCaseStudies, getPosts } from "@/lib/content";
import { offerPageJsonLd } from "@/lib/json-ld";
import { getOfferCopy } from "@/lib/offer-copy";
import type { OfferBlock, OfferPageConfig } from "@/lib/offer-pages";
import {
  formatPrice,
  getOffer,
  getPriceValues,
  type OfferId,
} from "@/lib/offers";
import { offerPages } from "@/lib/offer-pages";
import {
  caseServices,
  OFFER_POST_SLUGS,
  otherCases,
  RELATED_OFFERS,
} from "@/lib/related-content";
import { sectorPages } from "@/lib/sector-pages";
import { buildMetadata } from "@/lib/seo";
import { DEPLOYED_TECH } from "@/lib/tools";

const BLOCKS: Record<
  OfferBlock,
  (props: { locale: Locale }) => Promise<JSX.Element | null>
> = {
  trace: AgentLog,
  lighthouse: LighthouseBlock,
  "fde-definition": FdeDefinition,
  "audit-document": AuditDocument,
  "automation-examples": AutomationUseCases,
  "geo-visibility": GeoVisibility,
  "content-review": ContentReview,
  "identity-trust": IdentityTrust,
};

const LINK_CLASS =
  "text-text hover:text-accent-text font-medium underline decoration-1 underline-offset-[3px] transition-colors duration-(--d-fast)";

function caseLabels(study: CaseStudyMeta) {
  const [name, ...rest] = study.title.split(", ");
  const kind = rest.join(", ");
  return kind
    ? { name, kind: kind.charAt(0).toUpperCase() + kind.slice(1) }
    : { name: study.title, kind: study.client };
}

function offerPriceParts(
  id: OfferId,
  locale: Locale,
  page: Translate,
  offersT: Translate,
) {
  const offer = getOffer(id);
  if (offer.priceFrom === null) {
    return { price: offersT(`items.${offer.durationKey}.price`) };
  }
  const units = { day: page("perDay"), month: page("perMonth") };
  return {
    priceLabel: page("from"),
    price: formatPrice(offer.priceFrom, locale),
    unit: offer.unit === "project" ? undefined : units[offer.unit],
  };
}

export async function buildOfferMetadata(
  config: OfferPageConfig,
  locale: Locale,
): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: `meta.${config.key}` });
  return buildMetadata({
    locale,
    pathname: config.pathname,
    title: t("title"),
    description: t("description", getPriceValues(locale)),
  });
}

export async function OfferPage({
  config,
  locale,
}: {
  config: OfferPageConfig;
  locale: Locale;
}): Promise<JSX.Element> {
  const t = (await getTranslations({
    locale,
    namespace: config.namespace,
  })) as Translate;
  const page = (await getTranslations({
    locale,
    namespace: "offerPage",
  })) as Translate;
  const nav = await getTranslations({ locale, namespace: "nav" });
  const offersT = (await getTranslations({
    locale,
    namespace: "offers",
  })) as Translate;
  const prices = getPriceValues(locale);
  const faq = messageList(t, "faq.items", ["question", "answer"], prices);
  const localFaq =
    config.local === "faq"
      ? messageList(t, "local.faq.items", ["question", "answer"], prices)
      : [];
  const relatedPost = (await getPosts(locale)).find(
    (post) => post.slug === OFFER_POST_SLUGS[config.key],
  );
  const studies = await getCaseStudies(locale);
  const cases = config.proofSlugs.flatMap((slug) =>
    studies.filter((study) => study.slug === slug),
  );
  const localCases = LOCAL_CASES.flatMap((slug) =>
    caseServices(slug).includes(config.key)
      ? studies.filter((study) => study.slug === slug)
      : [],
  );
  const moreCases = otherCases(config.key).flatMap((slug) =>
    studies.filter((study) => study.slug === slug),
  );
  const anchor = offerPriceParts(config.anchor, locale, page, offersT);
  const Block = BLOCKS[config.block];
  const problems = messageKeys(t.raw("problem.items")).map((key) => ({
    title: t(`problem.items.${key}.title`),
    before: t(`problem.items.${key}.before`),
    after: t(`problem.items.${key}.after`),
  }));
  const fde =
    config.key === "fde" ? getOfferCopy(offersT, locale, "fde") : null;
  const tiers = fde
    ? []
    : config.tiers.map((id) => {
        const copy = getOfferCopy(offersT, locale, id);
        return {
          id,
          name: copy.name,
          audience: t(`deliverables.tiers.${copy.key}.audience`),
          summary: copy.summary,
          duration: copy.duration,
          ...offerPriceParts(id, locale, page, offersT),
          features: messageStrings(t, `deliverables.tiers.${copy.key}.items`),
          href: copy.href === config.pathname ? undefined : copy.href,
        };
      });

  const steps = messageList(t, "process.steps", ["title", "body"]);

  return (
    <>
      <JsonLd
        data={offerPageJsonLd({
          locale,
          pathname: config.pathname,
          navKey: config.key,
          offerIds: config.tiers,
          faq: [...localFaq, ...faq],
        })}
      />

      <OfferArtHero
        title={t("hero.title")}
        subtitle={t("hero.subtitle", prices)}
        image={config.art.statue}
        priceLabel={anchor.priceLabel}
        price={anchor.price}
        unit={anchor.unit}
        duration={t("hero.duration")}
        note={t("hero.note", prices)}
        actions={
          <>
            <ActionButton
              action="book"
              variant="inverse"
              size="xl"
              trackLocation="offer_page"
            >
              {page("actions.book")}
            </ActionButton>
            <ActionButton
              action="quote"
              variant="ghost"
              size="xl"
              trackLocation="offer_page"
              className="border border-[#fbfaf8]/70 text-[#fbfaf8] hover:bg-[#fbfaf8]/12 hover:text-[#fbfaf8]"
            >
              {page("actions.quote")}
            </ActionButton>
          </>
        }
      />

      <PageSection id="probleme">
        <ProblemComparison
          eyebrow={page("eyebrows.problem")}
          title={t("problem.title")}
          intro={t("problem.intro")}
          items={problems}
          labels={{
            before: page("problem.before"),
            after: page("problem.after"),
          }}
        />
      </PageSection>

      <PageSection id="offre">
        <SectionHeader
          eyebrow={page("eyebrows.offers")}
          title={t("deliverables.title")}
          intro={t("deliverables.intro")}
        />
        {fde ? (
          <TermsCard
            className="mt-12"
            name={fde.name}
            audience={fde.summary}
            features={messageStrings(t, "deliverables.items")}
            termsTitle={t("terms.title")}
            terms={messageStrings(t, "terms.items", prices)}
            action={
              <ActionButton
                action="quote"
                variant="outline"
                trackLocation="offer_page"
                className="h-10 rounded-[10px] px-4"
              >
                {page("tiers.quote")}
              </ActionButton>
            }
          />
        ) : (
          <TierCards
            className="mt-12"
            tiers={tiers}
            quoteLabel={page("tiers.quote")}
            seeOfferLabel={page("tiers.seeOffer")}
          />
        )}
        <p className="text-text-3 mt-5 text-sm">{offersT("vatNote")}</p>
      </PageSection>

      <ProcessShowcase
        id="methode"
        eyebrow={page("eyebrows.process")}
        title={t("process.title")}
        intro={t("process.intro")}
        steps={steps}
        image={config.art.detail}
        stepOf={steps.map((_, i) =>
          page("stepOf", { n: i + 1, total: steps.length }),
        )}
      />

      <Block locale={locale} />

      {config.stack && (
        <PageSection id="outils" containerClassName="py-11 lg:py-11">
          <ToolsStrip
            title={page("stack.label")}
            tools={DEPLOYED_TECH.flatMap((group) => group.tools)}
          />
          <p className="text-text-3 mx-auto mt-5 max-w-[640px] text-center text-xs leading-normal">
            {page("stack.note")}
          </p>
        </PageSection>
      )}

      {cases.length > 0 && (
        <PageSection id="realisations">
          <SectionHeader
            eyebrow={page("eyebrows.cases")}
            title={t("proof.title")}
            intro={t("proof.intro")}
          >
            <Link href="/realisations" className={`${LINK_CLASS} w-fit`}>
              {t("proof.link")}
            </Link>
          </SectionHeader>
          <div className="border-line mt-10 flex flex-col border-t">
            {cases.map((study) => (
              <CaseRow
                key={study.slug}
                slug={study.slug}
                {...caseLabels(study)}
                summary={study.summary}
                meta={[...study.stack.slice(0, 2), study.year].join(", ")}
                image={study.image}
              />
            ))}
          </div>
        </PageSection>
      )}

      <PageSection id="prix">
        <SectionHeader
          eyebrow={page("eyebrows.pricing")}
          title={t("pricing.title")}
          intro={t("pricing.body", prices)}
        >
          <ul className="text-text-3 flex flex-col gap-2.5 text-[0.9375rem]">
            <li>
              <Link href="/tarifs" className={LINK_CLASS}>
                {t("pricing.link")}
              </Link>
            </li>
            {relatedPost && (
              <li>
                {page("relatedPost")}{" "}
                <Link
                  href={{
                    pathname: "/blog/[slug]",
                    params: { slug: relatedPost.slug },
                  }}
                  className={LINK_CLASS}
                >
                  {relatedPost.title}
                </Link>
              </li>
            )}
            <li>
              {page("relatedOffers")}{" "}
              {RELATED_OFFERS[config.key].map((key, i) => (
                <Fragment key={key}>
                  {i > 0 && ", "}
                  <Link href={offerPages[key].pathname} className={LINK_CLASS}>
                    {nav(key)}
                  </Link>
                </Fragment>
              ))}
            </li>
            {moreCases.length > 0 && (
              <li>
                {page("moreCases")}{" "}
                {moreCases.map((study, i) => (
                  <Fragment key={study.slug}>
                    {i > 0 && ", "}
                    <Link
                      href={{
                        pathname: "/realisations/[slug]",
                        params: { slug: study.slug },
                      }}
                      className={LINK_CLASS}
                    >
                      {study.name}
                    </Link>
                  </Fragment>
                ))}
              </li>
            )}
            {config.local === "link" && (
              <li>
                {page("bordeaux")}{" "}
                <Link href="/agence-ia-bordeaux" className={LINK_CLASS}>
                  {page("bordeauxLink")}
                </Link>
              </li>
            )}
            {config.sectors.length > 0 && (
              <li>
                {page("sectors")}{" "}
                {config.sectors.map((key, i) => (
                  <Fragment key={key}>
                    {i > 0 && ", "}
                    <Link
                      href={sectorPages[key].pathname}
                      className={LINK_CLASS}
                    >
                      {nav(key)}
                    </Link>
                  </Fragment>
                ))}
              </li>
            )}
          </ul>
        </SectionHeader>
      </PageSection>

      {localFaq.length > 0 && (
        <PageSection id="bordeaux">
          <FaqList
            title={t("local.title")}
            intro={t("local.intro")}
            items={localFaq}
            aside={
              localCases.length > 0 && (
                <p className="text-text-2 text-[0.9375rem] leading-normal">
                  {t("local.casesLead")}{" "}
                  {localCases.map((study, i) => (
                    <Fragment key={study.slug}>
                      {i > 0 && ", "}
                      <Link
                        href={{
                          pathname: "/realisations/[slug]",
                          params: { slug: study.slug },
                        }}
                        className={LINK_CLASS}
                      >
                        {study.name}
                      </Link>
                    </Fragment>
                  ))}
                </p>
              )
            }
          />
        </PageSection>
      )}

      <Faq
        id="faq"
        title={t("faq.title")}
        items={faq}
        bookLabel={page("actions.book")}
        openFirst
      />

      <OfferArtCta
        eyebrow={page("eyebrows.cta")}
        image={config.art.statue}
        title={t("cta.title")}
        body={t("cta.body")}
        actions={config.cta.map((action, i) => (
          <ActionButton
            key={action}
            action={action}
            variant={i === 0 ? "inverse" : "ghost"}
            size="xl"
            trackLocation="offer_page_cta"
            className={
              i === 0
                ? undefined
                : "border border-[#fbfaf8]/70 text-[#fbfaf8] hover:bg-[#fbfaf8]/12 hover:text-[#fbfaf8]"
            }
          >
            {t(i === 0 ? "cta.ctaPrimary" : "cta.ctaSecondary")}
          </ActionButton>
        ))}
      />
    </>
  );
}
