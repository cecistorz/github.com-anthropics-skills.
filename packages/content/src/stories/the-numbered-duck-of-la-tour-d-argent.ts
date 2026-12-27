import { EDITORS, LAUNCH_DATE, plate, referenced, type Story } from "./shared.js";

export const story: Story = {
  slug: "the-numbered-duck-of-la-tour-d-argent",
  section: "gastronomy",
  template: "feature",
  access: "open",
  title: { pt: "O pato numerado da Tour d’Argent", en: "The numbered duck of La Tour d’Argent" },
  dek: {
    pt: "Diante de Notre-Dame, um restaurante parisiense conta seus patos há mais de um século. Cada cliente recebe um número — e entra numa lista que inclui reis e presidentes.",
    en: "Facing Notre-Dame, a Paris restaurant has been counting its ducks for more than a century. Every diner receives a number — and joins a list that includes kings and presidents.",
  },
  byline: EDITORS, publishedAt: LAUNCH_DATE, updatedAt: LAUNCH_DATE,
  plate: plate("vine", "bordeaux", "uma mesa posta.", "a laid table."),
  tags: ["gastronomy", "paris", "restaurants", "tradition"],
  revisions: referenced,
  body: {
    pt: `Poucos restaurantes do mundo têm uma vista como a da Tour d’Argent. Do alto do prédio no Quai de la Tournelle, à beira do Sena, a sala de jantar se abre para a ilha de la Cité e para a silhueta de Notre-Dame. Mas o que fez a fama da casa não foi a paisagem. Foi um pato — e um número.

## Uma lenda de quatro séculos

A casa reivindica uma história que remontaria a 1582, quando uma estalagem teria funcionado no local. Os historiadores tratam essa data como tradição mais do que como documento. O restaurante, porém, abraça a lenda com a elegância de quem sabe que, em gastronomia, a memória também é ingrediente.

## O pato prensado

O prato que define a Tour d’Argent é o caneton, o pato servido com um molho preparado à vista do cliente numa prensa de prata, que extrai os sucos da carcaça. A partir de 1890, sob o comando de Frédéric Delair, a casa passou a numerar cada pato servido segundo essa receita, entregando ao cliente um cartão com o número.

A numeração transformou um prato em registro histórico. A lista acumulou centenas de milhares de patos ao longo do século XX, e entre os comensais estiveram membros de famílias reais, chefes de Estado e estrelas do cinema. Ter um número da Tour d’Argent tornou-se, para muitos, uma pequena forma de entrar na história de Paris.

## A família Terrail

Ao longo do século XX, a família Terrail conduziu a casa e cultivou outra de suas lendas: uma adega imensa, abrigada no subsolo, com centenas de milhares de garrafas. Claude Terrail, que dirigiu o restaurante por décadas, tornou-se ele próprio uma figura da vida social parisiense.

## O ritual

O que se paga na Tour d’Argent não é apenas comida. É o ritual: o carrinho, a prensa, o maître que fatia a carne, o cartão com o número. Numa época em que restaurantes nascem e somem em poucas temporadas, a casa do Quai de la Tournelle continua a contar, um a um, os seus patos.`,
    en: `Few restaurants in the world have a view like that of La Tour d’Argent. From the top of the building on the Quai de la Tournelle, on the bank of the Seine, the dining room opens onto the Île de la Cité and the silhouette of Notre-Dame. But what made the house famous was not the scenery. It was a duck — and a number.

## A legend of four centuries

The house claims a history that would go back to 1582, when an inn is said to have stood on the site. Historians treat that date as tradition rather than document. The restaurant, however, embraces the legend with the elegance of one who knows that, in gastronomy, memory is also an ingredient.

## The pressed duck

The dish that defines La Tour d’Argent is the caneton, duck served with a sauce prepared in front of the diner in a silver press that extracts the juices of the carcass. From 1890, under Frédéric Delair, the house began to number every duck served to this recipe, handing the diner a card bearing the number.

The numbering turned a dish into a historical record. The list grew to hundreds of thousands of ducks over the twentieth century, and among the diners were members of royal families, heads of state and film stars. To hold a number from La Tour d’Argent became, for many, a small way of entering the history of Paris.

## The Terrail family

Through the twentieth century the Terrail family ran the house and cultivated another of its legends: an immense cellar, sheltered underground, with hundreds of thousands of bottles. Claude Terrail, who directed the restaurant for decades, became a figure of Parisian society in his own right.

## The ritual

What one pays for at La Tour d’Argent is not only food. It is the ritual: the trolley, the press, the maître d'hôtel carving the meat, the card with the number. In an age when restaurants appear and vanish within a few seasons, the house on the Quai de la Tournelle goes on counting its ducks, one by one.`,
  },
};
