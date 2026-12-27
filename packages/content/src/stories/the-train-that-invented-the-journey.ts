import { EDITORS, LAUNCH_DATE, launched, studioCredit, type Story } from "./shared.js";

export const story: Story = {
  slug: "the-train-that-invented-the-journey",
  section: "travel",
  template: "feature",
  access: "open",
  title: { pt: "O trem que inventou a viagem", en: "The train that invented the journey" },
  dek: {
    pt: "Em 1883, o Express d’Orient partiu de Paris rumo a Constantinopla e transformou o deslocamento em experiência.",
    en: "In 1883 the Express d’Orient left Paris for Constantinople and turned travel into an experience.",
  },
  byline: EDITORS,
  publishedAt: LAUNCH_DATE,
  updatedAt: LAUNCH_DATE,
  plate: { motif: "wing", tone: "midnight", caption: studioCredit("o vagão-leito ao anoitecer.", "the sleeping car at dusk.") },
  tags: ["rail", "orient express"],
  revisions: launched,
  body: {
    pt: `Em outubro de 1883, um trem partiu de Paris levando passageiros cuidadosamente escolhidos rumo ao Oriente. Era o Express d’Orient, idealizado pelo belga Georges Nagelmackers e operado por sua Compagnie Internationale des Wagons-Lits.

## Um hotel sobre trilhos

Nagelmackers havia conhecido os vagões-leito norte-americanos e decidiu levar a ideia mais longe: madeiras nobres, roupa de cama impecável, um vagão-restaurante com cozinha de qualidade. Nas primeiras viagens, o trajeto até Constantinopla ainda exigia travessias e baldeações; a ligação ferroviária contínua chegou alguns anos depois.

> O destino era Constantinopla. A verdadeira mercadoria, porém, era o tempo passado a bordo.

## Da realidade ao mito

Diplomatas, aristocratas e homens de negócios fizeram do trem um palco. A literatura cuidou do resto: em 1934, Agatha Christie publicou Assassinato no Expresso do Oriente, fixando para sempre a imagem do trem no imaginário mundial.

## A herança

Nas décadas seguintes, a aviação e as fronteiras do século XX esvaziaram o romance ferroviário. A partir dos anos 1980, vagões históricos restaurados voltaram a circular em serviços de luxo, provando que a ideia de Nagelmackers sobrevivera: há viagens em que chegar é o menos importante.`,
    en: `In October 1883 a train left Paris bearing carefully chosen passengers towards the East. It was the Express d’Orient, conceived by the Belgian Georges Nagelmackers and operated by his Compagnie Internationale des Wagons-Lits.

## A hotel on rails

Nagelmackers had seen American sleeping cars and decided to take the idea further: fine woods, impeccable linen, a dining car with serious cooking. On the first journeys the route to Constantinople still required crossings and changes; the continuous rail link came a few years later.

> The destination was Constantinople. The true merchandise, however, was the time spent aboard.

## From reality to myth

Diplomats, aristocrats and men of business made the train a stage. Literature did the rest: in 1934 Agatha Christie published Murder on the Orient Express, fixing the train forever in the world’s imagination.

## The legacy

In the decades that followed, aviation and the borders of the twentieth century drained the romance from rail. From the 1980s, restored historic carriages returned to luxury service, proving that Nagelmackers’s idea had survived: there are journeys in which arriving matters least.`,
  },
};
