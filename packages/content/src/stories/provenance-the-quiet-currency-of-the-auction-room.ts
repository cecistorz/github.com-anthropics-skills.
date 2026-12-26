import { EDITORS, LAUNCH_DATE, launched, studioCredit, type Story } from "./shared.js";

export const story: Story = {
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
  publishedAt: LAUNCH_DATE,
  updatedAt: LAUNCH_DATE,
  plate: { motif: "arches", tone: "bordeaux", caption: studioCredit("galeria em arcadas.", "an arcaded gallery.") },
  tags: ["auctions", "provenance"],
  revisions: launched,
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
};
