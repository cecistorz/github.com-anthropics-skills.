import { EDITORS, LAUNCH_DATE, referenced, type Story } from "./shared.js";

export const story: Story = {
  slug: "the-hope-diamond",
  section: "high-jewellery",
  template: "feature",
  access: "open",
  title: { pt: "O diamante Hope", en: "The Hope diamond" },
  dek: {
    pt: "Um mercador, três reis, ladrões revolucionários, banqueiros e uma herdeira: a pedra azul mais famosa do mundo chegou ao museu pelo correio.",
    en: "A merchant, three kings, revolutionary thieves, bankers and an heiress: the world's most famous blue stone reached its museum by post.",
  },
  byline: EDITORS, publishedAt: LAUNCH_DATE, updatedAt: LAUNCH_DATE,
  plate: { motif: "facet", tone: "midnight", caption: { pt: "as facetas de uma pedra azul.", en: "the facets of a blue stone." } },
  tags: ["diamonds","jewellery","france","museums"],
  revisions: referenced,
  body: {
    pt: `Numa vitrine do Museu Nacional de História Natural, em Washington, uma pedra azul de 45,52 quilates gira lentamente diante de milhões de visitantes por ano. Poucos objetos no mundo reúnem tanta história: passou pelas mãos de um mercador viajante, de três reis da França, de ladrões revolucionários, de banqueiros londrinos e de uma herdeira americana. Chegou ao museu pelo correio. O diamante Hope é a prova de que uma joia pode ser, ao mesmo tempo, um tesouro geológico e um romance.

## O azul de Luís XIV

A história começa na Índia, no século XVII. O mercador francês Jean-Baptiste Tavernier, que fez seis viagens ao Oriente comprando pedras preciosas, voltou com um grande diamante azul bruto, de mais de cem quilates, provavelmente vindo das minas de Golconda. Em 1668, vendeu-o a Luís XIV, junto com dezenas de outros diamantes.

O rei mandou lapidá-lo pelo joalheiro da corte. O resultado, uma pedra de cerca de 69 quilates de brilho intenso, ficou conhecido como o Azul da Coroa, ou Azul Francês. Mais tarde, Luís XV mandou montá-lo numa insígnia da Ordem do Tosão de Ouro, a joia mais espetacular do tesouro real.

## O roubo de 1792

Em setembro de 1792, nos dias mais violentos da Revolução, ladrões invadiram o Garde-Meuble, o depósito onde estavam guardadas as joias da Coroa, e levaram quase tudo. Muitas peças foram recuperadas. O Azul Francês, não. Durante duas décadas, desapareceu.

Em 1812, um diamante azul de cerca de 45 quilates surgiu em Londres, nas mãos de um comerciante. A coincidência de cor e a diferença de tamanho levaram os especialistas a suspeitar de que se tratava da pedra roubada, relapidada para esconder a sua origem. A confirmação só veio no século XXI: em 2007, um molde de chumbo do Azul Francês foi encontrado nas coleções do Museu Nacional de História Natural de Paris, e modelos digitais mostraram que o diamante de Londres cabia exatamente dentro dele.

> Uma grande pedra não pertence a ninguém. Apenas passa de mão em mão, e cada mão deixa uma história.

## A família Hope

O diamante entrou na coleção de Henry Philip Hope, membro de uma família de banqueiros anglo-holandeses, e foi registrado no catálogo da sua coleção, publicado em 1839. É dele o nome que a pedra carrega até hoje. Passou por herdeiros até que, no início do século XX, um descendente endividado obteve autorização judicial para vendê-lo.

## A herdeira e a maldição

Em 1910, o joalheiro Pierre Cartier comprou a pedra e a ofereceu a Evalyn Walsh McLean, herdeira de uma fortuna da mineração de ouro e mulher do dono do jornal The Washington Post. Segundo os relatos da época, Cartier apresentou o diamante acompanhado de histórias sobre uma maldição que atingiria os seus donos, e Evalyn, que gostava de desafiar superstições, comprou-o em 1911.

A vida dela, depois, pareceu dar razão à lenda: perdeu um filho num acidente, o marido terminou os seus dias internado e o jornal da família foi vendido em leilão. Os historiadores lembram que a maldição foi, em grande parte, uma invenção de jornais e comerciantes, alimentada a cada tragédia. Mas a fama sombria tornou a pedra ainda mais célebre. Evalyn usava-a em festas, e conta-se que a deixava pendurada no pescoço do seu cachorro.

## Pelo correio

Depois da morte de Evalyn, em 1947, as suas joias foram compradas pelo joalheiro nova-iorquino Harry Winston, que exibiu o diamante pelo país durante anos. Em novembro de 1958, Winston doou-o à Smithsonian Institution. A pedra viajou de Nova York a Washington num pacote embrulhado em papel pardo, enviado por correio registrado e segurado. O envelope está hoje no arquivo do museu.

Os cientistas do museu estudaram o diamante como nenhuma outra joia. Descobriram que o azul vem de vestígios de boro na estrutura do carbono e que, sob luz ultravioleta, a pedra brilha num vermelho alaranjado por vários segundos, uma assinatura rara.

## Por que fascina

O diamante Hope nunca foi vendido desde 1958 e provavelmente nunca será. Não há preço para ele, e é exatamente isso que o torna o símbolo supremo da alta joalheria. Mostra que o valor de uma grande pedra não está só nos quilates, na cor e na pureza, mas na cadeia de mãos que a tocaram. Reis, ladrões e herdeiras passaram. O azul ficou.`,
    en: `In a case at the National Museum of Natural History in Washington, a blue stone of 45.52 carats turns slowly before millions of visitors a year. Few objects in the world gather so much history: it passed through the hands of a travelling merchant, three kings of France, revolutionary thieves, London bankers and an American heiress. It reached the museum by post. The Hope diamond is proof that a jewel can be at once a geological treasure and a novel.

## Louis XIV's blue

The story begins in India in the seventeenth century. The French merchant Jean-Baptiste Tavernier, who made six journeys to the East buying precious stones, returned with a large rough blue diamond of more than a hundred carats, probably from the mines of Golconda. In 1668 he sold it to Louis XIV, along with dozens of other diamonds.

The king had it cut by the court jeweller. The result, a stone of about 69 carats with an intense brilliance, became known as the Blue of the Crown, or French Blue. Later Louis XV had it set in an insignia of the Order of the Golden Fleece, the most spectacular jewel of the royal treasury.

## The theft of 1792

In September 1792, in the most violent days of the Revolution, thieves broke into the Garde-Meuble, the store where the Crown Jewels were kept, and took almost everything. Many pieces were recovered. The French Blue was not. For two decades it vanished.

In 1812 a blue diamond of about 45 carats surfaced in London, in the hands of a dealer. The match in colour and the difference in size led experts to suspect it was the stolen stone, recut to hide its origin. Confirmation came only in the twenty-first century: in 2007 a lead cast of the French Blue was found in the collections of the National Museum of Natural History in Paris, and digital models showed that the London diamond fitted exactly inside it.

> A great stone belongs to no one. It only passes from hand to hand, and every hand leaves a story.

## The Hope family

The diamond entered the collection of Henry Philip Hope, a member of an Anglo-Dutch banking family, and was recorded in the catalogue of his collection published in 1839. It is his name the stone still carries. It passed through heirs until, at the start of the twentieth century, an indebted descendant obtained court permission to sell it.

## The heiress and the curse

In 1910 the jeweller Pierre Cartier bought the stone and offered it to Evalyn Walsh McLean, heiress to a gold-mining fortune and wife of the owner of The Washington Post. According to accounts of the time, Cartier presented the diamond together with stories of a curse that struck its owners, and Evalyn, who liked to defy superstition, bought it in 1911.

Her life afterwards seemed to bear out the legend: she lost a son in an accident, her husband ended his days in an institution and the family newspaper was sold at auction. Historians point out that the curse was largely an invention of newspapers and dealers, fed by each new tragedy. But the dark reputation made the stone more famous still. Evalyn wore it to parties, and it is said she would hang it round her dog's neck.

## By post

After Evalyn's death in 1947 her jewels were bought by the New York jeweller Harry Winston, who exhibited the diamond around the country for years. In November 1958 Winston donated it to the Smithsonian Institution. The stone travelled from New York to Washington in a parcel wrapped in brown paper, sent by registered, insured mail. The wrapper is now in the museum's archive.

The museum's scientists have studied the diamond as no other jewel. They found that the blue comes from traces of boron in the carbon structure and that, under ultraviolet light, the stone glows a reddish orange for several seconds, a rare signature.

## Why it fascinates

The Hope diamond has not been sold since 1958 and probably never will be. It has no price, and that is exactly what makes it the supreme symbol of high jewellery. It shows that the value of a great stone lies not only in carats, colour and clarity but in the chain of hands that have touched it. Kings, thieves and heiresses passed. The blue remained.`,
  },
};
