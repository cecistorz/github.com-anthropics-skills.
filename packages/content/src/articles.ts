import type { ArticleSource } from "./types.js";

/**
 * Launch-edition reference articles. Every factual claim here refers to the established
 * historical record and must pass the newsroom's fact-check before any republication.
 * No quotes, sources or personalities are invented. Bylines are institutional.
 */
const EDITORS = { pt: "A Redação", en: "The Editors" };
const STUDIO = (pt: string, en: string) => ({ pt: `Ilustração: Estúdio HLJ — ${pt}`, en: `Illustration: HLJ Studio — ${en}` });
const LAUNCH = "2026-12-06";
const published = [{ date: LAUNCH, kind: "published" as const, note: { pt: "Publicado na edição de lançamento.", en: "Published in the launch edition." } }];

export const articles: ArticleSource[] = [
  {
    slug: "place-vendome-the-octagon-of-light",
    section: "high-jewellery",
    template: "longform",
    access: "open",
    title: { pt: "Place Vendôme, o octógono da luz", en: "Place Vendôme, the octagon of light" },
    dek: {
      pt: "Como uma praça real do século XVII se tornou o endereço mais disputado da alta joalheria mundial.",
      en: "How a royal square of the seventeenth century became the most coveted address in high jewellery.",
    },
    byline: EDITORS,
    publishedAt: LAUNCH,
    updatedAt: LAUNCH,
    plate: { motif: "colonnade", tone: "obsidian", caption: STUDIO("a coluna e as fachadas de Hardouin-Mansart.", "the column and Hardouin-Mansart's façades.") },
    tags: ["paris", "jewellery", "architecture"],
    revisions: published,
    body: {
      pt: `Poucos lugares no mundo concentram tanto valor por metro quadrado quanto a Place Vendôme. Numa manhã comum, o visitante atravessa um octógono de pedra clara, quase vazio, onde nada parece estar à venda: não há letreiros luminosos, não há vitrines que gritem, não há multidão. Atrás das janelas altas, porém, guardam-se algumas das pedras mais caras do planeta. A praça não nasceu para isso. Nasceu para glorificar um rei, sobreviveu a duas revoluções e a uma guerra civil, e só no fim do século XIX descobriu a vocação que a tornaria o endereço mais disputado da alta joalheria.

## Uma praça para Luís XIV

No fim do século XVII, Paris ainda não tinha uma grande praça dedicada ao monarca que transformara a França na potência dominante da Europa. O ministro Louvois escolheu um terreno a oeste do Louvre, onde ficava o palácio do duque de Vendôme, filho bastardo de Henrique IV. O nome do duque sobreviveria a tudo o que viria depois.

O projeto coube a Jules Hardouin-Mansart, o arquiteto de Versalhes. A primeira versão, iniciada na década de 1680, foi abandonada por falta de recursos. A segunda, de 1699, é a que conhecemos: um espaço fechado, de cantos chanfrados, que dão à praça a forma octogonal reconhecível de qualquer ângulo. No centro, uma estátua equestre de Luís XIV, obra de François Girardon, foi inaugurada naquele mesmo ano. A praça chamava-se então Place Louis-le-Grand.

## Fachadas antes das casas

O método de construção é a chave para entender a beleza da praça. A Coroa ergueu primeiro as fachadas, desenhadas por Mansart com uma disciplina rigorosa: arcadas no térreo, pilastras colossais unindo os dois andares nobres, telhados de ardósia com mansardas. Só depois os lotes foram vendidos, e cada comprador construiu a sua residência por trás de uma frente que não podia alterar.

O resultado é uma unidade raríssima. Atrás das fachadas idênticas, cada casa tem plantas, pátios e interiores próprios; na praça, porém, tudo fala com uma só voz. Os primeiros proprietários foram sobretudo financistas e arrendatários de impostos, a nova riqueza do reinado. O escocês John Law, cujo sistema de papel-moeda incendiou Paris por volta de 1720 antes de ruir, chegou a adquirir imóveis no local. Desde a origem, portanto, a praça foi um endereço de dinheiro.

## Um metro na parede

No número 13, o antigo palacete de Bourvallais abriga há mais de dois séculos o Ministério da Justiça, a Chancellerie. Na sua fachada, à altura do olhar, há um detalhe que escapa à maioria dos turistas: uma régua de mármore com a marca de um metro. Durante a Revolução, quando o sistema métrico foi criado, padrões como esse foram instalados em pontos de Paris para que os cidadãos se familiarizassem com a nova medida. O da Place Vendôme é um dos dois que ainda restam na cidade.

A Revolução também levou a estátua do rei. Em 1792, a obra de Girardon foi derrubada e fundida, e a praça mudou de nome mais de uma vez. O octógono, porém, permaneceu intacto. Uma arquitetura feita para durar sobrevivia aos homens que a encomendaram.

## A coluna de Napoleão

Entre 1806 e 1810, Napoleão ergueu no centro da praça uma coluna de cerca de 44 metros, inspirada na Coluna de Trajano, em Roma. O revestimento de bronze, segundo a tradição, foi fundido com o metal de canhões tomados aos exércitos russo e austríaco depois de Austerlitz. Um friso em espiral narra a campanha de 1805, e no topo foi colocada uma estátua do imperador.

A história do monumento é um resumo das convulsões políticas da França. Com a Restauração, a estátua de Napoleão foi retirada. A Monarquia de Julho recolocou o imperador no alto, agora de sobrecasaca. O Segundo Império trocou-o por uma figura à romana. Em maio de 1871, durante a Comuna de Paris, a coluna foi derrubada como símbolo do despotismo militar. O pintor Gustave Courbet, ligado à Comuna, foi depois responsabilizado e condenado a arcar com os custos da reconstrução, e terminou os seus dias exilado na Suíça. A coluna foi reerguida na década de 1870 e é a que se vê hoje.

> A Place Vendôme é uma lição de proporção: nada nela grita, e tudo nela é lembrado.

## A rua que trouxe o luxo

A transformação da praça em vitrine do luxo começou ao seu lado. Na década de 1850, o barão Haussmann redesenhava Paris, e a rue de la Paix, que liga a Place Vendôme à futura Ópera Garnier, tornava-se a via mais elegante da cidade. Em 1858, o inglês Charles Frederick Worth abriu ali, no número 7, a casa que daria origem à alta-costura moderna. Ourives, perfumistas e chapeleiros seguiram-no. A rue de la Paix tornou-se o caminho natural entre a vida social da Ópera e a riqueza discreta da praça.

Faltava apenas que alguém desse o passo final e se instalasse no próprio octógono.

## A chegada dos joalheiros

Em 1893, Frédéric Boucheron abriu a sua loja no número 26, no canto mais ensolarado da praça. Conta-se que escolheu o endereço pela luz, que fazia as pedras brilharem nas vitrines; seja como for, foi o primeiro dos grandes joalheiros contemporâneos a chegar. Cinco anos depois, em 1898, o suíço César Ritz inaugurou o seu hotel no número 15, num antigo palacete da praça. O Ritz trouxe uma clientela internacional que permanecia semanas em Paris, com tempo e dinheiro para escolher uma joia.

Os vizinhos vieram depressa. Em 1906, Van Cleef & Arpels abriu no número 22, fruto do casamento de Alfred Van Cleef com Estelle Arpels e da sociedade com os irmãos dela. Em 1907, a Chaumet instalou-se no número 12, o mesmo edifício onde Frédéric Chopin morrera em 1849. No período entre as guerras, a costureira Elsa Schiaparelli levou o seu salão para o número 21, e Coco Chanel, que tinha a sua casa na vizinha rue Cambon, fez do Ritz a sua residência por mais de três décadas.

## O hotel e a praça

O Ritz e os joalheiros cresceram juntos, e a relação é menos romântica do que parece: é uma questão de geografia. O hóspede que atravessa a praça a pé, sem pressa, entra num salão privado onde uma peça é tirada do cofre só para ele. A alta joalheria não depende de tráfego, depende de proximidade. A praça oferece as duas coisas que esse comércio exige: uma clientela que permanece na cidade e um cenário que garante, por si só, que aquele é o lugar certo.

O hotel fechou em 2012 para uma reforma completa e só reabriu em 2016. Durante esses anos, a praça manteve a sua rotina, prova de que o endereço já não dependia de nenhum ocupante isolado.

## Por que o endereço ainda importa

Hoje, quase todas as grandes casas de joalheria e várias de alta relojoaria mantêm salões na praça ou nas ruas imediatamente vizinhas. Em uma era de comércio digital, a escolha pode parecer anacrônica. Não é. Uma esmeralda de muitos quilates não se compra por uma fotografia. Compra-se depois de vê-la à luz do dia, de senti-la na mão, de ouvir a história da pedra e da oficina que a lapidou.

A praça oferece aquilo que não se transmite por tela: a escala humana das fachadas, o silêncio de um salão no primeiro andar, a luz natural sobre uma pedra. Para as casas de alta joalheria, estar ali é declarar continuidade, e continuidade, neste ofício, é a forma mais elevada de confiança. Três séculos depois de Mansart desenhar as suas fachadas sem saber quem moraria atrás delas, o octógono continua a fazer o que sempre fez melhor: dar dignidade ao dinheiro.`,
      en: `Few places in the world concentrate as much value per square metre as Place Vendôme. On an ordinary morning the visitor crosses an octagon of pale stone, almost empty, where nothing seems to be for sale: no illuminated signs, no shouting windows, no crowd. Behind the tall windows, however, are kept some of the most expensive stones on earth. The square was not built for this. It was built to glorify a king, survived two revolutions and a civil war, and only at the end of the nineteenth century discovered the calling that would make it the most coveted address in high jewellery.

## A square for Louis XIV

At the end of the seventeenth century Paris still had no great square dedicated to the monarch who had made France the dominant power in Europe. The minister Louvois chose a site west of the Louvre, occupied by the mansion of the Duke of Vendôme, an illegitimate son of Henri IV. The duke's name would outlive everything that came after.

The design fell to Jules Hardouin-Mansart, the architect of Versailles. A first version, begun in the 1680s, was abandoned for lack of funds. The second, of 1699, is the one we know: an enclosed space with cut corners that give the square the octagonal form recognisable from any angle. At its centre an equestrian statue of Louis XIV by François Girardon was unveiled that same year. The square was then called Place Louis-le-Grand.

## Façades before houses

The way it was built is the key to its beauty. The Crown raised the façades first, designed by Mansart with strict discipline: arcades on the ground floor, giant pilasters binding the two principal storeys, slate roofs with dormers. Only then were the plots sold, and each buyer built a residence behind a front he was not allowed to alter.

The result is a rare unity. Behind identical façades each house has its own plan, courtyards and interiors; on the square, however, everything speaks with one voice. The first owners were mostly financiers and tax farmers, the new wealth of the reign. The Scot John Law, whose paper-money system set Paris alight around 1720 before collapsing, acquired property there. From the start, then, the square was an address of money.

## A metre on the wall

At number 13 the former Hôtel de Bourvallais has housed the Ministry of Justice, the Chancellerie, for more than two centuries. On its façade, at eye level, is a detail most tourists miss: a marble rule marking one metre. During the Revolution, when the metric system was created, standards like this were set up around Paris so that citizens could grow used to the new measure. The one on Place Vendôme is one of only two still left in the city.

The Revolution also took the king's statue. In 1792 Girardon's work was pulled down and melted, and the square changed its name more than once. The octagon, however, remained intact. An architecture made to last was outliving the men who had commissioned it.

## Napoleon's column

Between 1806 and 1810 Napoleon raised at the centre of the square a column some 44 metres high, modelled on Trajan's Column in Rome. Its bronze cladding was cast, by tradition, from cannon taken from the Russian and Austrian armies after Austerlitz. A spiral frieze tells the story of the 1805 campaign, and a statue of the emperor was set on top.

The monument's history is a summary of France's political upheavals. Under the Restoration Napoleon's statue was removed. The July Monarchy put the emperor back on top, now in a frock coat. The Second Empire replaced him with a figure in Roman dress. In May 1871, during the Paris Commune, the column was pulled down as a symbol of military despotism. The painter Gustave Courbet, associated with the Commune, was later held responsible and ordered to pay for the reconstruction, and ended his days in exile in Switzerland. The column was raised again in the 1870s and is the one that stands today.

> Place Vendôme is a lesson in proportion: nothing in it shouts, and everything in it is remembered.

## The street that brought luxury

The square's transformation into a showcase for luxury began next door. In the 1850s Baron Haussmann was redrawing Paris, and the rue de la Paix, which links Place Vendôme to the future Opéra Garnier, was becoming the most elegant street in the city. In 1858 the Englishman Charles Frederick Worth opened at number 7 the house that would give rise to modern haute couture. Goldsmiths, perfumers and milliners followed him. The rue de la Paix became the natural route between the social life of the Opéra and the discreet wealth of the square.

All that was missing was someone to take the final step and settle in the octagon itself.

## The arrival of the jewellers

In 1893 Frédéric Boucheron opened his shop at number 26, in the sunniest corner of the square. He is said to have chosen the address for its light, which made the stones sparkle in the windows; whatever the reason, he was the first of the great contemporary jewellers to arrive. Five years later, in 1898, the Swiss César Ritz opened his hotel at number 15, in a former mansion on the square. The Ritz brought an international clientele who stayed in Paris for weeks, with time and money to choose a jewel.

The neighbours came quickly. In 1906 Van Cleef & Arpels opened at number 22, born of Alfred Van Cleef's marriage to Estelle Arpels and his partnership with her brothers. In 1907 Chaumet settled at number 12, the very building where Frédéric Chopin had died in 1849. Between the wars the couturière Elsa Schiaparelli moved her salon to number 21, and Coco Chanel, whose house was in the nearby rue Cambon, made the Ritz her home for more than three decades.

## The hotel and the square

The Ritz and the jewellers grew up together, and the relationship is less romantic than it looks: it is a matter of geography. The guest who crosses the square on foot, unhurried, enters a private salon where a piece is taken out of the safe for him alone. High jewellery does not depend on passing trade; it depends on proximity. The square offers the two things this business requires: a clientele that stays in the city and a setting that guarantees, by itself, that this is the right place.

The hotel closed in 2012 for a complete renovation and reopened only in 2016. Throughout those years the square kept to its routine, proof that the address no longer depended on any single occupant.

## Why the address still matters

Today almost all the great jewellery houses, and several of the great watchmakers, keep salons on the square or in the streets immediately around it. In an age of digital commerce the choice may seem anachronistic. It is not. An emerald of many carats is not bought from a photograph. It is bought after seeing it in daylight, feeling it in the hand, hearing the story of the stone and of the workshop that cut it.

The square offers what no screen can transmit: the human scale of the façades, the hush of a first-floor salon, daylight falling on a stone. For the houses of high jewellery, to be there is to declare continuity, and continuity, in this craft, is the highest form of trust. Three centuries after Mansart drew his façades without knowing who would live behind them, the octagon still does what it has always done best: it lends dignity to money.`,
    },
  },
  {
    slug: "the-tourbillon-two-centuries-on",
    section: "haute-horlogerie",
    template: "feature",
    access: "open",
    title: { pt: "O turbilhão, dois séculos depois", en: "The tourbillon, two centuries on" },
    dek: {
      pt: "Patenteado por Breguet em 1801 para vencer a gravidade, o mecanismo sobrevive como a assinatura máxima do ofício.",
      en: "Patented by Breguet in 1801 to defeat gravity, the mechanism endures as the ultimate signature of the craft.",
    },
    byline: EDITORS,
    publishedAt: LAUNCH,
    updatedAt: LAUNCH,
    plate: { motif: "dial", tone: "midnight", caption: STUDIO("estudo de uma gaiola giratória.", "study of a rotating cage.") },
    tags: ["breguet", "complications"],
    revisions: published,
    body: {
      pt: `Em 26 de junho de 1801, Abraham-Louis Breguet obteve em Paris a patente de um dispositivo que chamou de tourbillon. O problema que ele queria resolver era concreto: um relógio de bolso passa a maior parte do tempo na vertical, e nessa posição a gravidade puxa o órgão regulador sempre na mesma direção, introduzindo erros.

A solução foi tão elegante quanto audaciosa. Breguet montou o escapamento e o balanço dentro de uma pequena gaiola que gira sobre si mesma, normalmente uma vez por minuto. Os erros de posição, em vez de se acumularem, passam a se compensar ao longo de cada rotação.

> O turbilhão não esconde sua complexidade: ele a coloca em movimento, diante dos olhos.

## Um debate que nunca terminou

No pulso, o relógio muda de posição constantemente, e por isso relojoeiros discutem há décadas o ganho real de precisão do turbilhão moderno. A discussão é legítima — e, ainda assim, irrelevante para o seu prestígio. O mecanismo exige centenas de horas de trabalho em peças que pesam frações de grama, e cada gaiola é um exame de mestria.

## Por que ele importa

Para o colecionador, o turbilhão é menos um instrumento de precisão e mais um manifesto. Ele lembra que a relojoaria de alto nível é, antes de tudo, um diálogo com a física conduzido por mãos humanas. Dois séculos depois, a pergunta de Breguet continua aberta: até onde o engenho pode ir para medir o tempo com honestidade?`,
      en: `On 26 June 1801, in Paris, Abraham-Louis Breguet was granted a patent for a device he called the tourbillon. The problem he wished to solve was concrete: a pocket watch spends most of its life upright, and in that position gravity pulls the regulating organ in the same direction, introducing errors.

The solution was as elegant as it was audacious. Breguet mounted the escapement and balance inside a small cage that rotates on itself, typically once a minute. Positional errors, instead of accumulating, cancel each other out over each rotation.

> The tourbillon does not hide its complexity: it sets it in motion, in plain sight.

## A debate that never ended

On the wrist, a watch changes position constantly, which is why watchmakers have argued for decades over the real precision gain of the modern tourbillon. The debate is legitimate — and yet irrelevant to its prestige. The mechanism demands hundreds of hours of work on parts that weigh fractions of a gram, and every cage is an examination of mastery.

## Why it matters

For the collector, the tourbillon is less an instrument of precision than a manifesto. It is a reminder that fine watchmaking is, above all, a dialogue with physics conducted by human hands. Two centuries on, Breguet's question remains open: how far can ingenuity go to measure time honestly?`,
    },
  },
  {
    slug: "what-haute-couture-really-means",
    section: "haute-couture",
    template: "feature",
    access: "open",
    title: { pt: "O que “alta-costura” realmente significa", en: "What “haute couture” really means" },
    dek: {
      pt: "Na França, o termo é uma denominação protegida. Entenda as regras por trás da expressão mais mal utilizada da moda.",
      en: "In France the term is a protected appellation. The rules behind fashion's most misused expression.",
    },
    byline: EDITORS,
    publishedAt: LAUNCH,
    updatedAt: LAUNCH,
    plate: { motif: "drape", tone: "ivory", caption: STUDIO("linhas de um drapeado em musselina.", "lines of a muslin drape.") },
    tags: ["paris", "couture"],
    revisions: published,
    body: {
      pt: `Fala-se de “alta-costura” para descrever quase tudo o que é caro. Na França, porém, haute couture é uma denominação juridicamente protegida, e apenas as casas que cumprem critérios específicos podem utilizá-la.

## As regras

Os critérios, estabelecidos no pós-guerra e revistos ao longo das décadas, exigem essencialmente três coisas: criação sob medida para clientes privados, com provas individuais; um ateliê em Paris com um número mínimo de profissionais em tempo integral; e a apresentação regular de coleções à imprensa parisiense, nas temporadas de janeiro e julho. O status é concedido por uma comissão vinculada ao Ministério da Indústria francês e revisto periodicamente.

> Uma peça de alta-costura não é comprada: é construída em torno de uma pessoa.

## Uma herança de Worth

A organização do ofício remonta a 1868, quando foi criada a câmara sindical da costura parisiense, na esteira de Charles Frederick Worth — o primeiro costureiro a assinar suas criações e a apresentá-las em modelos vivos. A instituição herdeira é hoje a Fédération de la Haute Couture et de la Mode, que também acolhe casas convidadas e membros correspondentes estrangeiros.

## O que está em jogo

Por trás da denominação está um ecossistema frágil: bordadeiras, plumassiers, chapeleiros, sapateiros e ateliês especializados cujo saber se transmite de mão em mão. Proteger o nome é, na prática, proteger esses ofícios. Quando a expressão é usada sem critério, perde-se mais do que precisão vocabular — perde-se a memória de um trabalho que não pode ser industrializado.`,
      en: `“Haute couture” is used to describe almost anything expensive. In France, however, haute couture is a legally protected appellation, and only houses that meet specific criteria may use it.

## The rules

The criteria, established after the war and revised over the decades, essentially require three things: made-to-measure creation for private clients, with individual fittings; an atelier in Paris with a minimum number of full-time staff; and the regular presentation of collections to the Paris press, in the January and July seasons. The status is granted by a commission attached to the French Ministry of Industry and reviewed periodically.

> A couture piece is not bought: it is built around a person.

## A legacy of Worth

The organisation of the craft dates back to 1868, when the trade chamber of Parisian couture was founded in the wake of Charles Frederick Worth — the first couturier to sign his creations and show them on live models. Its successor today is the Fédération de la Haute Couture et de la Mode, which also welcomes guest houses and foreign corresponding members.

## What is at stake

Behind the appellation lies a fragile ecosystem: embroiderers, plumassiers, milliners, shoemakers and specialist ateliers whose knowledge passes from hand to hand. Protecting the name is, in practice, protecting those crafts. When the expression is used carelessly, more than vocabulary is lost — so is the memory of work that cannot be industrialised.`,
    },
  },
  {
    slug: "the-oldest-trophy-in-international-sport",
    section: "yachting",
    template: "feature",
    access: "open",
    title: { pt: "O troféu mais antigo do esporte internacional", en: "The oldest trophy in international sport" },
    dek: {
      pt: "De uma regata ao redor da Ilha de Wight, em 1851, nasceu a America’s Cup — e uma hegemonia de 132 anos.",
      en: "From a race around the Isle of Wight in 1851 came the America’s Cup — and a 132-year reign.",
    },
    byline: EDITORS,
    publishedAt: LAUNCH,
    updatedAt: LAUNCH,
    plate: { motif: "horizon", tone: "green", caption: STUDIO("velas no horizonte do Solent.", "sails on the Solent horizon.") },
    tags: ["regatta", "sailing"],
    revisions: published,
    body: {
      pt: `Em agosto de 1851, a escuna America, construída para um grupo de membros do New York Yacht Club, enfrentou a frota britânica em uma regata ao redor da Ilha de Wight organizada pelo Royal Yacht Squadron. Venceu com folga, e o prêmio — uma taça de prata — atravessou o Atlântico.

## Uma lenda à beira-mar

Reza a tradição que a rainha Vitória, ao perguntar quem estava em segundo lugar, ouviu como resposta: “Majestade, não há segundo.” A frase provavelmente pertence mais ao folclore do que aos registros, mas sobreviveu porque resume o espanto daquele dia.

> “Majestade, não há segundo.” — Tradição oral associada à regata de 1851

## A mais longa sequência do esporte

Doado ao New York Yacht Club como troféu de desafio, por meio de um documento conhecido como Deed of Gift, o prêmio passou a se chamar America’s Cup em homenagem à escuna. O clube o defendeu com sucesso por 132 anos, até 1983, quando o australiano Australia II venceu em Newport.

## Engenharia e tradição

Hoje a competição é um laboratório de engenharia naval, com barcos que parecem voar sobre a água. E, no entanto, permanece regida por um documento do século XIX e pela ideia original de um desafio entre clubes. Talvez seja essa a sua lição mais duradoura: a inovação mais radical pode conviver com a tradição mais estrita — desde que ambas respeitem as mesmas regras.`,
      en: `In August 1851 the schooner America, built for a group of New York Yacht Club members, took on the British fleet in a race around the Isle of Wight organised by the Royal Yacht Squadron. She won comfortably, and the prize — a silver cup — crossed the Atlantic.

## A seaside legend

Tradition holds that Queen Victoria, asking who was in second place, was told: “Your Majesty, there is no second.” The line probably belongs more to folklore than to the record, but it has survived because it captures the astonishment of that day.

> “Your Majesty, there is no second.” — Oral tradition associated with the 1851 race

## The longest streak in sport

Donated to the New York Yacht Club as a challenge trophy through a document known as the Deed of Gift, the prize became the America’s Cup in honour of the schooner. The club defended it successfully for 132 years, until 1983, when Australia’s Australia II won at Newport.

## Engineering and tradition

Today the competition is a laboratory of naval engineering, with boats that seem to fly above the water. And yet it is still governed by a nineteenth-century document and by the original idea of a challenge between clubs. Perhaps this is its most enduring lesson: the most radical innovation can coexist with the strictest tradition — provided both respect the same rules.`,
    },
  },
  {
    slug: "provenance-the-quiet-currency-of-the-auction-room",
    section: "art-collectibles",
    template: "feature",
    access: "open",
    title: { pt: "Procedência, a moeda silenciosa dos leilões", en: "Provenance, the quiet currency of the auction room" },
    dek: {
      pt: "Desde as primeiras vendas londrinas do século XVIII, o valor de uma obra depende tanto da sua história quanto da sua beleza.",
      en: "Since the first London sales of the eighteenth century, a work’s value has depended as much on its history as on its beauty.",
    },
    byline: EDITORS,
    publishedAt: LAUNCH,
    updatedAt: LAUNCH,
    plate: { motif: "arches", tone: "bordeaux", caption: STUDIO("galeria em arcadas.", "an arcaded gallery.") },
    tags: ["auctions", "provenance"],
    revisions: published,
    body: {
      pt: `Em março de 1744, o livreiro Samuel Baker conduziu em Londres a venda de uma biblioteca — o episódio que a Sotheby’s considera sua origem. Em dezembro de 1766, James Christie realizou seu primeiro leilão, também em Londres. Nasciam ali as duas casas que, mais de dois séculos depois, ainda dominam o mercado.

## O que se compra num leilão

Quem arremata uma obra compra um objeto e, junto com ele, uma narrativa: quem o encomendou, por quais coleções passou, onde foi exposto, quais estudiosos o examinaram. Essa cadeia documental — a procedência — pode multiplicar o valor de uma peça ou torná-la invendável.

> Um objeto sem história é apenas um objeto. Com história, torna-se um documento.

## O caso extremo

Em novembro de 2017, o Salvator Mundi, atribuído a Leonardo da Vinci, foi vendido pela Christie’s em Nova York por US$ 450,3 milhões, incluindo taxas — o maior valor já pago por uma pintura em leilão. A atribuição continua a ser debatida por especialistas, o que torna o caso um estudo exemplar sobre como autoria, restauro e documentação moldam o preço.

## A disciplina do colecionador

Para quem coleciona com seriedade, a procedência não é burocracia: é a proteção contra falsificações, contra objetos de origem ilícita e contra arrependimentos. As melhores coleções são construídas com paciência, com pareceres independentes e com a disposição de recusar uma peça bela quando sua história não se sustenta.`,
      en: `In March 1744 the bookseller Samuel Baker conducted the sale of a library in London — the event Sotheby’s regards as its origin. In December 1766 James Christie held his first auction, also in London. So were born the two houses that, more than two centuries later, still dominate the market.

## What is bought at auction

Whoever wins a lot buys an object and, with it, a narrative: who commissioned it, which collections it passed through, where it was exhibited, which scholars examined it. That documentary chain — provenance — can multiply a piece’s value or render it unsaleable.

> An object without a history is merely an object. With a history, it becomes a document.

## The extreme case

In November 2017 the Salvator Mundi, attributed to Leonardo da Vinci, was sold by Christie’s in New York for US$450.3 million including fees — the highest price ever paid for a painting at auction. The attribution remains debated by specialists, which makes the case an exemplary study of how authorship, restoration and documentation shape price.

## The collector’s discipline

For the serious collector, provenance is not bureaucracy: it is protection against forgery, against objects of illicit origin and against regret. The best collections are built with patience, with independent opinions and with the willingness to decline a beautiful piece when its history does not hold.`,
    },
  },
  {
    slug: "the-concours-and-the-art-of-the-original",
    section: "automobiles",
    template: "feature",
    access: "open",
    title: { pt: "Os concursos de elegância e a arte do original", en: "The concours and the art of the original" },
    dek: {
      pt: "De Villa d’Este, em 1929, a Pebble Beach, em 1950: onde o automóvel deixou de ser máquina para se tornar patrimônio.",
      en: "From Villa d’Este in 1929 to Pebble Beach in 1950: where the automobile ceased to be a machine and became heritage.",
    },
    byline: EDITORS,
    publishedAt: LAUNCH,
    updatedAt: LAUNCH,
    plate: { motif: "laurel", tone: "cognac", caption: STUDIO("a coroa de louros do vencedor.", "the winner’s laurel.") },
    tags: ["concours", "classic cars"],
    revisions: published,
    body: {
      pt: `Os concursos de elegância herdaram um costume aristocrático: o desfile de carruagens nos parques de Paris, onde proprietários exibiam veículos, cavalos e libré. Quando o automóvel substituiu o cavalo, o ritual sobreviveu — e ganhou júri.

## Dois gramados lendários

Em 1929, às margens do Lago de Como, realizou-se a primeira edição do Concorso d’Eleganza Villa d’Este, então dedicada a carrocerias contemporâneas. Em 1950, nascia na Califórnia o Pebble Beach Concours d’Elegance, que se tornaria o encontro mais influente do gênero.

> Num concurso de elegância, o luxo não está no brilho do cromo, mas na verdade de cada parafuso.

## O culto da autenticidade

Ao longo das décadas, os critérios mudaram. Uma restauração perfeita já não basta: júris valorizam a fidelidade às especificações originais, a documentação da história do carro e, cada vez mais, a preservação. Classes dedicadas a veículos não restaurados premiam a pátina — os sinais honestos do tempo.

## Por que isso importa ao colecionador

O mercado de automóveis históricos segue a mesma lógica da arte: procedência, originalidade e raridade. Um prêmio num gramado prestigiado pode consolidar a reputação de um carro por gerações. Mas o verdadeiro sentido dos concursos é outro — lembrar que a indústria automobilística também produziu obras de escultura, desenhadas por carroceiros cujos nomes merecem ser lembrados.`,
      en: `The concours d’élégance inherited an aristocratic custom: the parade of carriages in the parks of Paris, where owners displayed vehicles, horses and livery. When the automobile replaced the horse, the ritual survived — and acquired a jury.

## Two legendary lawns

In 1929, on the shores of Lake Como, the first Concorso d’Eleganza Villa d’Este was held, then devoted to contemporary coachwork. In 1950 the Pebble Beach Concours d’Elegance was born in California, and became the most influential gathering of its kind.

> At a concours, luxury lies not in the gleam of chrome, but in the truth of every bolt.

## The cult of authenticity

Over the decades the criteria changed. A flawless restoration is no longer enough: juries reward fidelity to original specification, a documented history and, increasingly, preservation. Classes devoted to unrestored cars honour patina — the honest marks of time.

## Why it matters to the collector

The market for historic automobiles follows the logic of art: provenance, originality and rarity. An award on a prestigious lawn can settle a car’s reputation for generations. But the true meaning of the concours lies elsewhere — in the reminder that the motor industry also produced works of sculpture, drawn by coachbuilders whose names deserve to be remembered.`,
    },
  },
  {
    slug: "a-star-is-earned",
    section: "gastronomy",
    template: "feature",
    access: "open",
    title: { pt: "Uma estrela não se compra", en: "A star is earned" },
    dek: {
      pt: "Criado em 1900 para motoristas, o Guia Michelin transformou a inspeção anônima em instituição gastronômica.",
      en: "Created in 1900 for motorists, the Michelin Guide turned anonymous inspection into a gastronomic institution.",
    },
    byline: EDITORS,
    publishedAt: LAUNCH,
    updatedAt: LAUNCH,
    plate: { motif: "star", tone: "ivory", caption: STUDIO("a mesa posta.", "the table, laid.") },
    tags: ["michelin", "fine dining"],
    revisions: published,
    body: {
      pt: `Em 1900, os irmãos André e Édouard Michelin publicaram um pequeno guia gratuito para motoristas franceses, com mapas, oficinas, postos e hotéis. A lógica era comercial: quanto mais as pessoas viajassem de carro, mais pneus comprariam.

## Da estrada à mesa

Na década de 1920, o guia passou a destacar restaurantes com uma estrela. No início dos anos 1930, consolidou-se a escala de uma a três estrelas que conhecemos — três significando, na célebre definição do guia, uma cozinha excepcional que justifica a viagem.

> A estrela não premia o luxo do salão. Premia o que está no prato.

## O método

O prestígio do guia repousa sobre um princípio simples: inspetores anônimos, que pagam suas contas e retornam várias vezes antes de qualquer decisão. É esse método — mais do que a tradição — que sustenta sua autoridade, ainda que os critérios sejam permanentemente discutidos por chefs e críticos.

## O peso de uma estrela

Para um restaurante, uma estrela pode mudar o destino de uma casa; perdê-la pode ser devastador. Para o comensal exigente, a lição é outra: a verdadeira excelência gastronômica é consistência. Uma grande refeição pode acontecer por acaso. Mil grandes refeições, nunca.`,
      en: `In 1900 the brothers André and Édouard Michelin published a small, free guide for French motorists, with maps, garages, fuel stops and hotels. The logic was commercial: the more people travelled by car, the more tyres they would buy.

## From the road to the table

In the 1920s the guide began to distinguish restaurants with a single star. In the early 1930s the familiar scale of one to three stars took hold — three meaning, in the guide’s celebrated definition, exceptional cuisine worth a special journey.

> A star does not reward the luxury of the dining room. It rewards what is on the plate.

## The method

The guide’s prestige rests on a simple principle: anonymous inspectors who pay their bills and return several times before any decision. It is this method — more than tradition — that sustains its authority, even as chefs and critics debate its criteria.

## The weight of a star

For a restaurant, a star can change a house’s destiny; losing one can be devastating. For the discerning diner, the lesson is different: true gastronomic excellence is consistency. A great meal can happen by chance. A thousand great meals, never.`,
    },
  },
  {
    slug: "the-case-for-quiet",
    section: "opinion",
    template: "opinion",
    access: "open",
    title: { pt: "Em defesa do silêncio", en: "The case for quiet" },
    dek: {
      pt: "O luxo que dura não precisa ser anunciado. Um manifesto editorial na abertura desta publicação.",
      en: "Luxury that lasts need not be announced. An editorial manifesto at the opening of this publication.",
    },
    byline: EDITORS,
    publishedAt: LAUNCH,
    updatedAt: LAUNCH,
    plate: { motif: "vine", tone: "green", caption: STUDIO("um ramo, apenas.", "a single branch.") },
    tags: ["manifesto", "editorial"],
    revisions: published,
    body: {
      pt: `Toda publicação nasce de uma convicção. A nossa é simples: o luxo verdadeiro não precisa gritar. Ele se revela na precisão de uma costura, na paciência de um relojoeiro, na integridade de um arquivo familiar, na hospitalidade que lembra o seu nome sem precisar perguntá-lo.

Vivemos uma era de excesso de imagens e escassez de atenção. Nela, o luxo foi muitas vezes reduzido a logotipos ampliados e a ostentação instantânea. Recusamos essa leitura. Interessa-nos o que permanece: os ofícios, as instituições, as decisões tomadas para durar gerações.

> O luxo começa onde termina a pressa.

Por isso, faremos algumas promessas. Não publicaremos sensacionalismo nem títulos enganosos. Separaremos sempre jornalismo, opinião e conteúdo comercial, e identificaremos cada um com clareza. Corrigiremos nossos erros publicamente, com data e explicação. E diremos sempre como usamos inteligência artificial: a matéria diária da redação automatizada é identificada como tal, lista as suas fontes e só é publicada depois de passar por checagens de fontes e de fatos, como explica a nossa página de padrões editoriais.

Esta é uma publicação para quem lê devagar. Para quem prefere uma boa pergunta a uma resposta apressada, um objeto com história a uma tendência sem raiz, e o silêncio de uma sala bem proporcionada ao ruído de uma vitrine. Sejam bem-vindos.`,
      en: `Every publication is born of a conviction. Ours is simple: true luxury does not need to shout. It reveals itself in the precision of a seam, the patience of a watchmaker, the integrity of a family archive, the hospitality that remembers your name without needing to ask.

We live in an age of too many images and too little attention. In it, luxury has often been reduced to enlarged logos and instant display. We reject that reading. We are interested in what endures: the crafts, the institutions, the decisions made to last for generations.

> Luxury begins where haste ends.

We therefore make a few promises. We will not publish sensationalism or misleading headlines. We will always separate journalism, opinion and commercial content, and label each clearly. We will correct our mistakes publicly, with a date and an explanation. And we will always say how we use artificial intelligence: the automated newsroom's daily story is labelled as such, lists its sources and is published only after passing source and fact checks, as our editorial standards page explains.

This is a publication for those who read slowly. For those who prefer a good question to a hurried answer, an object with a history to a trend without roots, and the silence of a well-proportioned room to the noise of a shop window. Welcome.`,
    },
  },
  {
    slug: "the-centuries-club",
    section: "wealth-legacy",
    template: "longform",
    access: "open",
    title: { pt: "O clube dos séculos", en: "The centuries club" },
    dek: {
      pt: "Algumas das empresas mais antigas do mundo continuam nas mãos das mesmas famílias. O que elas ensinam sobre legado.",
      en: "Some of the world’s oldest companies remain in the hands of the same families. What they teach about legacy.",
    },
    byline: EDITORS,
    publishedAt: LAUNCH,
    updatedAt: LAUNCH,
    plate: { motif: "vine", tone: "cognac", caption: STUDIO("vinhas da Toscana.", "Tuscan vines.") },
    tags: ["family business", "succession"],
    revisions: published,
    body: {
      pt: `Fala-se muito em “construir legado”. A expressão aparece em discursos de fundadores, em relatórios de gestoras de patrimônio e em cartas a herdeiros. Poucas instituições, porém, podem falar do assunto com a autoridade de empresas que atravessaram séculos sob o comando da mesma família. Elas existem, são mais numerosas do que se imagina e quase nunca aparecem nos rankings. Sobreviveram a guerras, pestes, revoluções, mudanças de regime e de moeda. O que têm a ensinar é menos uma fórmula do que um temperamento.

## Uma hospedaria de treze séculos

No Japão, nas termas de Awazu, na província de Ishikawa, a hospedaria Hōshi é tradicionalmente datada do ano 718. Segundo a tradição da casa, um monge budista teria recebido em sonho a indicação de uma fonte de águas curativas e pedido a um discípulo que construísse ali um lugar para receber os viajantes. A família desse discípulo conduz a hospedaria desde então, ao longo de dezenas de gerações, e o nome do proprietário passa de pai para filho junto com a casa.

Não muito longe dali, na província de Yamanashi, a hospedaria Nishiyama Onsen Keiunkan, cuja fundação é tradicionalmente datada de 705, foi reconhecida pelo Guinness como o hotel mais antigo do mundo em funcionamento. Nos dois casos, a datação vem da tradição e dos registros da própria família, e os historiadores tratam esses números com a devida prudência. Mas a continuidade dos últimos séculos é documentada, e já seria extraordinária por si só.

O que impressiona nessas casas é a constância do ofício. As termas, os quartos de tatame, o banho, o jantar servido no quarto: a experiência mudou de forma, não de natureza. Durante mil anos, o negócio foi o mesmo. Receber bem.

## Os construtores de templos

A longevidade não é garantia de eternidade, e o caso mais famoso do Japão prova isso. A Kongō Gumi, de Osaka, construía templos budistas desde 578, quando, segundo a tradição, artesãos vindos da península coreana foram chamados para erguer o templo Shitennō-ji. Durante mais de catorze séculos, a família transmitiu as técnicas da carpintaria sagrada e a direção da empresa.

Nas décadas finais do século XX, a Kongō Gumi diversificou-se, endividou-se com investimentos imobiliários e enfrentou a queda da demanda por templos. Em 2006, foi absorvida por um grupo de construção maior. A marca e os carpinteiros continuaram a trabalhar, agora como subsidiária. A família, porém, deixou de controlar a empresa mais antiga do mundo. A lição é dura: catorze séculos de prudência podem ser desfeitos em poucos anos de ambição mal calculada.

## Vinho como continuidade

Na Toscana, a família Antinori dedica-se ao vinho desde 1385, quando Giovanni di Piero Antinori ingressou na guilda dos vinicultores de Florença. No início do século XVI, a família comprou o palácio no centro da cidade que ainda leva o seu nome. Mais de vinte gerações depois, os Antinori continuam a dirigir a empresa, e a sua história acompanha a do próprio vinho italiano, das tavernas da Florença renascentista às garrafas disputadas nos leilões de hoje.

Também na região, os Ricasoli estão ligados ao castelo de Brolio desde o século XII. Foi o barão Bettino Ricasoli, figura central da unificação italiana e duas vezes chefe de governo do novo reino, quem, no século XIX, descreveu a combinação de uvas que daria forma ao Chianti moderno. Poucos produtos de luxo podem dizer que a sua receita foi escrita por um primeiro-ministro.

> Uma empresa de família não planeja o próximo trimestre. Planeja a próxima geração.

## Ofícios que atravessam impérios

Na Lombardia, a Beretta guarda um recibo de 1526 pelo fornecimento de canos de arcabuz ao Arsenal de Veneza. É o documento mais antigo da empresa, que continua controlada pela mesma família, no mesmo vale de Gardone Val Trompia. Em quase cinco séculos, a Beretta atravessou a República de Veneza, o domínio austríaco, a unificação italiana e duas guerras mundiais, sempre fazendo a mesma coisa com tecnologias muito diferentes.

A Zildjian conta uma história ainda mais viajada. Segundo a tradição da família, um alquimista armênio de Constantinopla descobriu, no início do século XVII, uma liga de bronze capaz de produzir címbalos de som excepcional, e recebeu do sultão o nome que significa “filho do fabricante de címbalos”. No século XX, a família levou a empresa para os Estados Unidos, onde continua a dirigi-la. Os címbalos que soaram nas cortes otomanas soam hoje em orquestras e baterias de jazz do mundo inteiro.

Em Murano, a família Barovier trabalha o vidro desde o fim do século XIII, quando a República de Veneza concentrou os fornos na ilha para proteger a cidade dos incêndios e os segredos do ofício da concorrência.

## O segredo japonês

Não é por acaso que o Japão concentra tantas dessas histórias. Levantamentos de agências de crédito locais mostram que o país tem, de longe, o maior número de empresas centenárias do mundo, as chamadas shinise. Parte da explicação é cultural: a empresa é vista como uma casa, a ie, que deve ser entregue à geração seguinte em melhor estado do que foi recebida. O proprietário é um guardião temporário, não um dono absoluto.

Outra parte é prática. Quando não havia um herdeiro capaz, muitas famílias recorriam à adoção de um adulto, frequentemente o genro ou um gerente de confiança, que assumia o sobrenome e a direção da casa. O costume, chamado mukoyōshi, permitiu que empresas sobrevivessem a gerações sem filhos ou com filhos sem vocação. Ele revela uma prioridade clara: a continuidade da casa vale mais do que a pureza da linhagem.

## Uma associação exclusiva

Em 1981, foi fundada na França a associação Les Hénokiens, batizada em homenagem a Enoque, o patriarca bíblico que teria vivido 365 anos. Ela reúne empresas com pelo menos dois séculos de existência, controladas pela família fundadora e dirigidas por um de seus membros. A exigência é rara o bastante para que o grupo tenha apenas algumas dezenas de membros, de vinícolas francesas a fabricantes italianos e casas japonesas.

Os encontros da associação são, de certa forma, um seminário sobre o tempo. Ali, uma empresa com duzentos anos é jovem.

## O que permanece

Essas histórias partilham traços. A discrição, antes de tudo: famílias que duram raramente aparecem. O reinvestimento paciente, que prefere crescer pouco a arriscar muito. Regras claras de sucessão, discutidas cedo, às vezes formalizadas em protocolos familiares. E uma identidade que se adapta sem se dissolver: a hospedaria muda os quartos, mas não abandona o banho; a vinícola muda as técnicas, mas não deixa a terra.

Há também o que elas evitam. Muitos ditados, em muitas línguas, repetem que a riqueza de uma família não passa da terceira geração. As empresas do clube dos séculos são a exceção que confirma a regra, porque trataram a regra como um risco permanente. Nenhuma fórmula garante a longevidade, e a Kongō Gumi está aí para lembrar. Mas a lição é consistente: o legado é menos uma herança recebida e mais uma disciplina praticada a cada geração.`,
      en: `There is much talk of “building a legacy”. The phrase turns up in founders' speeches, in wealth managers' reports and in letters to heirs. Few institutions, however, can speak of it with the authority of companies that have crossed centuries under the stewardship of the same family. They exist, they are more numerous than one might think and they almost never appear in the rankings. They have survived wars, plagues, revolutions, changes of regime and of currency. What they have to teach is less a formula than a temperament.

## An inn of thirteen centuries

In Japan, at the Awazu hot springs in Ishikawa prefecture, the Hōshi inn is traditionally dated to the year 718. According to the house's tradition, a Buddhist monk was shown in a dream the location of a healing spring and asked a disciple to build a place there to receive travellers. That disciple's family has run the inn ever since, through dozens of generations, and the owner's name passes from father to son along with the house.

Not far away, in Yamanashi prefecture, the Nishiyama Onsen Keiunkan inn, whose founding is traditionally dated to 705, has been recognised by Guinness as the oldest hotel in the world still operating. In both cases the dating comes from tradition and the family's own records, and historians treat these figures with due caution. But the continuity of the last few centuries is documented, and would be extraordinary on its own.

What is striking about these houses is the constancy of the craft. The hot springs, the tatami rooms, the bath, dinner served in the room: the experience has changed in form, not in nature. For a thousand years the business has been the same. To receive guests well.

## The temple builders

Longevity is no guarantee of eternity, and Japan's most famous case proves it. Kongō Gumi, of Osaka, had built Buddhist temples since 578 when, by tradition, craftsmen from the Korean peninsula were summoned to raise the Shitennō-ji temple. For more than fourteen centuries the family handed down the techniques of sacred carpentry and the leadership of the company.

In the closing decades of the twentieth century Kongō Gumi diversified, borrowed heavily for property investments and faced falling demand for temples. In 2006 it was absorbed by a larger construction group. The brand and the carpenters carried on working, now as a subsidiary. The family, however, no longer controlled the oldest company in the world. The lesson is harsh: fourteen centuries of prudence can be undone in a few years of miscalculated ambition.

## Wine as continuity

In Tuscany, the Antinori family has been devoted to wine since 1385, when Giovanni di Piero Antinori joined the Florentine guild of winemakers. In the early sixteenth century the family bought the palazzo in the centre of the city that still bears its name. More than twenty generations later the Antinori still run the company, and their story follows that of Italian wine itself, from the taverns of Renaissance Florence to the bottles fought over at today's auctions.

Also in the region, the Ricasoli have been tied to the castle of Brolio since the twelfth century. It was Baron Bettino Ricasoli, a central figure of Italian unification and twice head of government of the new kingdom, who in the nineteenth century described the blend of grapes that would shape modern Chianti. Few luxury products can say their recipe was written by a prime minister.

> A family company does not plan the next quarter. It plans the next generation.

## Crafts that outlast empires

In Lombardy, Beretta keeps a receipt from 1526 for the supply of arquebus barrels to the Arsenal of Venice. It is the company's oldest document, and the company is still controlled by the same family, in the same valley of Gardone Val Trompia. In almost five centuries Beretta has passed through the Venetian Republic, Austrian rule, Italian unification and two world wars, always doing the same thing with very different technologies.

Zildjian tells a story that travelled even further. According to family tradition, an Armenian alchemist in Constantinople discovered, in the early seventeenth century, a bronze alloy capable of producing cymbals of exceptional sound, and received from the sultan the name that means “son of the cymbal maker”. In the twentieth century the family took the company to the United States, where it still runs it. The cymbals that sounded in the Ottoman courts now sound in orchestras and jazz drum kits all over the world.

In Murano, the Barovier family has worked glass since the end of the thirteenth century, when the Venetian Republic concentrated the furnaces on the island to protect the city from fire and the secrets of the craft from competitors.

## The Japanese secret

It is no accident that Japan concentrates so many of these stories. Surveys by local credit agencies show the country has by far the largest number of centenarian companies in the world, known as shinise. Part of the explanation is cultural: the company is seen as a house, the ie, to be handed to the next generation in better condition than it was received. The owner is a temporary guardian, not an absolute proprietor.

Another part is practical. When there was no capable heir, many families turned to adopting an adult, often a son-in-law or a trusted manager, who took on the family name and the leadership of the house. The custom, called mukoyōshi, allowed companies to survive generations without sons, or with sons who had no calling for the business. It reveals a clear priority: the continuity of the house matters more than the purity of the bloodline.

## An exclusive association

In 1981 the association Les Hénokiens was founded in France, named after Enoch, the biblical patriarch said to have lived 365 years. It brings together companies at least two centuries old, controlled by the founding family and led by one of its members. The requirement is rare enough to keep the group to a few dozen members, from French wine estates to Italian manufacturers and Japanese houses.

The association's meetings are, in a sense, a seminar on time. There, a company two hundred years old is young.

## What endures

These stories share traits. Discretion, above all: families that last rarely show themselves. Patient reinvestment, which prefers growing a little to risking a lot. Clear rules of succession, discussed early, sometimes formalised in family protocols. And an identity that adapts without dissolving: the inn changes its rooms but never abandons the bath; the wine estate changes its techniques but never leaves the land.

There is also what they avoid. Many sayings, in many languages, repeat that a family's wealth does not survive the third generation. The companies of the centuries club are the exception that proves the rule, because they treated the rule as a permanent risk. No formula guarantees longevity, and Kongō Gumi is there to remind us. But the lesson is consistent: legacy is less an inheritance received than a discipline practised in every generation.`,
    },
  },
  {
    slug: "the-train-that-invented-the-journey",
    section: "travel",
    template: "feature",
    access: "open",
    title: { pt: "O trem que inventou a viagem", en: "The train that invented the journey" },
    dek: {
      pt: "Em 1883, o Express d’Orient partiu de Paris rumo a Constantinopla e transformou o deslocamento em experiência.",
      en: "In 1883 the Express d’Orient left Paris for Constantinople and turned travel into an experience.",
    },
    byline: EDITORS,
    publishedAt: LAUNCH,
    updatedAt: LAUNCH,
    plate: { motif: "wing", tone: "midnight", caption: STUDIO("o vagão-leito ao anoitecer.", "the sleeping car at dusk.") },
    tags: ["rail", "orient express"],
    revisions: published,
    body: {
      pt: `Em outubro de 1883, um trem partiu de Paris levando passageiros cuidadosamente escolhidos rumo ao Oriente. Era o Express d’Orient, idealizado pelo belga Georges Nagelmackers e operado por sua Compagnie Internationale des Wagons-Lits.

## Um hotel sobre trilhos

Nagelmackers havia conhecido os vagões-leito norte-americanos e decidiu levar a ideia mais longe: madeiras nobres, roupa de cama impecável, um vagão-restaurante com cozinha de qualidade. Nas primeiras viagens, o trajeto até Constantinopla ainda exigia travessias e baldeações; a ligação ferroviária contínua chegou alguns anos depois.

> O destino era Constantinopla. A verdadeira mercadoria, porém, era o tempo passado a bordo.

## Da realidade ao mito

Diplomatas, aristocratas e homens de negócios fizeram do trem um palco. A literatura cuidou do resto: em 1934, Agatha Christie publicou Assassinato no Expresso do Oriente, fixando para sempre a imagem do trem no imaginário mundial.

## A herança

Nas décadas seguintes, a aviação e as fronteiras do século XX esvaziaram o romance ferroviário. A partir dos anos 1980, vagões históricos restaurados voltaram a circular em serviços de luxo, provando que a ideia de Nagelmackers sobrevivera: há viagens em que chegar é o menos importante.`,
      en: `In October 1883 a train left Paris bearing carefully chosen passengers towards the East. It was the Express d’Orient, conceived by the Belgian Georges Nagelmackers and operated by his Compagnie Internationale des Wagons-Lits.

## A hotel on rails

Nagelmackers had seen American sleeping cars and decided to take the idea further: fine woods, impeccable linen, a dining car with serious cooking. On the first journeys the route to Constantinople still required crossings and changes; the continuous rail link came a few years later.

> The destination was Constantinople. The true merchandise, however, was the time spent aboard.

## From reality to myth

Diplomats, aristocrats and men of business made the train a stage. Literature did the rest: in 1934 Agatha Christie published Murder on the Orient Express, fixing the train forever in the world’s imagination.

## The legacy

In the decades that followed, aviation and the borders of the twentieth century drained the romance from rail. From the 1980s, restored historic carriages returned to luxury service, proving that Nagelmackers’s idea had survived: there are journeys in which arriving matters least.`,
    },
  },
];

/** Manual front-page curation — the order is an editorial decision, not an algorithm. */
export const frontPage = {
  cover: "place-vendome-the-octagon-of-light",
  leads: ["the-tourbillon-two-centuries-on", "what-haute-couture-really-means", "provenance-the-quiet-currency-of-the-auction-room"],
  opinion: "the-case-for-quiet",
  obsidian: ["the-oldest-trophy-in-international-sport", "the-concours-and-the-art-of-the-original"],
  longread: "the-centuries-club",
  quiet: ["the-train-that-invented-the-journey", "a-star-is-earned"],
} as const;
