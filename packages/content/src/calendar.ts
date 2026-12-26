import type { CalendarEntry, CalendarKind, Programme } from "./types.js";

const P = (pt: string, en = pt) => ({ pt, en });
const TIMING = P("Período habitual. Confirme as datas oficiais com os organizadores.", "Customary timing. Confirm official dates with the organisers.");
const MOVABLE = P("Data móvel, ligada ao calendário da Páscoa: fevereiro ou março.", "Movable date, tied to the Easter calendar: February or March.");
const BIENNIAL = (pt: string, en: string) => P(`A cada dois anos (${pt}). Confirme a edição e as datas com os organizadores.`, `Every two years (${en}). Confirm the edition and dates with the organisers.`);
const SPAN = (pt: string, en: string) => P(`${pt} Confirme as datas oficiais com os organizadores.`, `${en} Confirm official dates with the organisers.`);
const FIXED = (pt: string, en: string) => P(`Data fixa: ${pt}.`, `Fixed date: ${en}.`);

/** The section label shown with each entry, derived from its kind so the calendar stays consistent. */
export const calendarKinds: Record<CalendarKind, { pt: string; en: string }> = {
  art: P("Arte", "Art"),
  auctions: P("Leilões", "Auctions"),
  fashion: P("Moda", "Fashion"),
  watches: P("Alta Relojoaria", "Haute Horlogerie"),
  cars: P("Automóveis", "Automobiles"),
  yachting: P("Iatismo", "Yachting"),
  racing: P("Turfe", "Racing"),
  polo: P("Polo"),
  sport: P("Esporte", "Sport"),
  film: P("Cinema", "Film"),
  music: P("Ópera & Música", "Opera & Music"),
  society: P("Sociedade", "Society"),
  gastronomy: P("Vinho & Mesa", "Wine & Table"),
  design: P("Design"),
  power: P("Poder & Economia", "Power & Economy"),
};

type Opts = { note?: { pt: string; en: string }; story?: string };
const E = (
  id: string, month: number, kind: CalendarKind, name: { pt: string; en: string },
  city: { pt: string; en: string }, country: { pt: string; en: string }, about: { pt: string; en: string }, opts: Opts = {},
): CalendarEntry => ({ id, month, kind, name, city, country, domain: calendarKinds[kind], about, note: opts.note ?? TIMING, ...(opts.story ? { story: opts.story } : {}) });

const FR = P("França", "France"), UK = P("Reino Unido", "United Kingdom"), US = P("Estados Unidos", "United States"), IT = P("Itália", "Italy");
const CH = P("Suíça", "Switzerland"), AT = P("Áustria", "Austria"), MC = P("Mônaco", "Monaco"), BR = P("Brasil", "Brazil"), DE = P("Alemanha", "Germany");
const AU = P("Austrália", "Australia"), AE = P("Emirados Árabes Unidos", "United Arab Emirates"), HK = P("Hong Kong"), NL = P("Países Baixos", "Netherlands");

/**
 * The Society Calendar lists recurring institutions of the international season by the month in
 * which they are customarily held (or open). It deliberately publishes no specific dates until the
 * newsroom has confirmed them with each organiser; events with a fixed date say so, and movable or
 * biennial ones carry a note.
 */
