import { EDITORS, LAUNCH_DATE, referenced, type Story } from "./shared.js";

export const story: Story = {
  slug: "the-billion-dollar-pizzas",
  section: "crypto-assets",
  template: "feature",
  access: "open",
  title: { pt: "As pizzas de um bilhão de dólares", en: "The billion-dollar pizzas" },
  dek: {
    pt: "Em maio de 2010, um programador pagou duas pizzas com 10 mil bitcoins. Foi a primeira compra conhecida com a moeda, e o jantar mais caro da história.",
    en: "In May 2010 a programmer paid for two pizzas with 10,000 bitcoins. It was the first known purchase with the currency, and the most expensive dinner in history.",
  },
  byline: EDITORS, publishedAt: LAUNCH_DATE, updatedAt: LAUNCH_DATE,
  plate: { motif: "star", tone: "midnight", caption: { pt: "uma constelação de pontos.", en: "a constellation of points." } },
  tags: ["bitcoin","crypto","markets","history"],
  revisions: referenced,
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
};
