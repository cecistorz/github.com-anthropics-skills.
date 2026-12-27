import type { LocalizedText } from "@hlj/content";

/**
 * How the portal groups the 22 sections: the header's quick navigation and the front page's
 * thematic bands. Everything in the world of luxury and great wealth has a home here.
 */
export const NAV_SECTIONS = [
  "markets-finance", "crypto-assets", "geopolitics", "energy-mining",
  "haute-horlogerie", "high-jewellery", "haute-couture", "sport-season", "combat-sports", "exclusive-places",
] as const;

export type Group = { id: string; title: LocalizedText; sections: readonly string[]; link: string; dark?: boolean };

export const GROUPS: readonly Group[] = [
  { id: "power", title: { pt: "Mercados & Poder", en: "Markets & Power" }, sections: ["markets-finance", "crypto-assets", "geopolitics", "energy-mining", "business-power", "wealth-legacy"], link: "markets-finance", dark: true },
  { id: "time", title: { pt: "Relógios & Joias", en: "Watches & Jewellery" }, sections: ["haute-horlogerie", "high-jewellery"], link: "haute-horlogerie" },
  { id: "style", title: { pt: "Moda & Sociedade", en: "Fashion & Society" }, sections: ["haute-couture", "society"], link: "haute-couture" },
  { id: "sport", title: { pt: "Esportes", en: "Sport" }, sections: ["sport-season", "combat-sports"], link: "sport-season" },
  { id: "motion", title: { pt: "Carros, Iates & Jatos", en: "Cars, Yachts & Jets" }, sections: ["automobiles", "yachting", "private-aviation"], link: "automobiles" },
  { id: "places", title: { pt: "Lugares, Viagens & Mesa", en: "Places, Travel & Dining" }, sections: ["exclusive-places", "travel", "gastronomy", "architecture-estates"], link: "exclusive-places" },
  { id: "culture", title: { pt: "Arte & Cultura", en: "Art & Culture" }, sections: ["art-collectibles", "culture-heritage", "philanthropy", "interviews"], link: "art-collectibles" },
];