const entries: CalendarEntry[] = [
  // January
  E("couture-ss", 1, "fashion", P("Semana de Alta-Costura — Primavera-Verão", "Haute Couture Week — Spring-Summer"), P("Paris"), FR,
    P("As maisons apresentam as coleções feitas sob medida, num calendário controlado pela federação francesa da alta-costura.", "The maisons show their made-to-measure collections, on a calendar governed by the French haute couture federation."), { story: "what-haute-couture-really-means" }),
  E("pitti-uomo", 1, "fashion", P("Pitti Uomo"), P("Florença", "Florence"), IT,
    P("A principal feira internacional de moda masculina, na Fortezza da Basso.", "The leading international menswear fair, at the Fortezza da Basso."),
    { note: SPAN("Realizada em janeiro e de novo em junho.", "Held in January and again in June.") }),
  E("rallye-monte-carlo", 1, "cars", P("Rali de Monte-Carlo", "Monte-Carlo Rally"), P("Mônaco e Alpes franceses", "Monaco and the French Alps"), MC,
    P("Criado em 1911, é o rali mais célebre do mundo e costuma abrir a temporada do Mundial de Rali.", "Created in 1911, it is the world's most famous rally and usually opens the World Rally Championship season."), { story: "monte-carlo-the-rock-that-bet-on-luck" }),
  E("australian-open", 1, "sport", P("Australian Open"), P("Melbourne"), AU,
    P("O primeiro Grand Slam do ano no tênis, no verão australiano.", "Tennis's first Grand Slam of the year, in the Australian summer.")),
  E("snow-polo", 1, "polo", P("Snow Polo World Cup St. Moritz"), P("St. Moritz"), CH,
    P("Polo disputado sobre o lago congelado, com cavalos ferrados para o gelo, desde a década de 1980.", "Polo played on the frozen lake, with horses shod for the ice, since the 1980s."), { story: "st-moritz-the-wager-that-invented-winter" }),
  E("hahnenkamm", 1, "sport", P("Corridas do Hahnenkamm", "Hahnenkamm Races"), P("Kitzbühel"), AT,
    P("A descida mais temida do esqui alpino, na pista Streif, e um dos fins de semana mais concorridos dos Alpes.", "Alpine skiing's most feared downhill, on the Streif, and one of the most sought-after weekends in the Alps.")),
  E("davos", 1, "power", P("Fórum Econômico Mundial", "World Economic Forum"), P("Davos"), CH,
    P("Chefes de Estado, presidentes de empresas e investidores reunidos durante uma semana nas montanhas.", "Heads of state, chief executives and investors gathered for a week in the mountains.")),
  E("golden-globes", 1, "film", P("Globo de Ouro", "Golden Globes"), P("Los Angeles"), US,
    P("Abre a temporada de prêmios do cinema e da televisão americanos.", "It opens the awards season for American film and television.")),

  // February
  E("white-turf", 2, "racing", P("White Turf"), P("St. Moritz"), CH,
    P("Corridas de cavalos sobre o lago congelado, aos domingos de fevereiro, uma tradição que remonta ao início do século XX.", "Horse racing on the frozen lake on February Sundays, a tradition dating back to the early twentieth century."), { story: "st-moritz-the-wager-that-invented-winter" }),
  E("vienna-opera-ball", 2, "society", P("Baile da Ópera de Viena", "Vienna Opera Ball"), P("Viena", "Vienna"), AT,
    P("Na Ópera Estatal, debutantes de branco abrem o baile mais célebre da temporada vienense.", "At the State Opera, debutantes in white open the most celebrated ball of the Viennese season."),
    { note: P("Na quinta-feira anterior à Quarta-Feira de Cinzas: fevereiro ou março.", "On the Thursday before Ash Wednesday: February or March.") }),
  E("venice-carnival", 2, "society", P("Carnaval de Veneza", "Venice Carnival"), P("Veneza", "Venice"), IT,
    P("Máscaras, bailes em palácios e festas privadas nos dias que antecedem a Quaresma.", "Masks, balls in palazzi and private parties in the days before Lent."), { note: MOVABLE }),
  E("rio-carnival", 2, "society", P("Carnaval do Rio de Janeiro", "Rio de Janeiro Carnival"), P("Rio de Janeiro"), BR,
    P("Os desfiles das escolas de samba no Sambódromo e os camarotes mais disputados do país.", "The samba schools' parades at the Sambódromo and the most sought-after boxes in the country."), { note: MOVABLE }),
  E("rio-open", 2, "sport", P("Rio Open"), P("Rio de Janeiro"), BR,
    P("O maior torneio de tênis da América do Sul, nas quadras de saibro do Jockey Club Brasileiro.", "South America's biggest tennis tournament, on the clay courts of the Jockey Club Brasileiro.")),
  E("berlinale", 2, "film", P("Berlinale"), P("Berlim", "Berlin"), DE,
    P("O Festival Internacional de Cinema de Berlim, um dos três grandes festivais da Europa.", "The Berlin International Film Festival, one of Europe's three great festivals.")),
  E("bafta", 2, "film", P("Prêmios BAFTA", "BAFTA Awards"), P("Londres", "London"), UK,
    P("Os prêmios da academia britânica de cinema e televisão.", "The awards of the British film and television academy.")),
  E("frieze-la", 2, "art", P("Frieze Los Angeles"), P("Los Angeles"), US,
    P("A feira de arte contemporânea da Frieze na costa oeste americana.", "Frieze's contemporary art fair on the American west coast.")),
  E("fashion-weeks-aw", 2, "fashion", P("Semanas de moda — Outono-Inverno", "Fashion weeks — Autumn-Winter"), P("Nova York, Londres, Milão e Paris", "New York, London, Milan and Paris"), P("Vários países", "Several countries"),
    P("As coleções de prêt-à-porter para o inverno seguinte, em sequência pelas quatro capitais da moda.", "Ready-to-wear collections for the following winter, in sequence through the four fashion capitals."),
    { note: SPAN("De fevereiro ao início de março; Paris costuma fechar a temporada.", "From February to early March; Paris usually closes the season.") }),

  // March
  E("tefaf", 3, "art", P("TEFAF Maastricht"), P("Maastricht"), NL,
    P("A feira mais prestigiada de arte antiga e antiguidades, de pinturas de mestres a joias históricas.", "The most prestigious fair for old masters and antiques, from paintings to historic jewels."), { story: "provenance-the-quiet-currency-of-the-auction-room" }),
  E("oscars", 3, "film", P("Oscar", "The Oscars"), P("Los Angeles"), US,
    P("A cerimônia da Academia de Artes e Ciências Cinematográficas, e as festas que vêm depois dela.", "The Academy of Motion Picture Arts and Sciences ceremony, and the parties that follow it.")),
  E("art-basel-hk", 3, "art", P("Art Basel Hong Kong"), P("Hong Kong"), HK,
    P("A edição asiática da Art Basel, termômetro do mercado de arte na Ásia.", "Art Basel's Asian edition, a barometer of the art market in Asia.")),
  E("cheltenham", 3, "racing", P("Cheltenham Festival"), P("Cheltenham"), UK,
    P("Quatro dias de corridas de obstáculos que culminam na Gold Cup.", "Four days of jump racing culminating in the Gold Cup.")),
  E("dubai-world-cup", 3, "racing", P("Dubai World Cup"), P("Dubai"), AE,
    P("Uma das corridas de cavalos mais ricas do mundo, no hipódromo de Meydan.", "One of the richest horse races in the world, at Meydan racecourse."),
    { note: SPAN("Fim de março ou início de abril.", "Late March or early April.") }),
  E("indian-wells", 3, "sport", P("Indian Wells"), P("Indian Wells, Califórnia", "Indian Wells, California"), US,
    P("O torneio de tênis no deserto californiano, chamado informalmente de quinto Grand Slam.", "The tennis tournament in the Californian desert, informally called the fifth Grand Slam.")),
  E("bal-de-la-rose", 3, "society", P("Bal de la Rose"), P("Monte-Carlo"), MC,
    P("O baile beneficente da família principesca, com decoração temática a cada ano.", "The princely family's charity ball, with a new theme each year."),
    { note: SPAN("Março ou abril.", "March or April."), story: "monte-carlo-the-rock-that-bet-on-luck" }),

  // April
  E("watches-wonders", 4, "watches", P("Watches and Wonders Geneva"), P("Genebra", "Geneva"), CH,
    P("A grande feira de alta relojoaria, onde as manufaturas apresentam as novidades do ano.", "The great haute horlogerie fair, where the manufactures present the year's novelties."), { story: "the-graves-supercomplication" }),
  E("salone", 4, "design", P("Salone del Mobile.Milano"), P("Milão", "Milan"), IT,
    P("A semana mais importante do design de móveis, com a cidade inteira transformada em vitrine.", "The most important week in furniture design, with the whole city turned into a showcase.")),
  E("masters", 4, "sport", P("The Masters"), P("Augusta, Geórgia", "Augusta, Georgia"), US,
    P("O torneio de golfe do paletó verde, no Augusta National.", "The golf tournament of the green jacket, at Augusta National."), { story: "golf-from-st-andrews-to-the-green-jacket" }),
  E("monte-carlo-masters", 4, "sport", P("Monte-Carlo Masters"), P("Monte-Carlo Country Club"), P("França, junto a Mônaco", "France, beside Monaco"),
    P("O torneio de tênis no saibro com vista para o Mediterrâneo.", "The clay-court tennis tournament overlooking the Mediterranean.")),
  E("sp-arte", 4, "art", P("SP-Arte"), P("São Paulo"), BR,
    P("O maior festival de arte e design da América Latina, no pavilhão da Bienal, no Ibirapuera.", "Latin America's largest art and design fair, at the Bienal pavilion in Ibirapuera Park.")),
  E("venice-biennale", 4, "art", P("Bienal de Veneza — Arte", "Venice Biennale — Art"), P("Veneza", "Venice"), IT,
    P("A mais antiga bienal de arte do mundo, com pavilhões nacionais nos Giardini e no Arsenale.", "The world's oldest art biennial, with national pavilions in the Giardini and the Arsenale."),
    { note: BIENNIAL("anos pares, nas edições recentes; abre entre abril e maio e segue até novembro", "even years, in recent editions; opens between April and May and runs until November") }),
  E("en-primeur", 4, "gastronomy", P("Semana dos Primeurs de Bordeaux", "Bordeaux en primeur week"), P("Bordeaux"), FR,
    P("Críticos e negociantes provam a safra anterior ainda em barrica, antes das vendas antecipadas.", "Critics and merchants taste the previous vintage from the barrel, ahead of the futures sales."), { story: "the-rothschilds-and-the-five-arrows" }),

  // May
  E("villa-deste", 5, "cars", P("Concorso d’Eleganza Villa d’Este"), P("Lago de Como", "Lake Como"), IT,
    P("Um dos concursos de elegância mais antigos do mundo, criado em 1929, nos jardins do hotel à beira do lago.", "One of the world's oldest concours d'elegance, created in 1929, in the gardens of the lakeside hotel."), { story: "the-concours-and-the-art-of-the-original" }),
  E("cannes", 5, "film", P("Festival de Cannes", "Cannes Film Festival"), P("Cannes"), FR,
    P("A Palma de Ouro, a escadaria do Palais e as noites da Croisette.", "The Palme d'Or, the Palais steps and the nights on the Croisette.")),
  E("met-gala", 5, "society", P("Met Gala"), P("Nova York", "New York"), US,
    P("O baile beneficente do Costume Institute do Metropolitan Museum of Art, na primeira segunda-feira de maio.", "The Metropolitan Museum of Art's Costume Institute benefit, on the first Monday in May."), { story: "capote-the-black-and-white-ball" }),
  E("ny-spring-sales", 5, "auctions", P("Leilões de primavera de Nova York", "New York spring auctions"), P("Nova York", "New York"), US,
    P("As grandes vendas de arte moderna e contemporânea das principais casas de leilão.", "The major houses' great sales of modern and contemporary art."), { story: "salvator-mundi-450-million-dollars" }),
  E("kentucky-derby", 5, "racing", P("Kentucky Derby"), P("Louisville, Kentucky"), US,
    P("A corrida das rosas e dos chapéus, no primeiro sábado de maio, em Churchill Downs.", "The race of roses and hats, on the first Saturday in May, at Churchill Downs.")),
  E("chelsea-flower", 5, "society", P("Chelsea Flower Show"), P("Londres", "London"), UK,
    P("A exposição de jardins da Royal Horticultural Society, um dos marcos da temporada londrina.", "The Royal Horticultural Society's garden show, one of the landmarks of the London season."), { story: "the-season-and-the-last-presentations" }),
  E("frieze-ny", 5, "art", P("Frieze New York"), P("Nova York", "New York"), US,
    P("A feira de arte contemporânea da Frieze em Manhattan.", "Frieze's contemporary art fair in Manhattan.")),
  E("monaco-gp", 5, "cars", P("Grande Prêmio de Mônaco", "Monaco Grand Prix"), P("Monte-Carlo"), MC,
    P("A corrida de Fórmula 1 entre os muros, os guard-rails e os iates do porto.", "The Formula 1 race between walls, barriers and the yachts in the harbour."),
    { note: SPAN("Fim de maio ou início de junho, conforme o calendário da temporada.", "Late May or early June, depending on the season's calendar."), story: "monte-carlo-the-rock-that-bet-on-luck" }),
  E("glyndebourne", 5, "music", P("Festival de Glyndebourne", "Glyndebourne Festival"), P("East Sussex"), UK,
    P("Ópera numa casa de campo inglesa, com piquenique em traje de gala no longo intervalo.", "Opera at an English country house, with a picnic in evening dress during the long interval."),
    { note: SPAN("Temporada de maio a agosto.", "Season from May to August.") }),

  // June
  E("art-basel", 6, "art", P("Art Basel"), P("Basileia", "Basel"), CH,
    P("A feira de arte moderna e contemporânea mais importante do mundo.", "The most important modern and contemporary art fair in the world.")),
  E("royal-ascot", 6, "racing", P("Royal Ascot"), P("Ascot"), UK,
    P("Cinco dias de corridas, com a procissão real em carruagens e o rigor dos chapéus no Royal Enclosure.", "Five days of racing, with the royal carriage procession and strict millinery in the Royal Enclosure.")),
  E("le-mans", 6, "cars", P("24 Horas de Le Mans", "24 Hours of Le Mans"), P("Le Mans"), FR,
    P("A corrida de resistência mais famosa do mundo, disputada desde 1923.", "The world's most famous endurance race, run since 1923."), { story: "the-uhlenhaut-coupe-the-135-million-euro-car" }),
  E("roland-garros", 6, "sport", P("Roland-Garros"), P("Paris"), FR,
    P("O Grand Slam do saibro.", "The clay-court Grand Slam."), { note: SPAN("De fim de maio a início de junho.", "From late May to early June.") }),
  E("mille-miglia", 6, "cars", P("Mille Miglia"), P("Brescia"), IT,
    P("A prova de regularidade para carros clássicos que refaz o percurso da lendária corrida de mil milhas.", "The regularity rally for classic cars that retraces the route of the legendary thousand-mile race."),
    { note: SPAN("Em junho, nas edições recentes.", "In June, in recent editions."), story: "the-uhlenhaut-coupe-the-135-million-euro-car" }),
  E("epsom-derby", 6, "racing", P("Derby de Epsom", "Epsom Derby"), P("Epsom"), UK,
    P("A corrida clássica disputada desde 1780 que deu nome a todos os derbies do mundo.", "The classic race run since 1780 that gave its name to every derby in the world.")),

  // July
  E("couture-aw", 7, "fashion", P("Semana de Alta-Costura — Outono-Inverno", "Haute Couture Week — Autumn-Winter"), P("Paris"), FR,
    P("A segunda temporada anual da alta-costura, com as coleções de inverno feitas sob medida.", "Haute couture's second season of the year, with the made-to-measure winter collections."), { story: "dior-1947-the-new-look" }),
  E("wimbledon", 7, "sport", P("Wimbledon"), P("Londres", "London"), UK,
    P("O torneio mais antigo do tênis, de roupa branca obrigatória e morangos com creme.", "Tennis's oldest tournament, with compulsory white and strawberries and cream."),
    { note: SPAN("Do fim de junho a meados de julho.", "From late June to mid-July."), story: "wimbledon-1877-the-tournament-of-a-croquet-club" }),
  E("henley", 7, "sport", P("Henley Royal Regatta"), P("Henley-on-Thames"), UK,
    P("A regata de remo criada em 1839, ponto alto da temporada social inglesa.", "The rowing regatta founded in 1839, a high point of the English social season."),
    { note: SPAN("Entre o fim de junho e o início de julho.", "Between late June and early July."), story: "the-season-and-the-last-presentations" }),
  E("goodwood-fos", 7, "cars", P("Goodwood Festival of Speed"), P("Chichester"), UK,
    P("Carros históricos e de corrida sobem a rampa da propriedade do duque de Richmond.", "Historic and racing cars climb the hill on the Duke of Richmond's estate.")),
  E("gold-cup-cowdray", 7, "polo", P("Gold Cup — British Open Polo"), P("Cowdray Park, Midhurst"), UK,
    P("O principal torneio de polo da Inglaterra.", "England's leading polo tournament."), { story: "polo-the-game-of-kings" }),
  E("the-open", 7, "sport", P("The Open"), P("Campos britânicos, em rodízio", "British links, in rotation"), UK,
    P("O mais antigo dos grandes torneios de golfe, disputado desde 1860.", "The oldest of golf's major championships, played since 1860."), { story: "golf-from-st-andrews-to-the-green-jacket" }),
  E("salzburg", 7, "music", P("Festival de Salzburgo", "Salzburg Festival"), P("Salzburgo", "Salzburg"), AT,
    P("Ópera, teatro e concertos na cidade de Mozart.", "Opera, theatre and concerts in Mozart's city."), { note: SPAN("Do fim de julho ao fim de agosto.", "From late July to late August.") }),
  E("bayreuth", 7, "music", P("Festival de Bayreuth", "Bayreuth Festival"), P("Bayreuth"), DE,
    P("As óperas de Wagner no teatro que o próprio compositor mandou construir.", "Wagner's operas in the theatre the composer himself had built."), { note: SPAN("Do fim de julho ao fim de agosto.", "From late July to late August.") }),
  E("campos-do-jordao", 7, "music", P("Festival de Inverno de Campos do Jordão", "Campos do Jordão Winter Festival"), P("Campos do Jordão"), BR,
    P("O maior festival de música clássica da América Latina, na serra paulista.", "Latin America's largest classical music festival, in the mountains of São Paulo state.")),
  E("tour-de-france", 7, "sport", P("Tour de France"), P("França, com chegada em Paris", "France, finishing in Paris"), FR,
    P("Três semanas de ciclismo pelas estradas francesas.", "Three weeks of cycling across the roads of France.")),
  E("red-cross-gala", 7, "society", P("Gala da Cruz Vermelha de Mônaco", "Monaco Red Cross Gala"), P("Monte-Carlo"), MC,
    P("O grande baile beneficente de verão do principado.", "The principality's great summer charity ball."), { note: SPAN("Julho ou agosto.", "July or August.") }),

  // August
  E("pebble-beach", 8, "cars", P("Pebble Beach Concours d’Elegance"), P("Monterey, Califórnia", "Monterey, California"), US,
    P("O ponto alto da Monterey Car Week e o concurso de elegância mais prestigiado dos Estados Unidos.", "The climax of Monterey Car Week and the most prestigious concours d'elegance in the United States."), { story: "the-concours-and-the-art-of-the-original" }),
  E("cowes-week", 8, "yachting", P("Cowes Week"), P("Ilha de Wight", "Isle of Wight"), UK,
    P("Uma das regatas mais antigas e concorridas do mundo, disputada desde o início do século XIX.", "One of the oldest and busiest regattas in the world, sailed since the early nineteenth century."), { story: "the-oldest-trophy-in-international-sport" }),
  E("edinburgh", 8, "music", P("Festivais de Edimburgo", "Edinburgh festivals"), P("Edimburgo", "Edinburgh"), UK,
    P("O Festival Internacional e o Fringe transformam a cidade no maior palco de artes do mundo.", "The International Festival and the Fringe turn the city into the world's largest arts stage.")),
  E("deauville", 8, "racing", P("Temporada de agosto em Deauville", "Deauville's August season"), P("Deauville"), FR,
    P("Corridas de cavalos, polo e os leilões de potros que atraem criadores do mundo inteiro à costa normanda.", "Horse racing, polo and yearling sales that draw breeders from around the world to the Normandy coast.")),

  // September
  E("venice-film", 9, "film", P("Mostra de Cinema de Veneza", "Venice Film Festival"), P("Veneza", "Venice"), IT,
    P("O festival de cinema mais antigo do mundo, criado em 1932, no Lido.", "The world's oldest film festival, founded in 1932, on the Lido."),
    { note: SPAN("Do fim de agosto ao início de setembro.", "From late August to early September.") }),
  E("monaco-yacht", 9, "yachting", P("Monaco Yacht Show"), P("Monte-Carlo"), MC,
    P("A grande exposição de superiates, atracados no Port Hercule.", "The great superyacht show, moored in Port Hercule."), { story: "riva-aquarama-mahogany-on-the-water" }),
  E("us-open", 9, "sport", P("US Open"), P("Nova York", "New York"), US,
    P("O último Grand Slam do ano, em Flushing Meadows.", "The last Grand Slam of the year, at Flushing Meadows."), { note: SPAN("Do fim de agosto ao início de setembro.", "From late August to early September.") }),
  E("fashion-weeks-ss", 9, "fashion", P("Semanas de moda — Primavera-Verão", "Fashion weeks — Spring-Summer"), P("Nova York, Londres, Milão e Paris", "New York, London, Milan and Paris"), P("Vários países", "Several countries"),
    P("As coleções de prêt-à-porter para o verão seguinte, em sequência pelas quatro capitais da moda.", "Ready-to-wear collections for the following summer, in sequence through the four fashion capitals."),
    { note: SPAN("De setembro ao início de outubro; Paris costuma fechar a temporada.", "From September to early October; Paris usually closes the season.") }),
  E("cannes-yachting", 9, "yachting", P("Cannes Yachting Festival"), P("Cannes"), FR,
    P("Uma das maiores exposições náuticas da Europa, no Vieux Port.", "One of Europe's largest boat shows, in the Vieux Port."), { story: "riva-aquarama-mahogany-on-the-water" }),
  E("goodwood-revival", 9, "cars", P("Goodwood Revival"), P("Chichester"), UK,
    P("Corridas de carros clássicos em que o público se veste como nas décadas de 1940 a 1960.", "Classic car racing where the crowd dresses as in the 1940s to 1960s.")),
  E("maxi-rolex", 9, "yachting", P("Maxi Yacht Rolex Cup"), P("Porto Cervo, Sardenha", "Porto Cervo, Sardinia"), IT,
    P("Regatas dos maiores veleiros de competição, na Costa Esmeralda.", "Racing for the largest competition sailing yachts, on the Costa Smeralda.")),
  E("voiles-st-tropez", 9, "yachting", P("Les Voiles de Saint-Tropez"), P("Saint-Tropez"), FR,
    P("Veleiros clássicos e modernos disputam regatas diante do porto.", "Classic and modern yachts race in front of the harbour."), { note: SPAN("Do fim de setembro ao início de outubro.", "From late September to early October.") }),
  E("bienal-sp", 9, "art", P("Bienal de São Paulo"), P("São Paulo"), BR,
    P("Uma das bienais de arte mais antigas do mundo, criada em 1951, no pavilhão do Ibirapuera.", "One of the world's oldest art biennials, founded in 1951, at the Ibirapuera pavilion."),
    { note: BIENNIAL("anos ímpares, nas edições recentes; de setembro a dezembro", "odd years, in recent editions; from September to December") }),
  E("ryder-cup", 9, "sport", P("Ryder Cup"), P("Europa e Estados Unidos, alternadamente", "Europe and the United States, alternately"), P("Vários países", "Several countries"),
    P("Golfe por equipes entre a Europa e os Estados Unidos.", "Team golf between Europe and the United States."), { note: BIENNIAL("anos ímpares", "odd years") }),

  // October
  E("frieze", 10, "art", P("Frieze London & Frieze Masters"), P("Londres", "London"), UK,
    P("Arte contemporânea e, na Frieze Masters, obras de vários milênios, no Regent's Park.", "Contemporary art and, at Frieze Masters, works spanning millennia, in Regent's Park.")),
  E("art-basel-paris", 10, "art", P("Art Basel Paris"), P("Paris"), FR,
    P("A edição parisiense da Art Basel, no Grand Palais.", "Art Basel's Paris edition, at the Grand Palais.")),
  E("arc", 10, "racing", P("Prix de l’Arc de Triomphe"), P("Paris"), FR,
    P("A corrida de cavalos mais prestigiada da Europa, no primeiro domingo de outubro, em Longchamp.", "Europe's most prestigious horse race, on the first Sunday of October, at Longchamp.")),
  E("alba-truffle", 10, "gastronomy", P("Feira Internacional da Trufa Branca de Alba", "Alba International White Truffle Fair"), P("Alba, Piemonte", "Alba, Piedmont"), IT,
    P("A temporada da trufa branca do Piemonte, com mercados, jantares e leilões beneficentes.", "The Piedmont white truffle season, with markets, dinners and charity auctions."),
    { note: SPAN("De outubro a dezembro.", "From October to December.") }),
  E("middle-sea", 10, "yachting", P("Rolex Middle Sea Race"), P("Valletta"), P("Malta"),
    P("Regata oceânica de cerca de 600 milhas em volta da Sicília.", "An offshore race of some 600 miles around Sicily.")),
  E("paris-motor-show", 10, "cars", P("Salão do Automóvel de Paris", "Paris Motor Show"), P("Paris"), FR,
    P("Um dos salões de automóveis mais antigos do mundo.", "One of the oldest motor shows in the world."), { note: BIENNIAL("anos pares", "even years") }),

  // November
  E("geneva-auctions", 11, "auctions", P("Leilões de relojoaria e joalheria de Genebra", "Geneva watch & jewellery auctions"), P("Genebra", "Geneva"), CH,
    P("As vendas de relógios raros e grandes joias que costumam estabelecer recordes mundiais.", "The sales of rare watches and great jewels that often set world records."),
    { note: SPAN("Em novembro e de novo em maio.", "In November and again in May."), story: "the-graves-supercomplication" }),
  E("ny-autumn-sales", 11, "auctions", P("Leilões de outono de Nova York", "New York autumn auctions"), P("Nova York", "New York"), US,
    P("A segunda grande temporada anual de vendas de arte moderna e contemporânea.", "The second great annual season of modern and contemporary art sales."), { story: "salvator-mundi-450-million-dollars" }),
  E("hospices-beaune", 11, "gastronomy", P("Leilão dos Hospices de Beaune", "Hospices de Beaune wine auction"), P("Beaune, Borgonha", "Beaune, Burgundy"), FR,
    P("O leilão beneficente de vinhos mais famoso do mundo, no terceiro domingo de novembro.", "The world's most famous charity wine auction, on the third Sunday of November.")),
  E("melbourne-cup", 11, "racing", P("Melbourne Cup"), P("Melbourne"), AU,
    P("A corrida que para a Austrália, na primeira terça-feira de novembro.", "The race that stops Australia, on the first Tuesday in November.")),
  E("sao-paulo-gp", 11, "cars", P("Grande Prêmio de São Paulo", "São Paulo Grand Prix"), P("São Paulo"), BR,
    P("A etapa brasileira da Fórmula 1, no autódromo de Interlagos.", "The Brazilian round of Formula 1, at the Interlagos circuit."),
    { note: SPAN("Novembro, nas temporadas recentes; confirme no calendário oficial da Fórmula 1.", "November, in recent seasons; check the official Formula 1 calendar.") }),

  // December
  E("art-basel-miami", 12, "art", P("Art Basel Miami Beach"), P("Miami Beach"), US,
    P("A edição americana da Art Basel e a semana de festas que toma conta de Miami Beach.", "Art Basel's American edition and the week of parties that takes over Miami Beach.")),
  E("nobel", 12, "society", P("Cerimônias do Prêmio Nobel", "Nobel Prize ceremonies"), P("Estocolmo e Oslo", "Stockholm and Oslo"), P("Suécia e Noruega", "Sweden and Norway"),
    P("No aniversário da morte de Alfred Nobel, os prêmios são entregues em Estocolmo, seguidos de banquete; o da paz, em Oslo.", "On the anniversary of Alfred Nobel's death the prizes are presented in Stockholm, followed by a banquet; the peace prize in Oslo."),
    { note: FIXED("10 de dezembro", "10 December"), story: "nobel-the-will-that-shocked-a-family" }),
  E("scala-opening", 12, "music", P("Abertura da temporada do Teatro alla Scala", "Teatro alla Scala season opening"), P("Milão", "Milan"), IT,
    P("No dia de Santo Ambrósio, padroeiro de Milão, a estreia da temporada lírica é o grande acontecimento social da cidade.", "On the feast of Saint Ambrose, Milan's patron saint, the opening of the opera season is the city's great social event."),
    { note: FIXED("7 de dezembro", "7 December") }),
  E("abu-dhabi-gp", 12, "cars", P("Grande Prêmio de Abu Dhabi", "Abu Dhabi Grand Prix"), P("Abu Dhabi"), AE,
    P("A etapa final da temporada de Fórmula 1, no circuito de Yas Marina, do entardecer à noite.", "The final round of the Formula 1 season, at Yas Marina, from dusk into night."),
    { note: SPAN("Fim de novembro ou início de dezembro.", "Late November or early December.") }),
  E("hk-races", 12, "racing", P("Hong Kong International Races"), P("Sha Tin"), HK,
    P("O dia de corridas internacionais mais rico da Ásia.", "Asia's richest day of international racing.")),
  E("sydney-hobart", 12, "yachting", P("Regata Sydney–Hobart", "Sydney to Hobart Yacht Race"), P("Sydney"), AU,
    P("A regata oceânica que larga da baía de Sydney rumo à Tasmânia.", "The offshore race that starts in Sydney Harbour and heads for Tasmania."),
    { note: FIXED("largada em 26 de dezembro", "start on 26 December") }),
  E("alps-season", 12, "society", P("Abertura da temporada de inverno nos Alpes", "Opening of the Alpine winter season"), P("St. Moritz, Gstaad e Courchevel", "St. Moritz, Gstaad and Courchevel"), P("Suíça e França", "Switzerland and France"),
    P("Hotéis e chalés das estações mais exclusivas reabrem para o Natal e o Ano-Novo.", "Hotels and chalets in the most exclusive resorts reopen for Christmas and New Year."), { story: "st-moritz-the-wager-that-invented-winter" }),
];

