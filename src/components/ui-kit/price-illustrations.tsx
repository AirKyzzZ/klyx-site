import { BadgeCheck } from "lucide-react";

export function ContentIllustration({ caption }: { caption: string }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6">
      <div className="border-line bg-surface-1 flex w-[220px] flex-col gap-2 rounded-lg border p-3">
        <div className="flex items-center gap-2">
          <span className="bg-line-strong size-5 rounded-full" />
          <span className="bg-text h-[7px] w-16 rounded-[3px]" />
        </div>
        <span className="bg-line-strong h-1 w-[180px] rounded-full" />
        <span className="bg-line-strong h-1 w-[132px] rounded-full" />
        <div className="mt-1 grid grid-cols-3 gap-1.5">
          <span className="bg-accent h-7 rounded-[4px]" />
          <span className="bg-surface-2 h-7 rounded-[4px]" />
          <span className="bg-surface-2 h-7 rounded-[4px]" />
        </div>
      </div>
      <p className="text-text-3 text-xs">{caption}</p>
    </div>
  );
}

export function IdentityIllustration({ caption }: { caption: string }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-4">
      <div className="flex items-center">
        <div className="border-line bg-surface-1 flex w-[112px] flex-col gap-1.5 rounded-lg border p-2.5">
          <span className="bg-accent h-2 w-6 rounded-[2px]" />
          <span className="bg-text h-[6px] w-16 rounded-[2px]" />
          <span className="bg-line-strong h-1 w-[72px] rounded-full" />
          <span className="bg-line-strong h-1 w-12 rounded-full" />
        </div>
        <span className="bg-line-strong h-[1.5px] w-10 shrink" />
        <span className="bg-accent text-accent-ink grid size-10 place-items-center rounded-full">
          <BadgeCheck className="size-5" strokeWidth={1.75} />
        </span>
      </div>
      <p className="text-text-3 text-xs">{caption}</p>
    </div>
  );
}
