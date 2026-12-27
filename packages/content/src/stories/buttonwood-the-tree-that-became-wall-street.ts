import { EDITORS, LAUNCH_DATE, plate, referenced, type Story } from "./shared.js";

export const story: Story = {
  slug: "buttonwood-the-tree-that-became-wall-street",
  section: "markets-finance",
  template: "feature",
  access: "open",
  title: { pt: "Buttonwood: a árvore que virou Wall Street", en: "Buttonwood: the tree that became Wall Street" },
  dek: {
    pt: "Em 1792, vinte e quatro corretores assinaram um acordo de duas frases à sombra de uma árvore em Manhattan. Dali nasceu a bolsa mais poderosa do mundo.",
    en: "In 1792, twenty-four brokers signed a two-sentence agreement in the shade of a tree in Manhattan. From it grew the most powerful stock exchange in the world.",
  },
  byline: EDITORS, publishedAt: LAUNCH_DATE, updatedAt: LAUNCH_DATE,
  plate: plate("colonnade", "ivory", "uma fachada de colunas.", "a columned facade."),
  tags: ["markets", "stock-exchange", "new-york", "history"],
  revisions: referenced,
  body: {
    pt: `A maior praça financeira do planeta começou sem prédio, sem pregão e sem telefone. Começou com uma árvore. Na primavera de 1792, um grupo de corretores que negociava títulos nas ruas de Manhattan decidiu pôr ordem num mercado que crescia depressa demais — e escolheu, para isso, a sombra de um plátano diante do número 68 da Wall Street.

## Duas frases, vinte e quatro assinaturas

Em 17 de maio de 1792, vinte e quatro homens assinaram o que a história chamaria de Acordo de Buttonwood, o nome americano daquela árvore. O texto era curto: comprometiam-se a negociar entre si e a cobrar uma comissão mínima de um quarto por cento. Era pouco, e era tudo. Pela primeira vez, um círculo fechado de corretores aceitava regras comuns, preferência mútua e um preço de entrada.

O mercado que eles organizavam era jovem como o país. Os títulos da dívida emitidos para pagar a Guerra de Independência, as ações dos primeiros bancos — eram esses os papéis que mudavam de mãos, entre cafés e calçadas, numa cidade que ainda cabia no sul da ilha.

## Do café ao templo

Em 1817, os sucessores dos signatários adotaram uma constituição e passaram a se reunir sob um teto, como New York Stock & Exchange Board. O nome New York Stock Exchange veio em 1863. Em 1903, a bolsa inaugurou a sede da Broad Street, projetada por George B. Post: uma fachada de templo romano, com colunas coríntias, desenhada para dizer, em pedra, que dinheiro também é instituição.

O templo assistiu a tudo. Viu a quebra de outubro de 1929, que abriu a Grande Depressão. Viu a Segunda-Feira Negra de 19 de outubro de 1987, quando o índice Dow Jones perdeu 22,6% num único pregão — ainda hoje a maior queda percentual de sua história em um dia.

## O que ficou da árvore

O plátano não existe mais, e a negociação há muito deixou o grito do pregão pelo silêncio dos servidores. Mas a lógica de 1792 permanece no centro de qualquer bolsa: um lugar onde estranhos confiam uns nos outros porque aceitaram as mesmas regras. É essa confiança, mais do que qualquer ação, o ativo mais valioso de Wall Street.`,
    en: `The largest financial centre on earth began with no building, no trading floor and no telephone. It began with a tree. In the spring of 1792, a group of brokers who traded securities in the streets of Manhattan decided to bring order to a market that was growing too fast — and chose, for the purpose, the shade of a sycamore outside 68 Wall Street.

## Two sentences, twenty-four signatures

On 17 May 1792, twenty-four men signed what history would call the Buttonwood Agreement, after the American name for that tree. The text was short: they undertook to deal with one another and to charge a minimum commission of one quarter of one per cent. It was little, and it was everything. For the first time, a closed circle of brokers accepted common rules, mutual preference and a price of admission.

The market they organised was as young as the country. Bonds issued to pay for the War of Independence, the shares of the first banks — these were the papers that changed hands, between coffee houses and pavements, in a city that still fitted at the southern tip of the island.

## From the coffee house to the temple

In 1817, the signatories' successors adopted a constitution and began to meet under a roof, as the New York Stock & Exchange Board. The name New York Stock Exchange came in 1863. In 1903 the exchange opened its Broad Street building, designed by George B. Post: the facade of a Roman temple, with Corinthian columns, drawn to say in stone that money is also an institution.

The temple witnessed everything. It saw the crash of October 1929, which opened the Great Depression. It saw Black Monday, 19 October 1987, when the Dow Jones index lost 22.6% in a single session — still the largest one-day percentage fall in its history.

## What remains of the tree

The sycamore is long gone, and trading has long since traded the shouting of the floor for the silence of servers. But the logic of 1792 remains at the heart of every exchange: a place where strangers trust one another because they have accepted the same rules. That trust, more than any share, is Wall Street's most valuable asset.`,
  },
};
