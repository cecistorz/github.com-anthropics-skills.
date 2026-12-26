import { EDITORS, LAUNCH_DATE, launched, studioCredit, type Story } from "./shared.js";

export const story: Story = {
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
  publishedAt: LAUNCH_DATE,
  updatedAt: LAUNCH_DATE,
  plate: { motif: "star", tone: "ivory", caption: studioCredit("a mesa posta.", "the table, laid.") },
  tags: ["michelin", "fine dining"],
  revisions: launched,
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
};
