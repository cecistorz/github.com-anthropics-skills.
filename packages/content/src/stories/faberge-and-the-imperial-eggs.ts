import { EDITORS, LAUNCH_DATE, launched, studioCredit, type Story } from "./shared.js";

export const story: Story = {
  slug: "faberge-and-the-imperial-eggs",
  section: "culture-heritage",
  template: "feature",
  access: "open",
  title: { pt: "Fabergé e os ovos imperiais", en: "Fabergé and the imperial eggs" },
  dek: {
    pt: "Um presente de Páscoa em 1885 inaugurou uma das séries mais extraordinárias da história da ourivesaria — e uma das mais marcadas pela história.",
    en: "An Easter gift in 1885 began one of the most extraordinary series in the history of the goldsmith’s art — and one of the most marked by history.",
  },
  byline: EDITORS,
  publishedAt: LAUNCH_DATE,
  updatedAt: LAUNCH_DATE,
  plate: { motif: "facet", tone: "bordeaux", caption: studioCredit("facetas e esmalte.", "facets and enamel.") },
  tags: ["faberge", "goldsmith", "russia", "collecting"],
  revisions: launched,
  body: {
    pt: `A casa fundada por Gustav Fabergé em São Petersburgo, em 1842, era uma joalheria respeitada mas discreta quando seu filho, Peter Carl, assumiu a direção. Sob Carl Fabergé, a oficina deixaria de vender apenas joias para criar objetos em que o valor do material importava menos do que a invenção e a execução.

## O primeiro ovo

Na Páscoa de 1885, o imperador Alexandre III encomendou um presente para a imperatriz Maria Feodorovna. O resultado, conhecido como o Ovo da Galinha, parecia simples: uma casca de esmalte branco opaco. Ao abri-la, surgia uma gema de ouro; dentro da gema, uma pequena galinha de ouro; e, segundo a tradição, dentro dela havia ainda uma réplica da coroa imperial e um pingente. A ideia de uma surpresa escondida tornou-se a regra da série.

No mesmo ano, Fabergé recebeu o título de ourives por nomeação especial da Coroa Imperial. A encomenda tornou-se uma tradição anual. Depois da morte de Alexandre III, seu filho Nicolau II manteve o costume e passou a oferecer dois ovos por ano: um à mãe, a imperatriz viúva, e outro à esposa, Alexandra Feodorovna.

## Engenho antes de ouro

Cada ovo era um pequeno teatro. Alguns escondiam miniaturas de palácios, outros autômatos, retratos ou modelos de navios e carruagens. A oficina reunia mestres de diferentes especialidades — esmaltadores, lapidários, ourives, relojoeiros — coordenados por chefes de ateliê cujos nomes os conhecedores ainda reconhecem nas marcas.

> O luxo de Fabergé não estava no peso do ouro, mas no tempo e no engenho que cada peça escondia.

Na Exposição Universal de Paris, em 1900, a casa apresentou peças da coleção imperial e recebeu reconhecimento internacional. Fabergé chegou a ter filiais em Moscou, Odessa, Kiev e Londres.

## A ruptura

Ao todo, cinquenta ovos imperiais foram entregues entre 1885 e 1916. A Revolução de 1917 interrompeu a série; a empresa foi nacionalizada pelos bolcheviques, e Carl Fabergé deixou a Rússia. Morreu em Lausanne, na Suíça, em 1920.

Nas décadas seguintes, o governo soviético vendeu muitas das peças no exterior. Os ovos dispersaram-se por coleções particulares e museus. A maior parte foi localizada; alguns continuam desaparecidos. Um deles, o Terceiro Ovo Imperial, foi identificado em 2014 depois de ter sido comprado nos Estados Unidos por um negociante que pretendia revendê-lo pelo valor do metal.

## Onde estão hoje

O Arsenal do Kremlin, em Moscou, conserva dez ovos imperiais. Em 2004, o empresário Viktor Vekselberg adquiriu a coleção formada pela família Forbes, com nove ovos imperiais, hoje expostos no Museu Fabergé de São Petersburgo. Outros estão em museus dos Estados Unidos, da Europa e do Oriente Médio, e em coleções privadas.

O que torna a série única não é apenas a beleza dos objetos. É o fato de serem, ao mesmo tempo, obras-primas de ofício e documentos íntimos de uma família imperial cujo destino trágico os transformou em relíquias de um mundo desaparecido.`,
    en: `The house founded by Gustav Fabergé in St Petersburg in 1842 was a respected but discreet jeweller when his son, Peter Carl, took over its direction. Under Carl Fabergé the workshop would cease to sell only jewels and begin to create objects in which the value of the material mattered less than invention and execution.

## The first egg

For Easter 1885, Emperor Alexander III commissioned a gift for Empress Maria Feodorovna. The result, known as the Hen Egg, appeared simple: a shell of opaque white enamel. Opened, it revealed a golden yolk; inside the yolk, a small golden hen; and, according to tradition, inside the hen there was a replica of the imperial crown and a pendant. The idea of a hidden surprise became the rule of the series.

That same year Fabergé received the title of goldsmith by special appointment to the Imperial Crown. The commission became an annual tradition. After the death of Alexander III, his son Nicholas II kept the custom and began to give two eggs each year: one to his mother, the Dowager Empress, and another to his wife, Alexandra Feodorovna.

## Ingenuity before gold

Each egg was a small theatre. Some concealed miniature palaces, others automata, portraits or models of ships and carriages. The workshop brought together masters of different crafts — enamellers, lapidaries, goldsmiths, watchmakers — coordinated by workmasters whose names connoisseurs still recognise in the hallmarks.

> Fabergé’s luxury lay not in the weight of the gold but in the time and ingenuity each piece concealed.

At the Exposition Universelle in Paris in 1900, the house showed pieces from the imperial collection and won international acclaim. Fabergé came to have branches in Moscow, Odessa, Kiev and London.

## The rupture

In all, fifty imperial eggs were delivered between 1885 and 1916. The Revolution of 1917 ended the series; the firm was nationalised by the Bolsheviks, and Carl Fabergé left Russia. He died in Lausanne, Switzerland, in 1920.

In the following decades the Soviet government sold many of the pieces abroad. The eggs were dispersed among private collections and museums. Most have been located; some remain missing. One of them, the Third Imperial Egg, was identified in 2014 after being bought in the United States by a dealer who intended to resell it for the value of its metal.

## Where they are today

The Kremlin Armoury in Moscow holds ten imperial eggs. In 2004 the businessman Viktor Vekselberg acquired the collection formed by the Forbes family, with nine imperial eggs, now shown at the Fabergé Museum in St Petersburg. Others are in museums in the United States, Europe and the Middle East, and in private collections.

What makes the series unique is not only the beauty of the objects. It is that they are at once masterpieces of craft and intimate documents of an imperial family whose tragic fate turned them into relics of a vanished world.`,
  },
};
