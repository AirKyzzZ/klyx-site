import { describe, expect, it } from "vitest";

import { splitTwoTone } from "./two-tone";

describe("splitTwoTone", () => {
  it("splits after the first sentence", () => {
    expect(
      splitTwoTone(
        "Les standards existent. Les brancher sur votre produit, c'est autre chose.",
      ),
    ).toEqual({
      lead: "Les standards existent.",
      rest: "Les brancher sur votre produit, c'est autre chose.",
    });
  });

  it("splits on a French colon with a non-breaking space", () => {
    expect(
      splitTwoTone("Contenu IA pour dirigeants : LinkedIn et vidéo."),
    ).toEqual({
      lead: "Contenu IA pour dirigeants :",
      rest: "LinkedIn et vidéo.",
    });
  });

  it("keeps a spaced colon on the lead's line", () => {
    expect(
      splitTwoTone("Développeur identité numérique : attestations.")?.lead,
    ).toBe("Développeur identité numérique\u00a0:");
  });

  it("only splits on a comma when allowed", () => {
    const title =
      "Un agent IA pour votre entreprise, en place en deux semaines.";
    expect(splitTwoTone(title)).toBeNull();
    expect(splitTwoTone(title, true)).toEqual({
      lead: "Un agent IA pour votre entreprise,",
      rest: "en place en deux semaines.",
    });
  });

  it("leaves a single clause alone", () => {
    expect(splitTwoTone("Comment ça se passe.", true)).toBeNull();
  });
});
