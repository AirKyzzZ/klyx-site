import { mkdirSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

import { chromium } from "@playwright/test";

const ROOT = process.cwd();
const PUBLIC = path.join(ROOT, "public");
const OUTPUT_DIR = path.join(PUBLIC, "realisations");
const TEMPLATE = pathToFileURL(
  path.join(ROOT, "scripts/montages/template.html"),
);

const OPENAI = `<svg viewBox="0 0 24 24"><path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z"/></svg>`;
const CLAUDE = `<svg viewBox="0 0 24 24"><path d="m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z"/></svg>`;

type Montage = {
  slug: string;
  tall?: boolean;
  palette: { bg: string; g1: string; g2: string; line: string; ink: string };
  url: string;
  desktop: string;
  mobile?: string;
  logo: string;
  tag: string;
  extras: string;
};

const asset = (file: string) => pathToFileURL(path.join(PUBLIC, file)).href;
const source = (file: string) =>
  pathToFileURL(path.join(ROOT, "scripts/montages", file)).href;

const stroke = (d: string) =>
  `<svg viewBox="0 0 24 24" style="fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round"><path d="${d}"/></svg>`;
const CHECK = stroke("M20 6 9 17l-5-5");
const VIDEO = stroke(
  "m16 10 6-4v12l-6-4M4 6h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2",
);
const LINK = stroke(
  "M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.700 1.700M14 11a5 5 0 0 0-7.500-.5l-3 3a5 5 0 0 0 7 7l1.700-1.700",
);
const BAG = stroke(
  "M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4ZM3 6h18M16 10a4 4 0 0 1-8 0",
);
const PIN = stroke(
  "M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0M12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6",
);
const USERS = stroke(
  "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8M22 21v-2a4 4 0 0 0-3-3.900M16 3.100a4 4 0 0 1 0 7.800",
);
const RULER = stroke(
  "m21.300 15.300-6 6-12.600-12.600 6-6ZM14.500 12.500l2-2M11.500 9.500l2-2M8.500 6.500l2-2M17.500 15.500l2-2",
);
const FILTER = stroke("M22 3H2l8 9.500V19l4 2v-8.500Z");
const SPARK = stroke(
  "M12 3v18M3 12h18M5.600 5.600l12.800 12.800M18.400 5.600 5.600 18.400",
);
const flag = (code: string) =>
  `<img src="${asset(`content/flags/${code}.svg`)}" style="width:32px;height:24px;border-radius:5px;object-fit:cover">`;
const chip = (position: string, color: string, icon: string, label: string) =>
  `<div class="chip" style="${position}"><span class="dot" style="background:${color}">${icon}</span>${label}</div>`;

const MONTAGES: Montage[] = [
  {
    slug: "cronolyss",
    tall: true,
    palette: {
      bg: "#14110d",
      g1: "rgb(201 162 92 / 0.45)",
      g2: "rgb(168 222 235 / 0.25)",
      line: "rgb(255 255 255 / 0.05)",
      ink: "#f3e9d8",
    },
    url: "atelier.cronolyss.fr",
    desktop: asset("realisations/cronolyss.png"),
    logo: `<img src="${asset("clients/cronolyss.svg")}">`,
    tag: "Horlogerie de luxe · logiciel interne",
    extras: `
      <div class="crop" style="left:1030px;top:520px;width:300px;height:180px;transform:rotate(3deg)"><img src="${asset("realisations/cronolyss.png")}" style="width:1440px;left:-304px;top:-284px"></div>
      <div class="crop" style="left:1110px;top:740px;width:300px;height:180px;transform:rotate(-2deg)"><img src="${asset("realisations/cronolyss.png")}" style="width:1440px;left:-866px;top:-284px"></div>
      <div class="chip" style="left:110px;top:830px"><span class="dot" style="background:#c9a25c">✓</span>Montre 4821 · réparation terminée</div>
      <div class="chip" style="left:1050px;top:205px"><span class="dot" style="background:#1f3b63">⏱</span>10 fiches actives</div>`,
  },
  {
    slug: "citeme",
    tall: true,
    palette: {
      bg: "#160f2e",
      g1: "rgb(124 77 255 / 0.55)",
      g2: "rgb(255 120 200 / 0.25)",
      line: "rgb(255 255 255 / 0.06)",
      ink: "#ece6ff",
    },
    url: "citeme.app",
    desktop: asset("realisations/citeme-1440.png"),
    mobile: asset("realisations/citeme-390.png"),
    logo: '<span style="color:#6d3df5">Citeme</span>',
    tag: "SaaS · visibilité dans les IA",
    extras: `
      <div class="chip" style="left:100px;top:770px"><span class="dot" style="background:#000">${OPENAI}</span>Cité par ChatGPT</div>
      <div class="chip" style="left:180px;top:865px"><span class="dot" style="background:#d97757">${CLAUDE}</span>Cité par Claude</div>
      <div class="card" style="left:910px;top:110px;width:260px"><div style="font-size:15px;color:#777">Score de visibilité IA</div><div style="font-size:52px;font-weight:700;letter-spacing:-1.5px;color:#6d3df5">72%</div><div style="font-size:15px;color:#16a34a;font-weight:600">+18 pts ce mois</div></div>`,
  },
  {
    slug: "hop-hop-immo",
    tall: true,
    palette: {
      bg: "#062a33",
      g1: "rgb(20 184 166 / 0.45)",
      g2: "rgb(30 90 180 / 0.35)",
      line: "rgb(255 255 255 / 0.05)",
      ink: "#dff7f4",
    },
    url: "hophopimmo.fr/hoppy",
    desktop: asset("realisations/hop-hop-immo-assistant-1440.png"),
    mobile: asset("realisations/hop-hop-immo-assistant-390.png"),
    logo: `<img src="${asset("clients/hop-hop-immo.svg")}" style="height:44px">`,
    tag: "Immobilier · assistant vocal IA",
    extras: `
      <div class="card" style="left:90px;top:720px;width:430px;border-bottom-left-radius:4px"><small style="color:#0e7490">Vous</small>« Un T3 près de Bordeaux, budget 300 000 €, avec jardin »</div>
      <div class="card" style="left:200px;top:870px;width:400px;background:#0e7490;color:#fff;border-bottom-right-radius:4px"><small style="opacity:.8">Hoppy</small>J'ai trouvé 12 biens qui correspondent.</div>`,
  },
  {
    slug: "2060-io",
    palette: {
      bg: "#140d2b",
      g1: "rgb(91 60 168 / 0.6)",
      g2: "rgb(70 110 255 / 0.3)",
      line: "rgb(255 255 255 / 0.06)",
      ink: "#e9e4fb",
    },
    url: "2060.io",
    desktop: source("shots/2060-1440.png"),
    mobile: source("shots/2060-390.png"),
    logo: `<img src="${asset("clients/2060-io.svg")}">`,
    tag: "Conseil · agents IA vérifiables",
    extras:
      chip(
        "left:90px;top:640px",
        "#5b3ca8",
        LINK,
        "Agents orchestrés par MCP",
      ) +
      chip("left:90px;top:895px", "#111", VIDEO, "Avatar vidéo en direct") +
      chip("left:860px;top:112px", "#16a34a", CHECK, "Preuve de confiance"),
  },
  {
    slug: "pkba",
    palette: {
      bg: "#04143d",
      g1: "rgb(0 102 255 / 0.55)",
      g2: "rgb(250 204 21 / 0.2)",
      line: "rgb(255 255 255 / 0.06)",
      ink: "#e2ecff",
    },
    url: "pkba.vertiflow.fr",
    desktop: asset("realisations/pkba-1440.png"),
    mobile: asset("realisations/pkba-390.png"),
    logo: `<img src="${asset("clients/pkba.svg")}" style="height:40px">`,
    tag: "Club de parkour · site web",
    extras:
      chip(
        "left:860px;top:112px",
        "#0066ff",
        CHECK,
        "Préinscriptions de la saison",
      ) + chip("left:90px;top:885px", "#111", BAG, "Boutique du club"),
  },
  {
    slug: "vertiflow",
    palette: {
      bg: "#1c130a",
      g1: "rgb(232 148 44 / 0.5)",
      g2: "rgb(200 70 30 / 0.25)",
      line: "rgb(255 255 255 / 0.05)",
      ink: "#fbeedd",
    },
    url: "vertiflow.fr",
    desktop: source("shots/vertiflow-1440.png"),
    mobile: asset("realisations/vertiflow-390.png"),
    logo: '<span style="color:#111;letter-spacing:0">VERTI<b style="color:#e8942c">FLOW</b></span>',
    tag: "Vêtements de parkour · boutique",
    extras:
      chip("left:90px;top:780px", "#e8942c", BAG, "Boutique en ligne") +
      chip("left:860px;top:112px", "#111", PIN, "Bassin d'Arcachon"),
  },
  {
    slug: "lady-gallery",
    palette: {
      bg: "#2a0c0f",
      g1: "rgb(160 22 22 / 0.6)",
      g2: "rgb(196 164 120 / 0.35)",
      line: "rgb(255 255 255 / 0.05)",
      ink: "#f7e9dc",
    },
    url: "lady-gallery.netlify.app",
    desktop: asset("realisations/lady-gallery.png"),
    mobile: source("shots/lady-gallery-390.png"),
    logo: `<img src="${source("logos/lady-gallery.svg")}" style="height:56px">`,
    tag: "Événement étudiant · site bilingue",
    extras:
      `<div class="chip" style="left:860px;top:112px;padding-left:18px">${flag("fr")}${flag("gb")}Français et anglais</div>` +
      chip(
        "left:700px;top:870px",
        "#a01616",
        SPARK,
        "Artistes femmes anglophones",
      ),
  },
  {
    slug: "reciproq",
    palette: {
      bg: "#101a52",
      g1: "rgb(76 99 245 / 0.6)",
      g2: "rgb(255 168 220 / 0.35)",
      line: "rgb(255 255 255 / 0.06)",
      ink: "#e6eaff",
    },
    url: "reciproq.com",
    desktop: source("shots/reciproq-1440.png"),
    mobile: source("shots/reciproq-390.png"),
    logo: `<img src="${source("logos/reciproq.png")}" style="height:40px">`,
    tag: "Application pour psychologues · site web",
    extras:
      chip("left:90px;top:770px", "#4c63f5", USERS, "Orienter un patient") +
      chip("left:170px;top:865px", "#f9b713", CHECK, "Trouver une supervision"),
  },
  {
    slug: "crealogique",
    palette: {
      bg: "#2b1604",
      g1: "rgb(255 122 0 / 0.5)",
      g2: "rgb(226 222 212 / 0.2)",
      line: "rgb(255 255 255 / 0.06)",
      ink: "#fdeedd",
    },
    url: "Créalogique · aperçu",
    desktop: asset("realisations/crealogique.png"),
    mobile: source("shots/crealogique-390.png"),
    logo: `<img src="${source("logos/crealogique.svg")}" style="height:40px">`,
    tag: "Maquettes pédagogiques · refonte en cours",
    extras:
      chip("left:90px;top:770px", "#ff7a00", RULER, "Maquettes au 1/10e") +
      chip("left:170px;top:865px", "#222", FILTER, "Réalisations filtrables"),
  },
  {
    slug: "kenzi",
    palette: {
      bg: "#1f0303",
      g1: "rgb(190 10 20 / 0.6)",
      g2: "rgb(255 140 50 / 0.25)",
      line: "rgb(255 255 255 / 0.05)",
      ink: "#ffe5e0",
    },
    url: "kenzievents.com",
    desktop: source("shots/kenzi.png"),
    logo: '<span style="color:#b00610">Kenzi Events</span>',
    tag: "Événementiel · site vitrine",
    extras: chip("left:1130px;top:690px", "#b00610", SPARK, "Site vitrine"),
  },
];

const FORMATS = [
  { suffix: "", height: 1000, offset: 0 },
  { suffix: "-tall", height: 1264, offset: 132 },
] as const;

function paint(montage: Montage & { offset: number }) {
  const canvas = document.getElementById("canvas")!;
  for (const [key, value] of Object.entries(montage.palette)) {
    canvas.style.setProperty(`--${key}`, value);
  }
  canvas.innerHTML = `<div class="glow"></div><div class="grid"></div>
    <div class="logo">${montage.logo}</div><div class="tag">${montage.tag}</div>
    <div class="scene" style="top:${montage.offset}px">
    <div class="stage"><div class="window"><div class="bar"><i></i><i></i><i></i><span>${montage.url}</span></div><img src="${montage.desktop}"></div></div>
    ${montage.mobile ? `<div class="phone"><img src="${montage.mobile}"></div>` : ""}
    ${montage.extras}
    </div>`;
  return Promise.all(
    [...document.images].map((image) => image.decode().catch(() => {})),
  );
}

async function main() {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage();
  for (const format of FORMATS) {
    await page.setViewportSize({ width: 1600, height: format.height });
    for (const montage of MONTAGES) {
      if (format.suffix && !montage.tall) continue;
      await page.goto(TEMPLATE.href);
      await page.evaluate(paint, {
        ...montage,
        offset: format.offset,
      });
      const file = path.join(
        OUTPUT_DIR,
        `montage-${montage.slug}${format.suffix}.jpg`,
      );
      await page.screenshot({ path: file, type: "jpeg", quality: 88 });
      console.log(`wrote ${path.relative(ROOT, file)}`);
    }
  }
  await browser.close();
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
