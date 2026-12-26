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
      pt: `Houve um tempo em que se podia sair de Londres pela manhã e chegar a Nova York, pelo relógio local, antes da hora da partida. Não era só um truque de fusos horários: era o Concorde, o único avião de passageiros a operar regularmente em velocidade supersônica durante quase três décadas. Para quem voou nele, a lembrança é sempre a mesma: o empurrão nas costas na decolagem, o céu escurecendo pela janela pequena, o número no painel da cabine passando de Mach 1 para Mach 2 enquanto se servia o almoço. Para quem nunca voou, ele continua a ser a imagem mais pura do que o luxo pode significar: não o excesso de coisas, mas o excesso de tempo.

## Um tratado em forma de avião

O Concorde nasceu de um acordo diplomático. Em novembro de 1962, os governos do Reino Unido e da França assinaram um tratado para desenvolver em conjunto um avião comercial supersônico. Nenhum dos dois países tinha recursos para enfrentar sozinho um projeto daquela escala, e ambos temiam ficar para trás diante dos Estados Unidos. A divisão do trabalho entre a British Aircraft Corporation e a Sud Aviation, mais tarde Aérospatiale, foi minuciosa: os franceses ficaram com as asas e a seção central da fuselagem, os britânicos com o nariz, a cauda e os motores, e cada país teve a sua linha de montagem final, uma em Toulouse e outra em Filton. Dois ministérios, duas línguas, um só avião.

Até o nome foi objeto de negociação. Os franceses escreviam Concorde; os britânicos, por algum tempo, Concord. Em 1967, o ministro britânico Tony Benn anunciou que o Reino Unido adotaria a grafia francesa, e defendeu a letra final com uma lista bem-humorada de palavras que ela representaria, de Excelência a Europa. A concórdia, afinal, começava pelo dicionário.

O primeiro protótipo decolou de Toulouse em 2 de março de 1969. Pouco mais de um mês depois, em 9 de abril, o segundo protótipo voou a partir de Filton, na Inglaterra. Naquele mesmo ano, o homem pisaria na Lua. A década acreditava que o futuro chegaria depressa, e o Concorde parecia a prova disso.

## A corrida

O Concorde não estava sozinho. Na União Soviética, o Tupolev Tu-144, de silhueta tão parecida que a imprensa ocidental o apelidou de Concordski, voou pela primeira vez no último dia de 1968, semanas antes do rival europeu. Mas o avião soviético sofreu um acidente trágico no Salão de Le Bourget em 1973 e teve uma carreira comercial curtíssima no fim daquela década.

Nos Estados Unidos, a Boeing trabalhou num supersônico ainda maior e mais rápido, com financiamento do governo. Em 1971, o Congresso americano cortou os recursos, diante dos custos crescentes e da oposição ambiental. A corrida que deveria ter três participantes terminou com um só avião em serviço regular.

## Mach 2 à altura da estratosfera

A asa em delta, de curvatura delicada, era o seu traço mais reconhecível. Ela permitia voar de forma eficiente acima da velocidade do som, mas exigia ângulos de ataque muito altos na decolagem e no pouso. Por isso o nariz do avião era articulado: baixava nessas fases para que os pilotos enxergassem a pista, e subia em cruzeiro para afinar o perfil aerodinâmico. Os quatro motores Olympus, desenvolvidos pela Rolls-Royce e pela SNECMA, usavam pós-combustão para a decolagem e para atravessar a barreira do som.

Em cruzeiro, o Concorde voava a cerca de duas vezes a velocidade do som, a altitudes próximas de 18 mil metros, bem acima das rotas dos aviões convencionais e da maior parte das turbulências. Lá em cima, o céu ficava visivelmente mais escuro, e muitos passageiros relataram perceber a curvatura do horizonte. O atrito com o ar aquecia a fuselagem a ponto de ela se dilatar vários centímetros durante o voo. O avião literalmente crescia enquanto atravessava o oceano.

> A velocidade, quando se torna rotina, transforma-se em outra coisa: em tempo devolvido.

## A cabine mais rápida do mundo

A cabine era surpreendentemente estreita, com cerca de cem lugares em fileiras de dois, e janelas do tamanho de uma mão. O espaço não era o luxo. O luxo era o relógio. Uma travessia entre Londres ou Paris e Nova York levava cerca de três horas e meia, menos da metade do tempo de um voo comum. Em 1996, um Concorde da British Airways fez o trajeto de Nova York a Londres em menos de três horas, recorde que nenhum avião de passageiros superou desde então.

A bordo, o serviço acompanhava a ambição: champanhe, caviar, porcelana, uma lista de vinhos cuidadosamente escolhida. Os passageiros eram executivos que voltavam para casa no mesmo dia, estrelas de cinema, músicos, chefes de Estado. Em 1985, o cantor Phil Collins tocou no concerto Live Aid em Londres, embarcou no Concorde e apresentou-se horas depois no mesmo evento, na Filadélfia. Nenhum outro meio de transporte permitia estar em dois continentes no mesmo palco, no mesmo dia.

## O estrondo e as encomendas perdidas

Nos anos 1960, dezenas de companhias aéreas do mundo inteiro reservaram opções de compra. Quase todas desistiram na década seguinte. O avião consumia muito combustível, e a crise do petróleo de 1973 tornou essa conta proibitiva. Ao romper a barreira do som, produzia um estrondo sônico que levou vários países, os Estados Unidos entre eles, a proibir voos supersônicos civis sobre terra. Na prática, o Concorde só podia acelerar plenamente sobre o oceano.

Os voos comerciais começaram em 21 de janeiro de 1976, com partidas simultâneas da British Airways, de Londres para o Bahrein, e da Air France, de Paris para o Rio de Janeiro, com escala em Dacar. A chegada aos Estados Unidos foi uma batalha à parte. Washington foi liberada naquele mesmo ano. Nova York, depois de disputas judiciais sobre o ruído, só no fim de 1977. A travessia do Atlântico em cerca de três horas e meia tornou-se então a imagem definitiva do avião.

Apenas vinte exemplares foram construídos, incluindo protótipos e aeronaves de pré-série; catorze entraram em serviço com as duas companhias. Era, desde o início, um avião para poucos.

## O fim

Em 25 de julho de 2000, o voo 4590 da Air France caiu logo após decolar de Paris-Charles de Gaulle, em Gonesse, matando todos a bordo e quatro pessoas no solo. A investigação concluiu que uma peça metálica caída de outro avião na pista havia rasgado um pneu, e que os fragmentos perfuraram um tanque de combustível. O acidente levou à suspensão dos voos e a modificações nas aeronaves, como revestimentos de proteção nos tanques e pneus mais resistentes.

O serviço foi retomado no fim de 2001, poucas semanas depois dos atentados de 11 de setembro, num mercado de aviação profundamente abalado. A demanda pelos voos mais caros do mundo não se recuperou, e os custos de manutenção de uma frota com mais de vinte anos só cresciam. Em 2003, as duas companhias anunciaram a aposentadoria: a Air France encerrou os voos comerciais em maio, e a British Airways em 24 de outubro daquele ano. Multidões foram aos aeroportos para ver os últimos pousos.

## O que ficou

Hoje, os Concordes repousam em museus dos dois lados do Atlântico, de Le Bourget a Nova York, de Washington a Barbados. Nos últimos anos, novos projetos de aviões supersônicos civis voltaram a ser anunciados, prometendo resolver os problemas de ruído e de consumo que condenaram o pioneiro. Nenhum deles, por enquanto, transporta passageiros.

O Concorde permanece como um paradoxo: um triunfo de engenharia que nunca foi um sucesso comercial, e um símbolo de luxo cuja verdadeira raridade não era o champanhe a bordo, mas algo mais difícil de comprar. Horas inteiras de vida, devolvidas a cada travessia. Desde 2003, o mundo voa mais devagar do que voava antes.`,
      en: `There was a time when one could leave London in the morning and arrive in New York, by local time, before the hour of departure. It was not merely a trick of time zones: it was Concorde, the only passenger aircraft to operate regularly at supersonic speed for almost three decades. For those who flew on it the memory is always the same: the push in the back on take-off, the sky darkening through the small window, the figure on the cabin display moving from Mach 1 to Mach 2 while lunch was served. For those who never flew, it remains the purest image of what luxury can mean: not an excess of things, but an excess of time.

## A treaty in the shape of an aircraft

Concorde was born of a diplomatic agreement. In November 1962 the governments of the United Kingdom and France signed a treaty to develop a supersonic airliner together. Neither country had the means to face a project of that scale alone, and both feared falling behind the United States. The division of labour between the British Aircraft Corporation and Sud Aviation, later Aérospatiale, was meticulous: the French took the wings and the centre fuselage, the British the nose, the tail and the engines, and each country had its own final assembly line, one in Toulouse and one in Filton. Two ministries, two languages, one aircraft.

Even the name was negotiated. The French wrote Concorde; the British, for a while, Concord. In 1967 the British minister Tony Benn announced that the United Kingdom would adopt the French spelling, and defended the final letter with a good-humoured list of words it would stand for, from Excellence to Europe. Concord, after all, began with the dictionary.

The first prototype took off from Toulouse on 2 March 1969. Just over a month later, on 9 April, the second prototype flew from Filton in England. That same year man would walk on the Moon. The decade believed the future would arrive quickly, and Concorde seemed proof of it.

## The race

Concorde was not alone. In the Soviet Union the Tupolev Tu-144, so similar in silhouette that the Western press nicknamed it Concordski, first flew on the last day of 1968, weeks ahead of its European rival. But the Soviet aircraft suffered a tragic accident at the Paris Air Show in 1973 and had a very short commercial career at the end of that decade.

In the United States Boeing worked on an even larger and faster supersonic aircraft, with government funding. In 1971 the American Congress cut the money, in the face of rising costs and environmental opposition. The race that should have had three runners ended with a single aircraft in regular service.

## Mach 2 at the edge of the stratosphere

The delicately curved delta wing was its most recognisable feature. It allowed efficient flight above the speed of sound, but demanded very high angles of attack on take-off and landing. That is why the aircraft's nose was hinged: it drooped in those phases so the pilots could see the runway, and rose in cruise to sharpen the aerodynamic profile. The four Olympus engines, developed by Rolls-Royce and SNECMA, used reheat for take-off and to push through the sound barrier.

In cruise Concorde flew at about twice the speed of sound, at altitudes close to 18,000 metres, well above the routes of conventional aircraft and most turbulence. Up there the sky was visibly darker, and many passengers reported seeing the curvature of the horizon. Friction with the air heated the fuselage so much that it expanded by several centimetres during flight. The aircraft literally grew as it crossed the ocean.

> Speed, once it becomes routine, turns into something else: time given back.

## The fastest cabin in the world

The cabin was surprisingly narrow, with around a hundred seats in rows of two and windows the size of a hand. Space was not the luxury. The luxury was the clock. A crossing between London or Paris and New York took about three and a half hours, less than half the time of an ordinary flight. In 1996 a British Airways Concorde flew from New York to London in under three hours, a record no passenger aircraft has beaten since.

On board, the service matched the ambition: champagne, caviar, porcelain, a carefully chosen wine list. The passengers were executives returning home the same day, film stars, musicians, heads of state. In 1985 the singer Phil Collins played the Live Aid concert in London, boarded Concorde and performed hours later at the same event in Philadelphia. No other means of transport allowed one to stand on two continents' stages on the same day.

## The boom and the lost orders

In the 1960s dozens of airlines around the world took out purchase options. Almost all gave them up in the following decade. The aircraft burned a great deal of fuel, and the oil crisis of 1973 made that arithmetic prohibitive. Breaking the sound barrier produced a sonic boom that led several countries, the United States among them, to ban civil supersonic flight over land. In practice Concorde could only accelerate fully over the ocean.

Commercial flights began on 21 January 1976, with simultaneous departures by British Airways, from London to Bahrain, and Air France, from Paris to Rio de Janeiro via Dakar. Getting into the United States was a battle of its own. Washington was cleared that same year. New York, after court disputes over noise, only at the end of 1977. The Atlantic crossing in about three and a half hours then became the aircraft's defining image.

Only twenty were built, including prototypes and pre-production aircraft; fourteen entered service with the two airlines. It was, from the start, an aircraft for the few.

## The end

On 25 July 2000 Air France Flight 4590 crashed shortly after taking off from Paris-Charles de Gaulle, at Gonesse, killing everyone on board and four people on the ground. The investigation concluded that a metal strip that had fallen from another aircraft onto the runway had torn a tyre, and that the fragments punctured a fuel tank. The accident led to the grounding of the fleet and to modifications to the aircraft, such as protective linings in the tanks and stronger tyres.

Service resumed at the end of 2001, a few weeks after the attacks of 11 September, in a deeply shaken aviation market. Demand for the most expensive flights in the world did not recover, and the cost of maintaining a fleet more than twenty years old kept rising. In 2003 both airlines announced its retirement: Air France ended commercial flights in May, and British Airways on 24 October that year. Crowds went to the airports to watch the last landings.

## What remains

Today the Concordes rest in museums on both sides of the Atlantic, from Le Bourget to New York, from Washington to Barbados. In recent years new civil supersonic projects have been announced again, promising to solve the noise and fuel problems that doomed the pioneer. None of them, so far, carries passengers.

Concorde remains a paradox: a triumph of engineering that was never a commercial success, and a symbol of luxury whose true rarity was not the champagne on board but something harder to buy. Whole hours of life, given back on every crossing. Since 2003 the world has flown more slowly than it used to.`,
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
      pt: `Andrea di Pietro della Gondola nasceu em Pádua em 1508 e começou a vida como canteiro, trabalhando a pedra. Aos treze anos já era aprendiz numa oficina; pouco depois mudou-se para Vicenza, onde passou anos esculpindo portais, colunas e lápides. Nada indicava que aquele artesão se tornaria o arquiteto mais imitado da história do Ocidente, nem que a sua ideia de casa de campo atravessaria o Atlântico e acabaria impressa nas fachadas de mansões, universidades e sedes de governo. A história de Palladio é a de um homem que aprendeu a desenhar a nobreza com as mãos sujas de pó.

## O canteiro e o humanista

Por volta de 1537, Andrea trabalhava numa obra em Cricoli, nos arredores de Vicenza, na villa do humanista Gian Giorgio Trissino. Poeta, erudito e diplomata, Trissino reconheceu no jovem canteiro um talento que ia além do cinzel. Tomou-o sob a sua proteção, deu-lhe livros, ensinou-lhe latim, matemática e os princípios de Vitrúvio, o arquiteto romano cujo tratado era a bíblia dos humanistas.

Trissino levou-o a Roma no início da década de 1540. Andrea passou meses medindo e desenhando as ruínas antigas: templos, termas, arcos, teatros. Voltaria à cidade outras vezes. Foi também Trissino quem lhe deu o nome pelo qual a história o conhece: Palladio, uma alusão a Palas Atena, a deusa da sabedoria, e a uma figura do poema épico que o próprio Trissino escrevia. O canteiro de Pádua entrava na Renascença com nome de herói clássico.

## Uma arquitetura para a terra firme

No século XVI, a República de Veneza voltava-se cada vez mais para o continente. As rotas marítimas que tinham feito a sua fortuna estavam ameaçadas pelos otomanos e pela abertura do caminho atlântico para as Índias. As famílias patrícias, cujas riquezas tinham sido construídas no mar, passaram a investir em terras agrícolas no Vêneto, drenando pântanos e plantando cereais. Precisavam de casas que fossem, ao mesmo tempo, sede de uma exploração rural e afirmação de dignidade.

Palladio respondeu com uma síntese nova. Tomou da Antiguidade o pórtico com frontão, até então associado a templos, e aplicou-o à fachada da casa, convencido de que os romanos também o usavam nas suas residências. Organizou plantas simétricas em torno de um salão central, com proporções derivadas de relações matemáticas simples, as mesmas que regiam a harmonia musical. E integrou à composição as alas de serviço, as barchesse, que abrigavam celeiros, estábulos e adegas sem diminuir a nobreza do corpo principal. A fazenda e o palácio passaram a ser um só desenho.

> A grandeza, em Palladio, não vem do excesso. Vem da proporção.

## A Basílica e a cidade

O primeiro grande triunfo veio em Vicenza. Em 1549, Palladio venceu a disputa para envolver o velho Palazzo della Ragione, a sede do governo municipal, numa nova pele de pedra. Desenhou duas ordens de arcadas sobrepostas, apoiadas num motivo que repetiu em toda a volta do edifício: um arco ladeado por duas aberturas retangulares menores. O motivo já existia antes dele, mas ficou para sempre associado ao seu nome. Em inglês, até hoje, chama-se janela palladiana.

A cidade transformou-se num laboratório. Palácios para as famílias nobres de Vicenza, como o Palazzo Chiericati e o Palazzo Thiene, mostraram que a mesma linguagem servia tanto à rua quanto ao campo. No fim da vida, Palladio desenhou o Teatro Olimpico, inspirado nos teatros romanos que estudara. Morreu em 1580, pouco depois do início da obra, que foi concluída por Vincenzo Scamozzi. É o mais antigo teatro coberto do mundo que conserva o seu cenário original.

## As villas

Foi no campo, porém, que Palladio deixou a sua obra mais influente. Em Maser, a Villa Barbaro, construída para os irmãos Daniele e Marcantonio Barbaro, reúne a arquitetura de Palladio e, nos interiores, os afrescos de Paolo Veronese, que abrem paredes inteiras em paisagens, colunatas e figuras fingidas que espiam por portas pintadas. Daniele Barbaro, erudito e homem da Igreja, publicou uma tradução comentada de Vitrúvio ilustrada pelo próprio Palladio.

À beira do rio Brenta, a Villa Foscari, conhecida como La Malcontenta, ergue-se sobre um embasamento alto, com um pórtico voltado para a água: era pelo rio que os venezianos chegavam, de barco, para a temporada no campo. Em Fanzolo, a Villa Emo estende as suas barchesse em linha reta diante dos campos, uma fazenda que parece um templo.

## A Rotonda

A mais célebre das suas obras, a Villa Almerico Capra, conhecida como La Rotonda, foi iniciada por volta de 1567 numa colina nos arredores de Vicenza, para o prelado Paolo Almerico, que voltava de uma carreira em Roma. Não era uma fazenda, mas um retiro. É quase um manifesto: um volume quadrado coroado por uma cúpula, com quatro pórticos idênticos voltados para os quatro lados da paisagem. Não há fachada principal; todas o são. De cada pórtico, a vista é diferente, e a casa parece existir para olhar o mundo em todas as direções.

A obra foi concluída depois da morte do arquiteto, por Scamozzi. Mais de dois séculos depois, em 1786, Goethe visitou-a durante a sua viagem à Itália e deixou registrada a admiração pela casa e pelo arquiteto. A Rotonda tornou-se, desde então, um destino de peregrinação para quem estuda ou ama a arquitetura.

## Os Quatro Livros

Em 1570, Palladio publicou em Veneza *I quattro libri dell’architettura*. O tratado reunia regras sobre materiais e ordens clássicas, levantamentos de edifícios antigos e as plantas de suas próprias obras, ilustradas com xilogravuras precisas e acompanhadas de medidas. Era um livro prático, escrito por quem tinha construído, e não apenas teorizado.

Foi o livro, mais do que os edifícios, que levou a sua influência muito além do Vêneto. Pela primeira vez, um arquiteto podia ser copiado sem ser visitado.

## Uma descendência sem fronteiras

No século XVII, o inglês Inigo Jones estudou as obras de Palladio na Itália, com um exemplar dos Quatro Livros anotado à mão, e trouxe a sua linguagem para a Inglaterra. No século XVIII, o conde de Burlington fez do palladianismo um estilo nacional, de que a Chiswick House, nos arredores de Londres, é um exemplo emblemático. As casas de campo da aristocracia britânica, de pórticos brancos sobre gramados, nasceram dessa importação.

Do outro lado do Atlântico, Thomas Jefferson, leitor atento dos Quatro Livros, desenhou Monticello e a Universidade da Virgínia sob a mesma inspiração. As colunas e frontões das casas de fazenda do sul dos Estados Unidos e de tantos edifícios públicos americanos descendem dessa linhagem. Em 2010, a Câmara dos Representantes dos Estados Unidos aprovou uma resolução reconhecendo Palladio como uma influência fundadora da arquitetura do país.

Em 1994, a UNESCO inscreveu a cidade de Vicenza na Lista do Patrimônio Mundial; em 1996, a inscrição foi ampliada para incluir as villas palladianas do Vêneto.

## Por que ainda importa

Cada vez que uma casa se ergue sobre um embasamento, abre-se num pórtico de colunas e organiza os cômodos em torno de um eixo, repete-se, consciente ou não, uma lição de Palladio. Sua ideia de villa, uma casa em diálogo com a terra, digna sem ostentação, regida por proporções, continua a ser uma das definições mais duradouras do que significa viver bem. O canteiro de Pádua ensinou aos ricos de cinco séculos uma coisa que o dinheiro sozinho não compra: a medida certa.`,
      en: `Andrea di Pietro della Gondola was born in Padua in 1508 and began life as a stonemason, working the stone. At thirteen he was already an apprentice in a workshop; soon afterwards he moved to Vicenza, where he spent years carving doorways, columns and tombstones. Nothing suggested that this craftsman would become the most imitated architect in the history of the West, nor that his idea of a country house would cross the Atlantic and end up stamped on the façades of mansions, universities and seats of government. Palladio's story is that of a man who learned to draw nobility with dust on his hands.

## The stonemason and the humanist

Around 1537 Andrea was working on a building site at Cricoli, outside Vicenza, at the villa of the humanist Gian Giorgio Trissino. Poet, scholar and diplomat, Trissino saw in the young mason a talent that went beyond the chisel. He took him under his protection, gave him books, taught him Latin, mathematics and the principles of Vitruvius, the Roman architect whose treatise was the humanists' bible.

Trissino took him to Rome in the early 1540s. Andrea spent months measuring and drawing the ancient ruins: temples, baths, arches, theatres. He would return to the city several times. It was also Trissino who gave him the name by which history knows him: Palladio, an allusion to Pallas Athena, goddess of wisdom, and to a figure in the epic poem Trissino himself was writing. The mason from Padua entered the Renaissance with the name of a classical hero.

## An architecture for the mainland

In the sixteenth century the Republic of Venice was turning more and more towards the mainland. The sea routes that had made its fortune were threatened by the Ottomans and by the opening of the Atlantic route to the Indies. The patrician families, whose wealth had been built at sea, began investing in farmland in the Veneto, draining marshes and planting grain. They needed houses that were at once the seat of a working estate and a statement of dignity.

Palladio answered with a new synthesis. He took from antiquity the pedimented portico, until then associated with temples, and applied it to the front of a house, convinced that the Romans had also used it on their homes. He organised symmetrical plans around a central hall, with proportions derived from simple mathematical ratios, the same that governed musical harmony. And he brought into the composition the service wings, the barchesse, which housed granaries, stables and cellars without diminishing the nobility of the main block. Farm and palace became a single design.

> Grandeur, in Palladio, does not come from excess. It comes from proportion.

## The Basilica and the city

The first great triumph came in Vicenza. In 1549 Palladio won the contest to wrap the old Palazzo della Ragione, the seat of the city government, in a new skin of stone. He designed two tiers of superimposed arcades, resting on a motif he repeated all the way round the building: an arch flanked by two smaller rectangular openings. The motif existed before him, but it became forever tied to his name. In English it is still called the Palladian window.

The city became a laboratory. Palaces for the noble families of Vicenza, such as the Palazzo Chiericati and the Palazzo Thiene, showed that the same language served the street as well as the countryside. At the end of his life Palladio designed the Teatro Olimpico, inspired by the Roman theatres he had studied. He died in 1580, shortly after work began, and it was completed by Vincenzo Scamozzi. It is the oldest indoor theatre in the world to keep its original stage set.

## The villas

It was in the countryside, however, that Palladio left his most influential work. At Maser, the Villa Barbaro, built for the brothers Daniele and Marcantonio Barbaro, brings together Palladio's architecture and, inside, the frescoes of Paolo Veronese, which open whole walls onto landscapes, colonnades and painted figures peering through painted doors. Daniele Barbaro, a scholar and churchman, published an annotated translation of Vitruvius illustrated by Palladio himself.

On the banks of the Brenta, the Villa Foscari, known as La Malcontenta, rises on a high base, with a portico facing the water: it was by river that Venetians arrived, by boat, for the country season. At Fanzolo, the Villa Emo stretches its barchesse in a straight line before the fields, a farm that looks like a temple.

## La Rotonda

The most celebrated of his works, the Villa Almerico Capra, known as La Rotonda, was begun around 1567 on a hill outside Vicenza for the prelate Paolo Almerico, who was returning from a career in Rome. It was not a farm but a retreat. It is almost a manifesto: a square block crowned by a dome, with four identical porticoes facing the four sides of the landscape. There is no main façade; every side is one. From each portico the view is different, and the house seems to exist in order to look at the world in every direction.

The work was completed after the architect's death, by Scamozzi. More than two centuries later, in 1786, Goethe visited it during his Italian journey and recorded his admiration for the house and its architect. La Rotonda has been a place of pilgrimage ever since for those who study or love architecture.

## The Four Books

In 1570 Palladio published in Venice *I quattro libri dell’architettura*. The treatise brought together rules on materials and the classical orders, surveys of ancient buildings and the plans of his own works, illustrated with precise woodcuts and accompanied by measurements. It was a practical book, written by someone who had built, not merely theorised.

It was the book, more than the buildings, that carried his influence far beyond the Veneto. For the first time an architect could be copied without being visited.

## A lineage without borders

In the seventeenth century the Englishman Inigo Jones studied Palladio's works in Italy, with a hand-annotated copy of the Four Books, and brought his language to England. In the eighteenth century the Earl of Burlington made Palladianism a national style, of which Chiswick House, outside London, is an emblematic example. The country houses of the British aristocracy, white porticoes above lawns, were born of that import.

Across the Atlantic, Thomas Jefferson, a close reader of the Four Books, designed Monticello and the University of Virginia under the same inspiration. The columns and pediments of plantation houses in the American South, and of so many American public buildings, descend from that lineage. In 2010 the United States House of Representatives passed a resolution recognising Palladio as a founding influence on the country's architecture.

In 1994 UNESCO inscribed the city of Vicenza on the World Heritage List; in 1996 the inscription was extended to include the Palladian villas of the Veneto.

## Why it still matters

Each time a house rises on a base, opens into a columned portico and arranges its rooms along an axis, a lesson of Palladio is repeated, consciously or not. His idea of the villa, a house in dialogue with the land, dignified without ostentation, governed by proportion, remains one of the most enduring definitions of what it means to live well. The mason from Padua taught five centuries of the rich something money alone cannot buy: the right measure.`,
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
