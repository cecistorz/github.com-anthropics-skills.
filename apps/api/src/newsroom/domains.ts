/**
 * The beats of the automated newsroom. One story a day; the beat rotates so the edition covers
 * the whole high-luxury world over time, and the reporter may switch beat when the day's beat
 * has no genuinely new, verifiable news.
 */
export const DOMAINS = [
  { id: "watches", section: "haute-horlogerie", pt: "alta relojoaria", en: "haute horlogerie: manufactures, launches, auctions of important watches" },
  { id: "jewellery", section: "high-jewellery", pt: "alta joalheria", en: "high jewellery: maisons, collections, exceptional stones and their sales" },
  { id: "fashion", section: "haute-couture", pt: "desfiles e alta-costura", en: "fashion shows, haute couture and the creative direction of the great houses" },
  { id: "motorsport", section: "sport-season", pt: "Fórmula 1 e automobilismo", en: "Formula 1 and top-level motorsport, including its business and its circuits" },
  { id: "real-estate", section: "architecture-estates", pt: "empreendimentos imobiliários de alto padrão", en: "prime and super-prime real estate: developments, landmark sales, branded residences" },
  { id: "finance", section: "business-power", pt: "finanças e o negócio do luxo", en: "finance and the business of luxury: results, deals, markets, wealth management" },
  { id: "tennis", section: "sport-season", pt: "tênis e badminton", en: "professional tennis and badminton: the Grand Slams, the All England, the great tournaments and their institutions" },
  { id: "art", section: "art-collectibles", pt: "arte e leilões", en: "art market: major auctions, fairs, museum acquisitions and collections" },
  { id: "yachting", section: "yachting", pt: "iatismo e superiates", en: "yachting: shipyards, superyacht deliveries, regattas and boat shows" },
  { id: "polo", section: "sport-season", pt: "polo e esportes equestres", en: "polo and equestrian sport: the great tournaments, clubs and players" },
  { id: "automobiles", section: "automobiles", pt: "automóveis excepcionais", en: "exceptional automobiles: new hypercars, coachbuilding, concours and collector-car auctions" },
  { id: "hospitality", section: "travel", pt: "hotelaria e viagens de luxo", en: "luxury hospitality and travel: hotel openings, legendary trains, expeditions" },
  { id: "aviation", section: "private-aviation", pt: "aviação executiva", en: "private and business aviation: operators, airports, the industry and its clients" },
  { id: "gastronomy", section: "gastronomy", pt: "alta gastronomia e vinhos", en: "fine dining and great wines: guides, chefs, restaurants, en primeur, rare bottles" },
  { id: "crypto", section: "crypto-assets", pt: "criptomoedas e ativos digitais", en: "cryptocurrencies and digital assets: markets, regulation, institutional adoption, major funds and exchanges" },
  { id: "geopolitics", section: "geopolitics", pt: "geopolítica", en: "geopolitics seen through its effect on markets, trade, wealth and the luxury economy: summits, sanctions, tariffs, elections with market impact" },
  { id: "oil", section: "energy-mining", pt: "petróleo e energia", en: "oil, gas and energy: OPEC+ decisions, majors' results, prices, large projects and deals" },
  { id: "mining", section: "energy-mining", pt: "mineração, ouro e metais preciosos", en: "mining, gold and precious metals: producers, prices, discoveries, acquisitions, diamonds" },
  { id: "banking", section: "markets-finance", pt: "bancos, private banking e fintechs", en: "banks, private banking, wealth managers, lenders and fintechs: results, deals, licences, leadership changes" },
  { id: "markets", section: "markets-finance", pt: "bolsas e mercado de ações", en: "stock exchanges and equity markets: indices, IPOs, listings, large moves and what drives them" },
  { id: "deals", section: "business-power", pt: "grandes transações", en: "large transactions: mergers, acquisitions, record sales and investments involving luxury groups, family offices and the very wealthy" },
  { id: "golf", section: "sport-season", pt: "golfe", en: "golf: the majors, the great clubs and courses, the Ryder Cup" },
  { id: "combat", section: "combat-sports", pt: "lutas e artes marciais", en: "combat sports: world-title boxing, MMA and the UFC, muay thai, jiu-jitsu, judo and karate championships" },
  { id: "places", section: "exclusive-places", pt: "lugares exclusivos", en: "exclusive places: openings and anniversaries of the resorts, clubs, hotels and addresses frequented by high society" },
  { id: "jets", section: "private-aviation", pt: "jatos executivos e aviões", en: "business jets and aircraft: new models, orders, certifications, airshows" },
] as const;

export type Domain = (typeof DOMAINS)[number];
export type DomainId = Domain["id"];

/** Sections an automated story may be filed in (the opinion and interview desks are reserved for people). */
export const AUTOMATED_SECTIONS = [
  "society", "wealth-legacy", "business-power", "haute-couture", "haute-horlogerie", "high-jewellery",
  "art-collectibles", "architecture-estates", "private-aviation", "yachting", "automobiles", "gastronomy",
  "travel", "culture-heritage", "philanthropy", "sport-season", "markets-finance", "crypto-assets", "geopolitics", "energy-mining", "combat-sports", "exclusive-places",
] as const;

/** Deterministic rotation by calendar day (UTC day number of the edition date). */
export function domainFor(editionDate: string): Domain {
  const day = Math.floor(Date.parse(`${editionDate}T00:00:00Z`) / 86_400_000);
  return DOMAINS[((day % DOMAINS.length) + DOMAINS.length) % DOMAINS.length]!;
}

export function domainById(id: string): Domain | undefined {
  return DOMAINS.find((d) => d.id === id);
}
