import {
  ArrowDown,
  ArrowRight,
  Building2,
  type LucideIcon,
  ScanSearch,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { getTranslations } from "next-intl/server";

import { PageSection } from "@/components/ui-kit/page-section";
import { messageKeys, messageStrings } from "@/i18n/message-list";
import type { Locale } from "@/i18n/routing";

import { InfoCard } from "./info-card";

const ROLE_ICONS: Record<string, LucideIcon> = {
  issuer: Building2,
  wallet: Smartphone,
  verifier: ScanSearch,
  registry: ShieldCheck,
};

const REGISTRY = "registry";

function RoleNode({
  icon: Icon,
  title,
  body,
  accent = false,
}: {
  icon: LucideIcon;
  title: string;
  body: string;
  accent?: boolean;
}) {
  return (
    <div className="flex flex-1 flex-col gap-2">
      <span
        aria-hidden="true"
        className={
          accent
            ? "bg-accent text-accent-ink grid size-11 place-items-center rounded-[12px]"
            : "bg-surface-2 text-text grid size-11 place-items-center rounded-[12px]"
        }
      >
        <Icon className="size-5" strokeWidth={1.75} />
      </span>
      <h3 className="text-text mt-1 font-semibold">{title}</h3>
      <p className="text-text-2 text-[0.9375rem] leading-normal">{body}</p>
    </div>
  );
}

function DashList({ items }: { items: string[] }) {
  return (
    <ul className="border-line mt-3 flex flex-col gap-2 border-t pt-4">
      {items.map((item) => (
        <li
          key={item}
          className="text-text-2 flex items-start gap-2.5 text-[0.9375rem] leading-[1.5]"
        >
          <span
            aria-hidden="true"
            className="bg-line-strong mt-[0.75em] h-px w-3 shrink-0"
          />
          {item}
        </li>
      ))}
    </ul>
  );
}

export async function IdentityTrust({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "identity" });
  const roles = messageKeys(t.raw("block.roles"));
  const flow = roles.filter((role) => role !== REGISTRY);
  const role = (key: string) => ({
    icon: ROLE_ICONS[key] ?? ShieldCheck,
    title: t(`block.roles.${key}.title`),
    body: t(`block.roles.${key}.body`),
  });

  return (
    <PageSection id="fonctionnement">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-16">
        <div className="flex flex-col gap-6">
          <h2 className="type-section max-w-[680px]">{t("block.title")}</h2>
          <p className="type-intro text-text-2 max-w-[620px]">
            {t("block.intro")}
          </p>
          <div className="border-line bg-surface-1 shadow-panel mt-2 flex flex-col rounded-[20px] border p-5 sm:p-6">
            <ol className="flex flex-col gap-3 md:flex-row md:gap-4">
              {flow.map((key, i) => (
                <li
                  key={key}
                  className="flex flex-1 flex-col gap-3 md:flex-row md:gap-4"
                >
                  <RoleNode {...role(key)} accent={key === "wallet"} />
                  {i < flow.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="text-text-3 flex items-center justify-center md:items-start md:pt-3"
                    >
                      <ArrowRight className="hidden size-4 md:block" />
                      <ArrowDown className="size-4 md:hidden" />
                    </span>
                  )}
                </li>
              ))}
            </ol>
            {roles.includes(REGISTRY) && (
              <div className="border-line mt-5 border-t border-dashed pt-5">
                <div className="bg-accent-tint flex flex-col gap-3 rounded-[14px] p-4 sm:flex-row sm:items-start sm:gap-4">
                  <RoleNode {...role(REGISTRY)} />
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="flex flex-col gap-5">
          <InfoCard
            title={t("block.standards.title")}
            body={t("block.standards.body")}
          >
            <DashList items={messageStrings(t, "block.standards.items")} />
          </InfoCard>
          <InfoCard
            title={t("block.limits.title")}
            body={t("block.limits.body")}
          >
            <DashList items={messageStrings(t, "block.limits.items")} />
          </InfoCard>
        </div>
      </div>
    </PageSection>
  );
}
