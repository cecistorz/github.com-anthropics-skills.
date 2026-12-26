import type { ArticleSource } from "./types.js";

/**
 * Reference features for the markets, power and places desks: history told as journalism.
 * Every date and figure follows the established public record; where tradition and documents
 * diverge, the text says so. No invented quotations, people or events. Bylines are institutional.
 */
const EDITORS = { pt: "A Redação", en: "The Editors" };
const DATE = "2026-12-06";
const published = [{ date: DATE, kind: "published" as const, note: { pt: "Publicado como reportagem de referência.", en: "Published as a reference feature." } }];
const plate = (motif: "arches" | "horizon" | "dial" | "facet" | "colonnade" | "drape" | "laurel" | "wing" | "star" | "vine", tone: "ivory" | "obsidian" | "bordeaux" | "green" | "midnight" | "cognac", pt: string, en: string) =>
  ({ motif, tone, caption: { pt, en } });

export const worldArticles: ArticleSource[] = [
  {
    slug: "buttonwood-the-tree-that-became-wall-street",
    section: "markets-finance",
    template: "feature",
    access: "open",
    title: { pt: "Buttonwood: a árvore que virou Wall Street", en: "Buttonwood: the tree that became Wall Street" },
    dek: {
      pt: "Em 1792, vinte e quatro corretores assinaram um acordo de duas frases à sombra de uma árvore em Manhattan. Dali nasceu a bolsa mais poderosa do mundo.",
      en: "In 1792, twenty-four brokers signed a two-sentence agreement in the shade of a tree in Manhattan. From it grew the most powerful stock exchange in the world.",
    },
    byline: EDITORS, publishedAt: DATE, updatedAt: DATE,
    plate: plate("colonnade", "ivory", "uma fachada de colunas.", "a columned facade."),
    tags: ["markets", "stock-exchange", "new-york", "history"],
    revisions: published,
    body: {
      pt: `A maior praça financeira do planeta começou sem prédio, sem pregão e sem telefone. Começou com uma árvore. Na primavera de 1792, um grupo de corretores que negociava títulos nas ruas de Manhattan decidiu pôr ordem num mercado que crescia depressa demais — e escolheu, para isso, a sombra de um plátano diante do número 68 da Wall Street.

## Duas frases, vinte e quatro assinaturas

Em 17 de maio de 1792, vinte e quatro homens assinaram o que a história chamaria de Acordo de Buttonwood, o nome americano daquela árvore. O texto era curto: comprometiam-se a negociar entre si e a cobrar uma comissão mínima de um quarto por cento. Era pouco, e era tudo. Pela primeira vez, um círculo fechado de corretores aceitava regras comuns, preferência mútua e um preço de entrada.

O mercado que eles organizavam era jovem como o país. Os títulos da dívida emitidos para pagar a Guerra de Independência, as ações dos primeiros bancos — eram esses os papéis que mudavam de mãos, entre cafés e calçadas, numa cidade que ainda cabia no sul da ilha.

## Do café ao templo

Em 1817, os sucessores dos signatários adotaram uma constituição e passaram a se reunir sob um teto, como New York Stock & Exchange Board. O nome New York Stock Exchange veio em 1863. Em 1903, a bolsa inaugurou a sede da Broad Street, projetada por George B. Post: uma fachada de templo romano, com colunas coríntias, desenhada para dizer, em pedra, que dinheiro também é instituição.

O templo assistiu a tudo. Viu a quebra de outubro de 1929, que abriu a Grande Depressão. Viu a Segunda-Feira Negra de 19 de outubro de 1987, quando o índice Dow Jones perdeu 22,6% num único pregão — ainda hoje a maior queda percentual de sua história em um dia.

## O que ficou da árvore

O plátano não existe mais, e a negociação há muito deixou o grito do pregão pelo silêncio dos servidores. Mas a lógica de 1792 permanece no centro de qualquer bolsa: um lugar onde estranhos confiam uns nos outros porque aceitaram as mesmas regras. É essa confiança, mais do que qualquer ação, o ativo mais valioso de Wall Street.`,
      en: `The largest financial centre on earth began with no building, no trading floor and no telephone. It began with a tree. In the spring of 1792, a group of brokers who traded securities in the streets of Manhattan decided to bring order to a market that was growing too fast — and chose, for the purpose, the shade of a sycamore outside 68 Wall Street.

## Two sentences, twenty-four signatures

On 17 May 1792, twenty-four men signed what history would call the Buttonwood Agreement, after the American name for that tree. The text was short: they undertook to deal with one another and to charge a minimum commission of one quarter of one per cent. It was little, and it was everything. For the first time, a closed circle of brokers accepted common rules, mutual preference and a price of admission.

The market they organised was as young as the country. Bonds issued to pay for the War of Independence, the shares of the first banks — these were the papers that changed hands, between coffee houses and pavements, in a city that still fitted at the southern tip of the island.

## From the coffee house to the temple

In 1817, the signatories' successors adopted a constitution and began to meet under a roof, as the New York Stock & Exchange Board. The name New York Stock Exchange came in 1863. In 1903 the exchange opened its Broad Street building, designed by George B. Post: the facade of a Roman temple, with Corinthian columns, drawn to say in stone that money is also an institution.

The temple witnessed everything. It saw the crash of October 1929, which opened the Great Depression. It saw Black Monday, 19 October 1987, when the Dow Jones index lost 22.6% in a single session — still the largest one-day percentage fall in its history.

## What remains of the tree

The sycamore is long gone, and trading has long since traded the shouting of the floor for the silence of servers. But the logic of 1792 remains at the heart of every exchange: a place where strangers trust one another because they have accepted the same rules. That trust, more than any share, is Wall Street's most valuable asset.`,
    },
  },
  {
    slug: "1602-the-invention-of-the-share",
    section: "markets-finance",
    template: "feature",
    access: "open",
    title: { pt: "1602: a invenção da ação", en: "1602: the invention of the share" },
    dek: {
      pt: "Para financiar viagens às Índias, Amsterdã criou um papel que qualquer um podia comprar e revender. O mercado de ações nasceu num pátio cercado de arcadas.",
      en: "To finance voyages to the Indies, Amsterdam created a paper anyone could buy and sell on. The stock market was born in a courtyard ringed by arcades.",
    },
    byline: EDITORS, publishedAt: DATE, updatedAt: DATE,
    plate: plate("arches", "cognac", "as arcadas de um pátio.", "the arcades of a courtyard."),
    tags: ["markets", "stock-exchange", "amsterdam", "history"],
    revisions: published,
    body: {
      pt: `Toda vez que alguém compra uma ação pelo celular, repete um gesto inventado há mais de quatrocentos anos, num pátio de pedra em Amsterdã. O gesto parece banal. Na época, era revolucionário: comprar um pedaço de uma empresa que você nunca verá, e poder vendê-lo a um desconhecido no dia seguinte.

## Uma companhia para o mundo inteiro

Em 20 de março de 1602, os Estados Gerais das Províncias Unidas concederam carta à Companhia Holandesa das Índias Orientais, a VOC. Ela recebeu o monopólio do comércio neerlandês com a Ásia e algo ainda mais novo: um capital aberto à subscrição do público. Mercadores, artesãos e até criadas de casa compraram participações registradas nos livros da companhia.

A diferença em relação a tudo o que viera antes estava no tempo. As sociedades anteriores costumavam ser desfeitas ao fim de cada viagem. O capital da VOC era permanente. Quem quisesse o dinheiro de volta não o pedia à companhia: vendia sua parte a outra pessoa.

## O pátio da bolsa

Para essas vendas, Amsterdã precisou de um lugar. Em 1611 abriu a bolsa projetada por Hendrick de Keyser, um pátio retangular cercado de arcadas, onde se negociava em horários fixos. Ali surgiram, quase de imediato, as práticas que conhecemos: contratos a prazo, apostas na queda, especulação. Em 1610, as autoridades já haviam proibido certas vendas a descoberto — a primeira regra de mercado contra o pessimismo organizado.

Em 1688, o mercador Joseph de la Vega publicou em Amsterdã a obra Confusión de Confusiones, considerada o primeiro livro sobre a bolsa de valores. Descrevia otimistas, pessimistas e o medo que contamina uma multidão de compradores — um retrato que nenhum operador de hoje acharia antiquado.

## A herança

A VOC foi dissolvida em 1799. A ideia que ela tornou possível — a propriedade fracionada, líquida e anônima — sobreviveu a ela e a todos os impérios. Cada bolsa do mundo é, de certo modo, uma descendente daquele pátio holandês.`,
      en: `Every time someone buys a share on a phone, they repeat a gesture invented more than four hundred years ago, in a stone courtyard in Amsterdam. The gesture seems ordinary. At the time it was revolutionary: to buy a piece of a company you will never see, and to be able to sell it to a stranger the next day.

## A company for the whole world

On 20 March 1602, the States General of the United Provinces chartered the Dutch East India Company, the VOC. It received a monopoly of Dutch trade with Asia and something newer still: capital open to subscription by the public. Merchants, craftsmen and even housemaids bought holdings recorded in the company's books.

What set it apart from everything before was time. Earlier partnerships were usually wound up at the end of each voyage. The VOC's capital was permanent. Anyone who wanted their money back did not ask the company for it: they sold their stake to someone else.

## The courtyard of the exchange

For those sales Amsterdam needed a place. In 1611 it opened the exchange designed by Hendrick de Keyser, a rectangular courtyard ringed by arcades, where trading took place at fixed hours. There, almost at once, the practices we know appeared: forward contracts, bets on a fall, speculation. By 1610 the authorities had already banned certain short sales — the first market rule against organised pessimism.

In 1688 the merchant Joseph de la Vega published in Amsterdam Confusión de Confusiones, regarded as the first book about the stock exchange. It described optimists, pessimists and the fear that spreads through a crowd of buyers — a portrait no trader today would find old-fashioned.

## The legacy

The VOC was dissolved in 1799. The idea it made possible — fractional, liquid and anonymous ownership — outlived it and every empire. Every stock exchange in the world is, in a sense, a descendant of that Dutch courtyard.`,
    },
  },
  {
    slug: "the-genesis-block",
    section: "crypto-assets",
    template: "feature",
    access: "open",
    title: { pt: "O bloco gênese", en: "The genesis block" },
    dek: {
      pt: "Um documento de nove páginas, um autor que ninguém conhece e uma manchete de jornal gravada para sempre: como o bitcoin começou, e por que seu criador desapareceu.",
      en: "A nine-page paper, an author nobody knows and a newspaper headline recorded for ever: how bitcoin began, and why its creator disappeared.",
    },
    byline: EDITORS, publishedAt: DATE, updatedAt: DATE,
    plate: plate("facet", "midnight", "uma geometria de blocos.", "a geometry of blocks."),
    tags: ["crypto", "bitcoin", "technology", "history"],
    revisions: published,
    body: {
      pt: `Em 31 de outubro de 2008, semanas depois da quebra do Lehman Brothers, chegou a uma lista de discussão sobre criptografia um texto de nove páginas intitulado Bitcoin: A Peer-to-Peer Electronic Cash System. A assinatura dizia Satoshi Nakamoto. Até hoje, ninguém provou publicamente quem — ou quantas pessoas — estava por trás desse nome.

## Uma manchete dentro do código

O documento propunha dinheiro eletrônico que circulasse sem banco nem governo, protegido por criptografia e por um registro público de todas as transações, mantido por milhares de computadores. Em 3 de janeiro de 2009, Nakamoto minerou o primeiro bloco desse registro — o bloco gênese. Dentro dele, gravou uma frase que não era necessária ao funcionamento do sistema: a manchete do jornal londrino The Times daquele dia, sobre um ministro das Finanças à beira de um segundo resgate aos bancos.

Ninguém sabe ao certo por que ela está ali. Serve de carimbo de data. E soa como manifesto: um sistema monetário nascido no auge de uma crise de confiança nos bancos.

## Duas pizzas

Durante meses, bitcoin valia quase nada. Em 22 de maio de 2010, o programador Laszlo Hanyecz pagou 10 mil bitcoins por duas pizzas, na Flórida — considerada a primeira compra de um bem físico com a moeda. A data é lembrada todos os anos pelos entusiastas como o Bitcoin Pizza Day, uma piada que ficou mais cara a cada alta do mercado.

O protocolo fixou um limite de 21 milhões de unidades. É essa escassez programada que seus defensores comparam ao ouro.

## O criador que saiu de cena

Por volta de 2010 e 2011, Nakamoto deixou de se comunicar e passou o projeto a outros desenvolvedores. Nunca reapareceu de forma verificável. Em janeiro de 2024, a Comissão de Valores Mobiliários dos Estados Unidos aprovou fundos negociados em bolsa ligados ao bitcoin à vista — a moeda criada para escapar do sistema financeiro entrava, oficialmente, nas suas vitrines. O autor do bloco gênese, onde quer que esteja, nunca comentou.`,
      en: `On 31 October 2008, weeks after the collapse of Lehman Brothers, a nine-page paper titled Bitcoin: A Peer-to-Peer Electronic Cash System arrived on a cryptography mailing list. It was signed Satoshi Nakamoto. To this day, no one has publicly proved who — or how many people — stood behind that name.

## A headline inside the code

The paper proposed electronic money that would circulate without bank or government, protected by cryptography and by a public record of every transaction, kept by thousands of computers. On 3 January 2009, Nakamoto mined the first block of that record — the genesis block. Inside it he wrote a sentence the system did not need in order to work: that day's headline from the London Times, about a Chancellor on the brink of a second bailout for the banks.

Nobody knows for certain why it is there. It serves as a timestamp. And it reads like a manifesto: a monetary system born at the height of a crisis of trust in banks.

## Two pizzas

For months, bitcoin was worth almost nothing. On 22 May 2010, the programmer Laszlo Hanyecz paid 10,000 bitcoins for two pizzas in Florida — regarded as the first purchase of a physical good with the currency. Enthusiasts mark the date every year as Bitcoin Pizza Day, a joke that grew more expensive with every rise in the market.

The protocol fixed a limit of 21 million units. It is this programmed scarcity that its advocates compare with gold.

## The creator who left the stage

Around 2010 and 2011, Nakamoto stopped communicating and handed the project to other developers. He never reappeared in any verifiable way. In January 2024, the United States Securities and Exchange Commission approved exchange-traded funds tied to spot bitcoin — the currency created to escape the financial system officially entered its shop windows. The author of the genesis block, wherever he may be, never commented.`,
    },
  },
  {
    slug: "bretton-woods-three-weeks-that-ordered-the-world",
    section: "geopolitics",
    template: "longform",
    access: "open",
    title: { pt: "Bretton Woods: três semanas que organizaram o mundo", en: "Bretton Woods: three weeks that ordered the world" },
    dek: {
      pt: "Em julho de 1944, com a guerra ainda acesa, 44 nações se reuniram num hotel das montanhas de New Hampshire para desenhar o dinheiro do pós-guerra. O desenho durou 27 anos.",
      en: "In July 1944, with the war still burning, 44 nations met in a mountain hotel in New Hampshire to design the money of the post-war world. The design lasted 27 years.",
    },
    byline: EDITORS, publishedAt: DATE, updatedAt: DATE,
    plate: plate("horizon", "green", "montanhas ao amanhecer.", "mountains at dawn."),
    tags: ["geopolitics", "monetary-history", "dollar", "gold"],
    revisions: published,
    body: {
      pt: `O hotel era branco, imenso, com telhados vermelhos e as Montanhas Brancas ao fundo. Entre 1º e 22 de julho de 1944, o Mount Washington Hotel, em Bretton Woods, no estado americano de New Hampshire, recebeu cerca de setecentos delegados de 44 nações aliadas. Na Europa, a guerra continuava; na Normandia, os desembarques tinham pouco mais de um mês. Ainda assim, aqueles homens, sentados em salões de madeira escura enquanto o ar da montanha entrava pelas janelas, discutiam como o mundo pagaria as suas contas depois da vitória. O que decidiram em três semanas organizou o dinheiro do planeta durante quase trinta anos, e ainda hoje explica por que o dólar está no centro de tudo.

## Um hotel no fim da linha

O Mount Washington Hotel tinha sido inaugurado em 1902 por um magnata das ferrovias e do carvão, Joseph Stickney, como refúgio de verão para a elite da Costa Leste. Era um mundo à parte: centenas de quartos, varandas intermináveis, salões onde a alta sociedade passava o verão inteiro. Em 1944, estava fechado e precisou ser reaberto às pressas para a conferência.

Segundo os relatos da época, a escolha teve razões práticas e políticas. O verão de Washington era sufocante, e o clima ameno das montanhas convinha a delegados exaustos, entre eles um britânico com o coração fraco. Um senador de New Hampshire, influente nas comissões que precisariam aprovar os acordos, também apoiou a ideia. O resultado foi uma cena improvável: o futuro da economia mundial negociado num hotel de veraneio, entre partidas de bridge e jantares formais que entravam pela madrugada.

## A lição dos anos 1930

A memória que pesava sobre a conferência era a da década anterior. Depois da quebra de 1929, os países tinham desvalorizado as suas moedas umas contra as outras, erguido barreiras comerciais e abandonado qualquer cooperação. O comércio internacional desabou, o desemprego explodiu, e a ruína abriu caminho a regimes extremistas. Muitos dos delegados de Bretton Woods tinham visto isso de perto e estavam convencidos de que a desordem monetária fora uma das causas da guerra.

A pergunta era simples de enunciar e difícil de resolver: como dar ao mundo estabilidade monetária sem a rigidez do antigo padrão-ouro, que havia estrangulado as economias, e sem o caos das desvalorizações competitivas que viera depois dele?

## Keynes contra White

Dois homens dominaram as negociações. Pelo Reino Unido, John Maynard Keynes, o economista mais célebre do seu tempo, chegou a Bretton Woods acompanhado da mulher, a bailarina russa Lydia Lopokova. Defendia um sistema ambicioso: uma câmara de compensação internacional, com uma unidade monetária própria, que chamou de bancor, e regras que obrigariam tanto os devedores quanto os credores a corrigir os seus desequilíbrios.

Pelos Estados Unidos, Harry Dexter White, do Tesouro americano, representava o país que sairia da guerra como credor do mundo e detentor de grande parte do ouro dos bancos centrais. Seu plano era mais modesto e mais favorável a Washington: um fundo de estabilização, com recursos limitados, e um papel central para o dólar. O choque entre os dois foi também um choque entre um império em declínio e uma potência em ascensão.

Prevaleceu, em essência, o desenho americano. As moedas teriam paridades fixas em relação ao dólar, ajustáveis apenas em caso de desequilíbrio grave; e o dólar seria conversível em ouro, para os bancos centrais, a 35 dólares a onça. Keynes saiu de Bretton Woods com o acordo possível, não com o que tinha sonhado.

> Os grandes acordos raramente são os melhores. São os que conseguem ser assinados.

## Os outros na sala

Bretton Woods não foi apenas um duelo anglo-americano. A União Soviética enviou uma delegação, participou das negociações e acabou por não ratificar os acordos, um prenúncio da Guerra Fria. A China, a França e a Índia defenderam os seus interesses. A América Latina compareceu em peso. A delegação brasileira, chefiada pelo ministro da Fazenda Artur de Souza Costa, incluía o economista Eugênio Gudin e um jovem diplomata chamado Roberto Campos, que décadas depois se tornaria uma das vozes mais influentes da economia no Brasil.

Segundo a tradição do hotel, os documentos finais foram assinados numa sala que hoje leva o nome de Gold Room. O nome é perfeito: ali se decidiu o lugar do ouro no mundo do pós-guerra.

## As duas instituições

A conferência criou o Fundo Monetário Internacional, para socorrer países com dificuldades no balanço de pagamentos, e o Banco Internacional para Reconstrução e Desenvolvimento, embrião do Banco Mundial, para financiar a reconstrução da Europa e, depois, o desenvolvimento dos países mais pobres. Ambas começaram a funcionar nos anos seguintes e existem até hoje, com sede em Washington.

Os dois arquitetos tiveram destinos sombrios. Keynes morreu em 1946, pouco depois da reunião inaugural das novas instituições. White foi acusado, anos depois, de ter passado informações a agentes soviéticos, acusação que documentos decifrados na Guerra Fria pareceram confirmar. Morreu em 1948, dias depois de negá-la perante uma comissão do Congresso americano.

## O privilégio e o dilema

O sistema funcionou durante as décadas de crescimento do pós-guerra, mas carregava uma contradição. O mundo precisava de cada vez mais dólares para comerciar e guardar como reserva, e cada dólar emitido tornava menos crível a promessa de trocá-lo por ouro. O economista Robert Triffin descreveu o problema em 1960: o sistema exigia que os Estados Unidos tivessem déficits, e esses déficits minavam a confiança no próprio sistema.

Na França, o ministro das Finanças Valéry Giscard d'Estaing chamou a posição americana de privilégio exorbitante: os Estados Unidos podiam pagar as suas contas com uma moeda que só eles emitiam. O governo do general De Gaulle passou a trocar dólares por ouro, e outros países seguiram o exemplo. As reservas de ouro americanas encolheram ano após ano.

## O fim do ouro

Em 15 de agosto de 1971, depois de um fim de semana de reuniões secretas em Camp David, o presidente Richard Nixon anunciou na televisão a suspensão da conversibilidade do dólar em ouro. A medida, que deveria ser temporária, nunca foi revertida. Houve tentativas de remendar o sistema, mas em 1973 as principais moedas passaram a flutuar livremente. O mundo entrava na era do dinheiro sem âncora metálica, que é a nossa.

## O que Bretton Woods deixou

O ouro saiu de cena, mas o dólar ficou no centro. É ainda a moeda em que se cota o petróleo, a moeda da maior parte da dívida internacional e de mais da metade das reservas dos bancos centrais. O FMI e o Banco Mundial continuam a ser os primeiros a quem os países recorrem nas crises.

O hotel também continua lá, branco e vermelho diante das montanhas, recebendo hóspedes que jantam nos mesmos salões. Cada vez que um país discute hoje alternativas ao dólar, cada vez que um banco central compra ouro para se proteger, discute-se, na verdade, o legado daquelas três semanas de julho num hotel de montanha.`,
      en: `The hotel was white, immense, with red roofs and the White Mountains behind it. Between 1 and 22 July 1944 the Mount Washington Hotel, at Bretton Woods in the American state of New Hampshire, received some seven hundred delegates from 44 Allied nations. In Europe the war went on; in Normandy the landings were barely a month old. Even so, these men, seated in dark-panelled rooms while mountain air came through the windows, were discussing how the world would pay its bills after victory. What they decided in three weeks organised the planet's money for almost thirty years, and still explains why the dollar sits at the centre of everything.

## A hotel at the end of the line

The Mount Washington Hotel had been opened in 1902 by a railway and coal magnate, Joseph Stickney, as a summer retreat for the East Coast elite. It was a world apart: hundreds of rooms, endless verandas, halls where high society spent the whole summer. In 1944 it was closed and had to be reopened in haste for the conference.

According to accounts of the time, the choice had practical and political reasons. Washington's summer was stifling, and the mild mountain climate suited exhausted delegates, among them an Englishman with a weak heart. A senator from New Hampshire, influential on the committees that would have to approve the agreements, also backed the idea. The result was an improbable scene: the future of the world economy negotiated in a summer resort, between games of bridge and formal dinners that ran into the small hours.

## The lesson of the 1930s

The memory that weighed on the conference was that of the previous decade. After the crash of 1929, countries had devalued their currencies against one another, raised trade barriers and abandoned any cooperation. International trade collapsed, unemployment soared, and the ruin opened the way to extremist regimes. Many of the delegates at Bretton Woods had seen it at first hand and were convinced that monetary disorder had been one of the causes of the war.

The question was simple to state and hard to solve: how to give the world monetary stability without the rigidity of the old gold standard, which had strangled economies, and without the chaos of the competitive devaluations that came after it?

## Keynes against White

Two men dominated the negotiations. For the United Kingdom, John Maynard Keynes, the most celebrated economist of his time, arrived at Bretton Woods with his wife, the Russian ballerina Lydia Lopokova. He argued for an ambitious system: an international clearing union with its own monetary unit, which he called the bancor, and rules that would oblige creditors as well as debtors to correct their imbalances.

For the United States, Harry Dexter White, of the American Treasury, represented the country that would emerge from the war as the world's creditor and holder of much of the central banks' gold. His plan was more modest and more favourable to Washington: a stabilisation fund with limited resources and a central role for the dollar. The clash between the two men was also a clash between an empire in decline and a rising power.

In essence, the American design prevailed. Currencies would have fixed parities against the dollar, adjustable only in case of serious imbalance; and the dollar would be convertible into gold, for central banks, at 35 dollars an ounce. Keynes left Bretton Woods with the agreement that was possible, not the one he had dreamed of.

> Great agreements are rarely the best ones. They are the ones that can be signed.

## The others in the room

Bretton Woods was not merely an Anglo-American duel. The Soviet Union sent a delegation, took part in the negotiations and in the end did not ratify the agreements, a foretaste of the Cold War. China, France and India defended their interests. Latin America came in force. The Brazilian delegation, led by the finance minister Artur de Souza Costa, included the economist Eugênio Gudin and a young diplomat named Roberto Campos, who decades later would become one of the most influential voices on economics in Brazil.

According to the hotel's tradition, the final documents were signed in a room that today bears the name Gold Room. The name is perfect: it was there that the place of gold in the post-war world was decided.

## The two institutions

The conference created the International Monetary Fund, to help countries in balance-of-payments difficulty, and the International Bank for Reconstruction and Development, the embryo of the World Bank, to finance the rebuilding of Europe and, later, the development of poorer countries. Both began operating in the following years and exist to this day, headquartered in Washington.

The two architects met dark fates. Keynes died in 1946, shortly after the inaugural meeting of the new institutions. White was accused years later of having passed information to Soviet agents, an accusation that documents decrypted during the Cold War appeared to confirm. He died in 1948, days after denying it before a committee of the American Congress.

## The privilege and the dilemma

The system worked through the post-war decades of growth, but it carried a contradiction. The world needed ever more dollars for trade and reserves, and every dollar issued made the promise to exchange it for gold less credible. The economist Robert Triffin described the problem in 1960: the system required the United States to run deficits, and those deficits undermined confidence in the system itself.

In France, the finance minister Valéry Giscard d'Estaing called the American position an exorbitant privilege: the United States could pay its bills in a currency only it could issue. General de Gaulle's government began exchanging dollars for gold, and other countries followed. American gold reserves shrank year after year.

## The end of gold

On 15 August 1971, after a weekend of secret meetings at Camp David, President Richard Nixon announced on television the suspension of the dollar's convertibility into gold. The measure, meant to be temporary, was never reversed. There were attempts to patch the system, but in 1973 the main currencies began to float freely. The world entered the era of money without a metal anchor, which is our own.

## What Bretton Woods left behind

Gold left the stage, but the dollar stayed at the centre. It is still the currency in which oil is priced, the currency of most international debt and of more than half of central banks' reserves. The IMF and the World Bank are still the first places countries turn to in a crisis.

The hotel is still there too, white and red before the mountains, receiving guests who dine in the same rooms. Each time a country today discusses alternatives to the dollar, each time a central bank buys gold to protect itself, what is really being discussed is the legacy of those three weeks of July in a mountain hotel.`,
    },
  },
  {
    slug: "standard-oil-the-man-who-refined-the-world",
    section: "energy-mining",
    template: "feature",
    access: "open",
    title: { pt: "Standard Oil: o homem que refinou o mundo", en: "Standard Oil: the man who refined the world" },
    dek: {
      pt: "John D. Rockefeller transformou um negócio caótico numa máquina de precisão — e numa das maiores fortunas da história. Até que a Suprema Corte o partiu em 34 pedaços.",
      en: "John D. Rockefeller turned a chaotic trade into a machine of precision — and into one of the greatest fortunes in history. Until the Supreme Court broke it into 34 pieces.",
    },
    byline: EDITORS, publishedAt: DATE, updatedAt: DATE,
    plate: plate("dial", "obsidian", "um mostrador de pressão.", "a pressure gauge."),
    tags: ["oil", "energy", "rockefeller", "antitrust"],
    revisions: published,
    body: {
      pt: `No fim da década de 1860, o petróleo americano era uma corrida do ouro com cheiro de querosene. Poços surgiam e secavam, preços despencavam, refinarias abriam e quebravam. No meio desse caos, um contador de Cleveland, metódico ao ponto da obsessão, viu uma oportunidade que ninguém mais via: a ordem.

## Uma companhia chamada padrão

Em 1870, John D. Rockefeller e seus sócios, entre eles Henry Flagler, constituíram em Ohio a Standard Oil Company. O nome era uma promessa comercial: um querosene de qualidade uniforme, num mercado em que lâmpadas explodiam por causa de produto ruim. A estratégia era outra: controlar o refino, negociar fretes ferroviários vantajosos, comprar os concorrentes ou levá-los a vender.

Em poucos anos, a Standard dominava a esmagadora maioria do refino de petróleo dos Estados Unidos. Em 1882, as empresas do grupo foram reunidas num truste — palavra que entraria para sempre no vocabulário da concorrência.

## A jornalista e o tribunal

Em 1904, a jornalista Ida Tarbell publicou A História da Standard Oil Company, uma investigação minuciosa sobre os métodos do grupo. O livro ajudou a mudar a opinião pública. Em 15 de maio de 1911, a Suprema Corte dos Estados Unidos ordenou a dissolução da Standard Oil em 34 empresas independentes.

O paradoxo é conhecido: os pedaços valiam mais do que o todo. Das herdeiras da Standard descendem algumas das maiores companhias de energia do século XX, e Rockefeller, ainda acionista, ficou mais rico depois da separação.

## A fortuna que virou fundação

A segunda metade da vida de Rockefeller foi dedicada a dar dinheiro com a mesma metodologia com que o ganhara. Financiou a fundação da Universidade de Chicago e criou, em 1913, a Fundação Rockefeller, que apoiou pesquisas médicas e campanhas de saúde pública em vários continentes. O homem que refinou o petróleo terminou por refinar também a filantropia moderna.`,
      en: `At the end of the 1860s, American oil was a gold rush that smelt of kerosene. Wells appeared and ran dry, prices collapsed, refineries opened and failed. In the middle of that chaos, a Cleveland bookkeeper, methodical to the point of obsession, saw an opportunity no one else saw: order.

## A company called standard

In 1870, John D. Rockefeller and his partners, among them Henry Flagler, incorporated the Standard Oil Company in Ohio. The name was a commercial promise: kerosene of uniform quality, in a market where lamps exploded because of bad product. The strategy was something else: control refining, negotiate favourable railway freight rates, buy competitors or persuade them to sell.

Within a few years Standard controlled the overwhelming majority of oil refining in the United States. In 1882 the group's companies were gathered into a trust — a word that would enter the vocabulary of competition for ever.

## The journalist and the court

In 1904 the journalist Ida Tarbell published The History of the Standard Oil Company, a meticulous investigation of the group's methods. The book helped to turn public opinion. On 15 May 1911, the United States Supreme Court ordered Standard Oil dissolved into 34 independent companies.

The paradox is well known: the pieces were worth more than the whole. Some of the largest energy companies of the twentieth century descend from Standard's heirs, and Rockefeller, still a shareholder, grew richer after the break-up.

## The fortune that became a foundation

The second half of Rockefeller's life was devoted to giving money away with the same method with which he had made it. He funded the founding of the University of Chicago and in 1913 created the Rockefeller Foundation, which supported medical research and public-health campaigns on several continents. The man who refined oil ended by refining modern philanthropy as well.`,
    },
  },
  {
    slug: "witwatersrand-the-ridge-of-gold",
    section: "energy-mining",
    template: "feature",
    access: "open",
    title: { pt: "Witwatersrand: a serra do ouro", en: "Witwatersrand: the ridge of gold" },
    dek: {
      pt: "Em 1886, um garimpeiro encontrou ouro numa fazenda do Transvaal. Em poucos anos, ali havia uma cidade, uma nova aristocracia — e as minas mais profundas do mundo.",
      en: "In 1886, a prospector found gold on a farm in the Transvaal. Within a few years there stood a city, a new aristocracy — and the deepest mines in the world.",
    },
    byline: EDITORS, publishedAt: DATE, updatedAt: DATE,
    plate: plate("star", "cognac", "um veio dourado.", "a golden seam."),
    tags: ["gold", "mining", "south-africa", "history"],
    revisions: published,
    body: {
      pt: `A palavra Witwatersrand significa, em africâner, algo como a serra das águas brancas. Em 1886, ela passou a significar outra coisa. Numa fazenda chamada Langlaagte, no planalto do Transvaal, um garimpeiro chamado George Harrison identificou um afloramento de rocha com ouro. Ele vendeu sua concessão por pouco e seguiu viagem. Nunca soube o que tinha encontrado.

## Uma cidade em meses

O que havia debaixo da serra não era um filão comum, mas uma bacia imensa, inclinada para dentro da terra, que se revelaria uma das maiores fontes de ouro já descobertas. Ainda em 1886 foi demarcada Johannesburgo. Barracas viraram ruas; ruas viraram uma cidade que, em pouco mais de uma década, se tornou uma das maiores da África Austral.

O ouro do Rand era abundante, mas pobre e profundo. Extraí-lo exigia capital pesado, engenharia e processos químicos novos. Isso mudou quem enriqueceria ali: não o garimpeiro com sua bateia, mas o financista com acesso a Londres.

## Os Randlords

Assim nasceu uma aristocracia nova, a dos Randlords. Muitos vinham dos diamantes de Kimberley, como Cecil Rhodes, Alfred Beit e Barney Barnato. Construíram mansões em Londres, coleções de arte e fundações, e seus nomes passaram a circular nos mesmos salões que os da velha nobreza europeia.

A riqueza teve um custo humano e político enorme: trabalho migrante em condições duras, tensões que desembocaram na Guerra Anglo-Bôer e um sistema de exploração que marcou a história sul-africana por todo o século XX.

## O ouro do fundo da terra

A mineração seguiu o veio cada vez mais para baixo, e as minas da região figuram entre as mais profundas do planeta, a vários quilômetros da superfície. Boa parte do ouro que repousa hoje em cofres de bancos centrais e em joias de família saiu daquela serra. Poucas fortunas da era moderna deixaram uma marca tão literal: um buraco que desce até o calor das rochas.`,
      en: `In Afrikaans the word Witwatersrand means something like the ridge of white waters. In 1886 it came to mean something else. On a farm called Langlaagte, on the Transvaal plateau, a prospector named George Harrison identified an outcrop of gold-bearing rock. He sold his claim for little and moved on. He never knew what he had found.

## A city in months

What lay beneath the ridge was not an ordinary reef but an immense basin, dipping into the earth, that would prove one of the largest sources of gold ever discovered. Johannesburg was laid out that same year, 1886. Tents became streets; streets became a city that, in little more than a decade, was one of the largest in southern Africa.

The gold of the Rand was abundant but low-grade and deep. Extracting it required heavy capital, engineering and new chemical processes. That changed who would grow rich there: not the prospector with his pan, but the financier with access to London.

## The Randlords

So a new aristocracy was born, the Randlords. Many came from the diamonds of Kimberley, like Cecil Rhodes, Alfred Beit and Barney Barnato. They built London mansions, art collections and foundations, and their names began to circulate in the same drawing rooms as those of the old European nobility.

The wealth carried an enormous human and political cost: migrant labour in harsh conditions, tensions that led to the Anglo-Boer War and a system of exploitation that marked South African history for the whole twentieth century.

## Gold from the depths of the earth

Mining followed the reef ever deeper, and the region's mines are among the deepest on the planet, several kilometres below the surface. Much of the gold resting today in central-bank vaults and in family jewellery came out of that ridge. Few modern fortunes have left so literal a mark: a hole that descends into the heat of the rock.`,
    },
  },
  {
    slug: "salvator-mundi-450-million-dollars",
    section: "art-collectibles",
    template: "feature",
    access: "open",
    title: { pt: "Salvator Mundi: 450 milhões de dólares", en: "Salvator Mundi: 450 million dollars" },
    dek: {
      pt: "Uma pintura comprada por uma quantia modesta tornou-se a obra mais cara já vendida em leilão. A sala da Christie's aplaudiu; a dúvida sobre a autoria nunca saiu de cena.",
      en: "A painting once bought for a modest sum became the most expensive work ever sold at auction. Christie's saleroom applauded; the doubt over its authorship never left the stage.",
    },
    byline: EDITORS, publishedAt: DATE, updatedAt: DATE,
    plate: plate("star", "bordeaux", "uma esfera de cristal.", "a crystal orb."),
    tags: ["art", "auctions", "leonardo", "records"],
    revisions: published,
    body: {
      pt: `Durante dezenove minutos, na noite de 15 de novembro de 2017, a sala principal da Christie's em Nova York acompanhou um duelo silencioso entre telefones. Quando o martelo caiu, o preço com as taxas chegava a 450,3 milhões de dólares. O Salvator Mundi, atribuído a Leonardo da Vinci, tornava-se a obra de arte mais cara já vendida em leilão.

## O Cristo e a esfera

O quadro mostra Cristo como salvador do mundo: a mão direita erguida em bênção, a esquerda segurando uma esfera de cristal. Durante séculos, a obra perdeu o rastro, passou por coleções, sofreu repinturas e restaurações grosseiras. Em 2005, foi comprada por uma quantia modesta num leilão nos Estados Unidos, por negociantes que suspeitavam haver algo sob as camadas de tinta.

Seguiram-se anos de restauração e de consultas a especialistas. Em 2011, a pintura foi apresentada como obra de Leonardo na exposição da National Gallery de Londres dedicada ao período milanês do artista — o selo de legitimidade que mudaria seu destino.

## O último Leonardo

A Christie's vendeu-a como o último Leonardo em mãos privadas, num leilão de arte contemporânea e não de mestres antigos — escolha de marketing que a colocou ao lado de Warhol e Basquiat. Restam pouco menos de vinte pinturas atribuídas ao mestre, quase todas em museus. A raridade absoluta explica parte do preço.

A outra parte é a dúvida. Desde a venda, historiadores da arte discutem quanto da pintura é da mão de Leonardo e quanto é de seu ateliê ou das restaurações. O debate, longe de diminuir o mito, alimentou-o.

## Uma obra sem parede

O comprador foi identificado pela imprensa como ligado à Arábia Saudita. A exibição anunciada no Louvre Abu Dhabi não aconteceu, e desde a venda a pintura não foi mostrada ao público. É a ironia final do quadro mais caro do mundo: um rosto que milhões conhecem pelas fotografias, e quase ninguém viu de perto.`,
      en: `For nineteen minutes on the evening of 15 November 2017, the main saleroom at Christie's in New York followed a silent duel between telephones. When the hammer fell, the price with fees reached 450.3 million dollars. The Salvator Mundi, attributed to Leonardo da Vinci, had become the most expensive work of art ever sold at auction.

## Christ and the orb

The picture shows Christ as saviour of the world: the right hand raised in blessing, the left holding a crystal orb. For centuries the work lost its trail, passed through collections, suffered overpainting and crude restorations. In 2005 it was bought for a modest sum at an auction in the United States, by dealers who suspected there was something beneath the layers of paint.

Years of restoration and consultation with specialists followed. In 2011 the painting was presented as a work by Leonardo in the National Gallery's London exhibition on the artist's Milanese period — the seal of legitimacy that would change its destiny.

## The last Leonardo

Christie's sold it as the last Leonardo in private hands, in a contemporary art sale rather than an old masters sale — a marketing choice that placed it beside Warhol and Basquiat. Fewer than twenty paintings attributed to the master survive, nearly all in museums. Absolute rarity explains part of the price.

The other part is doubt. Since the sale, art historians have debated how much of the painting is by Leonardo's hand and how much by his workshop or the restorations. The debate, far from diminishing the myth, has fed it.

## A work without a wall

The buyer was identified by the press as linked to Saudi Arabia. An announced showing at the Louvre Abu Dhabi did not take place, and since the sale the painting has not been shown to the public. It is the final irony of the world's most expensive picture: a face millions know from photographs, and almost no one has seen up close.`,
    },
  },
  {
    slug: "st-moritz-the-wager-that-invented-winter",
    section: "exclusive-places",
    template: "feature",
    access: "open",
    title: { pt: "St. Moritz: a aposta que inventou o inverno", en: "St. Moritz: the wager that invented winter" },
    dek: {
      pt: "Diz a tradição que um hoteleiro desafiou hóspedes ingleses a passar o inverno nos Alpes. Eles ficaram — e nasceu o turismo de neve de luxo.",
      en: "Tradition has it that a hotelier challenged English guests to spend the winter in the Alps. They stayed — and luxury winter tourism was born.",
    },
    byline: EDITORS, publishedAt: DATE, updatedAt: DATE,
    plate: plate("horizon", "midnight", "um lago gelado entre montanhas.", "a frozen lake among mountains."),
    tags: ["places", "switzerland", "winter", "society"],
    revisions: published,
    body: {
      pt: `No século XIX, os Alpes eram um destino de verão. Os ingleses vinham pelo ar das montanhas e partiam antes das primeiras neves. Em 1864, segundo a história contada em St. Moritz até hoje, o hoteleiro Johannes Badrutt fez a alguns hóspedes britânicos uma proposta irrecusável: se voltassem no inverno e não gostassem, ele pagaria a viagem. Se gostassem, poderiam ficar quanto quisessem.

## O sol de dezembro

Eles voltaram, e ficaram até a Páscoa. Descobriram o que os moradores do vale da Engadina já sabiam: o inverno ali é seco, luminoso, de céu azul e sol forte sobre a neve. A notícia correu os salões de Londres, e St. Moritz deixou de ser um balneário de águas termais para se tornar o endereço de inverno da alta sociedade europeia.

O hotel de Badrutt, o Kulm, tornou-se o centro desse novo mundo. Em 1896, seu filho Caspar inaugurou o Badrutt's Palace, que permanece um dos hotéis mais célebres dos Alpes.

## Esportes que só existem ali

Os hóspedes ingleses, entediados, inventaram passatempos. Em 1885 foi construído o Cresta Run, pista de gelo natural em que se desce de cabeça, deitado sobre um trenó de aço — ainda hoje administrada por um clube privado de tradição britânica. Sobre o lago congelado nasceram corridas de cavalos, o White Turf, disputado desde 1907, e mais tarde o polo na neve.

A cidade sediou os Jogos Olímpicos de Inverno duas vezes, em 1928 e em 1948.

## O luxo da luz

O que mantém St. Moritz no topo há mais de um século não é apenas a neve, que outras estações também têm. É a combinação de clubes fechados, hotéis de família e rituais que se repetem a cada fevereiro. Badrutt apostou que o sol de inverno valia uma viagem. Ganhou a aposta, e a alta sociedade nunca mais voltou para casa antes da primavera.`,
      en: `In the nineteenth century the Alps were a summer destination. The English came for the mountain air and left before the first snows. In 1864, according to the story still told in St. Moritz, the hotelier Johannes Badrutt made some British guests an offer they could not refuse: if they came back in winter and did not enjoy it, he would pay for the journey. If they did, they could stay as long as they liked.

## The December sun

They came back, and stayed until Easter. They discovered what the people of the Engadine valley already knew: winter there is dry and luminous, with blue skies and strong sun on the snow. The news spread through London's drawing rooms, and St. Moritz ceased to be a spa town to become the winter address of European high society.

Badrutt's hotel, the Kulm, became the centre of that new world. In 1896 his son Caspar opened Badrutt's Palace, which remains one of the most celebrated hotels in the Alps.

## Sports that exist only there

The English guests, bored, invented pastimes. In 1885 the Cresta Run was built, a natural ice run descended head first, lying on a steel toboggan — still run today by a private club of British tradition. On the frozen lake came horse racing, the White Turf, held since 1907, and later polo on snow.

The town hosted the Winter Olympic Games twice, in 1928 and in 1948.

## The luxury of light

What has kept St. Moritz at the top for more than a century is not only the snow, which other resorts also have. It is the combination of private clubs, family hotels and rituals repeated every February. Badrutt wagered that the winter sun was worth a journey. He won the wager, and high society never again went home before spring.`,
    },
  },
  {
    slug: "monte-carlo-the-rock-that-bet-on-luck",
    section: "exclusive-places",
    template: "longform",
    access: "open",
    title: { pt: "Monte-Carlo: o rochedo que apostou na sorte", en: "Monte-Carlo: the rock that bet on luck" },
    dek: {
      pt: "Um principado sem dinheiro, um empresário de cassinos e um bairro batizado com o nome do príncipe. Como Mônaco se tornou o endereço mais cobiçado do Mediterrâneo.",
      en: "A principality without money, a casino entrepreneur and a district named after the prince. How Monaco became the most coveted address on the Mediterranean.",
    },
    byline: EDITORS, publishedAt: DATE, updatedAt: DATE,
    plate: plate("arches", "bordeaux", "uma fachada à beira-mar.", "a seafront facade."),
    tags: ["places", "monaco", "casino", "society"],
    revisions: published,
    body: {
      pt: `Em meados do século XIX, Mônaco era um principado pequeno e em apuros. Não tinha indústria, não tinha porto relevante, e a estrada que o ligava a Nice era tão ruim que muitos viajantes preferiam chegar de barco. Havia perdido as cidades de Menton e Roquebrune, de onde vinha boa parte de suas receitas, e restava-lhe um rochedo sobre o mar. O príncipe Carlos III precisava de uma ideia. Encontrou-a num negócio então proibido na França vizinha: o jogo. O que começou como um expediente para salvar as finanças de uma dinastia tornou-se o endereço mais cobiçado do Mediterrâneo.

## Um principado à beira da falência

Os Grimaldi governavam o rochedo desde o fim do século XIII, mas o território que controlavam nunca fora grande. Em 1848, Menton e Roquebrune, cansadas dos impostos sobre o azeite e os limões, declararam-se cidades livres. Em 1861, Mônaco renunciou formalmente a elas em troca de uma indenização paga pela França, que em contrapartida reconheceu a independência do principado. O país ficou reduzido a uma fração do que fora, com uma população pequena e quase nenhuma fonte de renda.

Foi nesse cenário que a família, incentivada sobretudo pela princesa Carolina, mãe de Carlos III, apostou numa novidade que fazia sucesso nas estâncias termais alemãs: um cassino cercado de hotéis e jardins, capaz de atrair a aristocracia europeia em férias.

## A sociedade dos banhos de mar

As primeiras tentativas fracassaram. O primeiro cassino, aberto na década de 1850, ficava longe de tudo, e poucos jogadores aceitavam enfrentar a viagem. Concessionários sucederam-se sem sucesso. A virada veio em 1863, quando François Blanc, que já dirigia com sucesso o cassino de Bad Homburg, na Alemanha, assumiu a concessão e criou a Société des Bains de Mer. O nome falava de banhos de mar; o coração do negócio eram as roletas.

Blanc entendeu o que os seus antecessores não tinham entendido: ninguém viaja para jogar num lugar sem conforto. Investiu em hotéis, jardins, iluminação e publicidade nos jornais de Paris e de Londres. O Hôtel de Paris abriu em 1864, diante do cassino, e o Café de Paris pouco depois. Em poucos anos, o planalto rochoso transformou-se num cenário de jardins tropicais e fachadas brancas.

## O diabo e a roleta

Blanc ficou tão rico tão depressa que logo surgiram lendas a seu respeito. A mais persistente lembra que a soma de todos os números de uma roleta, de zero a trinta e seis, é 666, o número da Besta, e conta que o empresário teria feito um pacto com o diabo para garantir o sucesso da banca. Os habitantes de Mônaco, por sua vez, nunca puderam aproveitar a sorte: até hoje, os cidadãos monegascos são proibidos de jogar nas salas do cassino.

A banca, de fato, quase sempre ganhava. Quase. Em 1873, um engenheiro inglês chamado Joseph Jagger percebeu que uma das roletas tinha um pequeno defeito mecânico que favorecia certos números, e ganhou uma fortuna antes que o cassino trocasse as peças. Anos depois, um aventureiro britânico teve uma série de vitórias tão espetacular que inspirou uma canção de music hall sobre o homem que quebrou a banca em Monte-Carlo. A canção fez mais pela fama do cassino do que qualquer anúncio.

## Um bairro com nome de príncipe

Em 1866, o planalto onde ficava o cassino recebeu o nome de Monte-Carlo, o monte de Carlos, em homenagem ao príncipe. Dois anos depois, a ferrovia da costa chegou ao principado e encurtou a viagem a partir de Paris e de toda a Europa: os trens noturnos passaram a despejar, a cada temporada de inverno, duques russos, banqueiros ingleses e herdeiras americanas.

As receitas do jogo permitiram ao principado abolir, em 1869, os impostos diretos sobre seus cidadãos, uma decisão que definiria a reputação de Mônaco até hoje. Um rochedo sem recursos tornara-se um lugar onde não era preciso pagar imposto de renda.

> Mônaco não vende sorte. Vende a sensação de estar no lugar onde ela acontece.

## A ópera e o automóvel

O luxo pedia cultura. Charles Garnier, arquiteto da Ópera de Paris, desenhou a sala de espetáculos do cassino, inaugurada em 1879. A Ópera de Monte-Carlo tornou-se uma das casas líricas mais prestigiadas da Europa, e mais tarde vieram os Ballets Russes de Diaghilev, que tiveram no principado uma de suas casas. O príncipe Alberto I, apaixonado pelo mar, fundou o Museu Oceanográfico, inaugurado em 1910 sobre a falésia, que décadas depois seria dirigido pelo comandante Jacques Cousteau.

Em 1911, o principado criou o Rali de Monte-Carlo, para atrair os pioneiros do automóvel no inverno. Em 1929, as ruas estreitas receberam pela primeira vez o Grande Prêmio de Mônaco, idealizado por Antony Noghès. A primeira edição foi vencida por um piloto que corria sob o nome de Williams, ao volante de um Bugatti. A corrida entre muros, guard-rails e iates atracados tornou-se a mais glamorosa do calendário do automobilismo, e ainda hoje é a que todo piloto mais quer vencer.

## O conto de fadas

Em 1956, o príncipe Rainier III casou-se com a atriz americana Grace Kelly, que conhecera no ano anterior, durante o Festival de Cannes. Grace estava no auge da carreira, com um Oscar recente, e abandonou o cinema para se tornar princesa. O casamento foi acompanhado pela imprensa do mundo inteiro e fixou a imagem de Mônaco como lugar onde a realeza encontra Hollywood. A morte da princesa, num acidente de carro nas estradas da Riviera em 1982, comoveu o mundo e transformou a história num mito.

## O príncipe e o armador

Por trás do conto de fadas, havia uma disputa de poder. Nos anos 1950, o armador grego Aristóteles Onassis comprou o controle da Société des Bains de Mer e passou a ter enorme influência sobre o principado. Rainier queria diversificar a economia, atrair empresas e turismo de massa; Onassis preferia manter Mônaco como um refúgio exclusivo. Em 1966, o governo emitiu novas ações e tornou-se acionista majoritário da empresa. Onassis vendeu a sua parte e deixou o rochedo.

Rainier, que reinou por mais de meio século, ganhou território ao mar com aterros, atraiu bancos e sedes de empresas e reduziu a dependência do cassino. O príncipe que herdou um principado de jogadores deixou um centro financeiro.

## O que se aposta hoje

O cassino continua lá, mas a verdadeira aposta de Mônaco há muito deixou de ser a roleta, que hoje responde por uma parcela pequena das receitas do Estado. É o próprio endereço: cerca de dois quilômetros quadrados de rochedo onde se reúnem fortunas, regatas, corridas e bailes de gala, e onde o metro quadrado está entre os mais caros do planeta. O principado continua a ganhar terreno ao mar, com um novo bairro construído sobre aterro concluído nos últimos anos.

Na temporada, o porto enche-se de iates, a Place du Casino de carros raros, e o Hôtel de Paris de hóspedes que não precisam perguntar o preço. Carlos III jogou o futuro do principado na sorte, e a banca, como sempre, ganhou.`,
      en: `In the middle of the nineteenth century Monaco was a small principality in trouble. It had no industry, no port of note, and the road linking it to Nice was so poor that many travellers preferred to arrive by boat. It had lost the towns of Menton and Roquebrune, which had supplied much of its revenue, and was left with a rock above the sea. Prince Charles III needed an idea. He found it in a business then forbidden in neighbouring France: gambling. What began as an expedient to save a dynasty's finances became the most coveted address on the Mediterranean.

## A principality on the edge of bankruptcy

The Grimaldis had ruled the rock since the end of the thirteenth century, but the territory they controlled had never been large. In 1848 Menton and Roquebrune, tired of taxes on olive oil and lemons, declared themselves free towns. In 1861 Monaco formally renounced them in exchange for compensation paid by France, which in return recognised the principality's independence. The country was reduced to a fraction of what it had been, with a small population and almost no source of income.

It was against this background that the family, encouraged above all by Princess Caroline, mother of Charles III, bet on a novelty that was thriving in the German spa towns: a casino surrounded by hotels and gardens, able to attract the European aristocracy on holiday.

## The sea-bathing company

The first attempts failed. The first casino, opened in the 1850s, was far from everything, and few gamblers were willing to face the journey. Concessionaires came and went without success. The turning point came in 1863, when François Blanc, who was already running the casino at Bad Homburg in Germany with great success, took over the concession and created the Société des Bains de Mer. The name spoke of sea bathing; the heart of the business was the roulette tables.

Blanc understood what his predecessors had not: no one travels to gamble in a place without comfort. He invested in hotels, gardens, lighting and advertising in the newspapers of Paris and London. The Hôtel de Paris opened in 1864, opposite the casino, and the Café de Paris soon after. Within a few years the rocky plateau had become a setting of tropical gardens and white façades.

## The devil and the roulette wheel

Blanc grew so rich so quickly that legends soon gathered around him. The most persistent recalls that the sum of all the numbers on a roulette wheel, from zero to thirty-six, is 666, the number of the Beast, and claims that the businessman made a pact with the devil to secure the bank's success. The people of Monaco, for their part, were never allowed to share in the luck: to this day Monegasque citizens are forbidden to gamble in the casino's rooms.

The bank did, in fact, almost always win. Almost. In 1873 an English engineer named Joseph Jagger noticed that one of the wheels had a small mechanical flaw that favoured certain numbers, and won a fortune before the casino replaced the parts. Years later a British adventurer had a run of wins so spectacular that it inspired a music-hall song about the man who broke the bank at Monte Carlo. The song did more for the casino's fame than any advertisement.

## A district named after a prince

In 1866 the plateau where the casino stood was given the name Monte-Carlo, Charles's mount, in honour of the prince. Two years later the coastal railway reached the principality and shortened the journey from Paris and the whole of Europe: every winter season the night trains began to deliver Russian dukes, English bankers and American heiresses.

Gambling revenue allowed the principality to abolish direct taxes on its citizens in 1869, a decision that has defined Monaco's reputation ever since. A rock without resources had become a place where no one needed to pay income tax.

> Monaco does not sell luck. It sells the feeling of being where luck happens.

## The opera and the automobile

Luxury called for culture. Charles Garnier, architect of the Paris Opéra, designed the casino's concert hall, opened in 1879. The Monte-Carlo Opera became one of the most prestigious opera houses in Europe, and later came Diaghilev's Ballets Russes, which made the principality one of their homes. Prince Albert I, passionate about the sea, founded the Oceanographic Museum, opened in 1910 on the cliff, which decades later would be directed by Commandant Jacques Cousteau.

In 1911 the principality created the Monte-Carlo Rally, to attract the pioneers of the motor car in winter. In 1929 its narrow streets hosted the Monaco Grand Prix for the first time, conceived by Antony Noghès. The first race was won by a driver racing under the name Williams, at the wheel of a Bugatti. The race between walls, crash barriers and moored yachts became the most glamorous on the motor-racing calendar, and is still the one every driver most wants to win.

## The fairy tale

In 1956 Prince Rainier III married the American actress Grace Kelly, whom he had met the year before during the Cannes Film Festival. Grace was at the height of her career, with a recent Oscar, and gave up cinema to become a princess. The wedding was followed by the press of the whole world and fixed the image of Monaco as the place where royalty meets Hollywood. The princess's death in a car accident on the roads of the Riviera in 1982 moved the world and turned the story into a myth.

## The prince and the shipowner

Behind the fairy tale there was a struggle for power. In the 1950s the Greek shipowner Aristotle Onassis bought control of the Société des Bains de Mer and came to wield enormous influence over the principality. Rainier wanted to diversify the economy, attract companies and mass tourism; Onassis preferred to keep Monaco an exclusive retreat. In 1966 the government issued new shares and became the company's majority shareholder. Onassis sold his stake and left the rock.

Rainier, who reigned for more than half a century, won land from the sea with reclamation, attracted banks and company headquarters and reduced the dependence on the casino. The prince who had inherited a principality of gamblers left behind a financial centre.

## What is wagered today

The casino is still there, but Monaco's real bet long ago ceased to be roulette, which today accounts for a small share of state revenue. It is the address itself: some two square kilometres of rock where fortunes, regattas, races and gala balls come together, and where the price per square metre is among the highest on the planet. The principality is still winning ground from the sea, with a new district built on reclaimed land completed in recent years.

In season the harbour fills with yachts, the Place du Casino with rare cars and the Hôtel de Paris with guests who have no need to ask the price. Charles III staked the principality's future on luck, and the bank, as always, won.`,
    },
  },
  {
    slug: "the-numbered-duck-of-la-tour-d-argent",
    section: "gastronomy",
    template: "feature",
    access: "open",
    title: { pt: "O pato numerado da Tour d’Argent", en: "The numbered duck of La Tour d’Argent" },
    dek: {
      pt: "Diante de Notre-Dame, um restaurante parisiense conta seus patos há mais de um século. Cada cliente recebe um número — e entra numa lista que inclui reis e presidentes.",
      en: "Facing Notre-Dame, a Paris restaurant has been counting its ducks for more than a century. Every diner receives a number — and joins a list that includes kings and presidents.",
    },
    byline: EDITORS, publishedAt: DATE, updatedAt: DATE,
    plate: plate("vine", "bordeaux", "uma mesa posta.", "a laid table."),
    tags: ["gastronomy", "paris", "restaurants", "tradition"],
    revisions: published,
    body: {
      pt: `Poucos restaurantes do mundo têm uma vista como a da Tour d’Argent. Do alto do prédio no Quai de la Tournelle, à beira do Sena, a sala de jantar se abre para a ilha de la Cité e para a silhueta de Notre-Dame. Mas o que fez a fama da casa não foi a paisagem. Foi um pato — e um número.

## Uma lenda de quatro séculos

A casa reivindica uma história que remontaria a 1582, quando uma estalagem teria funcionado no local. Os historiadores tratam essa data como tradição mais do que como documento. O restaurante, porém, abraça a lenda com a elegância de quem sabe que, em gastronomia, a memória também é ingrediente.

## O pato prensado

O prato que define a Tour d’Argent é o caneton, o pato servido com um molho preparado à vista do cliente numa prensa de prata, que extrai os sucos da carcaça. A partir de 1890, sob o comando de Frédéric Delair, a casa passou a numerar cada pato servido segundo essa receita, entregando ao cliente um cartão com o número.

A numeração transformou um prato em registro histórico. A lista acumulou centenas de milhares de patos ao longo do século XX, e entre os comensais estiveram membros de famílias reais, chefes de Estado e estrelas do cinema. Ter um número da Tour d’Argent tornou-se, para muitos, uma pequena forma de entrar na história de Paris.

## A família Terrail

Ao longo do século XX, a família Terrail conduziu a casa e cultivou outra de suas lendas: uma adega imensa, abrigada no subsolo, com centenas de milhares de garrafas. Claude Terrail, que dirigiu o restaurante por décadas, tornou-se ele próprio uma figura da vida social parisiense.

## O ritual

O que se paga na Tour d’Argent não é apenas comida. É o ritual: o carrinho, a prensa, o maître que fatia a carne, o cartão com o número. Numa época em que restaurantes nascem e somem em poucas temporadas, a casa do Quai de la Tournelle continua a contar, um a um, os seus patos.`,
      en: `Few restaurants in the world have a view like that of La Tour d’Argent. From the top of the building on the Quai de la Tournelle, on the bank of the Seine, the dining room opens onto the Île de la Cité and the silhouette of Notre-Dame. But what made the house famous was not the scenery. It was a duck — and a number.

## A legend of four centuries

The house claims a history that would go back to 1582, when an inn is said to have stood on the site. Historians treat that date as tradition rather than document. The restaurant, however, embraces the legend with the elegance of one who knows that, in gastronomy, memory is also an ingredient.

## The pressed duck

The dish that defines La Tour d’Argent is the caneton, duck served with a sauce prepared in front of the diner in a silver press that extracts the juices of the carcass. From 1890, under Frédéric Delair, the house began to number every duck served to this recipe, handing the diner a card bearing the number.

The numbering turned a dish into a historical record. The list grew to hundreds of thousands of ducks over the twentieth century, and among the diners were members of royal families, heads of state and film stars. To hold a number from La Tour d’Argent became, for many, a small way of entering the history of Paris.

## The Terrail family

Through the twentieth century the Terrail family ran the house and cultivated another of its legends: an immense cellar, sheltered underground, with hundreds of thousands of bottles. Claude Terrail, who directed the restaurant for decades, became a figure of Parisian society in his own right.

## The ritual

What one pays for at La Tour d’Argent is not only food. It is the ritual: the trolley, the press, the maître d'hôtel carving the meat, the card with the number. In an age when restaurants appear and vanish within a few seasons, the house on the Quai de la Tournelle goes on counting its ducks, one by one.`,
    },
  },
];
