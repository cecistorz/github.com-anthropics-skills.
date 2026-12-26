import { EDITORS, LAUNCH_DATE, launched, studioCredit, type Story } from "./shared.js";

export const story: Story = {
  slug: "the-tourbillon-two-centuries-on",
  section: "haute-horlogerie",
  template: "feature",
  access: "open",
  title: { pt: "O turbilhão, dois séculos depois", en: "The tourbillon, two centuries on" },
  dek: {
    pt: "Patenteado por Breguet em 1801 para vencer a gravidade, o mecanismo sobrevive como a assinatura máxima do ofício.",
    en: "Patented by Breguet in 1801 to defeat gravity, the mechanism endures as the ultimate signature of the craft.",
  },
  byline: EDITORS,
  publishedAt: LAUNCH_DATE,
  updatedAt: LAUNCH_DATE,
  plate: { motif: "dial", tone: "midnight", caption: studioCredit("estudo de uma gaiola giratória.", "study of a rotating cage.") },
  tags: ["breguet", "complications"],
  revisions: launched,
  body: {
    pt: `Em 26 de junho de 1801, Abraham-Louis Breguet obteve em Paris a patente de um dispositivo que chamou de tourbillon. O problema que ele queria resolver era concreto: um relógio de bolso passa a maior parte do tempo na vertical, e nessa posição a gravidade puxa o órgão regulador sempre na mesma direção, introduzindo erros.

A solução foi tão elegante quanto audaciosa. Breguet montou o escapamento e o balanço dentro de uma pequena gaiola que gira sobre si mesma, normalmente uma vez por minuto. Os erros de posição, em vez de se acumularem, passam a se compensar ao longo de cada rotação.

> O turbilhão não esconde sua complexidade: ele a coloca em movimento, diante dos olhos.

## Um debate que nunca terminou

No pulso, o relógio muda de posição constantemente, e por isso relojoeiros discutem há décadas o ganho real de precisão do turbilhão moderno. A discussão é legítima — e, ainda assim, irrelevante para o seu prestígio. O mecanismo exige centenas de horas de trabalho em peças que pesam frações de grama, e cada gaiola é um exame de mestria.

## Por que ele importa

Para o colecionador, o turbilhão é menos um instrumento de precisão e mais um manifesto. Ele lembra que a relojoaria de alto nível é, antes de tudo, um diálogo com a física conduzido por mãos humanas. Dois séculos depois, a pergunta de Breguet continua aberta: até onde o engenho pode ir para medir o tempo com honestidade?`,
    en: `On 26 June 1801, in Paris, Abraham-Louis Breguet was granted a patent for a device he called the tourbillon. The problem he wished to solve was concrete: a pocket watch spends most of its life upright, and in that position gravity pulls the regulating organ in the same direction, introducing errors.

The solution was as elegant as it was audacious. Breguet mounted the escapement and balance inside a small cage that rotates on itself, typically once a minute. Positional errors, instead of accumulating, cancel each other out over each rotation.

> The tourbillon does not hide its complexity: it sets it in motion, in plain sight.

## A debate that never ended

On the wrist, a watch changes position constantly, which is why watchmakers have argued for decades over the real precision gain of the modern tourbillon. The debate is legitimate — and yet irrelevant to its prestige. The mechanism demands hundreds of hours of work on parts that weigh fractions of a gram, and every cage is an examination of mastery.

## Why it matters

For the collector, the tourbillon is less an instrument of precision than a manifesto. It is a reminder that fine watchmaking is, above all, a dialogue with physics conducted by human hands. Two centuries on, Breguet's question remains open: how far can ingenuity go to measure time honestly?`,
  },
};
