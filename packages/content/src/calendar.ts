import type { CalendarEntry, Programme } from "./types.js";

const P = (pt: string, en = pt) => ({ pt, en });
const TIMING = P("Período habitual. Confirme as datas oficiais com os organizadores.", "Customary timing. Confirm official dates with the organisers.");

/**
 * The Society Calendar lists recurring institutions of the international season by the
 * month in which they are customarily held. It deliberately publishes no specific dates
 * until the newsroom has confirmed them with each organiser.
 */
export const societyCalendar: CalendarEntry[] = [
  { id: "couture-ss", month: 1, city: P("Paris"), name: P("Semana de Alta-Costura — Primavera-Verão", "Haute Couture Week — Spring-Summer"), domain: P("Alta-Costura", "Haute Couture"), note: TIMING },
  { id: "tefaf", month: 3, city: P("Maastricht"), name: P("TEFAF Maastricht"), domain: P("Arte & Antiguidades", "Art & Antiques"), note: TIMING },
  { id: "watches-wonders", month: 4, city: P("Genebra", "Geneva"), name: P("Watches and Wonders Geneva"), domain: P("Alta Relojoaria", "Haute Horlogerie"), note: TIMING },
  { id: "salone", month: 4, city: P("Milão", "Milan"), name: P("Salone del Mobile.Milano"), domain: P("Design"), note: TIMING },
  { id: "villa-deste", month: 5, city: P("Lago de Como", "Lake Como"), name: P("Concorso d’Eleganza Villa d’Este"), domain: P("Automóveis", "Automobiles"), note: TIMING },
  { id: "cannes", month: 5, city: P("Cannes"), name: P("Festival de Cannes"), domain: P("Cinema", "Film"), note: TIMING },
  { id: "art-basel", month: 6, city: P("Basileia", "Basel"), name: P("Art Basel"), domain: P("Arte", "Art"), note: TIMING },
  { id: "royal-ascot", month: 6, city: P("Ascot"), name: P("Royal Ascot"), domain: P("Turfe & Sociedade", "Racing & Society"), note: TIMING },
  { id: "couture-aw", month: 7, city: P("Paris"), name: P("Semana de Alta-Costura — Outono-Inverno", "Haute Couture Week — Autumn-Winter"), domain: P("Alta-Costura", "Haute Couture"), note: TIMING },
  { id: "pebble-beach", month: 8, city: P("Monterey"), name: P("Pebble Beach Concours d’Elegance"), domain: P("Automóveis", "Automobiles"), note: TIMING },
  { id: "venice-film", month: 9, city: P("Veneza", "Venice"), name: P("Mostra de Cinema de Veneza", "Venice Film Festival"), domain: P("Cinema", "Film"), note: TIMING },
  { id: "monaco-yacht", month: 9, city: P("Mônaco", "Monaco"), name: P("Monaco Yacht Show"), domain: P("Iatismo", "Yachting"), note: TIMING },
  { id: "frieze", month: 10, city: P("Londres", "London"), name: P("Frieze London & Frieze Masters"), domain: P("Arte", "Art"), note: TIMING },
  { id: "art-basel-paris", month: 10, city: P("Paris"), name: P("Art Basel Paris"), domain: P("Arte", "Art"), note: TIMING },
  { id: "geneva-auctions", month: 11, city: P("Genebra", "Geneva"), name: P("Leilões de relojoaria e joalheria de Genebra", "Geneva watch & jewellery auctions"), domain: P("Leilões", "Auctions"), note: TIMING },
  { id: "art-basel-miami", month: 12, city: P("Miami Beach"), name: P("Art Basel Miami Beach"), domain: P("Arte", "Art"), note: TIMING },
];

/** Editorial programmes. Status is stated plainly; nothing here is presented as live before it is. */
export const programmes: Programme[] = [
  { id: "morning-brief", name: "The Morning Brief", cadence: P("Diário — em preparação", "Daily — in preparation"),
    description: P("Um briefing matinal sobre negócios, cultura, mercados e os acontecimentos que importam ao mundo do luxo.", "A morning briefing on business, culture, markets and the events that matter to the world of luxury.") },
  { id: "society-calendar", name: "The Society Calendar", cadence: P("Permanente — disponível", "Ongoing — available"),
    description: P("A temporada internacional: leilões, feiras, semanas de moda e encontros, mês a mês.", "The international season: auctions, fairs, fashion weeks and gatherings, month by month.") },
  { id: "collectors-edit", name: "The Collector’s Edit", cadence: P("Mensal — em preparação", "Monthly — in preparation"),
    description: P("Curadoria de arte, relógios raros, joias e automóveis históricos, com ênfase em procedência.", "A curation of art, rare watches, jewellery and historic automobiles, with an emphasis on provenance.") },
  { id: "legacy-series", name: "The Legacy Series", cadence: P("Trimestral — em preparação", "Quarterly — in preparation"),
    description: P("Reportagens de fôlego sobre famílias empresárias, sucessão e filantropia.", "Long-form reporting on family enterprise, succession and philanthropy.") },
  { id: "exceptional-places", name: "Exceptional Places", cadence: P("Contínuo — em preparação", "Ongoing — in preparation"),
    description: P("Residências históricas, hotéis e destinos que merecem a viagem.", "Historic residences, hotels and destinations worth the journey.") },
  { id: "annual-edition", name: "The Annual Edition", cadence: P("Anual — em preparação", "Annual — in preparation"),
    description: P("Uma edição digital colecionável com as melhores reportagens e fotografias do ano.", "A collectible digital edition of the year’s finest reporting and photography.") },
];
