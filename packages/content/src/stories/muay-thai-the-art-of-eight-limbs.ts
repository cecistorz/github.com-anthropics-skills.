import { EDITORS, LAUNCH_DATE, plate, referenced, type Story } from "./shared.js";

export const story: Story = {
  slug: "muay-thai-the-art-of-eight-limbs",
  section: "combat-sports",
  template: "feature",
  access: "open",
  title: { pt: "Muay thai, a arte das oito armas", en: "Muay thai, the art of eight limbs" },
  dek: {
    pt: "Punhos, cotovelos, joelhos e canelas, ao som de uma orquestra. Nos estádios de Bangkok, o esporte nacional da Tailândia é também ritual, música e herança.",
    en: "Fists, elbows, knees and shins, to the sound of an orchestra. In Bangkok's stadiums, Thailand's national sport is also ritual, music and heritage.",
  },
  byline: EDITORS, publishedAt: LAUNCH_DATE, updatedAt: LAUNCH_DATE,
  plate: plate("laurel", "bordeaux", "uma guirlanda sagrada.", "a sacred garland."),
  tags: ["muay-thai", "thailand", "combat-sports", "tradition"],
  revisions: referenced,
  body: {
    pt: `Antes do primeiro golpe, há uma dança. No centro do ringue, os lutadores de muay thai executam o wai khru ram muay, um ritual lento de reverência aos mestres, à família e ao lugar. Uma pequena orquestra acompanha o gesto com oboé e tambores, e a mesma música continua durante a luta, acelerando conforme os golpes se tornam mais intensos.

## Oito armas

O muay thai é chamado de arte das oito armas porque usa oito pontos de contato: dois punhos, dois cotovelos, dois joelhos e duas canelas. A combinação faz dele uma das formas de luta em pé mais completas e mais duras. Os chutes com a canela e as joelhadas no clinch, o agarre em pé, são suas marcas registradas.

Os lutadores entram no ringue com o mongkhon, uma faixa cerimonial na cabeça, retirada antes do combate, e muitos usam o pra jiad, faixa amarrada no braço como amuleto.

## A lenda de Nai Khanom Tom

A tradição tailandesa conta a história de Nai Khanom Tom, lutador que, segundo a lenda, teria vencido em sequência vários adversários quando prisioneiro na Birmânia, no século XVIII. A Tailândia celebra o Dia Nacional do Muay Thai em 17 de março, em sua memória. Os historiadores tratam o episódio como lenda fundadora, mais do que como registro documentado.

## Os templos de Bangkok

Os grandes palcos do esporte são dois estádios da capital. O Rajadamnern foi inaugurado em 1945; o Lumpinee, em 1956, transferido em 2014 para uma nova sede. Vencer o título de um desses estádios é, para um lutador tailandês, o equivalente a uma coroa.

## Do ringue ao retiro

Nas últimas décadas, o muay thai tornou-se também um destino. Campos de treinamento em Bangkok, Phuket e Chiang Mai recebem visitantes do mundo inteiro, de atletas profissionais a executivos que trocam o resort tradicional por semanas de treino. É uma forma de luxo diferente: a de aprender, na fonte, uma arte que é ao mesmo tempo combate, música e devoção.`,
    en: `Before the first blow, there is a dance. In the centre of the ring, muay thai fighters perform the wai khru ram muay, a slow ritual of reverence to their teachers, their family and the place. A small orchestra accompanies the gesture with oboe and drums, and the same music continues during the fight, quickening as the exchanges intensify.

## Eight limbs

Muay thai is called the art of eight limbs because it uses eight points of contact: two fists, two elbows, two knees and two shins. The combination makes it one of the most complete and toughest forms of stand-up fighting. Shin kicks and knees from the clinch, the standing grapple, are its trademarks.

Fighters enter the ring wearing the mongkhon, a ceremonial headband removed before the bout, and many wear the pra jiad, a band tied around the arm as an amulet.

## The legend of Nai Khanom Tom

Thai tradition tells of Nai Khanom Tom, a fighter who, according to legend, defeated several opponents in a row while a prisoner in Burma in the eighteenth century. Thailand celebrates National Muay Thai Day on 17 March in his memory. Historians treat the episode as a founding legend rather than a documented record.

## The temples of Bangkok

The sport's great stages are two stadiums in the capital. Rajadamnern opened in 1945; Lumpinee in 1956, moving to a new site in 2014. Winning the title of one of these stadiums is, for a Thai fighter, the equivalent of a crown.

## From the ring to the retreat

In recent decades muay thai has also become a destination. Training camps in Bangkok, Phuket and Chiang Mai receive visitors from around the world, from professional athletes to executives who trade the traditional resort for weeks of training. It is a different kind of luxury: learning, at the source, an art that is at once combat, music and devotion.`,
  },
};
