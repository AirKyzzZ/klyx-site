import { KlyxMark } from "@/components/brand/klyx-mark";
import { cn } from "@/lib/utils";

export function Eyebrow({
  label,
  tone = "paper",
  className,
}: {
  label: string;
  tone?: "paper" | "dark";
  className?: string;
}) {
  return (
    <p
      className={cn(
        "inline-flex w-fit items-center gap-2 rounded-[6px] px-2.5 py-1 font-mono text-[0.8125rem] leading-5",
        tone === "paper"
          ? "bg-accent-tint text-accent-text"
          : "bg-[#fbfaf8]/12 text-[#fbfaf8]",
        className,
      )}
    >
      <KlyxMark className="size-3.5" />
      {label}
    </p>
  );
}
