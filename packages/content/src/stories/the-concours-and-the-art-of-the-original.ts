import { EDITORS, LAUNCH_DATE, launched, studioCredit, type Story } from "./shared.js";

export const story: Story = {
  slug: "the-concours-and-the-art-of-the-original",
  section: "automobiles",
  template: "feature",
  access: "open",
  title: { pt: "Os concursos de elegância e a arte do original", en: "The concours and the art of the original" },
  dek: {
    pt: "De Villa d’Este, em 1929, a Pebble Beach, em 1950: onde o automóvel deixou de ser máquina para se tornar patrimônio.",
    en: "From Villa d’Este in 1929 to Pebble Beach in 1950: where the automobile ceased to be a machine and became heritage.",
  },
  byline: EDITORS,
  publishedAt: LAUNCH_DATE,
  updatedAt: LAUNCH_DATE,
  plate: { motif: "laurel", tone: "cognac", caption: studioCredit("a coroa de louros do vencedor.", "the winner’s laurel.") },
  tags: ["concours", "classic cars"],
  revisions: launched,
  body: {
    pt: `Os concursos de elegância herdaram um costume aristocrático: o desfile de carruagens nos parques de Paris, onde proprietários exibiam veículos, cavalos e libré. Quando o automóvel substituiu o cavalo, o ritual sobreviveu — e ganhou júri.

## Dois gramados lendários

Em 1929, às margens do Lago de Como, realizou-se a primeira edição do Concorso d’Eleganza Villa d’Este, então dedicada a carrocerias contemporâneas. Em 1950, nascia na Califórnia o Pebble Beach Concours d’Elegance, que se tornaria o encontro mais influente do gênero.

> Num concurso de elegância, o luxo não está no brilho do cromo, mas na verdade de cada parafuso.

## O culto da autenticidade

Ao longo das décadas, os critérios mudaram. Uma restauração perfeita já não basta: júris valorizam a fidelidade às especificações originais, a documentação da história do carro e, cada vez mais, a preservação. Classes dedicadas a veículos não restaurados premiam a pátina — os sinais honestos do tempo.

## Por que isso importa ao colecionador

O mercado de automóveis históricos segue a mesma lógica da arte: procedência, originalidade e raridade. Um prêmio num gramado prestigiado pode consolidar a reputação de um carro por gerações. Mas o verdadeiro sentido dos concursos é outro — lembrar que a indústria automobilística também produziu obras de escultura, desenhadas por carroceiros cujos nomes merecem ser lembrados.`,
    en: `The concours d’élégance inherited an aristocratic custom: the parade of carriages in the parks of Paris, where owners displayed vehicles, horses and livery. When the automobile replaced the horse, the ritual survived — and acquired a jury.

## Two legendary lawns

In 1929, on the shores of Lake Como, the first Concorso d’Eleganza Villa d’Este was held, then devoted to contemporary coachwork. In 1950 the Pebble Beach Concours d’Elegance was born in California, and became the most influential gathering of its kind.

> At a concours, luxury lies not in the gleam of chrome, but in the truth of every bolt.

## The cult of authenticity

Over the decades the criteria changed. A flawless restoration is no longer enough: juries reward fidelity to original specification, a documented history and, increasingly, preservation. Classes devoted to unrestored cars honour patina — the honest marks of time.

## Why it matters to the collector

The market for historic automobiles follows the logic of art: provenance, originality and rarity. An award on a prestigious lawn can settle a car’s reputation for generations. But the true meaning of the concours lies elsewhere — in the reminder that the motor industry also produced works of sculpture, drawn by coachbuilders whose names deserve to be remembered.`,
  },
};
