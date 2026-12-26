import { EDITORS, LAUNCH_DATE, plate, referenced, type Story } from "./shared.js";

export const story: Story = {
  slug: "the-genesis-block",
  section: "crypto-assets",
  template: "feature",
  access: "open",
  title: { pt: "O bloco gênese", en: "The genesis block" },
  dek: {
    pt: "Um documento de nove páginas, um autor que ninguém conhece e uma manchete de jornal gravada para sempre: como o bitcoin começou, e por que seu criador desapareceu.",
    en: "A nine-page paper, an author nobody knows and a newspaper headline recorded for ever: how bitcoin began, and why its creator disappeared.",
  },
  byline: EDITORS, publishedAt: LAUNCH_DATE, updatedAt: LAUNCH_DATE,
  plate: plate("facet", "midnight", "uma geometria de blocos.", "a geometry of blocks."),
  tags: ["crypto", "bitcoin", "technology", "history"],
  revisions: referenced,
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
};
