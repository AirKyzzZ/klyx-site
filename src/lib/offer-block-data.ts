import type { Locale } from "@/i18n/routing";
import { getVerifiedProof } from "@/lib/proof";
import type { ToolLogoId } from "@/lib/tools";

export type LogTone = "ok" | "err";

export const AGENT_LOG: { key: string; at: number; tone?: LogTone }[] = [
  { key: "watch", at: 0 },
  { key: "classify", at: 0.41 },
  { key: "score", at: 0.66 },
  { key: "update", at: 0.7 },
  { key: "retry", at: 0.94, tone: "err" },
  { key: "updated", at: 1.38, tone: "ok" },
  { key: "post", at: 1.52 },
  { key: "done", at: 1.8, tone: "ok" },
];

export function formatSeconds(locale: Locale, value: number) {
  return new Intl.NumberFormat(locale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export const LIGHTHOUSE_KEYS = [
  "performance",
  "accessibility",
  "bestPractices",
  "seo",
] as const;

export function getLighthouseProof() {
  const source = getVerifiedProof().find((item) => item.kind === "lighthouse");
  return source?.kind === "lighthouse" ? source : null;
}

export function pageSpeedUrl(url: string) {
  return `https://pagespeed.web.dev/analysis?url=${encodeURIComponent(url)}`;
}

export function formatDay(locale: Locale, date: string) {
  return new Intl.DateTimeFormat(locale, {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(date));
}

export const FDE_DEFINITION_SLUG = "forward-deployed-engineer-definition";

export const AUDIT_COLUMNS = [
  "process",
  "hours",
  "offer",
  "risk",
  "when",
] as const;

export const AUTOMATION_EXAMPLES = [
  { key: "invoices", from: ["gmail"], to: ["pennylane"] },
  { key: "quotes", from: ["wordpress"], to: ["gmail"] },
  { key: "reminders", from: ["pennylane"], to: ["gmail"] },
] as const satisfies readonly {
  key: string;
  from: readonly ToolLogoId[];
  to: readonly ToolLogoId[];
}[];

export type GeoState = "cited" | "competitor" | "absent";

export const GEO_ENGINES = [
  "ChatGPT",
  "Perplexity",
  "Gemini",
  "AI Overviews",
] as const;

export const GEO_SAMPLE: { prompt: "a" | "b" | "c"; states: GeoState[] }[] = [
  { prompt: "a", states: ["cited", "cited", "competitor", "absent"] },
  { prompt: "b", states: ["competitor", "cited", "absent", "competitor"] },
  { prompt: "c", states: ["absent", "competitor", "absent", "absent"] },
];

export function geoSampleCount() {
  const all = GEO_SAMPLE.flatMap((row) => row.states);
  return {
    cited: all.filter((state) => state === "cited").length,
    total: all.length,
  };
}

export type ContentFormat = "post" | "carousel" | "video";
export type ContentState = "review" | "approved" | "scheduled";

export const CONTENT_QUEUE: {
  key: string;
  format: ContentFormat;
  state: ContentState;
}[] = [
  { key: "refused", format: "post", state: "review" },
  { key: "deductions", format: "carousel", state: "review" },
  { key: "einvoice", format: "video", state: "approved" },
  { key: "intern", format: "post", state: "scheduled" },
];

export function contentReviewCount() {
  return {
    total: CONTENT_QUEUE.length,
    review: CONTENT_QUEUE.filter((item) => item.state === "review").length,
  };
}

export const CONTENT_REELS = [
  {
    key: "agents",
    src: "/content/reel-agents-40.mp4",
    poster: "/content/reel-agents-40.jpg",
  },
  {
    key: "podcast",
    src: "/content/reel-agent-podcast.mp4",
    poster: "/content/reel-agent-podcast.jpg",
  },
  {
    key: "byd",
    src: "/content/reel-byd-france.mp4",
    poster: "/content/reel-byd-france.jpg",
  },
] as const;

export const CONTENT_SLIDES = [
  { key: "timeline", src: "/content/slide-citeme-agent-timeline-fr.jpg" },
  { key: "flow", src: "/content/slide-citeme-agent-flow-fr.jpg" },
  { key: "montage", src: "/content/slide-ecole-startup-montage.jpg" },
] as const;

export const CONTENT_POST_STATS = {
  impressions: 3946,
  reactions: 11,
  comments: 5,
};

export const CONTENT_RESULTS = [
  { key: "viral", views: 33800, followers: 10 },
  { key: "scene", views: 924, followers: 96 },
] as const;

export const CONTENT_CHANNELS = [
  { key: "linkedin", color: "#0A66C2" },
  { key: "instagram", color: "#E4405F" },
  { key: "x", color: null },
  { key: "tiktok", color: null },
  { key: "youtube", color: "#FF0000" },
  { key: "xiaohongshu", color: "#FF2442" },
] as const;

export const CONTENT_LANGUAGES = [
  {
    key: "fr",
    flag: "fr",
    name: "Français",
    hook: "J'ai 20 ans, je suis encore en école, et la startup sur laquelle je bosse fait 12\u00a0000\u00a0€ de revenu récurrent par mois.",
  },
  {
    key: "en",
    flag: "gb",
    name: "English",
    hook: "I'm 20, still in school, and the startup I work on makes €12,000 in monthly recurring revenue.",
  },
  {
    key: "zh",
    flag: "cn",
    name: "中文",
    hook: "我20岁，还在上学，而我参与的这家创业公司，每月经常性收入已经达到1.2万欧元。",
  },
  {
    key: "es",
    flag: "es",
    name: "Español",
    hook: "Tengo 20 años, sigo estudiando y la startup en la que trabajo factura 12.000\u00a0€ de ingresos recurrentes al mes.",
  },
  {
    key: "de",
    flag: "de",
    name: "Deutsch",
    hook: "Ich bin 20, studiere noch, und das Startup, an dem ich arbeite, macht 12.000\u00a0€ wiederkehrenden Umsatz im Monat.",
  },
] as const;

export const PIPELINE_STEPS = ["voice", "draft", "review", "publish"] as const;
