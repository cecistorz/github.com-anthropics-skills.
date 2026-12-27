import { EDITORS, LAUNCH_DATE, plate, referenced, type Story } from "./shared.js";

export const story: Story = {
  slug: "salvator-mundi-450-million-dollars",
  section: "art-collectibles",
  template: "feature",
  access: "open",
  title: { pt: "Salvator Mundi: 450 milhões de dólares", en: "Salvator Mundi: 450 million dollars" },
  dek: {
    pt: "Uma pintura comprada por uma quantia modesta tornou-se a obra mais cara já vendida em leilão. A sala da Christie's aplaudiu; a dúvida sobre a autoria nunca saiu de cena.",
    en: "A painting once bought for a modest sum became the most expensive work ever sold at auction. Christie's saleroom applauded; the doubt over its authorship never left the stage.",
  },
  byline: EDITORS, publishedAt: LAUNCH_DATE, updatedAt: LAUNCH_DATE,
  plate: plate("star", "bordeaux", "uma esfera de cristal.", "a crystal orb."),
  tags: ["art", "auctions", "leonardo", "records"],
  revisions: referenced,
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
};
