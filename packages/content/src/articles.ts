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
      pt: `Poucos lugares no mundo concentram tanto valor por metro quadrado quanto a Place Vendôme. Mas a praça não nasceu para vender joias. Nasceu para glorificar um rei.

## Uma praça para Luís XIV

Concebida pelo arquiteto Jules Hardouin-Mansart no fim do século XVII, a então Place Louis-le-Grand recebeu fachadas uniformes, de ritmo clássico, desenhadas antes mesmo de existirem os edifícios por trás delas. Seus cantos chanfrados lhe dão a forma octogonal que a torna reconhecível de qualquer ângulo. No centro, uma estátua equestre do rei — derrubada durante a Revolução.

## A coluna e as revoluções

Napoleão ergueu ali, entre 1806 e 1810, uma coluna revestida de bronze inspirada na Coluna de Trajano, em memória da campanha de Austerlitz. Derrubada durante a Comuna de Paris, em 1871, foi reconstruída poucos anos depois. A praça, portanto, é também um registro das convulsões da França.

> A Place Vendôme é uma lição de proporção: nada nela grita, e tudo nela é lembrado.

## A chegada dos joalheiros

Em 1893, Frédéric Boucheron instalou-se no número 26 — o primeiro dos joalheiros contemporâneos a escolher a praça. Cinco anos depois, César Ritz inaugurou seu hotel no número 15, trazendo uma clientela internacional que permanecia semanas em Paris. Em 1906, Van Cleef & Arpels abriu no número 22. No número 12, onde Frédéric Chopin morreu em 1849, a Chaumet está instalada desde 1907.

## Por que o endereço ainda importa

Em uma era de comércio digital, a praça continua a ser um argumento. Ela oferece aquilo que não se transmite por tela: a escala humana das fachadas, o silêncio de um salão privado, a luz natural sobre uma pedra. Para as casas de alta joalheria, estar ali é declarar continuidade — e continuidade, neste ofício, é a forma mais elevada de confiança.`,
      en: `Few places in the world concentrate as much value per square metre as Place Vendôme. Yet the square was not built to sell jewels. It was built to glorify a king.

## A square for Louis XIV

Conceived by the architect Jules Hardouin-Mansart at the end of the seventeenth century, what was then Place Louis-le-Grand was given uniform, classically measured façades — designed before the buildings behind them even existed. Its cut corners give it the octagonal form that makes it recognisable from any angle. At its centre stood an equestrian statue of the king, toppled during the Revolution.

## The column and the revolutions

Between 1806 and 1810 Napoleon raised a bronze-clad column there, modelled on Trajan's Column, to commemorate the Austerlitz campaign. Pulled down during the Paris Commune in 1871, it was rebuilt a few years later. The square is therefore also a record of France's upheavals.

> Place Vendôme is a lesson in proportion: nothing in it shouts, and everything in it is remembered.

## The arrival of the jewellers

In 1893 Frédéric Boucheron settled at number 26 — the first of the contemporary jewellers to choose the square. Five years later César Ritz opened his hotel at number 15, bringing an international clientele who stayed in Paris for weeks. In 1906 Van Cleef & Arpels opened at number 22. At number 12, where Frédéric Chopin died in 1849, Chaumet has been established since 1907.

## Why the address still matters

In an age of digital commerce, the square remains an argument. It offers what no screen can transmit: the human scale of the façades, the hush of a private salon, daylight falling on a stone. For the houses of high jewellery, to be there is to declare continuity — and continuity, in this craft, is the highest form of trust.`,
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

Por isso, faremos algumas promessas. Não publicaremos sensacionalismo nem títulos enganosos. Separaremos sempre jornalismo, opinião e conteúdo comercial, e identificaremos cada um com clareza. Corrigiremos nossos erros publicamente, com data e explicação. Nenhum texto gerado por inteligência artificial será publicado sem revisão humana.

Esta é uma publicação para quem lê devagar. Para quem prefere uma boa pergunta a uma resposta apressada, um objeto com história a uma tendência sem raiz, e o silêncio de uma sala bem proporcionada ao ruído de uma vitrine. Sejam bem-vindos.`,
      en: `Every publication is born of a conviction. Ours is simple: true luxury does not need to shout. It reveals itself in the precision of a seam, the patience of a watchmaker, the integrity of a family archive, the hospitality that remembers your name without needing to ask.

We live in an age of too many images and too little attention. In it, luxury has often been reduced to enlarged logos and instant display. We reject that reading. We are interested in what endures: the crafts, the institutions, the decisions made to last for generations.

> Luxury begins where haste ends.

We therefore make a few promises. We will not publish sensationalism or misleading headlines. We will always separate journalism, opinion and commercial content, and label each clearly. We will correct our mistakes publicly, with a date and an explanation. No text generated by artificial intelligence will be published without human review.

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
      pt: `Fala-se muito em “construir legado”. Poucas instituições, porém, podem falar do assunto com a autoridade de empresas que atravessaram séculos sob o comando da mesma família.

## Uma hospedaria de treze séculos

No Japão, a hospedaria Hōshi, nas termas de Awazu, é tradicionalmente datada do ano 718 e é conduzida pela mesma família há dezenas de gerações. Sua história sobreviveu a guerras, incêndios e transformações profundas do país — sempre em torno da mesma ideia: receber bem.

## Vinho como continuidade

Na Toscana, a família Antinori dedica-se ao vinho desde 1385, quando Giovanni di Piero Antinori ingressou na guilda dos vinicultores de Florença. Também na região, os Ricasoli estão ligados ao castelo de Brolio desde o século XII; foi o barão Bettino Ricasoli quem, no século XIX, descreveu a receita que daria forma ao Chianti moderno.

> Uma empresa de família não planeja o próximo trimestre. Planeja a próxima geração.

## Uma associação exclusiva

Em 1981, foi fundada na França a associação Les Hénokiens, que reúne empresas com pelo menos dois séculos de existência, controladas pela família fundadora e dirigidas por um de seus membros. A exigência é rara o bastante para que o grupo seja pequeno — e eloquente.

## O que permanece

Essas histórias partilham traços: discrição, reinvestimento paciente, regras claras de sucessão e uma identidade que se adapta sem se dissolver. Nenhuma fórmula garante a longevidade. Mas a lição é consistente — o legado é menos uma herança recebida e mais uma disciplina praticada a cada geração.`,
      en: `There is much talk of “building a legacy”. Few institutions, however, can speak of it with the authority of companies that have crossed centuries under the stewardship of the same family.

## An inn of thirteen centuries

In Japan, the Hōshi inn at the Awazu hot springs is traditionally dated to the year 718 and has been run by the same family for dozens of generations. Its story has survived wars, fires and the country’s profound transformations — always around the same idea: to receive guests well.

## Wine as continuity

In Tuscany, the Antinori family has been devoted to wine since 1385, when Giovanni di Piero Antinori joined the Florentine guild of winemakers. Also in the region, the Ricasoli have been tied to the castle of Brolio since the twelfth century; it was Baron Bettino Ricasoli who, in the nineteenth century, described the recipe that shaped modern Chianti.

> A family company does not plan the next quarter. It plans the next generation.

## An exclusive association

In 1981 the association Les Hénokiens was founded in France, bringing together companies at least two centuries old, controlled by the founding family and led by one of its members. The requirement is rare enough to keep the group small — and eloquent.

## What endures

These stories share traits: discretion, patient reinvestment, clear rules of succession and an identity that adapts without dissolving. No formula guarantees longevity. But the lesson is consistent — legacy is less an inheritance received than a discipline practised in every generation.`,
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