/**
 * Next editions with announced dates, each with its source (checked 2026-12-07). Events not listed here
 * had no announced 2027 dates from the organiser when checked; they keep the customary month only.
 */
const NEXT: Record<string, NonNullable<CalendarEntry["next"]>> = {
  "art-basel": {
    "start": "2027-06-17",
    "end": "2027-06-20",
    "source": "https://www.artbasel.com/basel",
    "sourceName": "Art Basel",
    "checked": "2026-12-07"
  },
  "art-basel-hk": {
    "start": "2027-03-25",
    "end": "2027-03-27",
    "source": "https://www.artbasel.com/hong-kong",
    "sourceName": "Art Basel",
    "checked": "2026-12-07"
  },
  "tefaf": {
    "start": "2027-03-13",
    "end": "2027-03-18",
    "source": "https://www.tefaf.com/about/press/tefaf-and-maastricht-extend-partnership",
    "sourceName": "TEFAF",
    "checked": "2026-12-07"
  },
  "frieze-la": {
    "start": "2027-02-25",
    "end": "2027-02-28",
    "source": "https://www.frieze.com/article/galleries-you-can-see-frieze-los-angeles-2027",
    "sourceName": "Frieze",
    "checked": "2026-12-07"
  },
  "frieze-ny": {
    "start": "2027-05-12",
    "end": "2027-05-16",
    "source": "https://www.frieze.com/article/applications-frieze-new-york-2027-now-open",
    "sourceName": "Frieze",
    "checked": "2026-12-07"
  },
  "watches-wonders": {
    "start": "2027-04-05",
    "end": "2027-04-11",
    "source": "https://www.watchesandwonders.com/content/dam/waw/en/media-center/mc-geneva-2027/2026-06-23/pdf/WWG27_Press-Announcement_23.06.26_EN_Final.pdf",
    "sourceName": "Watches and Wonders",
    "checked": "2026-12-07"
  },
  "salone": {
    "start": "2027-04-13",
    "end": "2027-04-18",
    "source": "https://www.salonemilano.it/en/exhibitions",
    "sourceName": "Salone del Mobile.Milano",
    "checked": "2026-12-07"
  },
  "bienal-sp": {
    "start": "2027-09",
    "end": "2028-01",
    "source": "https://bienal.org.br/en/exposition/37-bienal-sp-en/",
    "sourceName": "Fundação Bienal de São Paulo",
    "checked": "2026-12-07"
  },
  "couture-ss": {
    "start": "2027-01-25",
    "end": "2027-01-28",
    "source": "https://www.fhcm.paris/en/next-dates",
    "sourceName": "Fédération de la Haute Couture et de la Mode",
    "checked": "2026-12-07"
  },
  "couture-aw": {
    "start": "2027-07-05",
    "end": "2027-07-08",
    "source": "https://www.fhcm.paris/en/next-dates",
    "sourceName": "Fédération de la Haute Couture et de la Mode",
    "checked": "2026-12-07"
  },
  "pitti-uomo": {
    "start": "2027-01-12",
    "end": "2027-01-15",
    "source": "https://uomo.pittimmagine.com/",
    "sourceName": "Pitti Immagine",
    "checked": "2026-12-07"
  },
  "golden-globes": {
    "start": "2027-01-10",
    "source": "https://www.paramountpressexpress.com/cbs-entertainment/shows/84th-annual-golden-globes/",
    "sourceName": "CBS",
    "checked": "2026-12-07"
  },
  "berlinale": {
    "start": "2027-02-10",
    "end": "2027-02-21",
    "source": "https://www.berlinale.de/en/2027/news-press-releases/278428.html",
    "sourceName": "Berlinale",
    "checked": "2026-12-07"
  },
  "bafta": {
    "start": "2027-02-21",
    "source": "https://www.bafta.org/media-centre/press-releases/2027-film-awards-opens-for-entries/",
    "sourceName": "BAFTA",
    "checked": "2026-12-07"
  },
  "oscars": {
    "start": "2027-03-14",
    "source": "https://press.oscars.org/news/academy-and-abc-announce-show-dates-99th-and-100th-oscarsr",
    "sourceName": "Academy of Motion Picture Arts and Sciences",
    "checked": "2026-12-07"
  },
  "cannes": {
    "start": "2027-05-11",
    "end": "2027-05-22",
    "source": "https://www.festival-cannes.com/en/",
    "sourceName": "Festival de Cannes",
    "checked": "2026-12-07"
  },
  "vienna-opera-ball": {
    "start": "2027-02-04",
    "source": "https://www.wiener-staatsoper.at/en/calendar/detail/opernball",
    "sourceName": "Wiener Staatsoper",
    "checked": "2026-12-07"
  },
  "venice-carnival": {
    "start": "2027-01-23",
    "end": "2027-02-09",
    "source": "https://www.carnevale.venezia.it/en/",
    "sourceName": "Carnevale di Venezia",
    "checked": "2026-12-07"
  },
  "rio-carnival": {
    "start": "2027-02-07",
    "end": "2027-02-09",
    "source": "https://diariodorio.com/carnaval-2027-venda-de-passaportes-para-tres-dias-de-desfiles-no-sambodromo-comeca-nesta-segunda/",
    "sourceName": "Diário do Rio",
    "checked": "2026-12-07"
  },
  "salzburg": {
    "start": "2027-07-16",
    "end": "2027-08-29",
    "source": "https://www.salzburg24.at/news/salzburg/tickets-ab-5-euro-das-bieten-die-salzburger-festspiele-2027-art-346573",
    "sourceName": "Salzburg24",
    "checked": "2026-12-07"
  },
  "bayreuth": {
    "start": "2027-07-29",
    "end": "2027-08-24",
    "source": "https://www.bayreuther-festspiele.de/wp-content/uploads/2025/07/bayreuther-festspielemagazin-2027-en-small.pdf",
    "sourceName": "Bayreuther Festspiele",
    "checked": "2026-12-07"
  },
  "glyndebourne": {
    "start": "2027-05-20",
    "end": "2027-08-29",
    "source": "https://www.glyndebourne.com/festival/festival-2027-announcement/",
    "sourceName": "Glyndebourne",
    "checked": "2026-12-07"
  },
  "davos": {
    "start": "2027-01-18",
    "end": "2027-01-22",
    "source": "https://www.davos.ch/en/experience/events/world-economic-forum-annual-meeting-2027",
    "sourceName": "Davos Klosters",
    "checked": "2026-12-07"
  },
  "australian-open": {
    "start": "2027-01-11",
    "end": "2027-01-31",
    "source": "https://www.melbournepark.com.au/event/australian-open-2027/",
    "sourceName": "Melbourne & Olympic Parks",
    "checked": "2026-12-07"
  },
  "wimbledon": {
    "start": "2027-06-28",
    "end": "2027-07-11",
    "source": "https://www.wimbledon.com/en_GB/atoz/dates.html",
    "sourceName": "Wimbledon",
    "checked": "2026-12-07"
  },
  "masters": {
    "start": "2027-04-08",
    "end": "2027-04-11",
    "source": "https://www.pgatour.com/tournaments/2027/masters-tournament/R2027014/overview",
    "sourceName": "PGA Tour",
    "checked": "2026-12-07"
  },
  "the-open": {
    "start": "2027-07-11",
    "end": "2027-07-18",
    "source": "https://www.theopen.com/latest/st-andrews-2027-all-you-need-to-know",
    "sourceName": "The R&A",
    "checked": "2026-12-07"
  },
  "ryder-cup": {
    "start": "2027-09-13",
    "end": "2027-09-19",
    "source": "https://www.rydercup.com/future-venues/2027",
    "sourceName": "Ryder Cup",
    "checked": "2026-12-07"
  },
  "rio-open": {
    "start": "2027-02-13",
    "end": "2027-02-21",
    "source": "https://diariodorio.com/esporte/2026/09/29/rio-open-2027-confirma-joao-fonseca-e-anuncia-nova-estrutura-no-jockey-club.html",
    "sourceName": "Diário do Rio",
    "checked": "2026-12-07"
  },
  "monaco-gp": {
    "start": "2027-06-04",
    "end": "2027-06-06",
    "source": "https://www.formula1.com/en/racing/2027.html",
    "sourceName": "Formula 1",
    "checked": "2026-12-07"
  },
  "sao-paulo-gp": {
    "start": "2027-11-05",
    "end": "2027-11-07",
    "source": "https://www.formula1.com/en/racing/2027.html",
    "sourceName": "Formula 1",
    "checked": "2026-12-07"
  },
  "abu-dhabi-gp": {
    "start": "2027-12-10",
    "end": "2027-12-12",
    "source": "https://www.formula1.com/en/racing/2027.html",
    "sourceName": "Formula 1",
    "checked": "2026-12-07"
  },
  "le-mans": {
    "start": "2027-06-09",
    "end": "2027-06-13",
    "source": "https://www.24h-lemans.com/en/news/95th-24-hours-of-le-mans-see-you-on-9-13-june-2027-60819",
    "sourceName": "24 Heures du Mans",
    "checked": "2026-12-07"
  },
  "rallye-monte-carlo": {
    "start": "2027-01-21",
    "end": "2027-01-24",
    "source": "https://acm.mc/en/epreuves/rallye-automobile-monte-carlo/event/presentation-of-the-event/",
    "sourceName": "Automobile Club de Monaco",
    "checked": "2026-12-07"
  },
  "pebble-beach": {
    "start": "2027-08-15",
    "source": "https://pebblebeachconcours.net/",
    "sourceName": "Pebble Beach Concours d’Elegance",
    "checked": "2026-12-07"
  },
  "goodwood-fos": {
    "start": "2027-07-15",
    "end": "2027-07-18",
    "source": "https://www.goodwood.com/grr/event-coverage/festival-of-speed/2027-fos-dates-revealed/",
    "sourceName": "Goodwood",
    "checked": "2026-12-07"
  },
  "goodwood-revival": {
    "start": "2027-09-17",
    "end": "2027-09-19",
    "source": "https://www.goodwood.com/grr/event-coverage/goodwood-revival/2027-revival-dates-revealed/",
    "sourceName": "Goodwood",
    "checked": "2026-12-07"
  },
  "monaco-yacht": {
    "start": "2027-09-22",
    "end": "2027-09-25",
    "source": "https://www.monacoyachtshow.com/",
    "sourceName": "Monaco Yacht Show",
    "checked": "2026-12-07"
  },
  "royal-ascot": {
    "start": "2027-06-15",
    "end": "2027-06-19",
    "source": "https://www.ascot.com/royal-ascot-2027",
    "sourceName": "Ascot Racecourse",
    "checked": "2026-12-07"
  },
  "kentucky-derby": {
    "start": "2027-05-01",
    "source": "https://www.kentuckyderby.com/tickets/2027/",
    "sourceName": "Kentucky Derby",
    "checked": "2026-12-07"
  },
  "cheltenham": {
    "start": "2027-03-16",
    "end": "2027-03-19",
    "source": "https://www.thejockeyclub.co.uk/cheltenham-festival/event-schedule",
    "sourceName": "The Jockey Club",
    "checked": "2026-12-07"
  },
  "dubai-world-cup": {
    "start": "2027-03-27",
    "source": "https://www.gulftoday.ae/sport/2026/06/09/drc-announces-dates-for-carnival-and-31st-edition-of-dubai-world-cup",
    "sourceName": "Gulf Today",
    "checked": "2026-12-07"
  },
  "henley": {
    "start": "2027-06-29",
    "end": "2027-07-04",
    "source": "https://hrr.co.uk/",
    "sourceName": "Henley Royal Regatta",
    "checked": "2026-12-07"
  },
  "cowes-week": {
    "start": "2027-07-31",
    "end": "2027-08-06",
    "source": "https://www.yachtingworld.com/homepage/has-cowes-week-bounced-back-for-good-163647",
    "sourceName": "Yachting World",
    "checked": "2026-12-07"
  }
};

/** Dated editions are shown in the month in which they actually start. */
export const societyCalendar: CalendarEntry[] = entries.map((e) => {
  const next = NEXT[e.id];
  return next ? { ...e, month: Number(next.start.slice(5, 7)), next } : e;
});

for (const id of Object.keys(NEXT)) if (!entries.some((e) => e.id === id)) throw new Error(`Dates for unknown calendar entry: ${id}`);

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
