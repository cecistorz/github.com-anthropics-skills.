import { EDITORS, LAUNCH_DATE, plate, referenced, type Story } from "./shared.js";

export const story: Story = {
  slug: "1602-the-invention-of-the-share",
  section: "markets-finance",
  template: "feature",
  access: "open",
  title: { pt: "1602: a invenção da ação", en: "1602: the invention of the share" },
  dek: {
    pt: "Para financiar viagens às Índias, Amsterdã criou um papel que qualquer um podia comprar e revender. O mercado de ações nasceu num pátio cercado de arcadas.",
    en: "To finance voyages to the Indies, Amsterdam created a paper anyone could buy and sell on. The stock market was born in a courtyard ringed by arcades.",
  },
  byline: EDITORS, publishedAt: LAUNCH_DATE, updatedAt: LAUNCH_DATE,
  plate: plate("arches", "cognac", "as arcadas de um pátio.", "the arcades of a courtyard."),
  tags: ["markets", "stock-exchange", "amsterdam", "history"],
  revisions: referenced,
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
};
