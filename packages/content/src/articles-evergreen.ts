import type { ArticleSource } from "./types.js";

/**
 * Evergreen reference pieces: history told as journalism. Every date, figure and quotation
 * refers to the established public record (quotations only where the words are documented
 * and attributed to their author). Bylines are institutional.
 */
const EDITORS = { pt: "A Redação", en: "The Editors" };
const STUDIO = (pt: string, en: string) => ({ pt: `Ilustração: Estúdio HLJ — ${pt}`, en: `Illustration: HLJ Studio — ${en}` });
const LAUNCH = "2026-12-06";
const published = [{ date: LAUNCH, kind: "published" as const, note: { pt: "Publicado na edição de lançamento.", en: "Published in the launch edition." } }];

export const evergreenArticles: ArticleSource[] = [
  {
    slug: "concorde-the-three-hour-atlantic",
    section: "private-aviation",
    template: "longform",
    access: "open",
    title: { pt: "Concorde: o Atlântico em três horas", en: "Concorde: the three-hour Atlantic" },
    dek: {
      pt: "Durante 27 anos, um avião de passageiros voou mais rápido que o som. A história de uma máquina que encurtou o mundo — e do mundo que não conseguiu sustentá-la.",
      en: "For 27 years, an airliner flew faster than sound. The story of a machine that shrank the world — and of the world that could not sustain it.",
    },
    byline: EDITORS,
    publishedAt: LAUNCH,
    updatedAt: LAUNCH,
    plate: { motif: "wing", tone: "midnight", caption: STUDIO("a asa em delta.", "the delta wing.") },
    tags: ["aviation", "engineering", "concorde"],
    revisions: published,
    body: {
      pt: `Houve um tempo em que se podia sair de Londres pela manhã e chegar a Nova York, pelo relógio local, antes da hora da partida. Não era um truque de fusos horários apenas: era o Concorde, o único avião de passageiros a operar regularmente em velocidade supersônica durante quase três décadas.

## Um tratado em forma de avião

O Concorde nasceu de um acordo diplomático. Em novembro de 1962, os governos do Reino Unido e da França assinaram um tratado para desenvolver em conjunto um avião comercial supersônico. A divisão do trabalho entre a British Aircraft Corporation e a Sud Aviation — mais tarde Aérospatiale — refletia a ambição e a cautela de dois países que preferiam partilhar um risco imenso a enfrentá-lo sozinhos. Até o nome foi objeto de negociação: a grafia com “e” final, à francesa, acabou adotada pelos dois lados.

O primeiro protótipo decolou de Toulouse em 2 de março de 1969. Pouco mais de um mês depois, em 9 de abril, o segundo protótipo voou a partir de Filton, na Inglaterra. Naquele mesmo ano, o homem pisaria na Lua; a década acreditava que o futuro chegaria depressa.

## Mach 2 à altura da estratosfera

A asa em delta, de curvatura delicada, era o seu traço mais reconhecível. Em cruzeiro, o Concorde voava a cerca de duas vezes a velocidade do som, a altitudes próximas de 18 mil metros — bem acima das rotas dos aviões convencionais. Lá em cima, o céu escurecia visivelmente, e muitos passageiros relataram perceber a curvatura do horizonte. A fuselagem aquecia e dilatava-se durante o voo; o nariz articulado baixava na decolagem e no pouso para dar visibilidade aos pilotos.

> A velocidade, quando se torna rotina, transforma-se em outra coisa: em tempo devolvido.

## O serviço regular

Os voos comerciais começaram em 21 de janeiro de 1976, com partidas simultâneas da British Airways, de Londres para o Bahrein, e da Air France, de Paris para o Rio de Janeiro, com escala em Dacar. As rotas para Nova York vieram depois, e a travessia do Atlântico em cerca de três horas e meia tornou-se a imagem definitiva do avião.

Apenas vinte exemplares foram construídos, incluindo protótipos e aeronaves de pré-série; catorze entraram em serviço com as duas companhias. As encomendas de outras empresas aéreas, anunciadas com entusiasmo nos anos 1960, foram canceladas diante dos custos de operação, das restrições ao estrondo sônico sobre áreas habitadas e da crise do petróleo da década de 1970.

## O fim

Em 25 de julho de 2000, o voo 4590 da Air France caiu logo após decolar de Paris-Charles de Gaulle, em Gonesse. O acidente levou à suspensão dos voos e a modificações nas aeronaves. O serviço foi retomado no fim de 2001, mas num mercado de aviação profundamente abalado. Em 2003, as duas companhias anunciaram a aposentadoria: a Air France encerrou os voos comerciais em maio, e a British Airways em 24 de outubro daquele ano.

## O que ficou

Hoje, os Concordes repousam em museus dos dois lados do Atlântico. O avião permanece como um paradoxo: um triunfo de engenharia que nunca foi um sucesso comercial, e um símbolo de luxo cuja verdadeira raridade não era o champanhe a bordo, mas algo mais difícil de comprar — horas inteiras de vida, devolvidas a cada travessia.`,
      en: `There was a time when one could leave London in the morning and arrive in New York, by the local clock, before the hour of departure. It was not merely a trick of time zones: it was Concorde, the only airliner to operate regularly at supersonic speed for almost three decades.

## A treaty in the shape of an aircraft

Concorde was born of a diplomatic agreement. In November 1962 the governments of the United Kingdom and France signed a treaty to develop a supersonic airliner together. The division of work between the British Aircraft Corporation and Sud Aviation — later Aérospatiale — reflected the ambition and the caution of two countries that preferred to share an immense risk rather than face it alone. Even the name was negotiated: the French spelling, with its final “e”, was eventually adopted by both sides.

The first prototype took off from Toulouse on 2 March 1969. Little more than a month later, on 9 April, the second prototype flew from Filton in England. That same year, man would walk on the Moon; the decade believed the future would arrive quickly.

## Mach 2 at the edge of the stratosphere

The delicately curved delta wing was its most recognisable feature. In cruise, Concorde flew at about twice the speed of sound, at altitudes approaching 18,000 metres — far above the routes of conventional aircraft. Up there the sky grew visibly darker, and many passengers reported seeing the curvature of the horizon. The fuselage heated and expanded in flight; the hinged nose drooped for take-off and landing to give the pilots a view of the runway.

> Speed, once it becomes routine, turns into something else: time given back.

## Scheduled service

Commercial flights began on 21 January 1976, with simultaneous departures by British Airways, from London to Bahrain, and Air France, from Paris to Rio de Janeiro via Dakar. The New York routes came later, and the Atlantic crossing in about three and a half hours became the aircraft’s defining image.

Only twenty were built, including prototypes and pre-production aircraft; fourteen entered service with the two airlines. Orders from other carriers, announced with enthusiasm in the 1960s, were cancelled in the face of operating costs, restrictions on sonic booms over populated areas and the oil crisis of the 1970s.

## The end

On 25 July 2000, Air France Flight 4590 crashed shortly after take-off from Paris-Charles de Gaulle, at Gonesse. The accident led to the grounding of the fleet and to modifications of the aircraft. Service resumed at the end of 2001, but in an aviation market profoundly shaken. In 2003 both airlines announced the aircraft’s retirement: Air France ended commercial flights in May, and British Airways on 24 October that year.

## What remains

Today the Concordes rest in museums on both sides of the Atlantic. The aircraft remains a paradox: a triumph of engineering that was never a commercial success, and a symbol of luxury whose true rarity was not the champagne on board but something harder to buy — whole hours of life, given back with every crossing.`,
    },
  },
  {
    slug: "faberge-and-the-imperial-eggs",
    section: "culture-heritage",
    template: "feature",
    access: "open",
    title: { pt: "Fabergé e os ovos imperiais", en: "Fabergé and the imperial eggs" },
    dek: {
      pt: "Um presente de Páscoa em 1885 inaugurou uma das séries mais extraordinárias da história da ourivesaria — e uma das mais marcadas pela história.",
      en: "An Easter gift in 1885 began one of the most extraordinary series in the history of the goldsmith’s art — and one of the most marked by history.",
    },
    byline: EDITORS,
    publishedAt: LAUNCH,
    updatedAt: LAUNCH,
    plate: { motif: "facet", tone: "bordeaux", caption: STUDIO("facetas e esmalte.", "facets and enamel.") },
    tags: ["faberge", "goldsmith", "russia", "collecting"],
    revisions: published,
    body: {
      pt: `A casa fundada por Gustav Fabergé em São Petersburgo, em 1842, era uma joalheria respeitada mas discreta quando seu filho, Peter Carl, assumiu a direção. Sob Carl Fabergé, a oficina deixaria de vender apenas joias para criar objetos em que o valor do material importava menos do que a invenção e a execução.

## O primeiro ovo

Na Páscoa de 1885, o imperador Alexandre III encomendou um presente para a imperatriz Maria Feodorovna. O resultado, conhecido como o Ovo da Galinha, parecia simples: uma casca de esmalte branco opaco. Ao abri-la, surgia uma gema de ouro; dentro da gema, uma pequena galinha de ouro; e, segundo a tradição, dentro dela havia ainda uma réplica da coroa imperial e um pingente. A ideia de uma surpresa escondida tornou-se a regra da série.

No mesmo ano, Fabergé recebeu o título de ourives por nomeação especial da Coroa Imperial. A encomenda tornou-se uma tradição anual. Depois da morte de Alexandre III, seu filho Nicolau II manteve o costume e passou a oferecer dois ovos por ano: um à mãe, a imperatriz viúva, e outro à esposa, Alexandra Feodorovna.

## Engenho antes de ouro

Cada ovo era um pequeno teatro. Alguns escondiam miniaturas de palácios, outros autômatos, retratos ou modelos de navios e carruagens. A oficina reunia mestres de diferentes especialidades — esmaltadores, lapidários, ourives, relojoeiros — coordenados por chefes de ateliê cujos nomes os conhecedores ainda reconhecem nas marcas.

> O luxo de Fabergé não estava no peso do ouro, mas no tempo e no engenho que cada peça escondia.

Na Exposição Universal de Paris, em 1900, a casa apresentou peças da coleção imperial e recebeu reconhecimento internacional. Fabergé chegou a ter filiais em Moscou, Odessa, Kiev e Londres.

## A ruptura

Ao todo, cinquenta ovos imperiais foram entregues entre 1885 e 1916. A Revolução de 1917 interrompeu a série; a empresa foi nacionalizada pelos bolcheviques, e Carl Fabergé deixou a Rússia. Morreu em Lausanne, na Suíça, em 1920.

Nas décadas seguintes, o governo soviético vendeu muitas das peças no exterior. Os ovos dispersaram-se por coleções particulares e museus. A maior parte foi localizada; alguns continuam desaparecidos. Um deles, o Terceiro Ovo Imperial, foi identificado em 2014 depois de ter sido comprado nos Estados Unidos por um negociante que pretendia revendê-lo pelo valor do metal.

## Onde estão hoje

O Arsenal do Kremlin, em Moscou, conserva dez ovos imperiais. Em 2004, o empresário Viktor Vekselberg adquiriu a coleção formada pela família Forbes, com nove ovos imperiais, hoje expostos no Museu Fabergé de São Petersburgo. Outros estão em museus dos Estados Unidos, da Europa e do Oriente Médio, e em coleções privadas.

O que torna a série única não é apenas a beleza dos objetos. É o fato de serem, ao mesmo tempo, obras-primas de ofício e documentos íntimos de uma família imperial cujo destino trágico os transformou em relíquias de um mundo desaparecido.`,
      en: `The house founded by Gustav Fabergé in St Petersburg in 1842 was a respected but discreet jeweller when his son, Peter Carl, took over its direction. Under Carl Fabergé the workshop would cease to sell only jewels and begin to create objects in which the value of the material mattered less than invention and execution.

## The first egg

For Easter 1885, Emperor Alexander III commissioned a gift for Empress Maria Feodorovna. The result, known as the Hen Egg, appeared simple: a shell of opaque white enamel. Opened, it revealed a golden yolk; inside the yolk, a small golden hen; and, according to tradition, inside the hen there was a replica of the imperial crown and a pendant. The idea of a hidden surprise became the rule of the series.

That same year Fabergé received the title of goldsmith by special appointment to the Imperial Crown. The commission became an annual tradition. After the death of Alexander III, his son Nicholas II kept the custom and began to give two eggs each year: one to his mother, the Dowager Empress, and another to his wife, Alexandra Feodorovna.

## Ingenuity before gold

Each egg was a small theatre. Some concealed miniature palaces, others automata, portraits or models of ships and carriages. The workshop brought together masters of different crafts — enamellers, lapidaries, goldsmiths, watchmakers — coordinated by workmasters whose names connoisseurs still recognise in the hallmarks.

> Fabergé’s luxury lay not in the weight of the gold but in the time and ingenuity each piece concealed.

At the Exposition Universelle in Paris in 1900, the house showed pieces from the imperial collection and won international acclaim. Fabergé came to have branches in Moscow, Odessa, Kiev and London.

## The rupture

In all, fifty imperial eggs were delivered between 1885 and 1916. The Revolution of 1917 ended the series; the firm was nationalised by the Bolsheviks, and Carl Fabergé left Russia. He died in Lausanne, Switzerland, in 1920.

In the following decades the Soviet government sold many of the pieces abroad. The eggs were dispersed among private collections and museums. Most have been located; some remain missing. One of them, the Third Imperial Egg, was identified in 2014 after being bought in the United States by a dealer who intended to resell it for the value of its metal.

## Where they are today

The Kremlin Armoury in Moscow holds ten imperial eggs. In 2004 the businessman Viktor Vekselberg acquired the collection formed by the Forbes family, with nine imperial eggs, now shown at the Fabergé Museum in St Petersburg. Others are in museums in the United States, Europe and the Middle East, and in private collections.

What makes the series unique is not only the beauty of the objects. It is that they are at once masterpieces of craft and intimate documents of an imperial family whose tragic fate turned them into relics of a vanished world.`,
    },
  },
  {
    slug: "palladio-and-the-idea-of-the-villa",
    section: "architecture-estates",
    template: "longform",
    access: "open",
    title: { pt: "Palladio e a ideia de villa", en: "Palladio and the idea of the villa" },
    dek: {
      pt: "Um pedreiro de Pádua desenhou, no século XVI, casas de campo para patrícios venezianos. Quatro séculos depois, sua gramática continua a definir o que entendemos por residência nobre.",
      en: "In the sixteenth century, a stonemason from Padua designed country houses for Venetian patricians. Four centuries later, his grammar still defines what we understand by a noble residence.",
    },
    byline: EDITORS,
    publishedAt: LAUNCH,
    updatedAt: LAUNCH,
    plate: { motif: "colonnade", tone: "ivory", caption: STUDIO("pórtico e frontão.", "portico and pediment.") },
    tags: ["architecture", "palladio", "veneto", "villas"],
    revisions: published,
    body: {
      pt: `Andrea di Pietro della Gondola nasceu em Pádua em 1508 e começou a vida como canteiro, trabalhando a pedra. Foi o humanista Gian Giorgio Trissino, em Vicenza, quem reconheceu o seu talento, levou-o a estudar as ruínas de Roma e lhe deu o nome pelo qual a história o conhece: Palladio.

## Uma arquitetura para a terra firme

No século XVI, a República de Veneza voltava-se cada vez mais para o continente. As famílias patrícias, cujas fortunas tinham sido construídas no mar, investiam em propriedades agrícolas no Vêneto. Precisavam de casas que fossem, ao mesmo tempo, sede de uma exploração rural e afirmação de dignidade.

Palladio respondeu com uma síntese nova. Tomou da Antiguidade o pórtico com frontão — até então associado a templos — e aplicou-o à fachada da casa. Organizou plantas simétricas em torno de um salão central, com proporções derivadas de relações matemáticas simples. E integrou à composição as alas de serviço, as barchesse, que abrigavam as funções da fazenda sem diminuir a nobreza do corpo principal.

> A grandeza, em Palladio, não vem do excesso. Vem da proporção.

## A Rotonda

A mais célebre das suas obras, a Villa Almerico Capra, conhecida como La Rotonda, foi iniciada por volta de 1567 numa colina nos arredores de Vicenza, para o prelado Paolo Almerico. É quase um manifesto: um volume quadrado coroado por uma cúpula, com quatro pórticos idênticos voltados para os quatro lados da paisagem. Não há fachada principal; todas o são. A obra foi concluída depois da morte do arquiteto, por Vincenzo Scamozzi.

Em Maser, a Villa Barbaro mostra outra face do mesmo projeto: a arquitetura de Palladio e, nos interiores, os afrescos de Paolo Veronese, que abrem paredes inteiras em paisagens e figuras fingidas.

## Os Quatro Livros

Em 1570, Palladio publicou em Veneza *I quattro libri dell’architettura*. O tratado reunia regras, levantamentos de edifícios antigos e as plantas de suas próprias obras, ilustradas com xilogravuras precisas. Foi o livro, mais do que os edifícios, que levou a sua influência muito além do Vêneto. Palladio morreu em 1580.

## Uma descendência sem fronteiras

No século XVII, o inglês Inigo Jones estudou as obras de Palladio na Itália e trouxe a sua linguagem para a Inglaterra. No século XVIII, o conde de Burlington fez do palladianismo um estilo nacional, de que a Chiswick House, nos arredores de Londres, é um exemplo emblemático. Do outro lado do Atlântico, Thomas Jefferson, leitor atento dos Quatro Livros, desenhou Monticello sob a mesma inspiração.

Em 1994, a UNESCO inscreveu a cidade de Vicenza na Lista do Patrimônio Mundial; em 1996, a inscrição foi ampliada para incluir as villas palladianas do Vêneto.

## Por que ainda importa

Cada vez que uma casa se ergue sobre um embasamento, abre-se num pórtico de colunas e organiza os cômodos em torno de um eixo, repete-se, consciente ou não, uma lição de Palladio. Sua ideia de villa — uma casa em diálogo com a terra, digna sem ostentação, regida por proporções — continua a ser uma das definições mais duradouras do que significa viver bem.`,
      en: `Andrea di Pietro della Gondola was born in Padua in 1508 and began life as a stonemason. It was the humanist Gian Giorgio Trissino, in Vicenza, who recognised his talent, took him to study the ruins of Rome and gave him the name by which history knows him: Palladio.

## An architecture for the mainland

In the sixteenth century the Republic of Venice was turning increasingly towards the mainland. Patrician families, whose fortunes had been made at sea, invested in agricultural estates in the Veneto. They needed houses that were at once the seat of a working farm and an affirmation of dignity.

Palladio answered with a new synthesis. From antiquity he took the pedimented portico — until then associated with temples — and applied it to the façade of a house. He organised symmetrical plans around a central hall, with proportions derived from simple mathematical ratios. And he brought into the composition the service wings, the barchesse, which sheltered the farm’s functions without diminishing the nobility of the main block.

> Grandeur, in Palladio, does not come from excess. It comes from proportion.

## La Rotonda

The most celebrated of his works, the Villa Almerico Capra, known as La Rotonda, was begun around 1567 on a hill outside Vicenza for the prelate Paolo Almerico. It is almost a manifesto: a square volume crowned by a dome, with four identical porticoes facing the four sides of the landscape. There is no main façade; every side is one. The building was completed after the architect’s death by Vincenzo Scamozzi.

At Maser, the Villa Barbaro shows another face of the same project: Palladio’s architecture and, inside, Paolo Veronese’s frescoes, which open whole walls into painted landscapes and figures.

## The Four Books

In 1570 Palladio published in Venice *I quattro libri dell’architettura*. The treatise brought together rules, surveys of ancient buildings and the plans of his own works, illustrated with precise woodcuts. It was the book, more than the buildings, that carried his influence far beyond the Veneto. Palladio died in 1580.

## A lineage without borders

In the seventeenth century the Englishman Inigo Jones studied Palladio’s works in Italy and brought his language to England. In the eighteenth century the Earl of Burlington made Palladianism a national style, of which Chiswick House, outside London, is an emblematic example. Across the Atlantic, Thomas Jefferson, an attentive reader of the Four Books, designed Monticello under the same inspiration.

In 1994 UNESCO inscribed the City of Vicenza on the World Heritage List; in 1996 the inscription was extended to include the Palladian villas of the Veneto.

## Why it still matters

Every time a house rises on a raised base, opens into a columned portico and arranges its rooms around an axis, a lesson of Palladio’s is repeated, knowingly or not. His idea of the villa — a house in dialogue with the land, dignified without ostentation, governed by proportion — remains one of the most enduring definitions of what it means to live well.`,
    },
  },
  {
    slug: "carnegie-and-the-gospel-of-wealth",
    section: "philanthropy",
    template: "feature",
    access: "open",
    title: { pt: "Carnegie e o “Evangelho da Riqueza”", en: "Carnegie and the “Gospel of Wealth”" },
    dek: {
      pt: "Em 1889, o homem que se tornaria um dos mais ricos do mundo escreveu que morrer rico era uma desonra. O ensaio continua a provocar quem tem muito a dar.",
      en: "In 1889, the man who would become one of the richest in the world wrote that to die rich was a disgrace. The essay still unsettles those with much to give.",
    },
    byline: EDITORS,
    publishedAt: LAUNCH,
    updatedAt: LAUNCH,
    plate: { motif: "laurel", tone: "green", caption: STUDIO("ramos de louro.", "laurel branches.") },
    tags: ["philanthropy", "carnegie", "libraries", "legacy"],
    revisions: published,
    body: {
      pt: `Andrew Carnegie nasceu em 1835 em Dunfermline, na Escócia, filho de um tecelão. A família emigrou para os Estados Unidos em 1848, e o menino começou a trabalhar ainda criança numa fábrica de algodão na Pensilvânia. Meio século depois, ele estaria à frente de um dos maiores conglomerados siderúrgicos do mundo.

## O ensaio

Em junho de 1889, a revista *North American Review* publicou um texto de Carnegie intitulado simplesmente “Wealth” — “Riqueza”. Reproduzido na Grã-Bretanha, ficou conhecido como “The Gospel of Wealth”, o Evangelho da Riqueza.

O argumento era direto. Carnegie aceitava a concentração de fortunas como consequência da economia industrial, mas sustentava que o homem rico era apenas o administrador de um excedente que pertencia, em última instância, à comunidade. Havia, escreveu, três destinos possíveis para uma grande fortuna: deixá-la aos herdeiros, legá-la para fins públicos depois da morte, ou distribuí-la em vida. Só o terceiro lhe parecia digno.

> “O homem que morre assim rico morre desonrado.” (No original: “The man who dies thus rich dies disgraced.”) — Andrew Carnegie, 1889

## Da teoria à prática

Em 1901, Carnegie vendeu a Carnegie Steel ao financista J. P. Morgan, numa operação que deu origem à United States Steel Corporation. A partir daí, dedicou-se a distribuir a sua fortuna.

O instrumento preferido foram as bibliotecas públicas. Carnegie financiou a construção de mais de 2.500 bibliotecas, nos Estados Unidos, no Reino Unido e em outros países, geralmente sob a condição de que a cidade fornecesse o terreno e se comprometesse a mantê-las. Em Nova York, a sala de concertos que leva o seu nome foi inaugurada em 1891.

Seguiram-se instituições de longo alcance: a Carnegie Institution for Science, em 1902; a Carnegie Endowment for International Peace, em 1910; e a Carnegie Corporation of New York, em 1911, criada para dar continuidade à sua filantropia. Financiou também a construção do Palácio da Paz, em Haia, que abriga hoje a Corte Internacional de Justiça.

## As contradições

O legado de Carnegie não é simples. A sua fortuna foi construída numa indústria de condições de trabalho duríssimas, e a violenta greve de Homestead, em 1892, numa de suas usinas, permanece como uma mancha na sua biografia. O próprio ensaio defendia a desigualdade como preço do progresso. Carnegie morreu em 1919, depois de ter distribuído a maior parte do que possuía.

## Por que o texto permanece

A pergunta de Carnegie continua atual: o que deve fazer, em vida, quem acumulou muito mais do que pode usar? Em 2010, Bill e Melinda Gates e Warren Buffett lançaram o Giving Pledge, um compromisso pelo qual pessoas muito ricas declaram a intenção de doar a maior parte de suas fortunas. Mais de um século separa as duas iniciativas, mas a ideia central — a de que a riqueza traz consigo uma obrigação — continua a ser debatida nos mesmos termos.`,
      en: `Andrew Carnegie was born in 1835 in Dunfermline, Scotland, the son of a weaver. The family emigrated to the United States in 1848, and the boy began working as a child in a cotton mill in Pennsylvania. Half a century later he would be at the head of one of the largest steel concerns in the world.

## The essay

In June 1889 the *North American Review* published an essay by Carnegie titled simply “Wealth”. Reprinted in Britain, it became known as “The Gospel of Wealth”.

The argument was direct. Carnegie accepted the concentration of fortunes as a consequence of the industrial economy, but held that the rich man was merely the trustee of a surplus that ultimately belonged to the community. There were, he wrote, three possible destinies for a great fortune: to leave it to heirs, to bequeath it for public purposes after death, or to distribute it during one’s lifetime. Only the third seemed to him worthy.

> “The man who dies thus rich dies disgraced.” — Andrew Carnegie, 1889

## From theory to practice

In 1901 Carnegie sold Carnegie Steel to the financier J. P. Morgan, in a transaction that created the United States Steel Corporation. From then on he devoted himself to giving his fortune away.

His favoured instrument was the public library. Carnegie paid for the construction of more than 2,500 libraries, in the United States, the United Kingdom and other countries, usually on condition that the town provide the site and commit to maintaining them. In New York, the concert hall that bears his name opened in 1891.

Long-reaching institutions followed: the Carnegie Institution for Science in 1902; the Carnegie Endowment for International Peace in 1910; and the Carnegie Corporation of New York in 1911, created to continue his philanthropy. He also funded the construction of the Peace Palace in The Hague, today home to the International Court of Justice.

## The contradictions

Carnegie’s legacy is not simple. His fortune was built in an industry of very harsh working conditions, and the violent Homestead strike of 1892, at one of his mills, remains a stain on his biography. The essay itself defended inequality as the price of progress. Carnegie died in 1919, having given away most of what he owned.

## Why the text endures

Carnegie’s question remains current: what should someone who has accumulated far more than they can use do with it while they live? In 2010 Bill and Melinda Gates and Warren Buffett launched the Giving Pledge, a commitment by which very wealthy people declare their intention to give away the majority of their fortunes. More than a century separates the two initiatives, but the central idea — that wealth carries an obligation — is still debated in the same terms.`,
    },
  },
  {
    slug: "the-season-and-the-last-presentations",
    section: "society",
    template: "feature",
    access: "open",
    title: { pt: "A Temporada e as últimas apresentações na corte", en: "The Season and the last presentations at court" },
    dek: {
      pt: "Por quase dois séculos, a sociedade londrina organizou o seu ano em torno de bailes, regatas e corridas. Em 1958, a coroa encerrou o ritual que lhe dava sentido.",
      en: "For almost two centuries, London society arranged its year around balls, regattas and races. In 1958 the Crown ended the ritual that gave it meaning.",
    },
    byline: EDITORS,
    publishedAt: LAUNCH,
    updatedAt: LAUNCH,
    plate: { motif: "drape", tone: "ivory", caption: STUDIO("cortinas de salão.", "ballroom drapery.") },
    tags: ["society", "london", "debutantes", "tradition"],
    revisions: published,
    body: {
      pt: `A expressão “a Temporada” — *the Season* — designou durante muito tempo o período do ano em que a aristocracia e a alta sociedade britânicas se instalavam em Londres. Nasceu de uma razão prática: as famílias que tinham assento ou influência no Parlamento acompanhavam as suas sessões e, com elas, transferiam para a capital a vida social que no resto do ano se passava nas propriedades do campo.

## Um calendário de rituais

Com o tempo, a Temporada ganhou um calendário próprio, que a tradição ainda reconhece. Corridas em Royal Ascot, regatas em Henley, o tênis em Wimbledon, a exposição de flores em Chelsea, o críquete entre Eton e Harrow no estádio de Lord’s. Entre um evento e outro, sucediam-se jantares, bailes e recepções nas grandes casas de Londres.

No centro desse calendário estava um gesto preciso: a apresentação das jovens da sociedade ao monarca, na corte. Uma moça “apresentada” — uma *débutante* — era considerada oficialmente admitida na vida social adulta.

> Um ritual social sobrevive enquanto todos concordam sobre o que ele significa.

## O baile da rainha Charlotte

Entre as tradições associadas à Temporada, o Baile da Rainha Charlotte ocupa um lugar particular. A sua origem é atribuída a um baile oferecido em 1780 pelo rei Jorge III para celebrar o aniversário da rainha Charlotte. As debutantes faziam uma reverência diante de um grande bolo, num gesto que se tornou a imagem característica do evento.

## O fim das apresentações

Depois da Segunda Guerra Mundial, a sociedade britânica mudara profundamente. As apresentações na corte, que já tinham sido ampliadas e adaptadas ao longo do tempo, pareciam cada vez mais distantes do país. Em 1958, a rainha Elizabeth II pôs fim à prática. As últimas jovens foram apresentadas no Palácio de Buckingham naquela primavera.

A decisão não aboliu a Temporada. Os grandes eventos esportivos e culturais continuaram — muitos deles mais concorridos do que nunca, agora abertos a um público muito mais amplo. Bailes de debutantes subsistiram, organizados de forma privada, e o Baile da Rainha Charlotte teve, nas décadas seguintes, interrupções e novas edições. Mas o vínculo com a corte, que dava ao ritual a sua autoridade, desapareceu.

## O que a Temporada ensina

A história da Temporada é a de uma tradição que passou do privilégio à cultura. Ascot, Henley e Wimbledon continuam a exigir códigos de vestuário, horários e formas de cortesia que remontam a outro tempo. Hoje, porém, a elegância desses eventos não depende de uma apresentação à rainha, mas da disposição de cada convidado em honrar regras que existem para tornar a ocasião memorável. É uma lição que vale além de Londres: o refinamento sobrevive quando deixa de ser um passaporte e se torna uma forma de respeito.`,
      en: `The expression “the Season” long described the time of year when the British aristocracy and high society settled in London. It arose for a practical reason: families who sat in or held influence over Parliament followed its sessions and, with them, moved to the capital the social life that for the rest of the year took place on their country estates.

## A calendar of rituals

Over time the Season acquired a calendar of its own, which tradition still recognises. Racing at Royal Ascot, rowing at Henley, tennis at Wimbledon, the flower show at Chelsea, cricket between Eton and Harrow at Lord’s. Between one event and the next came dinners, balls and receptions in London’s great houses.

At the centre of this calendar was a precise gesture: the presentation of the young women of society to the monarch, at court. A girl who had been “presented” — a debutante — was considered officially admitted into adult social life.

> A social ritual survives for as long as everyone agrees on what it means.

## Queen Charlotte’s Ball

Among the traditions associated with the Season, Queen Charlotte’s Ball holds a particular place. Its origin is attributed to a ball given in 1780 by King George III to celebrate Queen Charlotte’s birthday. The debutantes curtsied before a great cake, a gesture that became the event’s characteristic image.

## The end of presentations

After the Second World War, British society had changed profoundly. Presentations at court, already enlarged and adapted over time, seemed ever more distant from the country. In 1958 Queen Elizabeth II brought the practice to an end. The last young women were presented at Buckingham Palace that spring.

The decision did not abolish the Season. The great sporting and cultural events continued — many of them busier than ever, now open to a far wider public. Debutante balls survived, organised privately, and Queen Charlotte’s Ball saw, in the following decades, interruptions and new editions. But the link with the court, which gave the ritual its authority, was gone.

## What the Season teaches

The history of the Season is that of a tradition that passed from privilege to culture. Ascot, Henley and Wimbledon still ask for dress codes, timings and forms of courtesy that date from another time. Today, however, the elegance of these events does not depend on a presentation to the Queen but on each guest’s willingness to honour rules that exist to make the occasion memorable. It is a lesson that holds beyond London: refinement survives when it ceases to be a passport and becomes a form of respect.`,
    },
  },
];
