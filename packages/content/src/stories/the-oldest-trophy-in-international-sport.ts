import { EDITORS, LAUNCH_DATE, launched, studioCredit, type Story } from "./shared.js";

export const story: Story = {
  slug: "the-oldest-trophy-in-international-sport",
  section: "yachting",
  template: "feature",
  access: "open",
  title: { pt: "O troféu mais antigo do esporte internacional", en: "The oldest trophy in international sport" },
  dek: {
    pt: "De uma regata ao redor da Ilha de Wight, em 1851, nasceu a America’s Cup — e uma hegemonia de 132 anos.",
    en: "From a race around the Isle of Wight in 1851 came the America’s Cup — and a 132-year reign.",
  },
  byline: EDITORS,
  publishedAt: LAUNCH_DATE,
  updatedAt: LAUNCH_DATE,
  plate: { motif: "horizon", tone: "green", caption: studioCredit("velas no horizonte do Solent.", "sails on the Solent horizon.") },
  tags: ["regatta", "sailing"],
  revisions: launched,
  body: {
    pt: `Em agosto de 1851, a escuna America, construída para um grupo de membros do New York Yacht Club, enfrentou a frota britânica em uma regata ao redor da Ilha de Wight organizada pelo Royal Yacht Squadron. Venceu com folga, e o prêmio — uma taça de prata — atravessou o Atlântico.

## Uma lenda à beira-mar

Reza a tradição que a rainha Vitória, ao perguntar quem estava em segundo lugar, ouviu como resposta: “Majestade, não há segundo.” A frase provavelmente pertence mais ao folclore do que aos registros, mas sobreviveu porque resume o espanto daquele dia.

> “Majestade, não há segundo.” — Tradição oral associada à regata de 1851

## A mais longa sequência do esporte

Doado ao New York Yacht Club como troféu de desafio, por meio de um documento conhecido como Deed of Gift, o prêmio passou a se chamar America’s Cup em homenagem à escuna. O clube o defendeu com sucesso por 132 anos, até 1983, quando o australiano Australia II venceu em Newport.

## Engenharia e tradição

Hoje a competição é um laboratório de engenharia naval, com barcos que parecem voar sobre a água. E, no entanto, permanece regida por um documento do século XIX e pela ideia original de um desafio entre clubes. Talvez seja essa a sua lição mais duradoura: a inovação mais radical pode conviver com a tradição mais estrita — desde que ambas respeitem as mesmas regras.`,
    en: `In August 1851 the schooner America, built for a group of New York Yacht Club members, took on the British fleet in a race around the Isle of Wight organised by the Royal Yacht Squadron. She won comfortably, and the prize — a silver cup — crossed the Atlantic.

## A seaside legend

Tradition holds that Queen Victoria, asking who was in second place, was told: “Your Majesty, there is no second.” The line probably belongs more to folklore than to the record, but it has survived because it captures the astonishment of that day.

> “Your Majesty, there is no second.” — Oral tradition associated with the 1851 race

## The longest streak in sport

Donated to the New York Yacht Club as a challenge trophy through a document known as the Deed of Gift, the prize became the America’s Cup in honour of the schooner. The club defended it successfully for 132 years, until 1983, when Australia’s Australia II won at Newport.

## Engineering and tradition

Today the competition is a laboratory of naval engineering, with boats that seem to fly above the water. And yet it is still governed by a nineteenth-century document and by the original idea of a challenge between clubs. Perhaps this is its most enduring lesson: the most radical innovation can coexist with the strictest tradition — provided both respect the same rules.`,
  },
};
