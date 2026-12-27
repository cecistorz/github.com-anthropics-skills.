import { EDITORS, LAUNCH_DATE, launched, studioCredit, type Story } from "./shared.js";

export const story: Story = {
  slug: "the-case-for-quiet",
  section: "opinion",
  template: "opinion",
  access: "open",
  title: { pt: "Em defesa do silêncio", en: "The case for quiet" },
  dek: {
    pt: "O luxo que dura não precisa ser anunciado. Um manifesto editorial na abertura desta publicação.",
    en: "Luxury that lasts need not be announced. An editorial manifesto at the opening of this publication.",
  },
  byline: EDITORS,
  publishedAt: LAUNCH_DATE,
  updatedAt: LAUNCH_DATE,
  plate: { motif: "vine", tone: "green", caption: studioCredit("um ramo, apenas.", "a single branch.") },
  tags: ["manifesto", "editorial"],
  revisions: launched,
  body: {
    pt: `Toda publicação nasce de uma convicção. A nossa é simples: o luxo verdadeiro não precisa gritar. Ele se revela na precisão de uma costura, na paciência de um relojoeiro, na integridade de um arquivo familiar, na hospitalidade que lembra o seu nome sem precisar perguntá-lo.

Vivemos uma era de excesso de imagens e escassez de atenção. Nela, o luxo foi muitas vezes reduzido a logotipos ampliados e a ostentação instantânea. Recusamos essa leitura. Interessa-nos o que permanece: os ofícios, as instituições, as decisões tomadas para durar gerações.

> O luxo começa onde termina a pressa.

Por isso, faremos algumas promessas. Não publicaremos sensacionalismo nem títulos enganosos. Separaremos sempre jornalismo, opinião e conteúdo comercial, e identificaremos cada um com clareza. Corrigiremos nossos erros publicamente, com data e explicação. E diremos sempre como usamos inteligência artificial: a matéria diária da redação automatizada é identificada como tal, lista as suas fontes e só é publicada depois de passar por checagens de fontes e de fatos, como explica a nossa página de padrões editoriais.

Esta é uma publicação para quem lê devagar. Para quem prefere uma boa pergunta a uma resposta apressada, um objeto com história a uma tendência sem raiz, e o silêncio de uma sala bem proporcionada ao ruído de uma vitrine. Sejam bem-vindos.`,
    en: `Every publication is born of a conviction. Ours is simple: true luxury does not need to shout. It reveals itself in the precision of a seam, the patience of a watchmaker, the integrity of a family archive, the hospitality that remembers your name without needing to ask.

We live in an age of too many images and too little attention. In it, luxury has often been reduced to enlarged logos and instant display. We reject that reading. We are interested in what endures: the crafts, the institutions, the decisions made to last for generations.

> Luxury begins where haste ends.

We therefore make a few promises. We will not publish sensationalism or misleading headlines. We will always separate journalism, opinion and commercial content, and label each clearly. We will correct our mistakes publicly, with a date and an explanation. And we will always say how we use artificial intelligence: the automated newsroom's daily story is labelled as such, lists its sources and is published only after passing source and fact checks, as our editorial standards page explains.

This is a publication for those who read slowly. For those who prefer a good question to a hurried answer, an object with a history to a trend without roots, and the silence of a well-proportioned room to the noise of a shop window. Welcome.`,
  },
};
