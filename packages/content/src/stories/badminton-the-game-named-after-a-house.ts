import { EDITORS, LAUNCH_DATE, plate, referenced, type Story } from "./shared.js";

export const story: Story = {
  slug: "badminton-the-game-named-after-a-house",
  section: "sport-season",
  template: "feature",
  access: "open",
  title: { pt: "Badminton, o jogo que tem nome de mansão", en: "Badminton, the game named after a house" },
  dek: {
    pt: "Num salão de uma propriedade inglesa, um passatempo de criança virou esporte. Hoje, a peteca é o objeto mais rápido de qualquer esporte de raquete.",
    en: "In the hall of an English country house, a children's pastime became a sport. Today the shuttlecock is the fastest object in any racket sport.",
  },
  byline: EDITORS, publishedAt: LAUNCH_DATE, updatedAt: LAUNCH_DATE,
  plate: plate("drape", "ivory", "plumas em movimento.", "feathers in motion."),
  tags: ["badminton", "sport", "england", "olympics"],
  revisions: referenced,
  body: {
    pt: `Poucos esportes devem o nome a uma casa. O badminton deve. Badminton House é a propriedade dos duques de Beaufort em Gloucestershire, na Inglaterra, e foi ali, segundo a tradição, que um passatempo antigo ganhou a forma de jogo com rede e regras, na década de 1870.

## Da peteca à rede

O jogo de bater uma peteca com raquetes para mantê-la no ar é muito mais antigo, praticado de formas diversas na Europa e na Ásia. Oficiais britânicos conheceram na Índia uma variante com rede, e a novidade encontrou nos salões das casas de campo inglesas o lugar ideal: um esporte de interior, possível em dias de chuva, jogado por convidados em trajes de festa.

Em 1893 foi fundada na Inglaterra a Badminton Association, que unificou as regras. Em 1899, Londres recebeu o primeiro All England Open Badminton Championships, o torneio mais antigo do esporte e, por décadas, o seu campeonato mundial informal.

## A Ásia toma a quadra

No século XX, o centro de gravidade do badminton deslocou-se para a Ásia. Indonésia, Malásia, China, Dinamarca e, mais tarde, Japão e Coreia passaram a dominar os torneios. O esporte entrou no programa olímpico oficial em Barcelona, em 1992.

## Dezesseis penas

A peteca oficial de competição é feita com dezesseis penas de ganso presas a uma base de cortiça. Num smash, ela pode ultrapassar com facilidade os 400 quilômetros por hora, o que faz do badminton o esporte de raquete com o objeto mais rápido em jogo — e desmente a imagem de passatempo de jardim.

## Do salão ao estádio

O badminton nunca perdeu inteiramente o charme de suas origens: um jogo inventado entre lareiras e tapeçarias que hoje lota ginásios inteiros na Ásia. Poucos esportes percorreram uma distância tão grande sem mudar de nome.`,
    en: `Few sports owe their name to a house. Badminton does. Badminton House is the seat of the Dukes of Beaufort in Gloucestershire, England, and it was there, according to tradition, that an old pastime took the form of a game with a net and rules in the 1870s.

## From shuttlecock to net

The game of striking a shuttlecock with rackets to keep it in the air is far older, played in various forms in Europe and Asia. British officers encountered a version with a net in India, and the novelty found its ideal setting in the halls of English country houses: an indoor sport, possible on rainy days, played by guests in evening dress.

In 1893 the Badminton Association was founded in England, unifying the rules. In 1899 London hosted the first All England Open Badminton Championships, the oldest tournament in the sport and, for decades, its informal world championship.

## Asia takes the court

In the twentieth century badminton's centre of gravity shifted to Asia. Indonesia, Malaysia, China, Denmark and, later, Japan and Korea came to dominate the tournaments. The sport joined the official Olympic programme in Barcelona in 1992.

## Sixteen feathers

The official competition shuttlecock is made of sixteen goose feathers set into a cork base. In a smash it can easily exceed 400 kilometres an hour, which makes badminton the racket sport with the fastest object in play — and gives the lie to its image as a garden pastime.

## From the hall to the arena

Badminton has never entirely lost the charm of its origins: a game invented among fireplaces and tapestries that today fills entire arenas in Asia. Few sports have travelled so far without changing their name.`,
  },
};
