const MONTAGE_SLUGS: readonly string[] = [
  "cronolyss",
  "citeme",
  "hop-hop-immo",
  "2060-io",
  "pkba",
  "vertiflow",
  "lady-gallery",
  "reciproq",
  "crealogique",
  "kenzi",
];

export function getMontage(slug: string) {
  return MONTAGE_SLUGS.includes(slug)
    ? `/realisations/montage-${slug}.jpg`
    : null;
}
