import type { JSX } from "react";

import { getTranslations } from "next-intl/server";

import { FOUNDER_PHOTO } from "@/components/sections/founder-panel";
import { messageKeys, type Translate } from "@/i18n/message-list";
import type { Locale } from "@/i18n/routing";
import {
  AGENT_LOG,
  formatSeconds,
  getLighthouseProof,
  LIGHTHOUSE_KEYS,
} from "@/lib/offer-block-data";
import type { OfferPageKey } from "@/lib/offer-pages";

import { AgentMock } from "./agent-mock";
import { AuditMock } from "./audit-mock";
import { AutomationMock } from "./automation-mock";
import { GeoMock } from "./geo-mock";
import { IdentityMock } from "./identity-mock";
import { SiteMock } from "./site-mock";
import { TeamMock } from "./team-mock";

type VisualProps = { t: Translate; page: Translate; locale: Locale };

const HERO_LOG = ["watch", "classify", "retry", "updated", "post"];

function hoursOf(text: string) {
  return Number(text.match(/\d+/)?.[0] ?? 0);
}

const VISUALS: Partial<
  Record<OfferPageKey, (props: VisualProps) => JSX.Element>
> = {
  sites: ({ t }) => {
    const proof = getLighthouseProof();
    return (
      <SiteMock
        domain={t("hero.visual.domain")}
        editLabel={t("hero.visual.edit")}
        score={
          proof && {
            title: t("hero.visual.score"),
            host: new URL(proof.url).host,
            rings: LIGHTHOUSE_KEYS.map((key) => ({
              label: t(`block.scores.${key}`),
              value: proof.scores[key],
            })),
          }
        }
      />
    );
  },
  agents: ({ t, page, locale }) => {
    const total = AGENT_LOG.at(-1)?.at ?? 0;
    return (
      <AgentMock
        from={["gmail"]}
        to={["hubspot", "slack"]}
        agentLabel={page("visual.agent")}
        title={t("block.log.title")}
        total={t("block.log.total", { seconds: formatSeconds(locale, total) })}
        lines={AGENT_LOG.filter((line) => HERO_LOG.includes(line.key)).map(
          (line) => ({
            label: t(`block.log.items.${line.key}`),
            time: `${formatSeconds(locale, line.at)} s`,
            retry: line.tone === "err",
          }),
        )}
      />
    );
  },
  fde: ({ t }) => (
    <TeamMock
      photo={FOUNDER_PHOTO}
      team={t("hero.visual.team")}
      days={messageKeys(t.raw("hero.visual.days")).map((day) =>
        t(`hero.visual.days.${day}`),
      )}
      activeDays={[1, 3]}
      optionalDays={[2]}
      update={{
        from: t("hero.visual.update.from"),
        time: t("hero.visual.update.time"),
        title: t("hero.visual.update.title"),
        items: messageKeys(t.raw("hero.visual.update.items")).map(
          (item, i, all) => ({
            label: t(`hero.visual.update.items.${item}`),
            done: i < all.length - 1,
          }),
        ),
        next: t("hero.visual.update.next"),
        channel: t("hero.visual.update.channel"),
      }}
    />
  ),
  audit: ({ t, page }) => {
    const rows = messageKeys(t.raw("block.document.rows"));
    const hours = rows.map((row) =>
      hoursOf(t(`block.document.rows.${row}.hours`)),
    );
    const max = Math.max(...hours, 1);
    return (
      <AuditMock
        heading={t("block.document.heading")}
        company={t("block.document.company")}
        sample={page("sample")}
        rows={rows.map((row, i) => ({
          process: t(`block.document.rows.${row}.process`),
          hours: t(`block.document.rows.${row}.hours`),
          share: hours[i] / max,
          offer: t(`block.document.rows.${row}.offer`),
          when: t(`block.document.rows.${row}.when`),
        }))}
      />
    );
  },
  automation: ({ t, page }) => (
    <AutomationMock
      from={["gmail"]}
      to={["pennylane"]}
      stepLabel={page("visual.aiStep")}
      file={t("hero.visual.file")}
      sample={page("sample")}
      fields={messageKeys(t.raw("hero.visual.fields")).map((field) => ({
        label: t(`hero.visual.fields.${field}.label`),
        value: t(`hero.visual.fields.${field}.value`),
      }))}
      pending={t("hero.visual.pending")}
      approve={t("hero.visual.approve")}
    />
  ),
  geo: ({ t, page }) => (
    <GeoMock
      engine={t("hero.visual.engine")}
      sample={page("sample")}
      prompt={t("block.card.prompts.a")}
      answer={t("hero.visual.answer")}
      site={t("block.card.site")}
      other={t("hero.visual.other")}
      sourcesLabel={t("hero.visual.sources")}
      enginesLabel={t("hero.visual.engines")}
      engines={["openai", "perplexity", "google-gemini", "google"]}
    />
  ),
  identity: ({ t }) => (
    <IdentityMock
      kind={t("hero.visual.kind")}
      title={t("hero.visual.title")}
      issuer={t("hero.visual.issuer")}
      did={t("hero.visual.did")}
      request={t("hero.visual.request")}
      shared={messageKeys(t.raw("hero.visual.shared")).map((item) =>
        t(`hero.visual.shared.${item}`),
      )}
      hidden={t("hero.visual.hidden")}
      hiddenLabel={t("hero.visual.hiddenLabel")}
      trusted={t("hero.visual.trusted")}
    />
  ),
};

export async function OfferHeroVisual({
  pageKey,
  namespace,
  locale,
}: {
  pageKey: OfferPageKey;
  namespace: string;
  locale: Locale;
}): Promise<JSX.Element | null> {
  const Visual = VISUALS[pageKey];
  if (!Visual) return null;
  const t = (await getTranslations({ locale, namespace })) as Translate;
  const page = (await getTranslations({
    locale,
    namespace: "offerPage",
  })) as Translate;
  return <Visual t={t} page={page} locale={locale} />;
}
