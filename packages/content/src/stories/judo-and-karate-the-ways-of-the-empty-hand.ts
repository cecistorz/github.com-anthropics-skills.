import { EDITORS, LAUNCH_DATE, plate, referenced, type Story } from "./shared.js";

export const story: Story = {
  slug: "judo-and-karate-the-ways-of-the-empty-hand",
  section: "combat-sports",
  template: "feature",
  access: "open",
  title: { pt: "Judô e caratê: os caminhos do Japão", en: "Judo and karate: the ways of Japan" },
  dek: {
    pt: "Um professor de Tóquio transformou técnicas de samurai num método de educação. Um mestre de Okinawa levou a arte da mão vazia ao mundo. Ambos chegaram aos Jogos Olímpicos.",
    en: "A Tokyo teacher turned samurai techniques into a method of education. A master from Okinawa took the art of the empty hand to the world. Both reached the Olympic Games.",
  },
  byline: EDITORS, publishedAt: LAUNCH_DATE, updatedAt: LAUNCH_DATE,
  plate: plate("star", "ivory", "uma faixa preta.", "a black belt."),
  tags: ["judo", "karate", "japan", "olympics"],
  revisions: referenced,
  body: {
    pt: `Na década de 1880, o Japão se modernizava às pressas, e as artes marciais dos samurais pareciam condenadas a virar relíquia. Um jovem professor chamado Jigoro Kano pensava diferente. Para ele, aquelas técnicas podiam formar o corpo e o caráter de cidadãos modernos — desde que fossem reorganizadas com método.

## O caminho suave

Em 1882, Kano fundou o Kodokan, em Tóquio, numa sala emprestada de um templo budista. Chamou seu sistema de judô, o caminho suave: em vez de opor força contra força, usar o desequilíbrio e a energia do adversário. Dois princípios resumiam sua filosofia: a máxima eficiência com o mínimo esforço, e a prosperidade mútua.

Kano também criou a hierarquia de graduações por faixas, entre elas a faixa preta, que outras artes marciais adotariam. O judô estreou nos Jogos Olímpicos em Tóquio, em 1964, no Nippon Budokan. Naquele ano, o holandês Anton Geesink venceu a categoria aberta, derrotando favoritos japoneses — prova de que o caminho suave já pertencia ao mundo.

## A mão vazia

O caratê nasceu em Okinawa, ilha do sul do arquipélago japonês, de uma longa tradição de luta local influenciada por artes chinesas. Em 1922, o mestre Gichin Funakoshi fez uma demonstração em Tóquio e passou a ensinar no Japão continental; seu estilo daria origem ao Shotokan. O nome passou a ser escrito com os caracteres que significam mão vazia.

O caratê esperou muito mais que o judô por seu lugar olímpico. Estreou nos Jogos de Tóquio 2020, realizados em 2021, e não voltou ao programa seguinte.

## O dojo como escola

Para muitas famílias, mais do que esportes de combate, judô e caratê são escolas de disciplina: a reverência ao entrar no tatame, o respeito ao mestre, a paciência de anos até a faixa preta. Uma educação que nasceu para formar samurais e hoje forma executivos, atletas e crianças em todo o mundo.`,
    en: `In the 1880s Japan was modernising in haste, and the martial arts of the samurai seemed condemned to become relics. A young teacher named Jigoro Kano thought otherwise. To him, those techniques could shape the body and character of modern citizens — provided they were reorganised with method.

## The gentle way

In 1882 Kano founded the Kodokan in Tokyo, in a room borrowed from a Buddhist temple. He called his system judo, the gentle way: instead of opposing strength with strength, use the opponent's imbalance and energy. Two principles summed up his philosophy: maximum efficiency with minimum effort, and mutual welfare.

Kano also created the hierarchy of grades by belts, among them the black belt, which other martial arts would adopt. Judo made its Olympic debut in Tokyo in 1964, at the Nippon Budokan. That year the Dutchman Anton Geesink won the open category, defeating Japanese favourites — proof that the gentle way already belonged to the world.

## The empty hand

Karate was born in Okinawa, an island in the south of the Japanese archipelago, from a long tradition of local fighting influenced by Chinese arts. In 1922 the master Gichin Funakoshi gave a demonstration in Tokyo and began to teach on the Japanese mainland; his style would give rise to Shotokan. The name came to be written with the characters meaning empty hand.

Karate waited far longer than judo for its Olympic place. It made its debut at the Tokyo 2020 Games, held in 2021, and did not return to the following programme.

## The dojo as a school

For many families, more than combat sports, judo and karate are schools of discipline: the bow on stepping onto the mat, respect for the master, the patience of years before the black belt. An education born to form samurai that today forms executives, athletes and children around the world.`,
  },
};
