import type { ReactNode } from "react";

import Image from "next/image";

import "@/components/sections/offer-art.css";
import { AsciiField } from "@/components/ui-kit/ascii-field";
import { Eyebrow } from "@/components/ui-kit/eyebrow";
import { PageSection } from "@/components/ui-kit/page-section";
import { TwoTone } from "@/components/ui-kit/two-tone";

export type StageNote = { title: string; body: ReactNode };

export function NoteList({ notes }: { notes: StageNote[] }) {
  return (
    <dl className="flex flex-col">
      {notes.map((note) => (
        <div key={note.title} className="border-line border-t py-5">
          <dt className="text-text font-semibold">{note.title}</dt>
          <dd className="text-text-2 mt-1.5 text-[0.9375rem] leading-[1.55]">
            {note.body}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function ArtStage({
  id,
  eyebrow,
  title,
  intro,
  notes,
  image,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  intro: string;
  notes?: StageNote[];
  image: string;
  children: ReactNode;
}) {
  return (
    <PageSection id={id}>
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-center lg:gap-16">
        <div className="flex flex-col">
          <Eyebrow label={eyebrow} className="mb-5" />
          <h2 className="type-section text-text">
            <TwoTone text={title} />
          </h2>
          <p className="type-intro text-text-2 mt-5 max-w-[460px]">{intro}</p>
          {notes && notes.length > 0 && (
            <div className="mt-10">
              <NoteList notes={notes} />
            </div>
          )}
        </div>
        <div className="offer-dusk-panel relative isolate overflow-hidden rounded-[28px] p-4 pt-[44%] sm:p-8 sm:pt-[40%]">
          <Image
            src={image}
            alt=""
            fill
            sizes="(min-width: 1024px) 720px, 100vw"
            className="-z-10 object-cover object-top"
          />
          <AsciiField className="-z-10" density={0.8} />
          <div className="bg-surface-1 shadow-panel overflow-hidden rounded-[18px]">
            {children}
          </div>
        </div>
      </div>
    </PageSection>
  );
}
