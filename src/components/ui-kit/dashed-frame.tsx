import { cn } from "@/lib/utils";

const SQUARE = "absolute size-[5px] bg-[#fbfaf8]";

export function DashedFrame({
  open = false,
  className,
}: {
  open?: boolean;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-x-3 top-3 z-1 border-x border-t border-dashed border-[#fbfaf8]/30 max-sm:hidden sm:inset-x-5 sm:top-5",
        open
          ? "bottom-0 [mask-image:linear-gradient(#000_55%,transparent_85%)]"
          : "bottom-3 border-b sm:bottom-5",
        className,
      )}
    >
      <span className={`${SQUARE} -top-[3px] -left-[3px]`} />
      <span className={`${SQUARE} -top-[3px] -right-[3px]`} />
      {!open && (
        <>
          <span className={`${SQUARE} -bottom-[3px] -left-[3px]`} />
          <span className={`${SQUARE} -right-[3px] -bottom-[3px]`} />
        </>
      )}
    </div>
  );
}
