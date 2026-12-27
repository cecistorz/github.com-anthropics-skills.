import { EDITORS, LAUNCH_DATE, plate, referenced, type Story } from "./shared.js";

export const story: Story = {
  slug: "standard-oil-the-man-who-refined-the-world",
  section: "energy-mining",
  template: "feature",
  access: "open",
  title: { pt: "Standard Oil: o homem que refinou o mundo", en: "Standard Oil: the man who refined the world" },
  dek: {
    pt: "John D. Rockefeller transformou um negócio caótico numa máquina de precisão — e numa das maiores fortunas da história. Até que a Suprema Corte o partiu em 34 pedaços.",
    en: "John D. Rockefeller turned a chaotic trade into a machine of precision — and into one of the greatest fortunes in history. Until the Supreme Court broke it into 34 pieces.",
  },
  byline: EDITORS, publishedAt: LAUNCH_DATE, updatedAt: LAUNCH_DATE,
  plate: plate("dial", "obsidian", "um mostrador de pressão.", "a pressure gauge."),
  tags: ["oil", "energy", "rockefeller", "antitrust"],
  revisions: referenced,
  body: {
    pt: `No fim da década de 1860, o petróleo americano era uma corrida do ouro com cheiro de querosene. Poços surgiam e secavam, preços despencavam, refinarias abriam e quebravam. No meio desse caos, um contador de Cleveland, metódico ao ponto da obsessão, viu uma oportunidade que ninguém mais via: a ordem.

## Uma companhia chamada padrão

Em 1870, John D. Rockefeller e seus sócios, entre eles Henry Flagler, constituíram em Ohio a Standard Oil Company. O nome era uma promessa comercial: um querosene de qualidade uniforme, num mercado em que lâmpadas explodiam por causa de produto ruim. A estratégia era outra: controlar o refino, negociar fretes ferroviários vantajosos, comprar os concorrentes ou levá-los a vender.

Em poucos anos, a Standard dominava a esmagadora maioria do refino de petróleo dos Estados Unidos. Em 1882, as empresas do grupo foram reunidas num truste — palavra que entraria para sempre no vocabulário da concorrência.

## A jornalista e o tribunal

Em 1904, a jornalista Ida Tarbell publicou A História da Standard Oil Company, uma investigação minuciosa sobre os métodos do grupo. O livro ajudou a mudar a opinião pública. Em 15 de maio de 1911, a Suprema Corte dos Estados Unidos ordenou a dissolução da Standard Oil em 34 empresas independentes.

O paradoxo é conhecido: os pedaços valiam mais do que o todo. Das herdeiras da Standard descendem algumas das maiores companhias de energia do século XX, e Rockefeller, ainda acionista, ficou mais rico depois da separação.

## A fortuna que virou fundação

A segunda metade da vida de Rockefeller foi dedicada a dar dinheiro com a mesma metodologia com que o ganhara. Financiou a fundação da Universidade de Chicago e criou, em 1913, a Fundação Rockefeller, que apoiou pesquisas médicas e campanhas de saúde pública em vários continentes. O homem que refinou o petróleo terminou por refinar também a filantropia moderna.`,
    en: `At the end of the 1860s, American oil was a gold rush that smelt of kerosene. Wells appeared and ran dry, prices collapsed, refineries opened and failed. In the middle of that chaos, a Cleveland bookkeeper, methodical to the point of obsession, saw an opportunity no one else saw: order.

## A company called standard

In 1870, John D. Rockefeller and his partners, among them Henry Flagler, incorporated the Standard Oil Company in Ohio. The name was a commercial promise: kerosene of uniform quality, in a market where lamps exploded because of bad product. The strategy was something else: control refining, negotiate favourable railway freight rates, buy competitors or persuade them to sell.

Within a few years Standard controlled the overwhelming majority of oil refining in the United States. In 1882 the group's companies were gathered into a trust — a word that would enter the vocabulary of competition for ever.

## The journalist and the court

In 1904 the journalist Ida Tarbell published The History of the Standard Oil Company, a meticulous investigation of the group's methods. The book helped to turn public opinion. On 15 May 1911, the United States Supreme Court ordered Standard Oil dissolved into 34 independent companies.

The paradox is well known: the pieces were worth more than the whole. Some of the largest energy companies of the twentieth century descend from Standard's heirs, and Rockefeller, still a shareholder, grew richer after the break-up.

## The fortune that became a foundation

The second half of Rockefeller's life was devoted to giving money away with the same method with which he had made it. He funded the founding of the University of Chicago and in 1913 created the Rockefeller Foundation, which supported medical research and public-health campaigns on several continents. The man who refined oil ended by refining modern philanthropy as well.`,
  },
};
