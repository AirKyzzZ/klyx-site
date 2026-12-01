const MONTAGE_SLUGS: readonly string[] = [
  "cronolyss",
  "citeme",
  "hop-hop-immo",
];

export function getMontage(slug: string) {
  return MONTAGE_SLUGS.includes(slug)
    ? `/realisations/montage-${slug}.jpg`
    : null;
}
