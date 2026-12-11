import { cn } from "@/lib/utils";

const STRONG_BREAK = /^(.+?(?:[.?!]|\s:))\s+(\S[\s\S]*)$/;
const COMMA_BREAK = /^(.+?,)\s+(\S[\s\S]*)$/;

export function splitTwoTone(text: string, allowComma = false) {
  const match =
    STRONG_BREAK.exec(text) ?? (allowComma ? COMMA_BREAK.exec(text) : null);
  return match
    ? { lead: match[1].replace(/\s:$/, "\u00a0:"), rest: match[2] }
    : null;
}

export function TwoTone({
  text,
  allowComma,
  restClassName = "opacity-45",
}: {
  text: string;
  allowComma?: boolean;
  restClassName?: string;
}) {
  const parts = splitTwoTone(text, allowComma);
  if (!parts) return text;
  return (
    <>
      {parts.lead} <span className={cn(restClassName)}>{parts.rest}</span>
    </>
  );
}
