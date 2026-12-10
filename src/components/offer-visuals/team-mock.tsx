import Image from "next/image";

import { User } from "lucide-react";

import { UpdateMock } from "@/components/ui-kit/method-mocks";
import { cn } from "@/lib/utils";

import { MOCK_CARD } from "./mock-parts";

export function TeamMock({
  photo,
  team,
  days,
  activeDays,
  optionalDays,
  update,
}: {
  photo: string;
  team: string;
  days: string[];
  activeDays: readonly number[];
  optionalDays: readonly number[];
  update: {
    from: string;
    time: string;
    title: string;
    items: { label: string; done: boolean }[];
    next: string;
    channel: string;
  };
}) {
  return (
    <div className="flex w-full flex-col items-center gap-3">
      <div
        className={cn(
          MOCK_CARD,
          "flex w-full flex-col gap-3.5 px-4 py-4 sm:px-5",
        )}
      >
        <span className="flex items-center gap-3">
          <span className="flex -space-x-2.5">
            {[0, 1, 2].map((member) => (
              <span
                key={member}
                className="border-surface-1 bg-line-strong text-text-3 grid size-9 place-items-center rounded-full border-2"
              >
                <User className="size-4" />
              </span>
            ))}
            <Image
              src={photo}
              alt=""
              width={72}
              height={72}
              sizes="36px"
              className="border-accent relative size-9 rounded-full border-2 object-cover"
            />
          </span>
          <span className="text-text-2 text-xs">{team}</span>
        </span>
        <span className="grid grid-cols-5 gap-1.5">
          {days.map((day, i) => (
            <span
              key={day}
              className={cn(
                "flex flex-col items-center gap-1.5 rounded-[8px] py-2 text-[0.6875rem] font-medium",
                activeDays.includes(i)
                  ? "bg-accent text-accent-ink"
                  : optionalDays.includes(i)
                    ? "border-accent text-accent-text border border-dashed"
                    : "bg-surface-2 text-text-3",
              )}
            >
              {day}
            </span>
          ))}
        </span>
      </div>
      <UpdateMock {...update} avatar={photo} />
    </div>
  );
}
