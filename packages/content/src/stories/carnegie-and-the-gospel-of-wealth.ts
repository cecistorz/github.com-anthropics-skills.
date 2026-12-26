import { EDITORS, LAUNCH_DATE, launched, studioCredit, type Story } from "./shared.js";

export const story: Story = {
  slug: "carnegie-and-the-gospel-of-wealth",
  section: "philanthropy",
  template: "feature",
  access: "open",
  title: { pt: "Carnegie e o “Evangelho da Riqueza”", en: "Carnegie and the “Gospel of Wealth”" },
  dek: {
    pt: "Em 1889, o homem que se tornaria um dos mais ricos do mundo escreveu que morrer rico era uma desonra. O ensaio continua a provocar quem tem muito a dar.",
    en: "In 1889, the man who would become one of the richest in the world wrote that to die rich was a disgrace. The essay still unsettles those with much to give.",
  },
  byline: EDITORS,
  publishedAt: LAUNCH_DATE,
  updatedAt: LAUNCH_DATE,
  plate: { motif: "laurel", tone: "green", caption: studioCredit("ramos de louro.", "laurel branches.") },
  tags: ["philanthropy", "carnegie", "libraries", "legacy"],
  revisions: launched,
  body: {
    pt: `Andrew Carnegie nasceu em 1835 em Dunfermline, na Escócia, filho de um tecelão. A família emigrou para os Estados Unidos em 1848, e o menino começou a trabalhar ainda criança numa fábrica de algodão na Pensilvânia. Meio século depois, ele estaria à frente de um dos maiores conglomerados siderúrgicos do mundo.

## O ensaio

Em junho de 1889, a revista *North American Review* publicou um texto de Carnegie intitulado simplesmente “Wealth” — “Riqueza”. Reproduzido na Grã-Bretanha, ficou conhecido como “The Gospel of Wealth”, o Evangelho da Riqueza.

O argumento era direto. Carnegie aceitava a concentração de fortunas como consequência da economia industrial, mas sustentava que o homem rico era apenas o administrador de um excedente que pertencia, em última instância, à comunidade. Havia, escreveu, três destinos possíveis para uma grande fortuna: deixá-la aos herdeiros, legá-la para fins públicos depois da morte, ou distribuí-la em vida. Só o terceiro lhe parecia digno.

> “O homem que morre assim rico morre desonrado.” (No original: “The man who dies thus rich dies disgraced.”) — Andrew Carnegie, 1889

## Da teoria à prática

Em 1901, Carnegie vendeu a Carnegie Steel ao financista J. P. Morgan, numa operação que deu origem à United States Steel Corporation. A partir daí, dedicou-se a distribuir a sua fortuna.

O instrumento preferido foram as bibliotecas públicas. Carnegie financiou a construção de mais de 2.500 bibliotecas, nos Estados Unidos, no Reino Unido e em outros países, geralmente sob a condição de que a cidade fornecesse o terreno e se comprometesse a mantê-las. Em Nova York, a sala de concertos que leva o seu nome foi inaugurada em 1891.

Seguiram-se instituições de longo alcance: a Carnegie Institution for Science, em 1902; a Carnegie Endowment for International Peace, em 1910; e a Carnegie Corporation of New York, em 1911, criada para dar continuidade à sua filantropia. Financiou também a construção do Palácio da Paz, em Haia, que abriga hoje a Corte Internacional de Justiça.

## As contradições

O legado de Carnegie não é simples. A sua fortuna foi construída numa indústria de condições de trabalho duríssimas, e a violenta greve de Homestead, em 1892, numa de suas usinas, permanece como uma mancha na sua biografia. O próprio ensaio defendia a desigualdade como preço do progresso. Carnegie morreu em 1919, depois de ter distribuído a maior parte do que possuía.

## Por que o texto permanece

A pergunta de Carnegie continua atual: o que deve fazer, em vida, quem acumulou muito mais do que pode usar? Em 2010, Bill e Melinda Gates e Warren Buffett lançaram o Giving Pledge, um compromisso pelo qual pessoas muito ricas declaram a intenção de doar a maior parte de suas fortunas. Mais de um século separa as duas iniciativas, mas a ideia central — a de que a riqueza traz consigo uma obrigação — continua a ser debatida nos mesmos termos.`,
    en: `Andrew Carnegie was born in 1835 in Dunfermline, Scotland, the son of a weaver. The family emigrated to the United States in 1848, and the boy began working as a child in a cotton mill in Pennsylvania. Half a century later he would be at the head of one of the largest steel concerns in the world.

## The essay

In June 1889 the *North American Review* published an essay by Carnegie titled simply “Wealth”. Reprinted in Britain, it became known as “The Gospel of Wealth”.

The argument was direct. Carnegie accepted the concentration of fortunes as a consequence of the industrial economy, but held that the rich man was merely the trustee of a surplus that ultimately belonged to the community. There were, he wrote, three possible destinies for a great fortune: to leave it to heirs, to bequeath it for public purposes after death, or to distribute it during one’s lifetime. Only the third seemed to him worthy.

> “The man who dies thus rich dies disgraced.” — Andrew Carnegie, 1889

## From theory to practice

In 1901 Carnegie sold Carnegie Steel to the financier J. P. Morgan, in a transaction that created the United States Steel Corporation. From then on he devoted himself to giving his fortune away.

His favoured instrument was the public library. Carnegie paid for the construction of more than 2,500 libraries, in the United States, the United Kingdom and other countries, usually on condition that the town provide the site and commit to maintaining them. In New York, the concert hall that bears his name opened in 1891.

Long-reaching institutions followed: the Carnegie Institution for Science in 1902; the Carnegie Endowment for International Peace in 1910; and the Carnegie Corporation of New York in 1911, created to continue his philanthropy. He also funded the construction of the Peace Palace in The Hague, today home to the International Court of Justice.

## The contradictions

Carnegie’s legacy is not simple. His fortune was built in an industry of very harsh working conditions, and the violent Homestead strike of 1892, at one of his mills, remains a stain on his biography. The essay itself defended inequality as the price of progress. Carnegie died in 1919, having given away most of what he owned.

## Why the text endures

Carnegie’s question remains current: what should someone who has accumulated far more than they can use do with it while they live? In 2010 Bill and Melinda Gates and Warren Buffett launched the Giving Pledge, a commitment by which very wealthy people declare their intention to give away the majority of their fortunes. More than a century separates the two initiatives, but the central idea — that wealth carries an obligation — is still debated in the same terms.`,
  },
};
