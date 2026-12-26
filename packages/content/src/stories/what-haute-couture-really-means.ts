import { EDITORS, LAUNCH_DATE, launched, studioCredit, type Story } from "./shared.js";

export const story: Story = {
  slug: "what-haute-couture-really-means",
  section: "haute-couture",
  template: "feature",
  access: "open",
  title: { pt: "O que “alta-costura” realmente significa", en: "What “haute couture” really means" },
  dek: {
    pt: "Na França, o termo é uma denominação protegida. Entenda as regras por trás da expressão mais mal utilizada da moda.",
    en: "In France the term is a protected appellation. The rules behind fashion's most misused expression.",
  },
  byline: EDITORS,
  publishedAt: LAUNCH_DATE,
  updatedAt: LAUNCH_DATE,
  plate: { motif: "drape", tone: "ivory", caption: studioCredit("linhas de um drapeado em musselina.", "lines of a muslin drape.") },
  tags: ["paris", "couture"],
  revisions: launched,
  body: {
    pt: `Fala-se de “alta-costura” para descrever quase tudo o que é caro. Na França, porém, haute couture é uma denominação juridicamente protegida, e apenas as casas que cumprem critérios específicos podem utilizá-la.

## As regras

Os critérios, estabelecidos no pós-guerra e revistos ao longo das décadas, exigem essencialmente três coisas: criação sob medida para clientes privados, com provas individuais; um ateliê em Paris com um número mínimo de profissionais em tempo integral; e a apresentação regular de coleções à imprensa parisiense, nas temporadas de janeiro e julho. O status é concedido por uma comissão vinculada ao Ministério da Indústria francês e revisto periodicamente.

> Uma peça de alta-costura não é comprada: é construída em torno de uma pessoa.

## Uma herança de Worth

A organização do ofício remonta a 1868, quando foi criada a câmara sindical da costura parisiense, na esteira de Charles Frederick Worth — o primeiro costureiro a assinar suas criações e a apresentá-las em modelos vivos. A instituição herdeira é hoje a Fédération de la Haute Couture et de la Mode, que também acolhe casas convidadas e membros correspondentes estrangeiros.

## O que está em jogo

Por trás da denominação está um ecossistema frágil: bordadeiras, plumassiers, chapeleiros, sapateiros e ateliês especializados cujo saber se transmite de mão em mão. Proteger o nome é, na prática, proteger esses ofícios. Quando a expressão é usada sem critério, perde-se mais do que precisão vocabular — perde-se a memória de um trabalho que não pode ser industrializado.`,
    en: `“Haute couture” is used to describe almost anything expensive. In France, however, haute couture is a legally protected appellation, and only houses that meet specific criteria may use it.

## The rules

The criteria, established after the war and revised over the decades, essentially require three things: made-to-measure creation for private clients, with individual fittings; an atelier in Paris with a minimum number of full-time staff; and the regular presentation of collections to the Paris press, in the January and July seasons. The status is granted by a commission attached to the French Ministry of Industry and reviewed periodically.

> A couture piece is not bought: it is built around a person.

## A legacy of Worth

The organisation of the craft dates back to 1868, when the trade chamber of Parisian couture was founded in the wake of Charles Frederick Worth — the first couturier to sign his creations and show them on live models. Its successor today is the Fédération de la Haute Couture et de la Mode, which also welcomes guest houses and foreign corresponding members.

## What is at stake

Behind the appellation lies a fragile ecosystem: embroiderers, plumassiers, milliners, shoemakers and specialist ateliers whose knowledge passes from hand to hand. Protecting the name is, in practice, protecting those crafts. When the expression is used carelessly, more than vocabulary is lost — so is the memory of work that cannot be industrialised.`,
  },
};
