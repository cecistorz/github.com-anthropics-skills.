import { EDITORS, LAUNCH_DATE, referenced, type Story } from "./shared.js";

export const story: Story = {
  slug: "the-rothschilds-and-the-five-arrows",
  section: "wealth-legacy",
  template: "feature",
  access: "open",
  title: { pt: "Os Rothschild e as cinco flechas", en: "The Rothschilds and the five arrows" },
  dek: {
    pt: "Um comerciante do gueto de Frankfurt espalhou cinco filhos pela Europa e criou a primeira rede bancária internacional. E a lenda de Waterloo que os arquivos desmentem.",
    en: "A dealer from the Frankfurt ghetto scattered five sons across Europe and created the first international banking network. And the Waterloo legend the archives refute.",
  },
  byline: EDITORS, publishedAt: LAUNCH_DATE, updatedAt: LAUNCH_DATE,
  plate: { motif: "vine", tone: "bordeaux", caption: { pt: "vinhas de Pauillac.", en: "the vines of Pauillac." } },
  tags: ["family business","banking","succession","wine"],
  revisions: referenced,
  body: {
    pt: `No brasão da família Rothschild, uma mão segura cinco flechas. Cada uma representa um dos cinco filhos que um comerciante de moedas do gueto de Frankfurt espalhou pelas capitais da Europa no início do século XIX. Juntos, eles construíram a primeira rede bancária verdadeiramente internacional, financiaram governos, guerras e ferrovias, e tornaram o seu sobrenome sinônimo de riqueza. Mais de dois séculos depois, a família ainda controla bancos, vinhos e casas históricas. A sua história também mostra como as grandes fortunas atraem lendas, e como algumas lendas sobrevivem aos fatos.

## O gueto de Frankfurt

Mayer Amschel Rothschild nasceu em 1744 na Judengasse, a rua estreita e superlotada onde os judeus de Frankfurt eram obrigados a viver. Começou a vida comerciando moedas antigas e medalhas, e conquistou como cliente um dos príncipes mais ricos da Alemanha, o landgrave de Hesse-Kassel. Aos poucos, passou de fornecedor de raridades a agente financeiro da corte.

A sua grande ideia foi familiar. Mayer teve cinco filhos homens e mandou quatro deles abrir casas em outras cidades: Nathan em Londres, James em Paris, Salomon em Viena e Carl em Nápoles, enquanto o mais velho, Amschel, ficava em Frankfurt. Os irmãos trocavam cartas constantemente, algumas escritas em alemão com caracteres hebraicos, e moviam dinheiro e informação mais depressa do que os próprios governos.

## Waterloo: o fato e o mito

Durante as guerras napoleônicas, Nathan, em Londres, tornou-se peça central do esforço britânico. Organizou o envio de ouro e moedas para pagar as tropas do duque de Wellington no continente, uma operação logística extraordinária, feita através da rede de irmãos.

É dessa época a lenda mais famosa sobre a família: a de que Nathan teria sabido da vitória em Waterloo antes de todos e lucrado uma fortuna na bolsa de Londres, enganando os outros investidores. A história, porém, nasceu décadas depois, num panfleto hostil publicado na França em 1846, e foi repetida durante gerações com tons antissemitas. Os historiadores que estudaram os arquivos do banco concluíram o contrário: o fim súbito da guerra pegou os Rothschild com posições pensadas para um conflito longo, e eles provavelmente perderam dinheiro naquele momento.

> As grandes fortunas atraem lendas. As mais duradouras raramente são as verdadeiras.

## As cinco flechas

Nos anos seguintes, os irmãos foram feitos barões pelo imperador da Áustria, e as cinco flechas passaram ao brasão. O banco financiou governos de toda a Europa, a construção de ferrovias na França e na Áustria e emprestou dinheiro em momentos decisivos. Em 1875, foi Lionel de Rothschild, filho de Nathan, quem emprestou ao governo britânico os 4 milhões de libras para comprar as ações do canal de Suez, numa operação fechada em poucos dias. Lionel foi também o primeiro judeu a ocupar uma cadeira no Parlamento britânico.

A família manteve-se unida por regras rigorosas: casamentos frequentes entre primos, sociedade restrita aos homens da família e decisões tomadas em conjunto.

## Vinhos e palácios

O dinheiro dos Rothschild deixou marcas visíveis no luxo europeu. Em 1853, Nathaniel, de um ramo inglês, comprou uma propriedade em Pauillac, em Bordeaux, que se tornaria o Château Mouton Rothschild. Em 1868, o barão James, de Paris, comprou o vizinho Château Lafite. No século XX, o barão Philippe de Rothschild passou a encomendar a grandes artistas os rótulos de cada safra do Mouton, uma tradição que reuniu nomes como Picasso, Chagall e Warhol. Em 1973, o Mouton tornou-se o único vinho elevado à categoria máxima na célebre classificação de Bordeaux de 1855.

Na Inglaterra, Ferdinand de Rothschild construiu Waddesdon Manor, um castelo em estilo renascentista francês no interior inglês, para guardar a sua coleção de arte e receber a sociedade. A casa foi doada ao patrimônio nacional britânico no século XX e hoje está aberta ao público, com a coleção praticamente intacta.

## Duzentos anos depois

O império dos Rothschild perdeu parte do seu poder no século XX. Guerras, nacionalizações e a perseguição nazista, que confiscou os bens do ramo austríaco, reduziram a família. Mas ela sobreviveu. Os ramos inglês e francês uniram os seus bancos de investimento, e em 2023 a família retirou da bolsa a sua principal instituição financeira, voltando ao controle privado que caracterizou o negócio desde a origem.

A lição das cinco flechas continua a ser repetida em escritórios de família do mundo inteiro: uma flecha sozinha se quebra com facilidade; cinco, juntas, não. A fortuna dura enquanto dura a união.`,
    en: `On the Rothschild coat of arms a hand grasps five arrows. Each stands for one of the five sons whom a coin dealer from the Frankfurt ghetto scattered across the capitals of Europe at the start of the nineteenth century. Together they built the first truly international banking network, financed governments, wars and railways, and made their surname a synonym for wealth. More than two centuries later the family still controls banks, wines and historic houses. Its story also shows how great fortunes attract legends, and how some legends outlive the facts.

## The Frankfurt ghetto

Mayer Amschel Rothschild was born in 1744 in the Judengasse, the narrow, overcrowded street where the Jews of Frankfurt were obliged to live. He began trading in old coins and medals, and won as a client one of the richest princes in Germany, the Landgrave of Hesse-Kassel. Little by little he went from supplier of rarities to financial agent of the court.

His great idea was a family one. Mayer had five sons and sent four of them to open houses in other cities: Nathan in London, James in Paris, Salomon in Vienna and Carl in Naples, while the eldest, Amschel, stayed in Frankfurt. The brothers wrote to one another constantly, some letters in German written in Hebrew characters, and moved money and information faster than governments themselves.

## Waterloo: fact and myth

During the Napoleonic wars Nathan, in London, became a central figure in the British war effort. He organised the shipment of gold and coin to pay the Duke of Wellington's troops on the Continent, an extraordinary logistical operation carried out through the brothers' network.

From this period comes the most famous legend about the family: that Nathan learned of the victory at Waterloo before anyone else and made a fortune on the London exchange by deceiving other investors. The story, however, was born decades later, in a hostile pamphlet published in France in 1846, and was repeated for generations with antisemitic overtones. Historians who have studied the bank's archives concluded the opposite: the sudden end of the war caught the Rothschilds with positions designed for a long conflict, and they probably lost money at that moment.

> Great fortunes attract legends. The most enduring are rarely the true ones.

## The five arrows

In the following years the brothers were made barons by the Emperor of Austria, and the five arrows entered the coat of arms. The bank financed governments across Europe and the building of railways in France and Austria, and lent money at decisive moments. In 1875 it was Lionel de Rothschild, Nathan's son, who lent the British government the 4 million pounds to buy the Suez Canal shares, in a deal closed within days. Lionel was also the first Jew to take a seat in the British Parliament.

The family held together through strict rules: frequent marriages between cousins, partnership restricted to the men of the family and decisions taken jointly.

## Wines and palaces

Rothschild money left visible marks on European luxury. In 1853 Nathaniel, of an English branch, bought an estate at Pauillac in Bordeaux that would become Château Mouton Rothschild. In 1868 Baron James, of Paris, bought neighbouring Château Lafite. In the twentieth century Baron Philippe de Rothschild began commissioning great artists to design the label of each Mouton vintage, a tradition that has brought together names such as Picasso, Chagall and Warhol. In 1973 Mouton became the only wine ever promoted to the top rank of the famous Bordeaux classification of 1855.

In England, Ferdinand de Rothschild built Waddesdon Manor, a château in the French Renaissance style in the English countryside, to house his art collection and entertain society. The house was given to the British nation in the twentieth century and is now open to the public, with its collection almost intact.

## Two hundred years on

The Rothschild empire lost part of its power in the twentieth century. Wars, nationalisations and Nazi persecution, which confiscated the assets of the Austrian branch, diminished the family. But it survived. The English and French branches merged their investment banks, and in 2023 the family took its main financial institution off the stock market, returning to the private control that had characterised the business from the start.

The lesson of the five arrows is still repeated in family offices around the world: one arrow alone breaks easily; five together do not. A fortune lasts as long as the union lasts.`,
  },
};
