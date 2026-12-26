import { EDITORS, LAUNCH_DATE, plate, referenced, type Story } from "./shared.js";

export const story: Story = {
  slug: "st-moritz-the-wager-that-invented-winter",
  section: "exclusive-places",
  template: "feature",
  access: "open",
  title: { pt: "St. Moritz: a aposta que inventou o inverno", en: "St. Moritz: the wager that invented winter" },
  dek: {
    pt: "Diz a tradição que um hoteleiro desafiou hóspedes ingleses a passar o inverno nos Alpes. Eles ficaram — e nasceu o turismo de neve de luxo.",
    en: "Tradition has it that a hotelier challenged English guests to spend the winter in the Alps. They stayed — and luxury winter tourism was born.",
  },
  byline: EDITORS, publishedAt: LAUNCH_DATE, updatedAt: LAUNCH_DATE,
  plate: plate("horizon", "midnight", "um lago gelado entre montanhas.", "a frozen lake among mountains."),
  tags: ["places", "switzerland", "winter", "society"],
  revisions: referenced,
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
};
