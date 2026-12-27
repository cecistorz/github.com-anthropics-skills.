import { EDITORS, LAUNCH_DATE, referenced, type Story } from "./shared.js";

export const story: Story = {
  slug: "in-defence-of-waiting",
  section: "opinion",
  template: "opinion",
  access: "open",
  title: { pt: "Em defesa da espera", en: "In defence of waiting" },
  dek: {
    pt: "Num tempo em que tudo chega amanhã, o luxo verdadeiro mudou-se para o lugar oposto: aquilo que exige tempo.",
    en: "At a time when everything arrives tomorrow, true luxury has moved to the opposite place: what demands time.",
  },
  byline: EDITORS, publishedAt: LAUNCH_DATE, updatedAt: LAUNCH_DATE,
  plate: { motif: "dial", tone: "ivory", caption: { pt: "um mostrador sem ponteiros.", en: "a dial without hands." } },
  tags: ["luxury","craft","opinion"],
  revisions: referenced,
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
};
