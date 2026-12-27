import { EDITORS, LAUNCH_DATE, referenced, type Story } from "./shared.js";

export const story: Story = {
  slug: "ritz-and-escoffier-the-men-who-invented-the-grand-hotel",
  section: "travel",
  template: "feature",
  access: "open",
  title: { pt: "Ritz e Escoffier, os homens que inventaram o grande hotel", en: "Ritz and Escoffier, the men who invented the grand hotel" },
  dek: {
    pt: "Um hoteleiro suíço e um cozinheiro provençal transformaram o Savoy de Londres no endereço mais elegante da cidade. A parceria terminou em escândalo e deu nome ao luxo.",
    en: "A Swiss hotelier and a Provençal cook made London's Savoy the most elegant address in the city. The partnership ended in scandal and gave luxury its name.",
  },
  byline: EDITORS, publishedAt: LAUNCH_DATE, updatedAt: LAUNCH_DATE,
  plate: { motif: "arches", tone: "ivory", caption: { pt: "as arcadas de um grande hotel.", en: "the arcades of a grand hotel." } },
  tags: ["hotels","london","paris","gastronomy","history"],
  revisions: referenced,
  body: {
    pt: `Quando dizemos que algo é ritzy, ou que um jantar foi digno de um grande chef, estamos repetindo, sem saber, os nomes de dois homens que trabalharam juntos num hotel de Londres no fim do século XIX. César Ritz, filho de camponeses suíços, e Auguste Escoffier, filho de um ferreiro da Provença, inventaram quase tudo o que hoje associamos à hotelaria de luxo: o serviço impecável, o restaurante como palco social, a cozinha organizada como um exército. A parceria começou em glória no Savoy e terminou em escândalo.

## O hotel do empresário de ópera

O Savoy abriu as portas em agosto de 1889, à beira do Tâmisa. O seu dono, Richard D'Oyly Carte, tinha feito fortuna produzindo as operetas de Gilbert e Sullivan no teatro vizinho, e queria um hotel à altura do público que lotava as suas plateias. O Savoy foi um dos primeiros hotéis do mundo com luz elétrica em todos os quartos, elevadores e um número de banheiros privativos que parecia extravagante para a época.

Faltava, porém, o essencial: quem soubesse receber os mais ricos. D'Oyly Carte foi buscar o melhor hoteleiro do continente.

## O hoteleiro e o cozinheiro

César Ritz começara como aprendiz de garçom e subira, de hotel em hotel, até dirigir estabelecimentos de luxo na Riviera e nas estações termais. Tinha uma memória prodigiosa para os gostos de cada cliente e uma obsessão pelo detalhe: a luz certa para valorizar o rosto das senhoras, as flores frescas, o silêncio dos corredores. Em Monte-Carlo, conhecera Auguste Escoffier, um cozinheiro de talento excepcional e ideias igualmente modernas.

Em 1890, os dois assumiram o Savoy: Ritz como gerente, Escoffier no comando da cozinha. Juntos, transformaram o hotel no endereço mais elegante de Londres.

> Um grande hotel não vende quartos. Vende a sensação de ser esperado.

## A revolução da mesa

Escoffier reorganizou a cozinha segundo um sistema de brigadas, com cada cozinheiro responsável por uma etapa, como numa linha de montagem disciplinada. O método acelerou o serviço e tornou possível servir pratos refinados a centenas de clientes por noite. Até hoje, as grandes cozinhas do mundo funcionam assim.

Ritz, por sua vez, mudou os costumes sociais. Incentivou que as senhoras da alta sociedade jantassem em público, o que antes era malvisto, criou um ambiente de música e luz suave e tornou o traje de gala obrigatório no restaurante. Jantar no Savoy passou a ser um evento. Foi nesse período que Escoffier criou, segundo a tradição, a sobremesa de pêssegos com sorvete batizada em homenagem à cantora australiana Nellie Melba, hóspede do hotel.

## A demissão

Em 1898, a história terminou de forma abrupta. A direção do Savoy demitiu Ritz, Escoffier e outros membros da equipe. Durante décadas, o episódio foi contado de forma vaga. Documentos do arquivo do hotel, estudados muito depois, indicam que uma investigação interna havia encontrado irregularidades graves, incluindo o desaparecimento de vinhos e destilados e presentes recebidos de fornecedores.

O escândalo não manchou a reputação pública dos dois. Pelo contrário: eles já tinham clientes suficientes para começar por conta própria.

## O nome que virou adjetivo

Naquele mesmo ano, em junho de 1898, Ritz inaugurou o seu hotel na Place Vendôme, em Paris, com Escoffier na cozinha. No ano seguinte, os dois abriram o Carlton, no centro de Londres, para disputar a mesma clientela do antigo empregador. Em 1906, veio o Ritz de Londres, em Piccadilly. O nome do hoteleiro suíço tornou-se sinônimo de elegância, entrou nos dicionários e numa canção americana famosa sobre se vestir para impressionar.

Ritz sofreu um colapso nervoso no início do século XX e passou os últimos anos afastado do trabalho. A sua mulher, Marie-Louise, assumiu a direção dos negócios. Ele morreu em 1918. Escoffier publicou em 1903 o seu Guia Culinário, que ainda hoje é estudado nas escolas de cozinha, e recebeu a Legião de Honra. Segundo uma anedota célebre, o imperador alemão chamou-o de imperador dos cozinheiros. Morreu em 1935.

## O que ficou

A lição dos dois continua atual. O luxo hoteleiro não está no tamanho do quarto, mas na atenção: no nome do hóspede lembrado na recepção, no prato preferido servido sem pedido, na luz que favorece quem janta. Ritz e Escoffier entenderam, antes de todos, que um hotel é um teatro, e que os ricos pagam, acima de tudo, para se sentirem protagonistas.`,
    en: `When we call something ritzy, or say a dinner was worthy of a great chef, we are repeating, without knowing it, the names of two men who worked together in a London hotel at the end of the nineteenth century. César Ritz, the son of Swiss peasants, and Auguste Escoffier, the son of a Provençal blacksmith, invented almost everything we now associate with luxury hospitality: impeccable service, the restaurant as a social stage, the kitchen organised like an army. The partnership began in glory at the Savoy and ended in scandal.

## The opera impresario's hotel

The Savoy opened its doors in August 1889, on the bank of the Thames. Its owner, Richard D'Oyly Carte, had made a fortune producing the operettas of Gilbert and Sullivan at the theatre next door, and wanted a hotel worthy of the public that filled his stalls. The Savoy was one of the first hotels in the world with electric light in every room, lifts and a number of private bathrooms that seemed extravagant for the time.

What it lacked, however, was the essential: someone who knew how to receive the very rich. D'Oyly Carte went to find the best hotelier on the Continent.

## The hotelier and the cook

César Ritz had started as an apprentice waiter and risen, from hotel to hotel, to run luxury establishments on the Riviera and in the spa towns. He had a prodigious memory for each client's tastes and an obsession with detail: the right light to flatter the ladies' faces, fresh flowers, silent corridors. In Monte Carlo he had met Auguste Escoffier, a cook of exceptional talent and equally modern ideas.

In 1890 the two took over the Savoy: Ritz as manager, Escoffier in charge of the kitchen. Together they made the hotel the most elegant address in London.

> A great hotel does not sell rooms. It sells the feeling of being expected.

## The revolution at table

Escoffier reorganised the kitchen according to a brigade system, with each cook responsible for one stage, like a disciplined assembly line. The method sped up service and made it possible to serve refined dishes to hundreds of guests a night. To this day the world's great kitchens work this way.

Ritz, for his part, changed social customs. He encouraged society ladies to dine in public, which had been frowned upon, created an atmosphere of music and soft light and made evening dress compulsory in the restaurant. Dining at the Savoy became an event. It was in this period that Escoffier created, by tradition, the dessert of peaches and ice cream named in honour of the Australian singer Nellie Melba, a guest at the hotel.

## The dismissal

In 1898 the story ended abruptly. The Savoy's management dismissed Ritz, Escoffier and other members of the staff. For decades the episode was told vaguely. Documents from the hotel's archive, studied much later, indicate that an internal investigation had found serious irregularities, including missing wines and spirits and gifts received from suppliers.

The scandal did not stain the pair's public reputation. On the contrary: they already had enough clients to start on their own.

## The name that became an adjective

That same year, in June 1898, Ritz opened his hotel on the Place Vendôme in Paris, with Escoffier in the kitchen. The following year the two opened the Carlton, in central London, to compete for the same clientele as their former employer. In 1906 came the Ritz in London, on Piccadilly. The Swiss hotelier's name became a synonym for elegance, entered the dictionaries and a famous American song about dressing up to impress.

Ritz suffered a nervous collapse early in the twentieth century and spent his last years away from work. His wife, Marie-Louise, took over the running of the business. He died in 1918. Escoffier published his Guide Culinaire in 1903, still studied in cookery schools today, and received the Legion of Honour. According to a famous anecdote, the German emperor called him the emperor of cooks. He died in 1935.

## What remains

The pair's lesson is still current. Hotel luxury lies not in the size of the room but in attention: the guest's name remembered at reception, the favourite dish served without asking, the light that flatters those dining. Ritz and Escoffier understood, before anyone else, that a hotel is a theatre, and that the rich pay, above all, to feel like the leading players.`,
  },
};
