import { getTranslations } from "next-intl/server";

import { PageSection } from "@/components/ui-kit/page-section";
import { messageKeys, messageStrings } from "@/i18n/message-list";
import type { Locale } from "@/i18n/routing";

import { NoteList } from "./art-stage";

function DashList({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 flex flex-col gap-2">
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

  return (
    <PageSection id="fonctionnement">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-16">
        <div className="flex flex-col gap-6">
          <h2 className="type-section max-w-[680px]">{t("block.title")}</h2>
          <p className="type-intro text-text-2 max-w-[620px]">
            {t("block.intro")}
          </p>
          <ol className="grid gap-4 sm:grid-cols-2">
            {roles.map((role, index) => (
              <li
                key={role}
                className="border-line flex flex-col gap-1.5 border-t pt-4"
              >
                <span className="text-text-3 font-mono text-[0.8125rem]">
                  0{index + 1}
                </span>
                <h3 className="text-text font-semibold">
                  {t(`block.roles.${role}.title`)}
                </h3>
                <p className="text-text-2 text-[0.9375rem] leading-[1.55]">
                  {t(`block.roles.${role}.body`)}
                </p>
              </li>
            ))}
          </ol>
        </div>
        <NoteList
          notes={[
            {
              title: t("block.standards.title"),
              body: (
                <>
                  {t("block.standards.body")}
                  <DashList
                    items={messageStrings(t, "block.standards.items")}
                  />
                </>
              ),
            },
            {
              title: t("block.limits.title"),
              body: (
                <>
                  {t("block.limits.body")}
                  <DashList items={messageStrings(t, "block.limits.items")} />
                </>
              ),
            },
          ]}
        />
      </div>
    </PageSection>
  );
}
