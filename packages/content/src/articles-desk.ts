import type { ArticleSource } from "./types.js";

/**
 * Desk features for the sections that had little coverage at launch (watches, jewellery, couture,
 * yachting, cars, travel, business, crypto, geopolitics, philanthropy, society, aviation, wealth).
 * History told as journalism: every date and figure follows the established public record; where
 * tradition, anecdote or legend is involved, the text says so. No invented quotations, people or
 * events. Bylines are institutional.
 */
const EDITORS = { pt: "A Redação", en: "The Editors" };
const DATE = "2026-12-06";
const published = [{ date: DATE, kind: "published" as const, note: { pt: "Publicado como reportagem de referência.", en: "Published as a reference feature." } }];

export const deskArticles: ArticleSource[] = [
  {
    slug: "the-graves-supercomplication",
    section: "haute-horlogerie",
    template: "feature",
    access: "open",
    title: { pt: "A Supercomplication de Graves", en: "The Graves Supercomplication" },
    dek: {
      pt: "Um banqueiro de Nova York esperou oito anos por um relógio de bolso com 24 complicações e o céu da sua janela. Por duas décadas, foi o relógio mais caro já leiloado.",
      en: "A New York banker waited eight years for a pocket watch with 24 complications and the sky from his window. For two decades it was the most expensive watch ever auctioned.",
    },
    byline: EDITORS, publishedAt: DATE, updatedAt: DATE,
    plate: { motif: "dial", tone: "obsidian", caption: { pt: "um mostrador de relógio de bolso.", en: "a pocket-watch dial." } },
    tags: ["watches","patek-philippe","auctions","collecting"],
    revisions: published,
    body: {
      pt: `Em janeiro de 1933, no auge da Grande Depressão, um banqueiro de Nova York recebeu um relógio de bolso que levara oito anos para ser feito. Tinha 24 complicações, um mapa do céu noturno visto da janela do seu apartamento e o peso de uma pequena pedra. Henry Graves Jr. não sabia, mas acabara de receber o relógio que, por duas décadas, seria o mais caro já vendido em leilão.

## Um duelo entre colecionadores

Graves era herdeiro de uma fortuna construída nas finanças e nas ferrovias, e um colecionador obsessivo de relógios. A história contada pelos especialistas atribui a encomenda a uma rivalidade com outro americano, o fabricante de automóveis James Ward Packard, que também encomendava peças cada vez mais complicadas às manufaturas suíças. Seja qual for o peso dessa disputa, o resultado foi um pedido sem precedentes à Patek Philippe: o relógio mais complicado já feito.

A manufatura de Genebra tinha credenciais para aceitar o desafio. Fundada em 1839 por dois imigrantes poloneses, Antoni Patek e François Czapek, ganhou o seu nome definitivo quando o relojoeiro francês Adrien Philippe, inventor de um sistema de corda pela coroa, se tornou sócio. Na Grande Exposição de Londres de 1851, a rainha Vitória comprou um dos seus relógios. No início do século XX, a casa já era a preferida dos milionários americanos.

## Oito anos de trabalho

O trabalho começou em meados da década de 1920 e mobilizou os melhores relojoeiros da manufatura. Cada complicação exigia dezenas ou centenas de peças, todas feitas e acabadas à mão, que precisavam conviver num espaço de poucos centímetros sem se atrapalhar. Não havia computador, nem desenho assistido: só cálculo, lima, lupa e paciência.

O relógio entregue em 1933 tinha calendário perpétuo, que sabe quantos dias tem cada mês e reconhece os anos bissextos, fases da lua, hora sideral, equação do tempo, cronógrafo, alarme e uma grande sonnerie que toca as horas e os quartos com melodia inspirada nos sinos de Westminster. No verso, um mapa celeste girava para mostrar as estrelas exatamente como apareciam sobre Nova York, vistas do apartamento de Graves diante do Central Park.

> Uma complicação não serve para saber as horas. Serve para provar até onde a mão humana pode ir.

## Meio século de recorde

Durante mais de cinquenta anos, nenhum relógio feito sem computador superou o de Graves em complexidade. Só em 1989, para comemorar os seus 150 anos, a própria Patek Philippe apresentou um relógio de bolso com mais complicações, já com auxílio da informática no projeto. A Supercomplication, como a peça ficou conhecida, tornou-se uma lenda entre colecionadores, guardada em museu por décadas depois da morte do seu dono.

## O martelo

Em 1999, o relógio foi a leilão em Nova York e vendido por cerca de 11 milhões de dólares, recorde absoluto para um relógio. Em novembro de 2014, voltou ao martelo em Genebra, na Sotheby's, e alcançou 23,2 milhões de francos suíços, mais do que o dobro. Durante anos, foi o relógio mais caro já vendido em leilão.

O recorde só caiu em 2019, num leilão beneficente, quando um exemplar único de outro relógio da mesma manufatura, o Grandmaster Chime em aço, foi vendido por 31 milhões de francos suíços.

## O que a peça ensina

O mercado de relógios de luxo mudou muito desde 1933. Hoje, a maior parte dos compradores procura modelos esportivos de aço, produzidos em série e revendidos com ágio. A Supercomplication lembra outra coisa: o tempo em que um homem rico encomendava um objeto único, esperava oito anos por ele e o carregava no bolso como quem leva o céu de casa consigo. O preço, no fim, é o que menos importa. O que se paga é o tempo de quem o fez.`,
      en: `In January 1933, at the depth of the Great Depression, a New York banker received a pocket watch that had taken eight years to make. It had 24 complications, a map of the night sky as seen from the window of his apartment and the weight of a small stone. Henry Graves Jr. did not know it, but he had just received the watch that, for two decades, would be the most expensive ever sold at auction.

## A duel between collectors

Graves was heir to a fortune built in finance and railways, and an obsessive collector of watches. The story told by specialists attributes the commission to a rivalry with another American, the car manufacturer James Ward Packard, who also ordered ever more complicated pieces from the Swiss manufactures. Whatever the weight of that contest, the result was an unprecedented request to Patek Philippe: the most complicated watch ever made.

The Geneva manufacture had the credentials to take up the challenge. Founded in 1839 by two Polish émigrés, Antoni Patek and François Czapek, it took its definitive name when the French watchmaker Adrien Philippe, inventor of a crown-winding system, became a partner. At the Great Exhibition in London in 1851, Queen Victoria bought one of its watches. By the early twentieth century the house was the favourite of American millionaires.

## Eight years of work

Work began in the mid-1920s and mobilised the manufacture's finest watchmakers. Each complication required dozens or hundreds of parts, all made and finished by hand, which had to coexist in a space of a few centimetres without interfering with one another. There was no computer, no assisted drawing: only calculation, file, loupe and patience.

The watch delivered in 1933 had a perpetual calendar, which knows how many days each month has and recognises leap years, moon phases, sidereal time, equation of time, a chronograph, an alarm and a grande sonnerie that strikes the hours and quarters with a melody inspired by the bells of Westminster. On the back, a celestial chart turned to show the stars exactly as they appeared over New York, seen from Graves's apartment facing Central Park.

> A complication is not there to tell the time. It is there to prove how far the human hand can go.

## Half a century as the record

For more than fifty years no watch made without a computer surpassed Graves's in complexity. Only in 1989, to mark its 150th anniversary, did Patek Philippe itself present a pocket watch with more complications, now with the help of computers in its design. The Supercomplication, as the piece became known, became a legend among collectors, kept in a museum for decades after its owner's death.

## The hammer

In 1999 the watch went to auction in New York and sold for about 11 million dollars, an absolute record for a watch. In November 2014 it came under the hammer again in Geneva, at Sotheby's, and reached 23.2 million Swiss francs, more than double. For years it was the most expensive watch ever sold at auction.

The record fell only in 2019, at a charity auction, when a unique example of another watch from the same manufacture, the Grandmaster Chime in steel, sold for 31 million Swiss francs.

## What the piece teaches

The luxury watch market has changed a great deal since 1933. Today most buyers seek steel sports models, produced in series and resold at a premium. The Supercomplication recalls something else: a time when a rich man commissioned a unique object, waited eight years for it and carried it in his pocket like someone taking the sky above his home with him. The price, in the end, matters least. What is paid for is the time of those who made it.`,
    },
  },
  {
    slug: "the-hope-diamond",
    section: "high-jewellery",
    template: "feature",
    access: "open",
    title: { pt: "O diamante Hope", en: "The Hope diamond" },
    dek: {
      pt: "Um mercador, três reis, ladrões revolucionários, banqueiros e uma herdeira: a pedra azul mais famosa do mundo chegou ao museu pelo correio.",
      en: "A merchant, three kings, revolutionary thieves, bankers and an heiress: the world's most famous blue stone reached its museum by post.",
    },
    byline: EDITORS, publishedAt: DATE, updatedAt: DATE,
    plate: { motif: "facet", tone: "midnight", caption: { pt: "as facetas de uma pedra azul.", en: "the facets of a blue stone." } },
    tags: ["diamonds","jewellery","france","museums"],
    revisions: published,
    body: {
      pt: `Numa vitrine do Museu Nacional de História Natural, em Washington, uma pedra azul de 45,52 quilates gira lentamente diante de milhões de visitantes por ano. Poucos objetos no mundo reúnem tanta história: passou pelas mãos de um mercador viajante, de três reis da França, de ladrões revolucionários, de banqueiros londrinos e de uma herdeira americana. Chegou ao museu pelo correio. O diamante Hope é a prova de que uma joia pode ser, ao mesmo tempo, um tesouro geológico e um romance.

## O azul de Luís XIV

A história começa na Índia, no século XVII. O mercador francês Jean-Baptiste Tavernier, que fez seis viagens ao Oriente comprando pedras preciosas, voltou com um grande diamante azul bruto, de mais de cem quilates, provavelmente vindo das minas de Golconda. Em 1668, vendeu-o a Luís XIV, junto com dezenas de outros diamantes.

O rei mandou lapidá-lo pelo joalheiro da corte. O resultado, uma pedra de cerca de 69 quilates de brilho intenso, ficou conhecido como o Azul da Coroa, ou Azul Francês. Mais tarde, Luís XV mandou montá-lo numa insígnia da Ordem do Tosão de Ouro, a joia mais espetacular do tesouro real.

## O roubo de 1792

Em setembro de 1792, nos dias mais violentos da Revolução, ladrões invadiram o Garde-Meuble, o depósito onde estavam guardadas as joias da Coroa, e levaram quase tudo. Muitas peças foram recuperadas. O Azul Francês, não. Durante duas décadas, desapareceu.

Em 1812, um diamante azul de cerca de 45 quilates surgiu em Londres, nas mãos de um comerciante. A coincidência de cor e a diferença de tamanho levaram os especialistas a suspeitar de que se tratava da pedra roubada, relapidada para esconder a sua origem. A confirmação só veio no século XXI: em 2007, um molde de chumbo do Azul Francês foi encontrado nas coleções do Museu Nacional de História Natural de Paris, e modelos digitais mostraram que o diamante de Londres cabia exatamente dentro dele.

> Uma grande pedra não pertence a ninguém. Apenas passa de mão em mão, e cada mão deixa uma história.

## A família Hope

O diamante entrou na coleção de Henry Philip Hope, membro de uma família de banqueiros anglo-holandeses, e foi registrado no catálogo da sua coleção, publicado em 1839. É dele o nome que a pedra carrega até hoje. Passou por herdeiros até que, no início do século XX, um descendente endividado obteve autorização judicial para vendê-lo.

## A herdeira e a maldição

Em 1910, o joalheiro Pierre Cartier comprou a pedra e a ofereceu a Evalyn Walsh McLean, herdeira de uma fortuna da mineração de ouro e mulher do dono do jornal The Washington Post. Segundo os relatos da época, Cartier apresentou o diamante acompanhado de histórias sobre uma maldição que atingiria os seus donos, e Evalyn, que gostava de desafiar superstições, comprou-o em 1911.

A vida dela, depois, pareceu dar razão à lenda: perdeu um filho num acidente, o marido terminou os seus dias internado e o jornal da família foi vendido em leilão. Os historiadores lembram que a maldição foi, em grande parte, uma invenção de jornais e comerciantes, alimentada a cada tragédia. Mas a fama sombria tornou a pedra ainda mais célebre. Evalyn usava-a em festas, e conta-se que a deixava pendurada no pescoço do seu cachorro.

## Pelo correio

Depois da morte de Evalyn, em 1947, as suas joias foram compradas pelo joalheiro nova-iorquino Harry Winston, que exibiu o diamante pelo país durante anos. Em novembro de 1958, Winston doou-o à Smithsonian Institution. A pedra viajou de Nova York a Washington num pacote embrulhado em papel pardo, enviado por correio registrado e segurado. O envelope está hoje no arquivo do museu.

Os cientistas do museu estudaram o diamante como nenhuma outra joia. Descobriram que o azul vem de vestígios de boro na estrutura do carbono e que, sob luz ultravioleta, a pedra brilha num vermelho alaranjado por vários segundos, uma assinatura rara.

## Por que fascina

O diamante Hope nunca foi vendido desde 1958 e provavelmente nunca será. Não há preço para ele, e é exatamente isso que o torna o símbolo supremo da alta joalheria. Mostra que o valor de uma grande pedra não está só nos quilates, na cor e na pureza, mas na cadeia de mãos que a tocaram. Reis, ladrões e herdeiras passaram. O azul ficou.`,
      en: `In a case at the National Museum of Natural History in Washington, a blue stone of 45.52 carats turns slowly before millions of visitors a year. Few objects in the world gather so much history: it passed through the hands of a travelling merchant, three kings of France, revolutionary thieves, London bankers and an American heiress. It reached the museum by post. The Hope diamond is proof that a jewel can be at once a geological treasure and a novel.

## Louis XIV's blue

The story begins in India in the seventeenth century. The French merchant Jean-Baptiste Tavernier, who made six journeys to the East buying precious stones, returned with a large rough blue diamond of more than a hundred carats, probably from the mines of Golconda. In 1668 he sold it to Louis XIV, along with dozens of other diamonds.

The king had it cut by the court jeweller. The result, a stone of about 69 carats with an intense brilliance, became known as the Blue of the Crown, or French Blue. Later Louis XV had it set in an insignia of the Order of the Golden Fleece, the most spectacular jewel of the royal treasury.

## The theft of 1792

In September 1792, in the most violent days of the Revolution, thieves broke into the Garde-Meuble, the store where the Crown Jewels were kept, and took almost everything. Many pieces were recovered. The French Blue was not. For two decades it vanished.

In 1812 a blue diamond of about 45 carats surfaced in London, in the hands of a dealer. The match in colour and the difference in size led experts to suspect it was the stolen stone, recut to hide its origin. Confirmation came only in the twenty-first century: in 2007 a lead cast of the French Blue was found in the collections of the National Museum of Natural History in Paris, and digital models showed that the London diamond fitted exactly inside it.

> A great stone belongs to no one. It only passes from hand to hand, and every hand leaves a story.

## The Hope family

The diamond entered the collection of Henry Philip Hope, a member of an Anglo-Dutch banking family, and was recorded in the catalogue of his collection published in 1839. It is his name the stone still carries. It passed through heirs until, at the start of the twentieth century, an indebted descendant obtained court permission to sell it.

## The heiress and the curse

In 1910 the jeweller Pierre Cartier bought the stone and offered it to Evalyn Walsh McLean, heiress to a gold-mining fortune and wife of the owner of The Washington Post. According to accounts of the time, Cartier presented the diamond together with stories of a curse that struck its owners, and Evalyn, who liked to defy superstition, bought it in 1911.

Her life afterwards seemed to bear out the legend: she lost a son in an accident, her husband ended his days in an institution and the family newspaper was sold at auction. Historians point out that the curse was largely an invention of newspapers and dealers, fed by each new tragedy. But the dark reputation made the stone more famous still. Evalyn wore it to parties, and it is said she would hang it round her dog's neck.

## By post

After Evalyn's death in 1947 her jewels were bought by the New York jeweller Harry Winston, who exhibited the diamond around the country for years. In November 1958 Winston donated it to the Smithsonian Institution. The stone travelled from New York to Washington in a parcel wrapped in brown paper, sent by registered, insured mail. The wrapper is now in the museum's archive.

The museum's scientists have studied the diamond as no other jewel. They found that the blue comes from traces of boron in the carbon structure and that, under ultraviolet light, the stone glows a reddish orange for several seconds, a rare signature.

## Why it fascinates

The Hope diamond has not been sold since 1958 and probably never will be. It has no price, and that is exactly what makes it the supreme symbol of high jewellery. It shows that the value of a great stone lies not only in carats, colour and clarity but in the chain of hands that have touched it. Kings, thieves and heiresses passed. The blue remained.`,
    },
  },
  {
    slug: "dior-1947-the-new-look",
    section: "haute-couture",
    template: "feature",
    access: "open",
    title: { pt: "Dior, 1947: o New Look", en: "Dior, 1947: the New Look" },
    dek: {
      pt: "Numa Paris ainda racionada, um costureiro quase desconhecido apresentou cinturas finas e saias imensas. Em uma manhã, mudou a moda e inventou um império.",
      en: "In a Paris still on rations, an almost unknown couturier showed tiny waists and vast skirts. In one morning he changed fashion and invented an empire.",
    },
    byline: EDITORS, publishedAt: DATE, updatedAt: DATE,
    plate: { motif: "drape", tone: "ivory", caption: { pt: "o drapeado de uma saia ampla.", en: "the drape of a full skirt." } },
    tags: ["fashion","dior","paris","couture"],
    revisions: published,
    body: {
      pt: `Na manhã de 12 de fevereiro de 1947, os salões de um palacete na avenida Montaigne, em Paris, estavam lotados além do razoável. Jornalistas e compradoras sentavam-se nas escadas. Lá fora, a cidade ainda vivia sob o racionamento do pós-guerra, com pouco carvão e pouca comida. Lá dentro, um costureiro de 42 anos, quase desconhecido, apresentava a sua primeira coleção. Em poucas horas, Christian Dior tinha mudado a forma do corpo feminino, devolvido a Paris o título de capital da moda e criado uma das maiores casas de luxo do século.

## Um galerista que virou costureiro

Dior não era um prodígio da costura. Filho de uma família rica da Normandia, sonhou ser arquiteto e acabou abrindo uma galeria de arte em Paris, onde expôs pintores de vanguarda. A crise de 1929 arruinou a família e fechou a galeria. Para sobreviver, começou a vender desenhos de chapéus e vestidos, e foi contratado por costureiros estabelecidos. Durante a ocupação alemã, trabalhou na casa de Lucien Lelong, ao lado de um jovem Pierre Balmain.

Em 1946, o industrial Marcel Boussac, o homem mais rico da indústria têxtil francesa, procurava alguém para relançar uma velha casa de costura que lhe pertencia. Dior recusou a proposta e fez outra: queria uma casa nova, com o seu nome, dedicada à mais alta costura. Boussac aceitou financiar o projeto.

## A coleção

O que Dior mostrou naquela manhã contrariava tudo o que a guerra tinha ensinado. Durante os anos de escassez, as roupas tinham ficado retas, curtas, econômicas, com ombros quadrados de uniforme. Dior propôs o oposto: ombros suaves, cinturas estreitíssimas, quadris acolchoados e saias amplas, longas, que usavam metros e metros de tecido. Chamou as linhas de Corolle, como as pétalas de uma flor, e En 8, como o número oito.

O modelo mais célebre, o conjunto Bar, tinha um casaco de seda cor de creme ajustado à cintura e uma saia preta plissada. Tornou-se o retrato daquela coleção e, por extensão, de uma época. A editora da revista americana Harper's Bazaar, Carmel Snow, é tradicionalmente apontada como a autora da expressão que batizou a revolução: New Look.

> A moda, às vezes, não acompanha o seu tempo. Responde a ele.

## Escândalo e desejo

Nem todos aplaudiram. Na Grã-Bretanha, ainda sob racionamento de roupas, políticos criticaram o desperdício de tecido. Nos Estados Unidos, grupos de mulheres protestaram contra as saias que voltavam a cobrir as pernas. Para muitas leitoras, o luxo de Dior parecia uma ofensa num mundo que ainda contava os cupons.

Mas o desejo venceu a crítica. As clientes americanas, com dólares fortes, atravessaram o Atlântico para encomendar vestidos. As princesas e atrizes adotaram a nova silhueta, e as confecções do mundo inteiro passaram a copiá-la em versões mais baratas. Em poucos anos, a casa Dior respondia por uma parcela enorme das exportações da alta-costura francesa.

## O negócio que Dior inventou

O costureiro também foi um pioneiro dos negócios. Percebeu cedo que o nome da casa podia vender muito mais do que vestidos sob medida, acessíveis a poucas centenas de clientes. Assinou acordos de licenciamento para meias, perfumes, gravatas e acessórios, produzidos por parceiros em vários países sob o controle da maison. O modelo, que dava a milhões de pessoas acesso a um pedaço do sonho, tornou-se a base econômica do luxo moderno.

## Dez anos

Christian Dior morreu em outubro de 1957, de um ataque cardíaco, numa estação de águas na Itália. Tinha comandado a sua casa por apenas dez anos. Para substituí-lo, a maison escolheu um assistente de 21 anos, tímido e magro, chamado Yves Saint Laurent.

A casa sobreviveu, cresceu e passou por muitas mãos. Hoje pertence a um dos maiores grupos de luxo do mundo, e o conjunto Bar continua a ser reinterpretado pelos diretores criativos que se sucedem na avenida Montaigne. A lição de 1947 permanece: em tempos difíceis, o luxo não é aquilo de que as pessoas precisam. É aquilo que elas querem voltar a sonhar.`,
      en: `On the morning of 12 February 1947 the salons of a mansion on the avenue Montaigne in Paris were crowded beyond reason. Journalists and buyers sat on the stairs. Outside, the city still lived under post-war rationing, short of coal and food. Inside, a 42-year-old couturier, almost unknown, was presenting his first collection. Within a few hours Christian Dior had changed the shape of the female body, given Paris back its title as capital of fashion and created one of the century's great luxury houses.

## A gallery owner turned couturier

Dior was no prodigy of the needle. The son of a wealthy Normandy family, he dreamed of being an architect and ended up opening an art gallery in Paris, where he showed avant-garde painters. The crisis of 1929 ruined the family and closed the gallery. To survive he began selling drawings of hats and dresses, and was hired by established couturiers. During the German occupation he worked at the house of Lucien Lelong, alongside a young Pierre Balmain.

In 1946 the industrialist Marcel Boussac, the richest man in the French textile industry, was looking for someone to relaunch an old couture house he owned. Dior turned the offer down and made another: he wanted a new house, bearing his name, devoted to the highest couture. Boussac agreed to finance the project.

## The collection

What Dior showed that morning contradicted everything the war had taught. During the years of scarcity clothes had become straight, short, economical, with square uniform shoulders. Dior proposed the opposite: soft shoulders, very narrow waists, padded hips and wide, long skirts that used metres upon metres of fabric. He called the lines Corolle, like the petals of a flower, and En 8, like the figure eight.

The most celebrated model, the Bar suit, had a cream silk jacket fitted at the waist and a pleated black skirt. It became the portrait of that collection and, by extension, of an era. The editor of the American magazine Harper's Bazaar, Carmel Snow, is traditionally credited with the phrase that named the revolution: the New Look.

> Fashion sometimes does not follow its time. It answers it.

## Scandal and desire

Not everyone applauded. In Britain, still under clothes rationing, politicians criticised the waste of fabric. In the United States groups of women protested against skirts that once again covered the legs. To many readers Dior's luxury seemed an insult in a world still counting coupons.

But desire won over criticism. American clients, with strong dollars, crossed the Atlantic to order dresses. Princesses and actresses adopted the new silhouette, and manufacturers around the world began copying it in cheaper versions. Within a few years the house of Dior accounted for an enormous share of French couture exports.

## The business Dior invented

The couturier was also a pioneer of business. He saw early that the house's name could sell far more than made-to-measure dresses, accessible to a few hundred clients. He signed licensing agreements for stockings, perfumes, ties and accessories, produced by partners in several countries under the maison's control. The model, which gave millions of people access to a piece of the dream, became the economic basis of modern luxury.

## Ten years

Christian Dior died in October 1957 of a heart attack, at a spa town in Italy. He had led his house for only ten years. To replace him the maison chose a 21-year-old assistant, shy and thin, named Yves Saint Laurent.

The house survived, grew and passed through many hands. Today it belongs to one of the largest luxury groups in the world, and the Bar suit is still reinterpreted by the creative directors who succeed one another on the avenue Montaigne. The lesson of 1947 remains: in hard times, luxury is not what people need. It is what they want to dream of again.`,
    },
  },
  {
    slug: "riva-aquarama-mahogany-on-the-water",
    section: "yachting",
    template: "feature",
    access: "open",
    title: { pt: "Riva Aquarama: mogno sobre a água", en: "Riva Aquarama: mahogany on the water" },
    dek: {
      pt: "Lançada em 1962 por um estaleiro familiar no lago Iseo, a lancha de madeira envernizada tornou-se o barco da dolce vita e um objeto de coleção.",
      en: "Launched in 1962 by a family yard on Lake Iseo, the varnished wooden launch became the boat of the dolce vita and a collector's piece.",
    },
    byline: EDITORS, publishedAt: DATE, updatedAt: DATE,
    plate: { motif: "horizon", tone: "cognac", caption: { pt: "o horizonte de um lago italiano.", en: "the horizon of an Italian lake." } },
    tags: ["boats","riviera","italy","design"],
    revisions: published,
    body: {
      pt: `Há barcos maiores, mais rápidos e muito mais caros. Mas poucos objetos flutuantes provocam o mesmo efeito que um Riva Aquarama atravessando um porto da Riviera: o brilho do mogno envernizado, o ronco grave dos motores, a silhueta baixa que parece desenhada para a câmera. Lançado em 1962 por um estaleiro familiar às margens de um lago italiano, o Aquarama tornou-se o barco mais desejado da dolce vita, e um dos poucos objetos náuticos que os colecionadores tratam como obras de arte.

## Um estaleiro no lago Iseo

A história da Riva começa em 1842, em Sarnico, às margens do lago Iseo, na Lombardia, quando um construtor de barcos chamado Pietro Riva instalou ali a sua oficina. Durante quase um século, a família construiu barcos de trabalho e de pesca para o lago, e depois lanchas de corrida que venceram competições na Europa.

A transformação veio com Carlo Riva, bisneto do fundador, que assumiu a empresa depois da Segunda Guerra Mundial. Engenheiro meticuloso e obcecado por acabamento, ele percebeu que a Europa em reconstrução logo teria uma nova classe de ricos ansiosa por prazer. Estudou os métodos de produção dos estaleiros americanos, adotou motores potentes e decidiu fazer lanchas de lazer com a qualidade de um iate.

## O nascimento do Aquarama

O Aquarama foi apresentado em 1962. O nome vinha de uma tela de cinema panorâmica da época, e o desenho fazia jus a ele: um casco de mogno de cerca de oito metros, um para-brisa envolvente que lembrava os carros esportivos americanos, um solário na popa para tomar sol e dois motores que permitiam velocidades altíssimas para um barco de madeira.

Cada casco exigia meses de trabalho artesanal. O mogno era montado em camadas, colado e envernizado muitas vezes, até ganhar a profundidade que se tornou a assinatura da marca. Os detalhes cromados, os estofados e os instrumentos eram feitos com o rigor de um automóvel de luxo.

> O luxo verdadeiro não se anuncia. Brilha sob vinte camadas de verniz.

## A frota das estrelas

Nos anos 1960, o Aquarama tornou-se o acessório obrigatório da Riviera. Atrizes, cantores, industriais e príncipes passaram a usá-lo para ir dos iates ancorados até as praias de Saint-Tropez, Portofino e Capri. Brigitte Bardot e Sophia Loren estão entre as estrelas fotografadas a bordo de lanchas Riva. Ferruccio Lamborghini, o fabricante de carros esportivos, encomendou um Aquarama equipado com motores da sua própria marca, uma peça única que sobreviveu e foi restaurada décadas depois.

Para a imprensa da época, um Riva era a prova de que o seu dono tinha chegado. Para os próprios donos, era a forma mais elegante de estar no mar sem precisar de tripulação.

## Do lago ao mundo

Em 1969, Carlo Riva vendeu a empresa a um grupo americano e afastou-se da direção. O Aquarama continuou a ser produzido, em versões sucessivas, até a década de 1990, num total de algumas centenas de unidades. Depois disso, a marca passou por outros donos e hoje pertence a um grande grupo de estaleiros italianos, que constrói iates modernos de fibra e aço com o nome Riva.

Carlo Riva morreu em 2017, aos 95 anos, reverenciado na Itália como um dos grandes nomes do design do pós-guerra.

## Colecionismo

Os Aquaramas originais, de madeira, tornaram-se objetos de coleção. Exemplares bem restaurados são disputados em leilões e por colecionadores particulares, e existem estaleiros especializados apenas em restaurar as lanchas antigas da marca, peça por peça, com mogno selecionado e técnicas da época.

O fascínio tem uma explicação simples. Num mundo de iates cada vez maiores, o Aquarama lembra que o luxo náutico pode caber em oito metros, desde que cada centímetro seja perfeito. É um barco feito para ser visto, e também para olhar para trás: para uma Riviera de verões longos, em que a velocidade ainda tinha o cheiro de madeira e verniz.`,
      en: `There are larger boats, faster boats and far more expensive boats. But few floating objects have the same effect as a Riva Aquarama crossing a Riviera harbour: the gleam of varnished mahogany, the deep growl of the engines, the low silhouette that seems drawn for the camera. Launched in 1962 by a family yard on the shore of an Italian lake, the Aquarama became the most desired boat of the dolce vita, and one of the few nautical objects collectors treat as works of art.

## A yard on Lake Iseo

Riva's story begins in 1842 at Sarnico, on the shore of Lake Iseo in Lombardy, when a boatbuilder named Pietro Riva set up his workshop there. For almost a century the family built working and fishing boats for the lake, and later racing launches that won competitions in Europe.

The transformation came with Carlo Riva, the founder's great-grandson, who took over the company after the Second World War. A meticulous engineer obsessed with finish, he saw that a Europe in reconstruction would soon have a new class of rich people eager for pleasure. He studied the production methods of American yards, adopted powerful engines and decided to make leisure launches with the quality of a yacht.

## The birth of the Aquarama

The Aquarama was presented in 1962. The name came from a panoramic cinema screen of the period, and the design lived up to it: a mahogany hull of about eight metres, a wraparound windscreen that recalled American sports cars, a sun deck at the stern and two engines that allowed very high speeds for a wooden boat.

Each hull required months of handwork. The mahogany was laid in layers, glued and varnished many times over, until it acquired the depth that became the brand's signature. The chrome details, upholstery and instruments were made with the rigour of a luxury car.

> True luxury does not announce itself. It gleams beneath twenty coats of varnish.

## The stars' fleet

In the 1960s the Aquarama became the essential accessory of the Riviera. Actresses, singers, industrialists and princes used it to travel from their anchored yachts to the beaches of Saint-Tropez, Portofino and Capri. Brigitte Bardot and Sophia Loren are among the stars photographed aboard Riva launches. Ferruccio Lamborghini, the sports-car maker, ordered an Aquarama fitted with engines of his own make, a one-off that survived and was restored decades later.

For the press of the day a Riva was proof that its owner had arrived. For the owners themselves it was the most elegant way to be on the sea without needing a crew.

## From the lake to the world

In 1969 Carlo Riva sold the company to an American group and stepped away from its management. The Aquarama remained in production, in successive versions, until the 1990s, for a total of a few hundred units. After that the brand passed through other owners and today belongs to a large Italian shipbuilding group, which builds modern fibreglass and steel yachts under the Riva name.

Carlo Riva died in 2017, aged 95, revered in Italy as one of the great names of post-war design.

## Collecting

Original wooden Aquaramas have become collectors' pieces. Well-restored examples are sought after at auction and by private collectors, and there are yards that specialise solely in restoring the brand's old launches, piece by piece, with selected mahogany and period techniques.

The fascination has a simple explanation. In a world of ever larger yachts, the Aquarama is a reminder that nautical luxury can fit into eight metres, provided every centimetre is perfect. It is a boat made to be looked at, and also to look back: to a Riviera of long summers, when speed still smelled of wood and varnish.`,
    },
  },
  {
    slug: "the-uhlenhaut-coupe-the-135-million-euro-car",
    section: "automobiles",
    template: "feature",
    access: "open",
    title: { pt: "O coupé Uhlenhaut, o carro de 135 milhões de euros", en: "The Uhlenhaut Coupé, the 135-million-euro car" },
    dek: {
      pt: "Nunca disputou uma corrida e passou quase setenta anos na fábrica. Em 2022, tornou-se o automóvel mais caro já vendido.",
      en: "It never ran a race and spent almost seventy years at the factory. In 2022 it became the most expensive car ever sold.",
    },
    byline: EDITORS, publishedAt: DATE, updatedAt: DATE,
    plate: { motif: "wing", tone: "obsidian", caption: { pt: "a silhueta de portas em asa de gaivota.", en: "a gullwing silhouette." } },
    tags: ["cars","auctions","mercedes-benz","motorsport","collecting"],
    revisions: published,
    body: {
      pt: `Em 5 de maio de 2022, num leilão discreto, por convite, dentro do Museu Mercedes-Benz, em Stuttgart, um carro prateado de portas em asa de gaivota foi vendido por 135 milhões de euros. Era quase o triplo do recorde anterior para um automóvel em leilão. O comprador não foi revelado. O carro, um dos dois exemplares do Mercedes-Benz 300 SLR Uhlenhaut Coupé, nunca disputou uma corrida. E, no entanto, carrega a história de uma das temporadas mais gloriosas e mais trágicas do automobilismo.

## A temporada de 1955

O 300 SLR nasceu como carro de corrida. Derivado do monoposto com que a Mercedes dominava a Fórmula 1, tinha um motor de oito cilindros em linha e uma carroceria aberta de magnésio. Em maio de 1955, o britânico Stirling Moss, com o jornalista Denis Jenkinson ao lado como navegador, venceu com ele a Mille Miglia, a corrida de estrada de mil milhas pela Itália, numa média de velocidade que nunca seria batida.

Um mês depois, em Le Mans, veio a tragédia. Um 300 SLR pilotado pelo francês Pierre Levegh envolveu-se num acidente e foi lançado contra a multidão. O piloto e mais de oitenta espectadores morreram, no pior desastre da história do automobilismo. A Mercedes retirou os seus carros da prova. No fim daquela temporada, apesar de ter vencido quase tudo, a marca abandonou as competições por décadas.

## Dois carros que nunca correram

Para a temporada de 1956, os engenheiros tinham preparado duas versões fechadas do 300 SLR, com teto rígido e portas que se abriam para cima, como as do célebre 300 SL de rua. Eram destinadas a corridas longas, como a Carrera Panamericana, no México. Com a retirada da marca, ficaram sem função.

Um deles passou a ser usado como carro particular pelo chefe do departamento de testes, o engenheiro Rudolf Uhlenhaut, que lhe deu o nome. Uhlenhaut, nascido em Londres de pai alemão e mãe inglesa, era também um piloto excepcional, capaz de rodar tão depressa quanto os titulares da equipe. Conta-se que usava o coupé para viagens de trabalho em velocidades que nenhum outro carro de estrada alcançava na época, e a lenda do carro mais rápido do mundo para ir a uma reunião nasceu aí.

> Os carros mais valiosos não são os que venceram tudo. São os que guardam uma história que não se repete.

## Sete décadas na fábrica

Durante quase setenta anos, os dois coupés permaneceram na coleção da própria Mercedes. Eram exibidos em museus e eventos, mas a empresa jamais considerou vendê-los. Para os colecionadores, eram o santo graal: carros que, ao contrário de qualquer Ferrari ou Bugatti, simplesmente não estavam no mercado.

Em 2022, a montadora decidiu vender um deles para financiar um fundo de bolsas de estudo voltadas para jovens em áreas como ciência e meio ambiente. O leilão foi conduzido pela casa RM Sotheby's, com um pequeno grupo de convidados. O comprador concordou com uma condição incomum: o carro continuaria a ser exibido ao público em ocasiões especiais. O outro exemplar ficou no museu da marca.

## O que valem 135 milhões

O preço surpreendeu o mercado, mas tem lógica. O mercado de automóveis clássicos premia três coisas acima de tudo: raridade, história e procedência. O Uhlenhaut Coupé tem as três em grau máximo. Só existem dois, ligados à temporada de 1955 e ao nome de um engenheiro lendário, e nenhum deles jamais saiu das mãos do fabricante.

Para os colecionadores de carros, a venda tornou-se uma referência, como os grandes leilões de arte. Mostrou que um automóvel pode ser tratado como uma pintura de mestre: não pelo que faz, mas pelo que significa. O carro mais caro do mundo nunca ganhou uma corrida. Ganhou algo mais raro, que foi o tempo.`,
      en: `On 5 May 2022, at a discreet, invitation-only auction inside the Mercedes-Benz Museum in Stuttgart, a silver car with gullwing doors sold for 135 million euros. It was almost three times the previous auction record for a car. The buyer was not disclosed. The car, one of two examples of the Mercedes-Benz 300 SLR Uhlenhaut Coupé, never ran in a race. And yet it carries the story of one of the most glorious and most tragic seasons in motor racing.

## The 1955 season

The 300 SLR was born as a racing car. Derived from the single-seater with which Mercedes dominated Formula 1, it had a straight-eight engine and an open magnesium body. In May 1955 the Briton Stirling Moss, with the journalist Denis Jenkinson beside him as navigator, won the Mille Miglia with it, the thousand-mile road race through Italy, at an average speed that would never be beaten.

A month later at Le Mans came tragedy. A 300 SLR driven by the Frenchman Pierre Levegh was caught in an accident and hurled into the crowd. The driver and more than eighty spectators died, in the worst disaster in the history of motor racing. Mercedes withdrew its cars from the race. At the end of that season, despite having won almost everything, the marque left competition for decades.

## Two cars that never raced

For the 1956 season the engineers had prepared two closed versions of the 300 SLR, with a hard top and doors that opened upwards, like those of the famous 300 SL road car. They were intended for long races such as the Carrera Panamericana in Mexico. With the marque's withdrawal, they had no purpose.

One of them came to be used as a personal car by the head of the test department, the engineer Rudolf Uhlenhaut, who gave it its name. Uhlenhaut, born in London to a German father and an English mother, was also an exceptional driver, able to lap as fast as the team's regular drivers. It is said he used the coupé for business trips at speeds no other road car of the time could reach, and the legend of the fastest car in the world for getting to a meeting was born there.

> The most valuable cars are not the ones that won everything. They are the ones that keep a story that cannot be repeated.

## Seven decades at the factory

For almost seventy years both coupés remained in Mercedes's own collection. They were shown in museums and at events, but the company never considered selling them. For collectors they were the holy grail: cars that, unlike any Ferrari or Bugatti, were simply not on the market.

In 2022 the manufacturer decided to sell one of them to finance a scholarship fund for young people in fields such as science and the environment. The auction was run by RM Sotheby's, with a small group of guests. The buyer agreed to an unusual condition: the car would still be shown to the public on special occasions. The other example stayed in the marque's museum.

## What 135 million buys

The price surprised the market, but it has a logic. The classic-car market rewards three things above all: rarity, history and provenance. The Uhlenhaut Coupé has all three to the highest degree. Only two exist, tied to the 1955 season and to the name of a legendary engineer, and neither had ever left the manufacturer's hands.

For car collectors the sale has become a benchmark, like the great art auctions. It showed that a car can be treated like an old master painting: not for what it does, but for what it means. The most expensive car in the world never won a race. It won something rarer, which was time.`,
    },
  },
  {
    slug: "ritz-and-escoffier-the-men-who-invented-the-grand-hotel",
    section: "travel",
    template: "feature",
    access: "open",
    title: { pt: "Ritz e Escoffier, os homens que inventaram o grande hotel", en: "Ritz and Escoffier, the men who invented the grand hotel" },
    dek: {
      pt: "Um hoteleiro suíço e um cozinheiro provençal transformaram o Savoy de Londres no endereço mais elegante da cidade. A parceria terminou em escândalo e deu nome ao luxo.",
      en: "A Swiss hotelier and a Provençal cook made London's Savoy the most elegant address in the city. The partnership ended in scandal and gave luxury its name.",
    },
    byline: EDITORS, publishedAt: DATE, updatedAt: DATE,
    plate: { motif: "arches", tone: "ivory", caption: { pt: "as arcadas de um grande hotel.", en: "the arcades of a grand hotel." } },
    tags: ["hotels","london","paris","gastronomy","history"],
    revisions: published,
    body: {
      pt: `Quando dizemos que algo é ritzy, ou que um jantar foi digno de um grande chef, estamos repetindo, sem saber, os nomes de dois homens que trabalharam juntos num hotel de Londres no fim do século XIX. César Ritz, filho de camponeses suíços, e Auguste Escoffier, filho de um ferreiro da Provença, inventaram quase tudo o que hoje associamos à hotelaria de luxo: o serviço impecável, o restaurante como palco social, a cozinha organizada como um exército. A parceria começou em glória no Savoy e terminou em escândalo.

## O hotel do empresário de ópera

O Savoy abriu as portas em agosto de 1889, à beira do Tâmisa. O seu dono, Richard D'Oyly Carte, tinha feito fortuna produzindo as operetas de Gilbert e Sullivan no teatro vizinho, e queria um hotel à altura do público que lotava as suas plateias. O Savoy foi um dos primeiros hotéis do mundo com luz elétrica em todos os quartos, elevadores e um número de banheiros privativos que parecia extravagante para a época.

Faltava, porém, o essencial: quem soubesse receber os mais ricos. D'Oyly Carte foi buscar o melhor hoteleiro do continente.

## O hoteleiro e o cozinheiro

César Ritz começara como aprendiz de garçom e subira, de hotel em hotel, até dirigir estabelecimentos de luxo na Riviera e nas estações termais. Tinha uma memória prodigiosa para os gostos de cada cliente e uma obsessão pelo detalhe: a luz certa para valorizar o rosto das senhoras, as flores frescas, o silêncio dos corredores. Em Monte-Carlo, conhecera Auguste Escoffier, um cozinheiro de talento excepcional e ideias igualmente modernas.

Em 1890, os dois assumiram o Savoy: Ritz como gerente, Escoffier no comando da cozinha. Juntos, transformaram o hotel no endereço mais elegante de Londres.

> Um grande hotel não vende quartos. Vende a sensação de ser esperado.

## A revolução da mesa

Escoffier reorganizou a cozinha segundo um sistema de brigadas, com cada cozinheiro responsável por uma etapa, como numa linha de montagem disciplinada. O método acelerou o serviço e tornou possível servir pratos refinados a centenas de clientes por noite. Até hoje, as grandes cozinhas do mundo funcionam assim.

Ritz, por sua vez, mudou os costumes sociais. Incentivou que as senhoras da alta sociedade jantassem em público, o que antes era malvisto, criou um ambiente de música e luz suave e tornou o traje de gala obrigatório no restaurante. Jantar no Savoy passou a ser um evento. Foi nesse período que Escoffier criou, segundo a tradição, a sobremesa de pêssegos com sorvete batizada em homenagem à cantora australiana Nellie Melba, hóspede do hotel.

## A demissão

Em 1898, a história terminou de forma abrupta. A direção do Savoy demitiu Ritz, Escoffier e outros membros da equipe. Durante décadas, o episódio foi contado de forma vaga. Documentos do arquivo do hotel, estudados muito depois, indicam que uma investigação interna havia encontrado irregularidades graves, incluindo o desaparecimento de vinhos e destilados e presentes recebidos de fornecedores.

O escândalo não manchou a reputação pública dos dois. Pelo contrário: eles já tinham clientes suficientes para começar por conta própria.

## O nome que virou adjetivo

Naquele mesmo ano, em junho de 1898, Ritz inaugurou o seu hotel na Place Vendôme, em Paris, com Escoffier na cozinha. No ano seguinte, os dois abriram o Carlton, no centro de Londres, para disputar a mesma clientela do antigo empregador. Em 1906, veio o Ritz de Londres, em Piccadilly. O nome do hoteleiro suíço tornou-se sinônimo de elegância, entrou nos dicionários e numa canção americana famosa sobre se vestir para impressionar.

Ritz sofreu um colapso nervoso no início do século XX e passou os últimos anos afastado do trabalho. A sua mulher, Marie-Louise, assumiu a direção dos negócios. Ele morreu em 1918. Escoffier publicou em 1903 o seu Guia Culinário, que ainda hoje é estudado nas escolas de cozinha, e recebeu a Legião de Honra. Segundo uma anedota célebre, o imperador alemão chamou-o de imperador dos cozinheiros. Morreu em 1935.

## O que ficou

A lição dos dois continua atual. O luxo hoteleiro não está no tamanho do quarto, mas na atenção: no nome do hóspede lembrado na recepção, no prato preferido servido sem pedido, na luz que favorece quem janta. Ritz e Escoffier entenderam, antes de todos, que um hotel é um teatro, e que os ricos pagam, acima de tudo, para se sentirem protagonistas.`,
      en: `When we call something ritzy, or say a dinner was worthy of a great chef, we are repeating, without knowing it, the names of two men who worked together in a London hotel at the end of the nineteenth century. César Ritz, the son of Swiss peasants, and Auguste Escoffier, the son of a Provençal blacksmith, invented almost everything we now associate with luxury hospitality: impeccable service, the restaurant as a social stage, the kitchen organised like an army. The partnership began in glory at the Savoy and ended in scandal.

## The opera impresario's hotel

The Savoy opened its doors in August 1889, on the bank of the Thames. Its owner, Richard D'Oyly Carte, had made a fortune producing the operettas of Gilbert and Sullivan at the theatre next door, and wanted a hotel worthy of the public that filled his stalls. The Savoy was one of the first hotels in the world with electric light in every room, lifts and a number of private bathrooms that seemed extravagant for the time.

What it lacked, however, was the essential: someone who knew how to receive the very rich. D'Oyly Carte went to find the best hotelier on the Continent.

## The hotelier and the cook

César Ritz had started as an apprentice waiter and risen, from hotel to hotel, to run luxury establishments on the Riviera and in the spa towns. He had a prodigious memory for each client's tastes and an obsession with detail: the right light to flatter the ladies' faces, fresh flowers, silent corridors. In Monte Carlo he had met Auguste Escoffier, a cook of exceptional talent and equally modern ideas.

In 1890 the two took over the Savoy: Ritz as manager, Escoffier in charge of the kitchen. Together they made the hotel the most elegant address in London.

> A great hotel does not sell rooms. It sells the feeling of being expected.

## The revolution at table

Escoffier reorganised the kitchen according to a brigade system, with each cook responsible for one stage, like a disciplined assembly line. The method sped up service and made it possible to serve refined dishes to hundreds of guests a night. To this day the world's great kitchens work this way.

Ritz, for his part, changed social customs. He encouraged society ladies to dine in public, which had been frowned upon, created an atmosphere of music and soft light and made evening dress compulsory in the restaurant. Dining at the Savoy became an event. It was in this period that Escoffier created, by tradition, the dessert of peaches and ice cream named in honour of the Australian singer Nellie Melba, a guest at the hotel.

## The dismissal

In 1898 the story ended abruptly. The Savoy's management dismissed Ritz, Escoffier and other members of the staff. For decades the episode was told vaguely. Documents from the hotel's archive, studied much later, indicate that an internal investigation had found serious irregularities, including missing wines and spirits and gifts received from suppliers.

The scandal did not stain the pair's public reputation. On the contrary: they already had enough clients to start on their own.

## The name that became an adjective

That same year, in June 1898, Ritz opened his hotel on the Place Vendôme in Paris, with Escoffier in the kitchen. The following year the two opened the Carlton, in central London, to compete for the same clientele as their former employer. In 1906 came the Ritz in London, on Piccadilly. The Swiss hotelier's name became a synonym for elegance, entered the dictionaries and a famous American song about dressing up to impress.

Ritz suffered a nervous collapse early in the twentieth century and spent his last years away from work. His wife, Marie-Louise, took over the running of the business. He died in 1918. Escoffier published his Guide Culinaire in 1903, still studied in cookery schools today, and received the Legion of Honour. According to a famous anecdote, the German emperor called him the emperor of cooks. He died in 1935.

## What remains

The pair's lesson is still current. Hotel luxury lies not in the size of the room but in attention: the guest's name remembered at reception, the favourite dish served without asking, the light that flatters those dining. Ritz and Escoffier understood, before anyone else, that a hotel is a theatre, and that the rich pay, above all, to feel like the leading players.`,
    },
  },
  {
    slug: "the-battle-for-hermes",
    section: "business-power",
    template: "feature",
    access: "open",
    title: { pt: "A batalha pela Hermès", en: "The battle for Hermès" },
    dek: {
      pt: "Em 2010, o maior grupo de luxo do mundo apareceu de surpresa entre os acionistas da casa fundada em 1837. Quatro anos depois, a família tinha vencido.",
      en: "In 2010 the world's largest luxury group appeared without warning among the shareholders of the house founded in 1837. Four years later the family had won.",
    },
    byline: EDITORS, publishedAt: DATE, updatedAt: DATE,
    plate: { motif: "laurel", tone: "bordeaux", caption: { pt: "um ramo de louros.", en: "a laurel branch." } },
    tags: ["hermes","lvmh","family business","deals"],
    revisions: published,
    body: {
      pt: `Em outubro de 2010, a família que controlava a Hermès descobriu, praticamente junto com o mercado, que o maior grupo de luxo do mundo tinha se tornado, quase de um dia para o outro, um dos seus maiores acionistas. A LVMH, de Bernard Arnault, anunciava ter mais de 14% do capital da casa de selas e lenços de seda, fundada em 1837. Seguiram-se quatro anos de batalha jurídica, uma operação de defesa inédita entre herdeiros e uma multa do regulador francês. É a história de como uma família de seis gerações resistiu ao homem que construiu um império comprando marcas.

## Seis gerações de selas

A Hermès nasceu em Paris como uma oficina de arreios e selas criada por Thierry Hermès, artesão que servia a aristocracia das carruagens. Quando o automóvel substituiu os cavalos, os seus descendentes souberam adaptar o ofício do couro a bolsas, malas, cintos e, mais tarde, aos célebres lenços de seda. A bolsa batizada em homenagem a Grace Kelly e a criada para a atriz Jane Birkin, em 1984, tornaram-se os objetos mais desejados do luxo, com listas de espera de anos.

Ao longo de mais de um século e meio, a empresa permaneceu nas mãos dos descendentes do fundador. Em 2010, eles eram dezenas de herdeiros, de vários ramos da família, que dividiam o controle.

## O caçador de marcas

Bernard Arnault construíra a LVMH com uma estratégia de aquisições agressiva. Em 1984, assumira o grupo têxtil Boussac, falido, e com ele a casa Christian Dior. Nos anos seguintes, tomou o controle da LVMH depois de uma longa disputa com os antigos gestores e passou a comprar dezenas de marcas de moda, joias, relógios e bebidas. Nem sempre venceu: no fim dos anos 1990, perdeu a disputa pela Gucci para um rival francês.

Na Hermès, porém, a operação foi diferente. A LVMH tinha acumulado a sua participação por meio de instrumentos financeiros chamados swaps de ações, liquidados em dinheiro, que não obrigavam a comunicar o mercado até serem convertidos em ações. Quando a conversão veio, a família foi pega de surpresa.

> No luxo, a marca é a família. Vender uma é entregar a outra.

## A muralha dos herdeiros

A reação da Hermès foi dura. O diretor-executivo da empresa, Patrick Thomas, primeiro executivo de fora da família a ocupar o cargo, acusou publicamente a LVMH de ter agido de forma desleal. A família, que até então tinha divergências internas, uniu-se. No fim de 2011, mais da metade do capital foi reunida numa holding familiar, com o compromisso de não vender as ações por duas décadas. Era uma muralha: mesmo que a LVMH comprasse todas as ações disponíveis no mercado, jamais teria o controle.

A LVMH continuou a comprar e chegou a ter mais de 20% da Hermès. Mas a muralha resistiu.

## O veredito

Em 2013, a autoridade francesa dos mercados financeiros concluiu que a LVMH tinha falhado no dever de informar o mercado sobre a construção da sua participação e aplicou-lhe uma multa de 8 milhões de euros. Em 2014, com a mediação de um tribunal de Paris, as duas partes chegaram a um acordo. A LVMH distribuiu as suas ações da Hermès aos próprios acionistas, desfazendo a posição, e comprometeu-se a não voltar a comprar ações da rival por cinco anos.

A guerra tinha acabado, e a família ganhara.

## Depois da batalha

A Hermès saiu da disputa mais forte. Em 2013, um membro da sexta geração da família, Axel Dumas, assumiu a direção da empresa. A casa manteve a estratégia de sempre: produção artesanal, crescimento controlado, poucas lojas e nenhuma pressa. Nos anos seguintes, tornou-se uma das empresas mais valiosas da Europa, e os herdeiros, uma das famílias mais ricas do continente.

A batalha deixou uma lição que o mercado do luxo nunca esqueceu. O poder financeiro pode comprar quase tudo, mas não compra uma família unida. Para as casas que ainda pertencem aos fundadores, a Hermès tornou-se o modelo de independência. Para os grandes grupos, a lembrança de que algumas marcas não estão à venda, a nenhum preço.`,
      en: `In October 2010 the family that controlled Hermès discovered, practically at the same time as the market, that the world's largest luxury group had become, almost overnight, one of its biggest shareholders. Bernard Arnault's LVMH announced it held more than 14% of the capital of the house of saddles and silk scarves founded in 1837. Four years of legal battle followed, an unprecedented defensive operation among heirs and a fine from the French regulator. It is the story of how a family of six generations resisted the man who built an empire by buying brands.

## Six generations of saddles

Hermès was born in Paris as a harness and saddle workshop set up by Thierry Hermès, a craftsman who served the carriage-owning aristocracy. When the car replaced the horse, his descendants adapted the leather craft to bags, luggage and belts and, later, to the famous silk scarves. The bag named after Grace Kelly and the one created for the actress Jane Birkin in 1984 became the most coveted objects in luxury, with waiting lists of years.

For more than a century and a half the company remained in the hands of the founder's descendants. In 2010 they numbered dozens of heirs, from several branches of the family, who shared control.

## The brand hunter

Bernard Arnault had built LVMH through an aggressive acquisition strategy. In 1984 he took over the bankrupt textile group Boussac, and with it the house of Christian Dior. In the following years he took control of LVMH after a long contest with its former managers and began buying dozens of fashion, jewellery, watch and drinks brands. He did not always win: at the end of the 1990s he lost the fight for Gucci to a French rival.

At Hermès, however, the operation was different. LVMH had built up its stake through financial instruments called cash-settled equity swaps, which did not require disclosure to the market until they were converted into shares. When the conversion came, the family was caught by surprise.

> In luxury, the brand is the family. To sell one is to hand over the other.

## The heirs' wall

Hermès's reaction was harsh. The company's chief executive, Patrick Thomas, the first executive from outside the family to hold the post, publicly accused LVMH of having acted unfairly. The family, which until then had its internal disagreements, closed ranks. At the end of 2011 more than half the capital was pooled in a family holding company, with an undertaking not to sell the shares for two decades. It was a wall: even if LVMH bought every share available on the market, it would never have control.

LVMH kept buying and came to hold more than 20% of Hermès. But the wall held.

## The verdict

In 2013 the French financial markets authority concluded that LVMH had failed in its duty to inform the market about the building of its stake and fined it 8 million euros. In 2014, with the mediation of a Paris court, the two sides reached an agreement. LVMH distributed its Hermès shares to its own shareholders, unwinding the position, and undertook not to buy shares in its rival again for five years.

The war was over, and the family had won.

## After the battle

Hermès emerged from the contest stronger. In 2013 a member of the family's sixth generation, Axel Dumas, took over the running of the company. The house kept to its usual strategy: craft production, controlled growth, few shops and no hurry. In the following years it became one of the most valuable companies in Europe, and its heirs one of the richest families on the continent.

The battle left a lesson the luxury market has never forgotten. Financial power can buy almost anything, but it cannot buy a united family. For houses still owned by their founders, Hermès became the model of independence. For the great groups, a reminder that some brands are not for sale, at any price.`,
    },
  },
  {
    slug: "the-billion-dollar-pizzas",
    section: "crypto-assets",
    template: "feature",
    access: "open",
    title: { pt: "As pizzas de um bilhão de dólares", en: "The billion-dollar pizzas" },
    dek: {
      pt: "Em maio de 2010, um programador pagou duas pizzas com 10 mil bitcoins. Foi a primeira compra conhecida com a moeda, e o jantar mais caro da história.",
      en: "In May 2010 a programmer paid for two pizzas with 10,000 bitcoins. It was the first known purchase with the currency, and the most expensive dinner in history.",
    },
    byline: EDITORS, publishedAt: DATE, updatedAt: DATE,
    plate: { motif: "star", tone: "midnight", caption: { pt: "uma constelação de pontos.", en: "a constellation of points." } },
    tags: ["bitcoin","crypto","markets","history"],
    revisions: published,
    body: {
      pt: `Em 22 de maio de 2010, um programador da Flórida recebeu em casa duas pizzas grandes. Pagou por elas 10 mil bitcoins. Na época, a troca parecia uma curiosidade de fórum de internet, quase uma brincadeira entre entusiastas de uma moeda digital que ninguém levava a sério. Anos depois, aquelas moedas chegariam a valer mais de um bilhão de dólares. As pizzas de Laszlo Hanyecz tornaram-se o jantar mais caro da história, e a data passou a ser celebrada todos os anos pela comunidade das criptomoedas.

## Uma moeda sem preço

Em 2010, o bitcoin tinha pouco mais de um ano de vida. Fora criado por uma pessoa ou grupo sob o pseudônimo de Satoshi Nakamoto, que publicara as regras do sistema e minerara os primeiros blocos. As moedas podiam ser obtidas com o próprio computador, num processo chamado mineração, e eram trocadas entre um punhado de programadores e curiosos. Quase não havia onde comprá-las ou vendê-las, e não existia nada que se pudesse comprar com elas.

Laszlo Hanyecz era um desses pioneiros. Programador, tinha contribuído para o código do bitcoin e descoberto uma forma de minerar com placas de vídeo, muito mais eficiente do que os processadores comuns. Acumulara milhares de moedas. Faltava saber se elas serviam para alguma coisa.

## O pedido no fórum

Em 18 de maio de 2010, Hanyecz publicou uma mensagem num fórum dedicado ao bitcoin. Ofereceu 10 mil moedas a quem lhe entregasse duas pizzas grandes. Não importava de onde viessem, nem os sabores. O objetivo, explicou depois, era provar que a moeda podia ser usada para comprar algo real.

Durante alguns dias, ninguém aceitou. Até que um jovem do outro lado dos Estados Unidos respondeu. Ele encomendou duas pizzas de uma rede de entregas para o endereço de Hanyecz, pagou com o próprio cartão, cerca de 25 dólares, e recebeu em troca as 10 mil moedas. Hanyecz publicou no fórum as fotos das pizzas sobre a mesa da cozinha.

> O valor de uma coisa nunca está nela mesma. Está no que as pessoas acreditam que ela será.

## A primeira compra

A transação tornou-se o primeiro registro amplamente conhecido de bitcoin usado para comprar um bem físico. Ela deu à moeda algo que nenhuma equação podia dar: um preço implícito no mundo real. Se 10 mil bitcoins valiam duas pizzas, cada moeda valia uma fração de centavo.

Nos meses seguintes, surgiram as primeiras casas de câmbio, e o bitcoin começou a ter cotação. Ninguém imaginava a trajetória que viria depois.

## O jantar mais caro da história

Nos quinze anos seguintes, o bitcoin atravessou bolhas, quebras, proibições e escândalos, mas subiu de forma espetacular. Em vários momentos, cada moeda passou a valer dezenas de milhares de dólares. No fim de 2024, ultrapassou os 100 mil dólares. As 10 mil moedas das pizzas de Hanyecz chegaram, assim, a valer mais de um bilhão de dólares.

Em entrevistas, o programador disse não se arrepender. Lembra que, naquele tempo, as moedas eram fáceis de obter e que alguém precisava provar que elas funcionavam. Continuou a minerar e a gastar bitcoins em pizzas por algum tempo, até que o valor crescente tornou a brincadeira cara demais.

## O que as pizzas ensinam

Todos os anos, em 22 de maio, a comunidade das criptomoedas celebra o Bitcoin Pizza Day. Restaurantes oferecem promoções, empresas do setor publicam homenagens e investidores repetem a história como uma parábola.

A lição pode ser lida de dois modos. Para uns, é um conto sobre paciência: quem guardou as moedas ficou rico. Para outros, é sobre utilidade: uma moeda que ninguém usa nunca chega a valer nada, e foi preciso alguém gastá-la para que ela começasse a existir. As duas leituras estão certas. E as duas lembram que, nos mercados novos, o maior risco às vezes não é perder dinheiro, mas não perceber o que se tem nas mãos.`,
      en: `On 22 May 2010 a programmer in Florida received two large pizzas at home. He paid 10,000 bitcoins for them. At the time the exchange looked like an internet-forum curiosity, almost a joke between enthusiasts of a digital currency no one took seriously. Years later those coins would be worth more than a billion dollars. Laszlo Hanyecz's pizzas became the most expensive dinner in history, and the date is now celebrated every year by the cryptocurrency community.

## A currency without a price

In 2010 bitcoin was little more than a year old. It had been created by a person or group under the pseudonym Satoshi Nakamoto, who had published the rules of the system and mined the first blocks. Coins could be obtained with one's own computer, in a process called mining, and were swapped among a handful of programmers and the curious. There was almost nowhere to buy or sell them, and nothing that could be bought with them.

Laszlo Hanyecz was one of those pioneers. A programmer, he had contributed to bitcoin's code and found a way to mine with graphics cards, far more efficient than ordinary processors. He had accumulated thousands of coins. It remained to be seen whether they were good for anything.

## The request on the forum

On 18 May 2010 Hanyecz posted a message on a forum devoted to bitcoin. He offered 10,000 coins to anyone who would deliver him two large pizzas. It did not matter where they came from, nor the toppings. The aim, he explained later, was to prove the currency could be used to buy something real.

For a few days no one accepted. Then a young man on the other side of the United States replied. He ordered two pizzas from a delivery chain to Hanyecz's address, paid with his own card, about 25 dollars, and received the 10,000 coins in return. Hanyecz posted photos of the pizzas on his kitchen table to the forum.

> The value of a thing is never in the thing itself. It lies in what people believe it will become.

## The first purchase

The transaction became the first widely known record of bitcoin being used to buy a physical good. It gave the currency something no equation could: an implied price in the real world. If 10,000 bitcoins were worth two pizzas, each coin was worth a fraction of a cent.

In the following months the first exchanges appeared, and bitcoin began to have a quoted price. No one imagined the trajectory that would follow.

## The most expensive dinner in history

Over the next fifteen years bitcoin went through bubbles, crashes, bans and scandals, but rose spectacularly. At various moments each coin came to be worth tens of thousands of dollars. At the end of 2024 it passed 100,000 dollars. The 10,000 coins of Hanyecz's pizzas thus came to be worth more than a billion dollars.

In interviews the programmer has said he has no regrets. He recalls that at the time the coins were easy to come by and that someone had to prove they worked. He went on mining and spending bitcoins on pizza for a while, until their rising value made the game too expensive.

## What the pizzas teach

Every year, on 22 May, the cryptocurrency community celebrates Bitcoin Pizza Day. Restaurants offer promotions, companies in the sector publish tributes and investors repeat the story as a parable.

The lesson can be read in two ways. For some it is a tale about patience: whoever kept the coins became rich. For others it is about usefulness: a currency no one uses never comes to be worth anything, and someone had to spend it for it to begin to exist. Both readings are right. And both are a reminder that in new markets the greatest risk is sometimes not losing money, but failing to see what one holds in one's hands.`,
    },
  },
  {
    slug: "suez-the-canal-that-moves-the-world",
    section: "geopolitics",
    template: "feature",
    access: "open",
    title: { pt: "Suez, o canal que move o mundo", en: "Suez, the canal that moves the world" },
    dek: {
      pt: "Construído por um diplomata francês, comprado por Disraeli, nacionalizado por Nasser e bloqueado por um único navio: século e meio de poder num corredor de água.",
      en: "Built by a French diplomat, bought by Disraeli, nationalised by Nasser and blocked by a single ship: a century and a half of power in a corridor of water.",
    },
    byline: EDITORS, publishedAt: DATE, updatedAt: DATE,
    plate: { motif: "horizon", tone: "cognac", caption: { pt: "a linha do deserto e da água.", en: "the line of desert and water." } },
    tags: ["geopolitics","trade","egypt","shipping","history"],
    revisions: published,
    body: {
      pt: `Em março de 2021, um navio porta-contêineres de 400 metros encalhou atravessado no canal de Suez durante uma tempestade de areia. Durante seis dias, centenas de navios ficaram parados nas duas pontas, e o mundo descobriu, de repente, quanto do seu petróleo, das suas roupas e dos seus eletrônicos passa por uma vala de pouco mais de 190 quilômetros no deserto egípcio. A história de Suez é a de uma obra de engenharia que virou peça de xadrez entre impérios, e continua a sê-lo.

## O sonho de um diplomata

A ideia de ligar o Mediterrâneo ao mar Vermelho é antiga: faraós e califas cavaram canais na região. O canal moderno, porém, é obra de um homem obstinado. Ferdinand de Lesseps, diplomata francês sem formação de engenheiro, obteve em 1854 do governante do Egito, Said Paxá, de quem era amigo, a concessão para construir e explorar a via. Fundou uma companhia com ações vendidas sobretudo a pequenos investidores franceses.

As obras começaram em 1859 e duraram dez anos. Nos primeiros tempos, dependeram do trabalho forçado de dezenas de milhares de camponeses egípcios, em condições terríveis; muitos morreram, embora os números sejam discutidos pelos historiadores. Depois, dragas a vapor gigantescas substituíram parte da mão de obra.

## A inauguração imperial

O canal foi inaugurado em 17 de novembro de 1869, com uma festa à altura das ambições do novo governante do Egito, o quediva Ismail. A imperatriz Eugênia, mulher de Napoleão III, abriu o cortejo de navios a bordo do iate imperial. Reis, príncipes e jornalistas de toda a Europa foram convidados. O quediva também encomendou uma ópera a Giuseppe Verdi para o novo teatro do Cairo; Aida, ao contrário do que se repete, só estrearia dois anos depois.

A viagem marítima entre Londres e Bombaim encurtou-se em milhares de quilômetros. O comércio entre a Europa e a Ásia nunca mais seria o mesmo.

> Quem controla os estreitos não precisa conquistar o mundo. O mundo passa por ele.

## O golpe de Disraeli

A festa custou caro. Endividado, o quediva Ismail precisou vender a sua parte na companhia. Em 1875, o primeiro-ministro britânico Benjamin Disraeli comprou-a em poucos dias, por 4 milhões de libras, com um empréstimo do banco Rothschild, sem esperar a aprovação do Parlamento. A Grã-Bretanha, que tinha desdenhado o projeto francês, tornou-se a maior acionista do canal que ligava o país à Índia.

Sete anos depois, tropas britânicas ocuparam o Egito. Uma convenção internacional de 1888 garantiu a livre passagem de navios de todas as nações, em tempos de paz e de guerra. Na prática, quem guardava o canal era Londres.

## A crise de 1956

Em 26 de julho de 1956, o presidente egípcio Gamal Abdel Nasser anunciou a nacionalização da companhia do canal, para financiar a represa de Assuã. Grã-Bretanha e França, os principais acionistas, combinaram secretamente com Israel uma intervenção militar. Em outubro, Israel invadiu o Sinai, e tropas anglo-francesas desembarcaram na zona do canal.

A operação foi um desastre político. Os Estados Unidos e a União Soviética exigiram a retirada, e Washington pressionou a libra esterlina até Londres ceder. O primeiro-ministro britânico, Anthony Eden, renunciou meses depois. A crise de Suez marcou o fim da era em que as potências europeias decidiam sozinhas o destino do Oriente Médio.

## Fechado por oito anos

Depois da Guerra dos Seis Dias, em 1967, o canal tornou-se uma linha de frente entre Egito e Israel e foi fechado. Quinze navios de carga ficaram presos nos lagos do meio do caminho por oito anos; as tripulações chegaram a organizar competições esportivas entre si. O canal só reabriu em 1975.

Nas décadas seguintes, os navios cresceram, e o Egito alargou e aprofundou a via várias vezes. Em 2015, inaugurou um trecho paralelo para permitir o tráfego nos dois sentidos.

## A artéria do comércio

Hoje, cerca de um décimo do comércio marítimo mundial passa por Suez, e as taxas cobradas são uma das principais fontes de moeda estrangeira do Egito. Por isso cada crise na região repercute nos preços do mundo inteiro. A partir do fim de 2023, ataques a navios no mar Vermelho levaram muitas companhias a desviar as rotas pelo cabo da Boa Esperança, contornando a África, como se fazia antes de 1869.

Para quem administra fortunas, Suez é uma lição permanente de geopolítica. Os preços do petróleo, dos fretes e dos seguros dependem de um corredor estreito que, em século e meio, já foi fechado, disputado, nacionalizado e bloqueado por um único navio. O mundo moderno passa por ali, e sabe disso.`,
      en: `In March 2021 a 400-metre container ship ran aground sideways in the Suez Canal during a sandstorm. For six days hundreds of ships waited at both ends, and the world suddenly discovered how much of its oil, clothes and electronics passes through a ditch of little more than 190 kilometres in the Egyptian desert. The story of Suez is that of a feat of engineering that became a chess piece between empires, and remains one.

## A diplomat's dream

The idea of linking the Mediterranean to the Red Sea is old: pharaohs and caliphs dug canals in the region. The modern canal, however, is the work of one stubborn man. Ferdinand de Lesseps, a French diplomat with no engineering training, obtained in 1854 from Egypt's ruler, Said Pasha, a friend of his, the concession to build and operate the waterway. He founded a company whose shares were sold mostly to small French investors.

Work began in 1859 and lasted ten years. In the early years it depended on the forced labour of tens of thousands of Egyptian peasants, in terrible conditions; many died, though the numbers are debated by historians. Later, gigantic steam dredgers replaced part of the workforce.

## The imperial opening

The canal was opened on 17 November 1869, with a celebration worthy of the ambitions of Egypt's new ruler, the Khedive Ismail. Empress Eugénie, wife of Napoleon III, led the procession of ships aboard the imperial yacht. Kings, princes and journalists from all over Europe were invited. The khedive also commissioned an opera from Giuseppe Verdi for Cairo's new theatre; Aida, contrary to what is often repeated, would premiere only two years later.

The sea voyage between London and Bombay was shortened by thousands of kilometres. Trade between Europe and Asia would never be the same.

> Whoever controls the straits need not conquer the world. The world passes through them.

## Disraeli's coup

The celebration was expensive. In debt, the Khedive Ismail had to sell his stake in the company. In 1875 the British prime minister Benjamin Disraeli bought it within days, for 4 million pounds, with a loan from the Rothschild bank, without waiting for Parliament's approval. Britain, which had scorned the French project, became the largest shareholder in the canal that linked the country to India.

Seven years later British troops occupied Egypt. An international convention of 1888 guaranteed free passage to ships of all nations, in peace and in war. In practice, it was London that guarded the canal.

## The 1956 crisis

On 26 July 1956 the Egyptian president Gamal Abdel Nasser announced the nationalisation of the canal company, to finance the Aswan dam. Britain and France, the main shareholders, secretly agreed a military intervention with Israel. In October Israel invaded Sinai, and Anglo-French troops landed in the canal zone.

The operation was a political disaster. The United States and the Soviet Union demanded withdrawal, and Washington put pressure on sterling until London gave way. The British prime minister, Anthony Eden, resigned months later. The Suez crisis marked the end of the era in which the European powers alone decided the fate of the Middle East.

## Closed for eight years

After the Six-Day War in 1967 the canal became a front line between Egypt and Israel and was closed. Fifteen cargo ships were trapped in the lakes halfway along for eight years; their crews even organised sporting competitions among themselves. The canal reopened only in 1975.

In the following decades ships grew larger, and Egypt widened and deepened the waterway several times. In 2015 it opened a parallel stretch to allow two-way traffic.

## The artery of trade

Today about a tenth of the world's seaborne trade passes through Suez, and the tolls are one of Egypt's main sources of foreign currency. That is why every crisis in the region ripples through prices worldwide. From the end of 2023, attacks on ships in the Red Sea led many shipping lines to reroute around the Cape of Good Hope, going round Africa as ships did before 1869.

For those who manage fortunes, Suez is a permanent lesson in geopolitics. The prices of oil, freight and insurance depend on a narrow corridor that, in a century and a half, has been closed, fought over, nationalised and blocked by a single ship. The modern world passes through it, and knows it.`,
    },
  },
  {
    slug: "nobel-the-will-that-shocked-a-family",
    section: "philanthropy",
    template: "feature",
    access: "open",
    title: { pt: "Nobel, o testamento que chocou uma família", en: "Nobel, the will that shocked a family" },
    dek: {
      pt: "O inventor da dinamite deixou quase toda a fortuna a desconhecidos. Quatro páginas manuscritas criaram o prêmio mais prestigioso do mundo.",
      en: "The inventor of dynamite left almost his entire fortune to strangers. Four handwritten pages created the most prestigious prize in the world.",
    },
    byline: EDITORS, publishedAt: DATE, updatedAt: DATE,
    plate: { motif: "laurel", tone: "green", caption: { pt: "uma coroa de louros.", en: "a laurel wreath." } },
    tags: ["philanthropy","prizes","sweden","legacy"],
    revisions: published,
    body: {
      pt: `Em 27 de novembro de 1895, num clube de Paris, um químico sueco solteiro, sem filhos e de saúde frágil assinou um testamento de quatro páginas, escrito à mão. Nele, deixava a quase totalidade da sua fortuna, uma das maiores da Europa, não aos sobrinhos, mas a desconhecidos: os autores das maiores contribuições à humanidade. Quando o documento foi aberto, um ano depois, a família ficou chocada, o rei da Suécia desaprovou e os advogados entraram em cena. O testamento de Alfred Nobel criou o prêmio mais prestigioso do mundo e inventou, de certo modo, a filantropia moderna.

## O homem da dinamite

Alfred Nobel nasceu em Estocolmo em 1833, numa família de engenheiros e inventores. Passou a infância em São Petersburgo, onde o pai fabricava minas navais para o exército russo, e estudou química em vários países. A sua grande obsessão era a nitroglicerina, um explosivo poderoso e tão instável que matava quem o manuseava. Em 1864, uma explosão na fábrica da família, perto de Estocolmo, matou o seu irmão mais novo, Emil.

Três anos depois, Nobel patenteou a dinamite: a nitroglicerina absorvida por uma terra porosa, que podia ser transportada com segurança. A invenção transformou a construção de túneis, ferrovias, canais e minas no mundo inteiro. Nobel acumulou centenas de patentes, fábricas em dezenas de países e uma fortuna imensa. Viveu como um cosmopolita solitário, entre Paris, a Itália e a Suécia, escrevendo poesia nas horas vagas.

## O obituário errado

Uma história muito repetida, mas de comprovação difícil, conta que, em 1888, quando o seu irmão Ludvig morreu, um jornal francês confundiu os irmãos e publicou o obituário de Alfred, chamando-o de mercador da morte. Nobel teria ficado abalado ao ler o que o mundo pensaria dele.

Verdadeira ou não, a anedota ajuda a explicar o que veio depois. Nobel mantinha também uma longa correspondência com a escritora austríaca Bertha von Suttner, que trabalhara brevemente como sua secretária e se tornara uma das grandes vozes do movimento pacifista europeu. Os historiadores atribuem a ela parte da inspiração para o prêmio da paz.

> A filantropia mais poderosa não é a que dá dinheiro. É a que cria um padrão.

## Quatro páginas

O testamento de 1895 determinava que o grosso da fortuna fosse investido em valores seguros e que os rendimentos fossem distribuídos todos os anos em cinco prêmios: física, química, fisiologia ou medicina, literatura e paz. Os prêmios deveriam ir a quem tivesse prestado o maior benefício à humanidade, sem consideração de nacionalidade. O da paz seria concedido por um comitê do Parlamento da Noruega, então unida à Suécia; Nobel nunca explicou a escolha.

Nobel morreu em dezembro de 1896, em San Remo, na Itália. Quando o testamento foi lido, parentes contestaram-no, governos discutiram que país teria jurisdição e o rei da Suécia criticou a ideia de premiar estrangeiros. Coube a um jovem engenheiro, Ragnar Sohlman, nomeado testamenteiro, a tarefa de reunir os bens espalhados pela Europa e defender a vontade do falecido. A batalha durou anos.

## A primeira cerimônia

Em 1900, foi criada a Fundação Nobel. Em 10 de dezembro de 1901, data da morte do inventor, foram entregues os primeiros prêmios. O físico alemão Wilhelm Röntgen, descobridor dos raios X, recebeu o de física. O prêmio da paz foi dividido entre Henri Dunant, fundador da Cruz Vermelha, e o pacifista francês Frédéric Passy. Bertha von Suttner seria premiada em 1905.

Em 1968, o banco central da Suécia criou um prêmio de ciências econômicas em memória de Nobel, entregue na mesma cerimônia, mas que não estava no testamento original.

## O que o testamento ensina

Mais de um século depois, o modelo de Nobel continua a inspirar os grandes doadores. A ideia central era revolucionária: em vez de construir um monumento ao próprio nome ou espalhar doações, criar uma instituição permanente, independente, com regras claras, capaz de recompensar o mérito muito depois da morte do fundador.

A fortuna de Nobel, administrada com prudência, ainda financia os prêmios, que hoje valem milhões de coroas suecas cada. O homem que fez fortuna com explosivos é lembrado pela paz, pela ciência e pela literatura. Poucos testamentos mudaram tanto a forma como o mundo se lembra de alguém.`,
      en: `On 27 November 1895, at a club in Paris, a Swedish chemist, unmarried, childless and in fragile health, signed a handwritten will of four pages. In it he left almost his entire fortune, one of the largest in Europe, not to his nephews and nieces but to strangers: the authors of the greatest contributions to humanity. When the document was opened a year later, the family was shocked, the King of Sweden disapproved and the lawyers stepped in. Alfred Nobel's will created the most prestigious prize in the world and, in a sense, invented modern philanthropy.

## The dynamite man

Alfred Nobel was born in Stockholm in 1833 into a family of engineers and inventors. He spent his childhood in St Petersburg, where his father made naval mines for the Russian army, and studied chemistry in several countries. His great obsession was nitroglycerine, a powerful explosive so unstable that it killed those who handled it. In 1864 an explosion at the family factory near Stockholm killed his younger brother, Emil.

Three years later Nobel patented dynamite: nitroglycerine absorbed into a porous earth, which could be transported safely. The invention transformed the building of tunnels, railways, canals and mines all over the world. Nobel accumulated hundreds of patents, factories in dozens of countries and an immense fortune. He lived as a solitary cosmopolitan, between Paris, Italy and Sweden, writing poetry in his spare time.

## The wrong obituary

A much-repeated story, though hard to verify, says that in 1888, when his brother Ludvig died, a French newspaper confused the brothers and published Alfred's obituary, calling him a merchant of death. Nobel is said to have been shaken to read what the world would think of him.

True or not, the anecdote helps explain what came next. Nobel also kept up a long correspondence with the Austrian writer Bertha von Suttner, who had worked briefly as his secretary and had become one of the great voices of the European peace movement. Historians credit her with part of the inspiration for the peace prize.

> The most powerful philanthropy is not the one that gives money. It is the one that sets a standard.

## Four pages

The will of 1895 directed that the bulk of the fortune be invested in safe securities and that the income be distributed every year in five prizes: physics, chemistry, physiology or medicine, literature and peace. The prizes were to go to those who had conferred the greatest benefit on humankind, without regard to nationality. The peace prize would be awarded by a committee of the Parliament of Norway, then united with Sweden; Nobel never explained the choice.

Nobel died in December 1896 at San Remo, in Italy. When the will was read, relatives contested it, governments argued over which country had jurisdiction and the King of Sweden criticised the idea of rewarding foreigners. It fell to a young engineer, Ragnar Sohlman, named executor, to gather the assets scattered across Europe and defend the dead man's wishes. The battle lasted years.

## The first ceremony

In 1900 the Nobel Foundation was created. On 10 December 1901, the anniversary of the inventor's death, the first prizes were awarded. The German physicist Wilhelm Röntgen, discoverer of X-rays, received the prize for physics. The peace prize was shared between Henri Dunant, founder of the Red Cross, and the French pacifist Frédéric Passy. Bertha von Suttner would be honoured in 1905.

In 1968 Sweden's central bank created a prize in economic sciences in Nobel's memory, awarded at the same ceremony but not part of the original will.

## What the will teaches

More than a century later Nobel's model still inspires great donors. The central idea was revolutionary: instead of building a monument to one's own name or scattering gifts, to create a permanent, independent institution with clear rules, able to reward merit long after the founder's death.

Nobel's fortune, prudently managed, still funds the prizes, each now worth millions of Swedish kronor. The man who made his fortune from explosives is remembered for peace, science and literature. Few wills have changed so much the way the world remembers someone.`,
    },
  },
  {
    slug: "capote-the-black-and-white-ball",
    section: "society",
    template: "feature",
    access: "open",
    title: { pt: "Capote e o Baile Preto e Branco", en: "Capote and the Black and White Ball" },
    dek: {
      pt: "Em 1966, um escritor reuniu no Plaza quinhentos convidados de máscara, de Sinatra a Warhol. Foi chamada de festa do século, e foi o começo da sua queda.",
      en: "In 1966 a writer gathered five hundred masked guests at the Plaza, from Sinatra to Warhol. It was called the party of the century, and it began his fall.",
    },
    byline: EDITORS, publishedAt: DATE, updatedAt: DATE,
    plate: { motif: "star", tone: "obsidian", caption: { pt: "máscaras em preto e branco.", en: "masks in black and white." } },
    tags: ["society","new york","parties","literature"],
    revisions: published,
    body: {
      pt: `Na noite de 28 de novembro de 1966, uma fila de limusines parou diante do Plaza Hotel, em Nova York. Desceram delas uma princesa, uma estrela de Hollywood com o marido cantor, magnatas, escritores, estilistas, políticos e herdeiras, todos de preto ou de branco, todos de máscara. Lá dentro, no grande salão de baile, o anfitrião esperava: um escritor de voz fina e um metro e sessenta, que acabara de publicar o livro do ano. O Baile Preto e Branco de Truman Capote foi chamado de festa do século, e talvez tenha sido a última grande festa da alta sociedade americana antes que a própria ideia de alta sociedade começasse a mudar.

## O escritor que conquistou os salões

Truman Capote nascera em Nova Orleans, filho de uma mãe instável, e crescera no interior do Alabama. Desde jovem, tinha duas ambições: ser um grande escritor e ser aceito no mundo dos muito ricos. Conseguiu as duas. Depois de romances elogiados e de Bonequinha de Luxo, tornou-se o confidente predileto de um grupo de mulheres da alta sociedade nova-iorquina, que ele chamava de cisnes: elegantes, ricas, casadas com homens poderosos.

Em janeiro de 1966, publicou A Sangue Frio, a reconstituição de um assassinato no Kansas que levara seis anos de pesquisa. O livro foi um sucesso estrondoso e fez de Capote um homem rico e famoso. Ele decidiu comemorar com uma festa que ninguém esqueceria.

## A lista

Capote passou meses preparando a lista de convidados num caderno, acrescentando e riscando nomes. A seleção era o verdadeiro espetáculo. Ser convidado tornou-se a questão mais discutida de Nova York; não ser, uma humilhação pública. Conta-se que algumas pessoas deixaram a cidade naquela semana para fingir que estavam ocupadas.

Para homenagear, escolheu Katharine Graham, que assumira o comando do jornal The Washington Post depois da morte do marido e ainda era pouco conhecida fora de Washington. A escolha era elegante e calculada: uma mulher discreta, de grande poder, que não faria sombra ao anfitrião.

> Em sociedade, a festa nunca é o que acontece no salão. É quem ficou do lado de fora.

## Preto, branco e máscaras

O código de vestimenta foi a grande ideia. Os homens deveriam ir de smoking preto e máscara; as mulheres, de preto ou de branco, também mascaradas, até a meia-noite. O resultado transformou o salão num quadro em duas cores, perfeito para as fotografias. As grandes casas de moda e os chapeleiros de Nova York passaram semanas desenhando vestidos e máscaras, entre eles um jovem chapeleiro chamado Halston, que anos depois se tornaria um dos estilistas mais famosos do país.

Entre os cerca de quinhentos convidados estavam Frank Sinatra e Mia Farrow, a princesa Lee Radziwill, irmã de Jacqueline Kennedy, Andy Warhol, Norman Mailer, Lauren Bacall, o casal Gianni e Marella Agnelli e escritores que Capote admirava. Havia também pessoas comuns que ele conhecera no Kansas durante a pesquisa do livro.

## Uma festa simples, em tese

Para uma noite tão famosa, o cardápio foi deliberadamente modesto: à meia-noite, serviu-se um prato de frango em creme, ovos mexidos, linguiça e espaguete, com champanhe em abundância. Uma orquestra tocou até de madrugada. A imprensa, mantida do lado de fora, publicou as listas, as fotos de chegada e as descrições dos vestidos durante semanas.

## O cisne que caiu

O baile foi o auge de Capote. Os anos seguintes foram de decadência. Ele trabalhou durante muito tempo num romance sobre a alta sociedade, e em 1975 publicou um capítulo numa revista. Os seus cisnes reconheceram-se, mal disfarçados, em histórias de traições, segredos e humilhações contadas à mesa. O mundo que o acolhera fechou-lhe as portas quase de um dia para o outro.

Capote morreu em 1984, aos 59 anos, sem terminar o livro. O baile continua a ser lembrado como o momento em que um escritor reuniu, numa única noite, o dinheiro antigo, o dinheiro novo, Hollywood e a literatura. A lição sobrevive a ele: a alta sociedade adora quem a diverte, mas não perdoa quem a descreve.`,
      en: `On the night of 28 November 1966 a line of limousines drew up outside the Plaza Hotel in New York. Out of them stepped a princess, a Hollywood star with her singer husband, tycoons, writers, designers, politicians and heiresses, all in black or white, all masked. Inside, in the grand ballroom, the host was waiting: a writer with a high voice who stood five foot three and had just published the book of the year. Truman Capote's Black and White Ball was called the party of the century, and it may have been the last great party of American high society before the very idea of high society began to change.

## The writer who conquered the drawing rooms

Truman Capote was born in New Orleans, the son of an unstable mother, and grew up in rural Alabama. From a young age he had two ambitions: to be a great writer and to be accepted into the world of the very rich. He achieved both. After acclaimed novels and Breakfast at Tiffany's, he became the favourite confidant of a group of New York society women whom he called his swans: elegant, rich, married to powerful men.

In January 1966 he published In Cold Blood, the reconstruction of a murder in Kansas that had taken six years of research. The book was a resounding success and made Capote rich and famous. He decided to celebrate with a party no one would forget.

## The list

Capote spent months preparing the guest list in a notebook, adding and crossing out names. The selection was the real spectacle. Being invited became the most discussed question in New York; not being invited, a public humiliation. It is said that some people left town that week to pretend they were busy.

As guest of honour he chose Katharine Graham, who had taken charge of The Washington Post after her husband's death and was still little known outside Washington. The choice was elegant and calculated: a discreet woman of great power, who would not overshadow her host.

> In society, the party is never what happens in the ballroom. It is who was left outside.

## Black, white and masks

The dress code was the great idea. Men were to wear black tie and a mask; women black or white, also masked, until midnight. The result turned the ballroom into a picture in two colours, perfect for photographs. New York's great fashion houses and milliners spent weeks designing dresses and masks, among them a young milliner named Halston, who years later would become one of the country's most famous designers.

Among the five hundred or so guests were Frank Sinatra and Mia Farrow, Princess Lee Radziwill, Jacqueline Kennedy's sister, Andy Warhol, Norman Mailer, Lauren Bacall, Gianni and Marella Agnelli and writers Capote admired. There were also ordinary people he had met in Kansas while researching the book.

## A simple party, in theory

For so famous a night the menu was deliberately modest: at midnight a dish of creamed chicken was served, with scrambled eggs, sausages and spaghetti, and champagne in abundance. An orchestra played into the small hours. The press, kept outside, published the lists, the arrival photographs and descriptions of the dresses for weeks.

## The swan who fell

The ball was Capote's peak. The following years were of decline. He worked for a long time on a novel about high society, and in 1975 published a chapter in a magazine. His swans recognised themselves, thinly disguised, in tales of betrayals, secrets and humiliations told over lunch. The world that had welcomed him shut its doors on him almost overnight.

Capote died in 1984, aged 59, without finishing the book. The ball is still remembered as the moment when a writer brought together, on a single night, old money, new money, Hollywood and literature. The lesson outlives him: high society adores those who amuse it, but never forgives those who describe it.`,
    },
  },
  {
    slug: "learjet-the-inventor-who-gave-the-rich-wings",
    section: "private-aviation",
    template: "feature",
    access: "open",
    title: { pt: "Learjet, o inventor que deu asas aos ricos", en: "Learjet, the inventor who gave the rich wings" },
    dek: {
      pt: "Um inventor sem diploma transformou o desenho de um caça suíço no jato executivo mais famoso do mundo, e fez do avião particular um objeto de desejo.",
      en: "An inventor without a diploma turned the design of a Swiss fighter into the world's most famous business jet, and made the private aircraft an object of desire.",
    },
    byline: EDITORS, publishedAt: DATE, updatedAt: DATE,
    plate: { motif: "wing", tone: "midnight", caption: { pt: "a asa de um jato pequeno.", en: "the wing of a small jet." } },
    tags: ["aviation","private jets","inventors","design"],
    revisions: published,
    body: {
      pt: `Em 7 de outubro de 1963, num aeroporto de Wichita, no Kansas, um avião pequeno, branco, com asas finas e motores pendurados na cauda, decolou pela primeira vez. Parecia um caça militar encolhido. Era o Learjet 23, o jato que transformou o avião particular, até então um privilégio de grandes empresas e governos, num objeto de desejo de milionários, estrelas e executivos. Por trás dele, havia um inventor que abandonara a escola ainda adolescente.

## O homem das invenções

William Lear nasceu em 1902, em Missouri, e cresceu fascinado por máquinas. Sem diploma, aprendeu eletrônica na Marinha e passou a vida inventando. Nos anos 1930, ajudou a desenvolver um dos primeiros rádios para automóveis vendidos em massa nos Estados Unidos. Depois criou equipamentos de navegação aérea e um piloto automático para aviões que lhe rendeu um dos prêmios mais importantes da aviação americana. Nos anos 1960, popularizou o cartucho de fita de oito pistas, que tocava música nos carros antes da fita cassete.

Lear tinha temperamento difícil, ideias em excesso e um talento raro para transformar tecnologia em produto. E tinha uma convicção: os executivos americanos precisavam de um jato pequeno, rápido e acessível.

## Um caça suíço transformado

O Learjet não foi o primeiro jato executivo. Já existiam aviões maiores, caros, usados por grandes corporações. A ideia de Lear era outra: um jato para seis ou sete passageiros, tão rápido quanto um avião comercial e com custo muito menor do que os modelos existentes.

Para chegar lá, Lear foi à Suíça no início dos anos 1960 e baseou o projeto no desenho de um caça-bombardeiro suíço que nunca entrara em produção. A asa fina e eficiente vinha desse avião militar. Depois de começar o trabalho na Europa, transferiu tudo para Wichita, a capital americana da aviação leve, para acelerar a produção.

> O verdadeiro luxo da aviação particular não é a poltrona. É decidir a hora da partida.

## O jato das estrelas

Depois do primeiro voo, em 1963, o Learjet 23 foi certificado e começou a ser entregue em 1964. Era rápido, ágil, subia como um caça e custava uma fração dos jatos executivos maiores. Tornou-se imediatamente um símbolo de status. Frank Sinatra esteve entre os primeiros clientes famosos, e o nome Learjet passou a ser usado, na linguagem comum, para qualquer jato particular, assim como em português se diz jatinho.

O avião também conquistou recordes. Em 1976, o golfista Arnold Palmer, piloto apaixonado, deu a volta ao mundo num Learjet em tempo recorde para a sua categoria.

## Muitas mãos

Lear vendeu a empresa em 1967 a um grupo industrial americano, que expandiu a linha com modelos maiores e de maior alcance. Em 1990, a Learjet foi comprada pela canadense Bombardier. Ao longo de quase seis décadas, milhares de jatos com o nome saíram da fábrica do Kansas.

Lear continuou inventando até o fim da vida e morreu em 1978, trabalhando num avião executivo movido a hélice com materiais compostos, que outros terminariam. Em 2021, a Bombardier anunciou o fim da produção da família Learjet, para concentrar-se em jatos maiores e mais luxuosos.

## O que ficou

O mercado de aviação executiva que o Learjet ajudou a criar nunca parou de crescer. Hoje, jatos de cabine larga cruzam oceanos sem escala, com quartos, chuveiros e salas de jantar. Mas a ideia central continua a ser a de Bill Lear: o tempo é o bem mais escasso dos ricos, e o avião particular é a forma mais direta de comprá-lo. Antes dele, voar no próprio jato era coisa de governos e grandes corporações. Depois dele, passou a caber no bolso de uma fortuna pessoal.`,
      en: `On 7 October 1963, at an airport in Wichita, Kansas, a small white aircraft with thin wings and engines hung on its tail took off for the first time. It looked like a shrunken fighter. It was the Learjet 23, the jet that turned the private aircraft, until then a privilege of large companies and governments, into an object of desire for millionaires, stars and executives. Behind it was an inventor who had left school as a teenager.

## The man of inventions

William Lear was born in 1902 in Missouri and grew up fascinated by machines. Without a diploma, he learned electronics in the Navy and spent his life inventing. In the 1930s he helped develop one of the first car radios sold in large numbers in the United States. Later he created air navigation equipment and an aircraft autopilot that earned him one of the most important prizes in American aviation. In the 1960s he popularised the eight-track tape cartridge, which played music in cars before the cassette.

Lear had a difficult temperament, too many ideas and a rare talent for turning technology into products. And he had a conviction: American executives needed a small, fast, affordable jet.

## A Swiss fighter transformed

The Learjet was not the first business jet. There were already larger, expensive aircraft used by big corporations. Lear's idea was different: a jet for six or seven passengers, as fast as an airliner and far cheaper than the existing models.

To get there, Lear went to Switzerland in the early 1960s and based the project on the design of a Swiss fighter-bomber that had never entered production. The thin, efficient wing came from that military aircraft. Having begun the work in Europe, he moved everything to Wichita, the American capital of light aviation, to speed up production.

> The true luxury of private flying is not the seat. It is choosing the time of departure.

## The stars' jet

After its first flight in 1963 the Learjet 23 was certified and deliveries began in 1964. It was fast, nimble, climbed like a fighter and cost a fraction of the larger business jets. It immediately became a status symbol. Frank Sinatra was among its first famous customers, and the name Learjet came to be used, in everyday speech, for any private jet.

The aircraft also set records. In 1976 the golfer Arnold Palmer, a passionate pilot, flew round the world in a Learjet in record time for its class.

## Many hands

Lear sold the company in 1967 to an American industrial group, which expanded the line with larger, longer-range models. In 1990 Learjet was bought by the Canadian company Bombardier. Over almost six decades thousands of jets bearing the name left the Kansas factory.

Lear went on inventing until the end of his life and died in 1978 while working on a propeller-driven business aircraft built of composite materials, which others would finish. In 2021 Bombardier announced the end of production of the Learjet family, to concentrate on larger and more luxurious jets.

## What remains

The business aviation market the Learjet helped create has never stopped growing. Today wide-cabin jets cross oceans non-stop, with bedrooms, showers and dining rooms. But the central idea is still Bill Lear's: time is the scarcest asset of the rich, and the private aircraft is the most direct way to buy it. Before him, flying in one's own jet was a matter for governments and large corporations. After him, it came within reach of a personal fortune.`,
    },
  },
  {
    slug: "the-rothschilds-and-the-five-arrows",
    section: "wealth-legacy",
    template: "feature",
    access: "open",
    title: { pt: "Os Rothschild e as cinco flechas", en: "The Rothschilds and the five arrows" },
    dek: {
      pt: "Um comerciante do gueto de Frankfurt espalhou cinco filhos pela Europa e criou a primeira rede bancária internacional. E a lenda de Waterloo que os arquivos desmentem.",
      en: "A dealer from the Frankfurt ghetto scattered five sons across Europe and created the first international banking network. And the Waterloo legend the archives refute.",
    },
    byline: EDITORS, publishedAt: DATE, updatedAt: DATE,
    plate: { motif: "vine", tone: "bordeaux", caption: { pt: "vinhas de Pauillac.", en: "the vines of Pauillac." } },
    tags: ["family business","banking","succession","wine"],
    revisions: published,
    body: {
      pt: `No brasão da família Rothschild, uma mão segura cinco flechas. Cada uma representa um dos cinco filhos que um comerciante de moedas do gueto de Frankfurt espalhou pelas capitais da Europa no início do século XIX. Juntos, eles construíram a primeira rede bancária verdadeiramente internacional, financiaram governos, guerras e ferrovias, e tornaram o seu sobrenome sinônimo de riqueza. Mais de dois séculos depois, a família ainda controla bancos, vinhos e casas históricas. A sua história também mostra como as grandes fortunas atraem lendas, e como algumas lendas sobrevivem aos fatos.

## O gueto de Frankfurt

Mayer Amschel Rothschild nasceu em 1744 na Judengasse, a rua estreita e superlotada onde os judeus de Frankfurt eram obrigados a viver. Começou a vida comerciando moedas antigas e medalhas, e conquistou como cliente um dos príncipes mais ricos da Alemanha, o landgrave de Hesse-Kassel. Aos poucos, passou de fornecedor de raridades a agente financeiro da corte.

A sua grande ideia foi familiar. Mayer teve cinco filhos homens e mandou quatro deles abrir casas em outras cidades: Nathan em Londres, James em Paris, Salomon em Viena e Carl em Nápoles, enquanto o mais velho, Amschel, ficava em Frankfurt. Os irmãos trocavam cartas constantemente, algumas escritas em alemão com caracteres hebraicos, e moviam dinheiro e informação mais depressa do que os próprios governos.

## Waterloo: o fato e o mito

Durante as guerras napoleônicas, Nathan, em Londres, tornou-se peça central do esforço britânico. Organizou o envio de ouro e moedas para pagar as tropas do duque de Wellington no continente, uma operação logística extraordinária, feita através da rede de irmãos.

É dessa época a lenda mais famosa sobre a família: a de que Nathan teria sabido da vitória em Waterloo antes de todos e lucrado uma fortuna na bolsa de Londres, enganando os outros investidores. A história, porém, nasceu décadas depois, num panfleto hostil publicado na França em 1846, e foi repetida durante gerações com tons antissemitas. Os historiadores que estudaram os arquivos do banco concluíram o contrário: o fim súbito da guerra pegou os Rothschild com posições pensadas para um conflito longo, e eles provavelmente perderam dinheiro naquele momento.

> As grandes fortunas atraem lendas. As mais duradouras raramente são as verdadeiras.

## As cinco flechas

Nos anos seguintes, os irmãos foram feitos barões pelo imperador da Áustria, e as cinco flechas passaram ao brasão. O banco financiou governos de toda a Europa, a construção de ferrovias na França e na Áustria e emprestou dinheiro em momentos decisivos. Em 1875, foi Lionel de Rothschild, filho de Nathan, quem emprestou ao governo britânico os 4 milhões de libras para comprar as ações do canal de Suez, numa operação fechada em poucos dias. Lionel foi também o primeiro judeu a ocupar uma cadeira no Parlamento britânico.

A família manteve-se unida por regras rigorosas: casamentos frequentes entre primos, sociedade restrita aos homens da família e decisões tomadas em conjunto.

## Vinhos e palácios

O dinheiro dos Rothschild deixou marcas visíveis no luxo europeu. Em 1853, Nathaniel, de um ramo inglês, comprou uma propriedade em Pauillac, em Bordeaux, que se tornaria o Château Mouton Rothschild. Em 1868, o barão James, de Paris, comprou o vizinho Château Lafite. No século XX, o barão Philippe de Rothschild passou a encomendar a grandes artistas os rótulos de cada safra do Mouton, uma tradição que reuniu nomes como Picasso, Chagall e Warhol. Em 1973, o Mouton tornou-se o único vinho elevado à categoria máxima na célebre classificação de Bordeaux de 1855.

Na Inglaterra, Ferdinand de Rothschild construiu Waddesdon Manor, um castelo em estilo renascentista francês no interior inglês, para guardar a sua coleção de arte e receber a sociedade. A casa foi doada ao patrimônio nacional britânico no século XX e hoje está aberta ao público, com a coleção praticamente intacta.

## Duzentos anos depois

O império dos Rothschild perdeu parte do seu poder no século XX. Guerras, nacionalizações e a perseguição nazista, que confiscou os bens do ramo austríaco, reduziram a família. Mas ela sobreviveu. Os ramos inglês e francês uniram os seus bancos de investimento, e em 2023 a família retirou da bolsa a sua principal instituição financeira, voltando ao controle privado que caracterizou o negócio desde a origem.

A lição das cinco flechas continua a ser repetida em escritórios de família do mundo inteiro: uma flecha sozinha se quebra com facilidade; cinco, juntas, não. A fortuna dura enquanto dura a união.`,
      en: `On the Rothschild coat of arms a hand grasps five arrows. Each stands for one of the five sons whom a coin dealer from the Frankfurt ghetto scattered across the capitals of Europe at the start of the nineteenth century. Together they built the first truly international banking network, financed governments, wars and railways, and made their surname a synonym for wealth. More than two centuries later the family still controls banks, wines and historic houses. Its story also shows how great fortunes attract legends, and how some legends outlive the facts.

## The Frankfurt ghetto

Mayer Amschel Rothschild was born in 1744 in the Judengasse, the narrow, overcrowded street where the Jews of Frankfurt were obliged to live. He began trading in old coins and medals, and won as a client one of the richest princes in Germany, the Landgrave of Hesse-Kassel. Little by little he went from supplier of rarities to financial agent of the court.

His great idea was a family one. Mayer had five sons and sent four of them to open houses in other cities: Nathan in London, James in Paris, Salomon in Vienna and Carl in Naples, while the eldest, Amschel, stayed in Frankfurt. The brothers wrote to one another constantly, some letters in German written in Hebrew characters, and moved money and information faster than governments themselves.

## Waterloo: fact and myth

During the Napoleonic wars Nathan, in London, became a central figure in the British war effort. He organised the shipment of gold and coin to pay the Duke of Wellington's troops on the Continent, an extraordinary logistical operation carried out through the brothers' network.

From this period comes the most famous legend about the family: that Nathan learned of the victory at Waterloo before anyone else and made a fortune on the London exchange by deceiving other investors. The story, however, was born decades later, in a hostile pamphlet published in France in 1846, and was repeated for generations with antisemitic overtones. Historians who have studied the bank's archives concluded the opposite: the sudden end of the war caught the Rothschilds with positions designed for a long conflict, and they probably lost money at that moment.

> Great fortunes attract legends. The most enduring are rarely the true ones.

## The five arrows

In the following years the brothers were made barons by the Emperor of Austria, and the five arrows entered the coat of arms. The bank financed governments across Europe and the building of railways in France and Austria, and lent money at decisive moments. In 1875 it was Lionel de Rothschild, Nathan's son, who lent the British government the 4 million pounds to buy the Suez Canal shares, in a deal closed within days. Lionel was also the first Jew to take a seat in the British Parliament.

The family held together through strict rules: frequent marriages between cousins, partnership restricted to the men of the family and decisions taken jointly.

## Wines and palaces

Rothschild money left visible marks on European luxury. In 1853 Nathaniel, of an English branch, bought an estate at Pauillac in Bordeaux that would become Château Mouton Rothschild. In 1868 Baron James, of Paris, bought neighbouring Château Lafite. In the twentieth century Baron Philippe de Rothschild began commissioning great artists to design the label of each Mouton vintage, a tradition that has brought together names such as Picasso, Chagall and Warhol. In 1973 Mouton became the only wine ever promoted to the top rank of the famous Bordeaux classification of 1855.

In England, Ferdinand de Rothschild built Waddesdon Manor, a château in the French Renaissance style in the English countryside, to house his art collection and entertain society. The house was given to the British nation in the twentieth century and is now open to the public, with its collection almost intact.

## Two hundred years on

The Rothschild empire lost part of its power in the twentieth century. Wars, nationalisations and Nazi persecution, which confiscated the assets of the Austrian branch, diminished the family. But it survived. The English and French branches merged their investment banks, and in 2023 the family took its main financial institution off the stock market, returning to the private control that had characterised the business from the start.

The lesson of the five arrows is still repeated in family offices around the world: one arrow alone breaks easily; five together do not. A fortune lasts as long as the union lasts.`,
    },
  },
  {
    slug: "in-defence-of-waiting",
    section: "opinion",
    template: "opinion",
    access: "open",
    title: { pt: "Em defesa da espera", en: "In defence of waiting" },
    dek: {
      pt: "Num tempo em que tudo chega amanhã, o luxo verdadeiro mudou-se para o lugar oposto: aquilo que exige tempo.",
      en: "At a time when everything arrives tomorrow, true luxury has moved to the opposite place: what demands time.",
    },
    byline: EDITORS, publishedAt: DATE, updatedAt: DATE,
    plate: { motif: "dial", tone: "ivory", caption: { pt: "um mostrador sem ponteiros.", en: "a dial without hands." } },
    tags: ["luxury","craft","opinion"],
    revisions: published,
    body: {
      pt: `Vivemos num tempo em que quase tudo chega no dia seguinte. A roupa, o livro, o jantar, a resposta de um amigo, a opinião de um desconhecido. A pressa tornou-se uma forma de conforto, e o conforto, uma forma de luxo acessível a muita gente. Talvez por isso o luxo verdadeiro tenha migrado para o lugar oposto. Hoje, o que distingue um objeto raro não é a rapidez com que se obtém, mas o tempo que exige.

## O luxo que não cabe na entrega expressa

Pense nos objetos que mais aparecem nas páginas deste jornal. Um relógio de bolso que um banqueiro de Nova York esperou oito anos para receber. Bolsas de couro que têm listas de espera medidas em anos, não em dias. Vinhos de Bordeaux comprados antes de saírem da barrica e bebidos uma década depois. Lanchas de mogno que levam meses para ganhar o brilho de vinte camadas de verniz. Em todos esses casos, a espera não é um defeito do serviço. É parte do produto.

Isso não é um capricho de quem tem dinheiro demais. A espera é, muitas vezes, a única garantia de que alguém fez o trabalho direito. Uma complicação relojoeira não se acelera; uma pedra lapidada às pressas perde o fogo; um couro mal curtido racha. O tempo do ofício não obedece ao tempo do mercado, e quem respeita o primeiro aceita esperar pelo segundo.

> O que pode ser entregue amanhã raramente vale a pena guardar por cinquenta anos.

## A espera como forma de atenção

Há também algo que a espera faz com quem espera. Um objeto encomendado e aguardado durante meses é pensado, imaginado, desejado. Quando chega, não é mais uma compra entre tantas: é um acontecimento. O mesmo vale para uma reserva difícil num restaurante, para uma viagem planejada com antecedência, para uma obra de arte negociada com calma. A espera transforma o consumo em memória.

O contrário também é verdadeiro. O que se obtém sem esforço tende a ser esquecido sem esforço. A abundância instantânea produziu armários cheios e lembranças vazias. Não por acaso, muitos dos clientes mais ricos do mundo procuram hoje exatamente aquilo que não pode ser acelerado: a peça feita sob medida, a safra que ainda vai amadurecer, a casa restaurada ao longo de anos.

## Um elogio à paciência

Não se trata de romantizar a demora nem de transformar a fila em virtude. Esperar por incompetência é só desperdício. Esperar porque alguém está fazendo algo com cuidado é outra coisa: é reconhecer que certas obras precisam do seu próprio relógio.

As grandes famílias que atravessam séculos sabem disso melhor do que ninguém. Plantam vinhas que só os netos vão colher, restauram palácios que só os bisnetos vão habitar, constroem coleções peça por peça, ao longo de gerações. Para elas, a paciência não é uma qualidade moral, é uma estratégia.

## O que propomos

Este jornal escolheu o mesmo caminho. Publicamos poucas matérias, pesquisadas com cuidado, para quem lê devagar. Preferimos contar uma história inteira a dar dez notícias pela metade. Num mundo que confunde velocidade com valor, defendemos a ideia antiquada de que as melhores coisas chegam devagar, e de que vale a pena esperar por elas.`,
      en: `We live at a time when almost everything arrives the next day. Clothes, books, dinner, a friend's reply, a stranger's opinion. Haste has become a form of comfort, and comfort a form of luxury available to a great many people. Perhaps that is why true luxury has moved to the opposite place. Today what distinguishes a rare object is not how quickly it can be had, but how much time it demands.

## The luxury that does not fit next-day delivery

Think of the objects that most often appear in the pages of this journal. A pocket watch a New York banker waited eight years to receive. Leather bags with waiting lists measured in years, not days. Bordeaux wines bought before they leave the barrel and drunk a decade later. Mahogany launches that take months to acquire the gleam of twenty coats of varnish. In every case the wait is not a flaw in the service. It is part of the product.

This is not a whim of people with too much money. Waiting is often the only guarantee that someone has done the work properly. A watch complication cannot be hurried; a stone cut in haste loses its fire; badly tanned leather cracks. The time of the craft does not obey the time of the market, and whoever respects the first accepts waiting on the second.

> What can be delivered tomorrow is rarely worth keeping for fifty years.

## Waiting as a form of attention

There is also something waiting does to those who wait. An object ordered and awaited for months is thought about, imagined, desired. When it arrives it is no longer one purchase among many: it is an event. The same goes for a hard-won restaurant reservation, a journey planned well in advance, a work of art negotiated calmly. Waiting turns consumption into memory.

The reverse is also true. What is obtained without effort tends to be forgotten without effort. Instant abundance has produced full wardrobes and empty memories. It is no accident that many of the world's richest clients now seek precisely what cannot be hurried: the made-to-measure piece, the vintage still to mature, the house restored over years.

## In praise of patience

This is not about romanticising delay or turning the queue into a virtue. Waiting because of incompetence is merely waste. Waiting because someone is doing something with care is another matter: it is recognising that certain works need their own clock.

The great families that cross centuries know this better than anyone. They plant vines only their grandchildren will harvest, restore palaces only their great-grandchildren will live in, build collections piece by piece over generations. For them patience is not a moral quality; it is a strategy.

## What we propose

This journal has chosen the same path. We publish few stories, carefully researched, for those who read slowly. We would rather tell one whole story than give ten half-told items of news. In a world that confuses speed with value, we defend the old-fashioned idea that the best things arrive slowly, and that they are worth waiting for.`,
    },
  },
  {
    slug: "the-day-the-mona-lisa-vanished",
    section: "culture-heritage",
    template: "feature",
    access: "open",
    title: { pt: "O dia em que a Mona Lisa desapareceu", en: "The day the Mona Lisa vanished" },
    dek: {
      pt: "Em 1911, um vidraceiro italiano saiu do Louvre com o retrato debaixo do avental. Dois anos de ausência fizeram dele o quadro mais famoso do mundo.",
      en: "In 1911 an Italian glazier walked out of the Louvre with the portrait under his smock. Two years of absence made it the most famous painting in the world.",
    },
    byline: EDITORS, publishedAt: DATE, updatedAt: DATE,
    plate: { motif: "arches", tone: "bordeaux", caption: { pt: "uma galeria de museu.", en: "a museum gallery." } },
    tags: ["art","museums","paris","history"],
    revisions: published,
    body: {
      pt: `Na terça-feira, 22 de agosto de 1911, um pintor chegou ao Louvre para trabalhar diante da Mona Lisa e encontrou, no lugar do quadro, quatro ganchos de ferro na parede. Os guardas acharam que a obra tinha sido levada para ser fotografada. Horas depois, a verdade se impôs: o retrato pintado por Leonardo da Vinci tinha sido roubado. O desaparecimento durou mais de dois anos e transformou uma obra-prima admirada por especialistas no quadro mais famoso do mundo.

## Um roubo sem alarme

O museu fechava às segundas-feiras para limpeza e manutenção. Foi nesse dia, 21 de agosto, que o ladrão agiu. Vincenzo Peruggia, um vidraceiro italiano que tinha trabalhado no próprio Louvre, instalando caixas de vidro para proteger as pinturas, conhecia os corredores e os hábitos dos funcionários. Vestido com o avental branco usado pelos trabalhadores do museu, tirou o quadro da parede, retirou a moldura numa escada de serviço e saiu com a pintura sobre madeira escondida debaixo da roupa.

Ninguém percebeu. Naquele tempo, o museu tinha poucos guardas para centenas de salas, e era comum que as obras fossem retiradas para fotografia ou restauro sem aviso.

## Paris em choque

Quando o roubo foi confirmado, o Louvre fechou por uma semana. A polícia revistou o prédio de cima a baixo e encontrou apenas a moldura e o vidro abandonados. Os jornais do mundo inteiro publicaram a notícia na primeira página, com a reprodução do retrato, e centenas de pessoas fizeram fila para ver o espaço vazio na parede quando o museu reabriu.

A investigação seguiu pistas improváveis. O poeta Guillaume Apollinaire chegou a ser preso por alguns dias, por ligações com um homem que tinha furtado pequenas estatuetas do museu anos antes, e o jovem pintor Pablo Picasso foi interrogado. Ambos foram liberados. Peruggia também foi ouvido pela polícia, como os demais trabalhadores que tinham passado pelo museu, mas não levantou suspeitas.

> Uma obra torna-se lenda menos pelo que mostra do que pelo que o mundo sente quando ela falta.

## Dois anos num baú

Durante mais de dois anos, a Mona Lisa ficou escondida no quarto alugado de Peruggia, em Paris, num baú com fundo falso. Em novembro de 1913, ele escreveu a um negociante de arte de Florença, Alfredo Geri, oferecendo o quadro. Em dezembro, viajou para a Itália com a pintura e encontrou-se com Geri e com o diretor da Galeria dos Uffizi, Giovanni Poggi, que examinou a obra e confirmou a sua autenticidade. Logo depois, a polícia prendeu Peruggia no hotel onde estava hospedado.

O ladrão disse ter agido por patriotismo: queria devolver à Itália uma obra que, acreditava, tinha sido levada por Napoleão. Na verdade, o quadro tinha chegado à França séculos antes, com o próprio Leonardo, convidado pelo rei Francisco I. Peruggia foi condenado a pouco mais de um ano de prisão, pena depois reduzida, e muitos italianos o trataram com simpatia.

## A volta para casa

Antes de devolver o quadro, a Itália exibiu-o em Florença, em Roma e em Milão, diante de multidões. Em janeiro de 1914, a Mona Lisa voltou ao Louvre, recebida como uma celebridade. Nunca mais seria apenas um quadro.

## O que o roubo criou

Antes de 1911, a Mona Lisa era muito admirada, mas não era a pintura mais conhecida do planeta. A sua fama de hoje deve muito àqueles dois anos de ausência, que puseram o seu rosto em todos os jornais do mundo. Desde então, o retrato passou a viver atrás de vidros cada vez mais resistentes, e as salas onde é exposto estão entre as mais visitadas de qualquer museu.

Para o mercado de arte, o caso deixou uma lição que vale até hoje: o valor de uma obra também se constrói pela sua história, e poucas histórias são tão poderosas quanto a de um desaparecimento.`,
      en: `On Tuesday 22 August 1911 a painter arrived at the Louvre to work in front of the Mona Lisa and found, where the picture should have been, four iron pegs on the wall. The guards assumed it had been taken away to be photographed. Hours later the truth sank in: Leonardo da Vinci's portrait had been stolen. Its disappearance lasted more than two years and turned a masterpiece admired by specialists into the most famous painting in the world.

## A theft without an alarm

The museum closed on Mondays for cleaning and maintenance. It was on that day, 21 August, that the thief struck. Vincenzo Peruggia, an Italian glazier who had worked at the Louvre itself, fitting glass cases to protect the paintings, knew the corridors and the staff's habits. Wearing the white smock of the museum's workers, he took the picture off the wall, removed the frame on a service staircase and walked out with the painting on wood hidden under his clothes.

No one noticed. At the time the museum had few guards for hundreds of rooms, and works were often taken down for photography or restoration without notice.

## Paris in shock

When the theft was confirmed the Louvre closed for a week. Police searched the building from top to bottom and found only the abandoned frame and glass. Newspapers around the world ran the story on their front pages, with a reproduction of the portrait, and hundreds of people queued to see the empty space on the wall when the museum reopened.

The investigation followed unlikely leads. The poet Guillaume Apollinaire was even arrested for a few days, because of his links to a man who had stolen small statuettes from the museum years earlier, and the young painter Pablo Picasso was questioned. Both were released. Peruggia was also interviewed by the police, like the other workers who had passed through the museum, but raised no suspicion.

> A work becomes legend less through what it shows than through what the world feels when it is missing.

## Two years in a trunk

For more than two years the Mona Lisa lay hidden in Peruggia's rented room in Paris, in a trunk with a false bottom. In November 1913 he wrote to a Florentine art dealer, Alfredo Geri, offering the picture. In December he travelled to Italy with the painting and met Geri and the director of the Uffizi Gallery, Giovanni Poggi, who examined the work and confirmed its authenticity. Shortly afterwards police arrested Peruggia at the hotel where he was staying.

The thief said he had acted out of patriotism: he wanted to return to Italy a work he believed had been taken by Napoleon. In fact the picture had reached France centuries earlier with Leonardo himself, invited by King Francis I. Peruggia was sentenced to just over a year in prison, later reduced, and many Italians treated him with sympathy.

## The return home

Before returning the picture, Italy exhibited it in Florence, Rome and Milan, before great crowds. In January 1914 the Mona Lisa returned to the Louvre, welcomed like a celebrity. It would never again be just a painting.

## What the theft created

Before 1911 the Mona Lisa was greatly admired, but it was not the best-known painting on the planet. Its fame today owes much to those two years of absence, which put its face in every newspaper in the world. Since then the portrait has lived behind ever stronger glass, and the rooms where it hangs are among the most visited in any museum.

For the art market the case left a lesson that still holds: a work's value is also built by its history, and few stories are as powerful as a disappearance.`,
    },
  },
  {
    slug: "biltmore-the-largest-house-in-america",
    section: "architecture-estates",
    template: "feature",
    access: "open",
    title: { pt: "Biltmore, a maior casa dos Estados Unidos", en: "Biltmore, the largest house in America" },
    dek: {
      pt: "Um herdeiro dos Vanderbilt construiu um castelo do Loire nas montanhas da Carolina do Norte. Mais de um século depois, a família ainda é dona dele.",
      en: "A Vanderbilt heir built a Loire château in the mountains of North Carolina. More than a century later, the family still owns it.",
    },
    byline: EDITORS, publishedAt: DATE, updatedAt: DATE,
    plate: { motif: "colonnade", tone: "green", caption: { pt: "a fachada de um castelo nas montanhas.", en: "a château façade in the mountains." } },
    tags: ["estates","architecture","family business","united states"],
    revisions: published,
    body: {
      pt: `Nas montanhas da Carolina do Norte, no fim de uma estrada de quase cinco quilômetros que serpenteia entre florestas, ergue-se uma casa que parece ter sido transportada do vale do Loire. Tem cerca de 250 cômodos, uma fachada de pedra calcária com torres e telhados íngremes, e uma área construída que passa de 16 mil metros quadrados. É a Biltmore, a maior residência particular dos Estados Unidos, construída por um herdeiro da família mais rica da Era Dourada americana, e ainda hoje nas mãos dos seus descendentes.

## O neto do comodoro

George Washington Vanderbilt II era neto de Cornelius Vanderbilt, o comodoro, que fizera uma das maiores fortunas do século XIX com navios a vapor e ferrovias. Ao contrário dos irmãos, que construíam palacetes na Quinta Avenida e em Newport, George era um homem reservado, leitor voraz e colecionador de livros e de arte. Numa viagem às montanhas de Asheville, em meados da década de 1880, encantou-se com a paisagem e o clima ameno, e começou a comprar terras.

Chegou a reunir dezenas de milhares de hectares. Ali decidiu construir não apenas uma casa, mas uma propriedade completa, nos moldes das grandes casas de campo europeias, capaz de se sustentar com agricultura, florestas e criação de animais.

## Um castelo francês nos Apalaches

Para desenhar a casa, Vanderbilt chamou Richard Morris Hunt, o arquiteto preferido da sua família, primeiro americano formado na École des Beaux-Arts de Paris. Hunt inspirou-se nos castelos renascentistas do Loire, como Blois e Chambord. A obra começou em 1889 e mobilizou centenas de operários; uma ferrovia particular foi construída só para levar o material até o canteiro.

Para os jardins e a paisagem, Vanderbilt contratou Frederick Law Olmsted, o criador do Central Park de Nova York, já idoso. Biltmore foi um dos seus últimos grandes projetos: jardins formais junto à casa, bosques desenhados para parecer naturais e a longa estrada de acesso que esconde a casa até o último instante.

A residência foi inaugurada na véspera do Natal de 1895. Tinha luz elétrica, aquecimento central, elevadores, refrigeração, uma piscina interna aquecida e uma biblioteca com cerca de dez mil volumes. Para a época, era o auge do conforto moderno escondido atrás de fachadas do século XVI.

> As grandes casas não são feitas para uma vida. São feitas para atravessar várias.

## O berço da silvicultura americana

As terras de Biltmore tinham sido exploradas e desmatadas durante décadas. Por sugestão de Olmsted, Vanderbilt contratou o jovem Gifford Pinchot para recuperar as florestas com métodos científicos, uma novidade no país. Mais tarde, o alemão Carl Schenck assumiu o trabalho e fundou na propriedade, em 1898, a primeira escola de engenharia florestal dos Estados Unidos.

Depois da morte de George, em 1914, a viúva, Edith, vendeu ao governo federal uma grande parte da floresta, que se tornou o núcleo da Floresta Nacional de Pisgah. O luxo de um herdeiro acabou por criar um dos primeiros grandes espaços de conservação do país.

## A casa abre as portas

Em 1930, em plena Grande Depressão, a filha de George, Cornelia, e o marido, John Cecil, abriram a casa à visitação pública, a pedido da cidade de Asheville, que esperava atrair turistas. Durante a Segunda Guerra Mundial, Biltmore abrigou em segredo obras da National Gallery of Art de Washington, protegidas de um eventual ataque.

## Um patrimônio que se sustenta

Hoje, a propriedade pertence aos descendentes de Vanderbilt e funciona como um negócio familiar: recebe visitantes durante todo o ano, produz vinho na sua própria vinícola e mantém hotéis no terreno. A casa continua a ser a maior residência particular do país.

A história de Biltmore ensina algo que as grandes famílias europeias sabem há séculos: uma residência histórica só sobrevive se encontrar uma função. Vanderbilt construiu um castelo para viver em reclusão. Os seus netos transformaram-no num lugar que se paga sozinho, e foi isso que o salvou.`,
      en: `In the mountains of North Carolina, at the end of a road of almost five kilometres that winds through forest, stands a house that looks as if it had been carried over from the Loire valley. It has some 250 rooms, a limestone façade with towers and steep roofs, and a floor area of more than 16,000 square metres. It is Biltmore, the largest private residence in the United States, built by an heir of the richest family of America's Gilded Age, and still in the hands of his descendants today.

## The commodore's grandson

George Washington Vanderbilt II was a grandson of Cornelius Vanderbilt, the commodore, who had made one of the greatest fortunes of the nineteenth century from steamships and railways. Unlike his brothers, who built mansions on Fifth Avenue and in Newport, George was a reserved man, a voracious reader and a collector of books and art. On a trip to the mountains around Asheville in the mid-1880s he fell for the landscape and the mild climate, and began buying land.

He came to assemble tens of thousands of hectares. There he decided to build not just a house but a complete estate, on the model of the great European country houses, able to support itself through farming, forestry and livestock.

## A French château in the Appalachians

To design the house Vanderbilt called on Richard Morris Hunt, his family's favourite architect and the first American to train at the École des Beaux-Arts in Paris. Hunt drew on the Renaissance châteaux of the Loire, such as Blois and Chambord. Work began in 1889 and employed hundreds of workers; a private railway was built just to carry materials to the site.

For the gardens and landscape Vanderbilt hired Frederick Law Olmsted, the creator of New York's Central Park, by then an old man. Biltmore was one of his last great projects: formal gardens by the house, woods designed to look natural and the long approach road that hides the house until the last moment.

The residence was opened on Christmas Eve 1895. It had electric light, central heating, lifts, refrigeration, a heated indoor swimming pool and a library of some ten thousand volumes. For its time it was the height of modern comfort hidden behind sixteenth-century façades.

> Great houses are not made for one life. They are made to outlast several.

## The cradle of American forestry

Biltmore's land had been logged and cleared for decades. At Olmsted's suggestion Vanderbilt hired the young Gifford Pinchot to restore the forests by scientific methods, a novelty in the country. Later the German Carl Schenck took over the work and founded on the estate, in 1898, the first school of forestry in the United States.

After George's death in 1914 his widow, Edith, sold a large part of the forest to the federal government, which became the core of Pisgah National Forest. An heir's luxury ended up creating one of the country's first great conservation areas.

## The house opens its doors

In 1930, in the depths of the Great Depression, George's daughter Cornelia and her husband John Cecil opened the house to visitors, at the request of the city of Asheville, which hoped to attract tourists. During the Second World War Biltmore secretly sheltered works from the National Gallery of Art in Washington, protected from a possible attack.

## A heritage that pays its way

Today the estate belongs to Vanderbilt's descendants and is run as a family business: it receives visitors all year round, makes wine at its own winery and runs hotels on the grounds. The house remains the largest private residence in the country.

Biltmore's story teaches something the great European families have known for centuries: a historic residence survives only if it finds a purpose. Vanderbilt built a château in which to live in seclusion. His grandchildren turned it into a place that pays for itself, and that is what saved it.`,
    },
  },
  {
    slug: "how-swatch-saved-swiss-watchmaking",
    section: "business-power",
    template: "feature",
    access: "open",
    title: { pt: "Como a Swatch salvou a relojoaria suíça", en: "How Swatch saved Swiss watchmaking" },
    dek: {
      pt: "Quando o quartzo japonês quase acabou com a indústria suíça, um consultor e um relógio de plástico inverteram o jogo.",
      en: "When Japanese quartz nearly finished off the Swiss industry, a consultant and a plastic watch turned the game around.",
    },
    byline: EDITORS, publishedAt: DATE, updatedAt: DATE,
    plate: { motif: "dial", tone: "midnight", caption: { pt: "engrenagens de um relógio.", en: "the gears of a watch." } },
    tags: ["watches","deals","switzerland","family business"],
    revisions: published,
    body: {
      pt: `No fim da década de 1970, a relojoaria suíça parecia condenada. Depois de dois séculos de domínio absoluto, as manufaturas do Jura perdiam mercado, demitiam em massa e fechavam as portas. Os bancos discutiam liquidar os maiores grupos do país. A salvação veio de onde ninguém esperava: um relógio de plástico, barato e colorido, e um consultor de origem libanesa que convenceu a Suíça a acreditar de novo na própria indústria. A história da Swatch é uma das grandes reviravoltas do mundo dos negócios.

## A crise do quartzo

Em 1969, a japonesa Seiko lançou o Astron, o primeiro relógio de pulso a quartzo vendido ao público. Um cristal de quartzo vibrando com uma pequena bateria era muito mais preciso do que o mais refinado mecanismo de engrenagens, e logo se tornou muito mais barato. Na década seguinte, fabricantes japoneses e americanos inundaram o mundo com relógios eletrônicos.

Os suíços, que tinham contribuído para a pesquisa do quartzo, demoraram a reagir, apegados aos mecanismos tradicionais. O resultado foi devastador. O número de empregos na relojoaria suíça despencou ao longo dos anos 1970 e do início dos anos 1980, e centenas de empresas desapareceram. Os dois maiores grupos do setor, ASUAG e SSIH, dono da Omega e da Tissot, estavam à beira da falência.

## O consultor dos bancos

Os bancos credores chamaram Nicolas G. Hayek, um empresário nascido em Beirute que dirigia uma empresa de consultoria em Zurique, para estudar a situação. Muitos esperavam que ele recomendasse vender as marcas aos japoneses. Hayek recomendou o contrário: fundir os dois grupos, modernizar a produção e reconquistar o mercado de relógios baratos, que os suíços tinham abandonado.

Em 1983, nasceu a SMH, Sociedade de Microeletrônica e Relojoaria, que anos depois passaria a se chamar Swatch Group. Hayek tornou-se o seu principal acionista e presidente, e dirigiu a empresa até a morte, em 2010.

> As grandes casas sobrevivem quando aceitam fazer algo que, até ontem, consideravam abaixo delas.

## Um relógio de plástico

O produto que mudou tudo já estava sendo desenvolvido na ETA, a fabricante de movimentos do grupo ASUAG. Sob o comando do engenheiro Ernst Thomke, dois jovens técnicos, Elmar Mock e Jacques Müller, criaram um relógio de quartzo radicalmente simples: caixa de plástico soldada, movimento montado diretamente nela e um número de peças muito menor do que o de um relógio comum. Podia ser fabricado em linhas automatizadas, na Suíça, a um custo capaz de competir com a Ásia.

O nome juntava as palavras Swiss e watch, e a estratégia era tratá-lo como um acessório de moda, não como um instrumento. Lançado em 1983, o Swatch chegou em cores vivas, com coleções novas a cada estação, edições assinadas por artistas e campanhas publicitárias ousadas. As pessoas deixaram de ter um relógio para ter vários. Em menos de uma década, mais de cem milhões tinham sido vendidos.

## Do plástico ao ouro

O sucesso do Swatch fez mais do que salvar empregos. Gerou o dinheiro e a confiança para reerguer as marcas de luxo do grupo. A Omega, a Longines e as outras casas foram reposicionadas. Nos anos seguintes, o grupo comprou nomes históricos da alta relojoaria, como a Blancpain e a Breguet, a manufatura fundada pelo inventor do turbilhão, e mais tarde a joalheria americana Harry Winston.

O Swatch Group tornou-se o maior fabricante de relógios do mundo, e a indústria suíça reconquistou o topo do mercado, agora apoiada no valor simbólico dos relógios mecânicos, que o quartzo tinha tornado desnecessários e, por isso mesmo, desejáveis.

## A lição

A crise do quartzo é estudada até hoje em escolas de negócios. Ela mostra que uma tradição não protege ninguém sozinha: é preciso coragem para competir também embaixo. Os suíços só voltaram a vender relógios de ouro de muitos milhares de francos depois de aprenderem a vender relógios de plástico de poucas dezenas. O luxo, às vezes, é salvo pelo que parece o seu oposto.`,
      en: `At the end of the 1970s Swiss watchmaking seemed doomed. After two centuries of absolute dominance, the manufactures of the Jura were losing market share, laying off workers en masse and closing their doors. The banks were discussing winding up the country's largest groups. Salvation came from where no one expected: a cheap, colourful plastic watch, and a Lebanese-born consultant who persuaded Switzerland to believe in its own industry again. The story of Swatch is one of the great turnarounds in the world of business.

## The quartz crisis

In 1969 the Japanese company Seiko launched the Astron, the first quartz wristwatch sold to the public. A quartz crystal vibrating with a small battery was far more accurate than the most refined geared mechanism, and soon became far cheaper. In the following decade Japanese and American makers flooded the world with electronic watches.

The Swiss, who had contributed to quartz research, were slow to react, attached to their traditional mechanisms. The result was devastating. Employment in Swiss watchmaking collapsed through the 1970s and early 1980s, and hundreds of companies disappeared. The two largest groups in the sector, ASUAG and SSIH, owner of Omega and Tissot, were on the brink of bankruptcy.

## The banks' consultant

The creditor banks called in Nicolas G. Hayek, a Beirut-born businessman who ran a consultancy in Zurich, to study the situation. Many expected him to recommend selling the brands to the Japanese. Hayek recommended the opposite: merge the two groups, modernise production and win back the market for cheap watches the Swiss had abandoned.

In 1983 SMH, the Swiss Corporation for Microelectronics and Watchmaking, was born; years later it would be renamed the Swatch Group. Hayek became its leading shareholder and chairman, and ran the company until his death in 2010.

> Great houses survive when they agree to do something they considered beneath them only yesterday.

## A plastic watch

The product that changed everything was already being developed at ETA, the ASUAG group's movement maker. Under the engineer Ernst Thomke, two young technicians, Elmar Mock and Jacques Müller, created a radically simple quartz watch: a welded plastic case, the movement mounted directly into it and far fewer parts than an ordinary watch. It could be made on automated lines, in Switzerland, at a cost able to compete with Asia.

The name joined the words Swiss and watch, and the strategy was to treat it as a fashion accessory, not an instrument. Launched in 1983, the Swatch arrived in bright colours, with new collections every season, editions signed by artists and daring advertising campaigns. People stopped owning one watch and started owning several. In less than a decade more than a hundred million had been sold.

## From plastic to gold

Swatch's success did more than save jobs. It generated the money and confidence to rebuild the group's luxury brands. Omega, Longines and the other houses were repositioned. In the following years the group bought historic names in fine watchmaking, such as Blancpain and Breguet, the manufacture founded by the inventor of the tourbillon, and later the American jeweller Harry Winston.

The Swatch Group became the largest watchmaker in the world, and the Swiss industry regained the top of the market, now resting on the symbolic value of mechanical watches, which quartz had made unnecessary and, precisely for that reason, desirable.

## The lesson

The quartz crisis is still studied in business schools. It shows that tradition protects no one on its own: it takes courage to compete at the bottom too. The Swiss went back to selling gold watches costing many thousands of francs only after learning to sell plastic watches costing a few dozen. Luxury is sometimes saved by what looks like its opposite.`,
    },
  },
];
