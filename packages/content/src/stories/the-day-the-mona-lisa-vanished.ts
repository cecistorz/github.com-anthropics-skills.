import { EDITORS, LAUNCH_DATE, referenced, type Story } from "./shared.js";

export const story: Story = {
  slug: "the-day-the-mona-lisa-vanished",
  section: "culture-heritage",
  template: "feature",
  access: "open",
  title: { pt: "O dia em que a Mona Lisa desapareceu", en: "The day the Mona Lisa vanished" },
  dek: {
    pt: "Em 1911, um vidraceiro italiano saiu do Louvre com o retrato debaixo do avental. Dois anos de ausência fizeram dele o quadro mais famoso do mundo.",
    en: "In 1911 an Italian glazier walked out of the Louvre with the portrait under his smock. Two years of absence made it the most famous painting in the world.",
  },
  byline: EDITORS, publishedAt: LAUNCH_DATE, updatedAt: LAUNCH_DATE,
  plate: { motif: "arches", tone: "bordeaux", caption: { pt: "uma galeria de museu.", en: "a museum gallery." } },
  tags: ["art","museums","paris","history"],
  revisions: referenced,
  body: {
    pt: `Na terça-feira, 22 de agosto de 1911, um pintor chegou ao Louvre para trabalhar diante da Mona Lisa e encontrou, no lugar do quadro, quatro ganchos de ferro na parede. Os guardas acharam que a obra tinha sido levada para ser fotografada. Horas depois, a verdade se impôs: o retrato pintado por Leonardo da Vinci tinha sido roubado. O desaparecimento durou mais de dois anos e transformou uma obra-prima admirada por especialistas no quadro mais famoso do mundo.

## Um roubo sem alarme

O museu fechava às segundas-feiras para limpeza e manutenção. Foi nesse dia, 21 de agosto, que o ladrão agiu. Vincenzo Peruggia, um vidraceiro italiano que tinha trabalhado no próprio Louvre, instalando caixas de vidro para proteger as pinturas, conhecia os corredores e os hábitos dos funcionários. Vestido com o avental branco usado pelos trabalhadores do museu, tirou o quadro da parede, retirou a moldura numa escada de serviço e saiu com a pintura sobre madeira escondida debaixo da roupa.

Ninguém percebeu. Naquele tempo, o museu tinha poucos guardas para centenas de salas, e era comum que as obras fossem retiradas para fotografia ou restauro sem aviso.

## Paris em choque

Quando o roubo foi confirmado, o Louvre fechou por uma semana. A polícia revistou o prédio de cima a baixo e encontrou apenas a moldura e o vidro abandonados. Os jornais do mundo inteiro publicaram a notícia na primeira página, com a reprodução do retrato, e centenas de pessoas fizeram fila para ver o espaço vazio na parede quando o museu reabriu.

A investigação seguiu pistas improváveis. O poeta Guillaume Apollinaire chegou a ser preso por alguns dias, por ligações com um homem que tinha furtado pequenas estatuetas do museu anos antes, e o jovem pintor Pablo Picasso foi interrogado. Ambos foram liberados. Peruggia também foi ouvido pela polícia, como os demais trabalhadores que tinham passado pelo museu, mas não levantou suspeitas.

> Uma obra torna-se lenda menos pelo que mostra do que pelo que o mundo sente quando ela falta.

## Dois anos num baú

Durante mais de dois anos, a Mona Lisa ficou escondida no quarto alugado de Peruggia, em Paris, num baú com fundo falso. Em novembro de 1913, ele escreveu a um negociante de arte de Florença, Alfredo Geri, oferecendo o quadro. Em dezembro, viajou para a Itália com a pintura e encontrou-se com Geri e com o diretor da Galeria dos Uffizi, Giovanni Poggi, que examinou a obra e confirmou a sua autenticidade. Logo depois, a polícia prendeu Peruggia no hotel onde estava hospedado.

O ladrão disse ter agido por patriotismo: queria devolver à Itália uma obra que, acreditava, tinha sido levada por Napoleão. Na verdade, o quadro tinha chegado à França séculos antes, com o próprio Leonardo, convidado pelo rei Francisco I. Peruggia foi condenado a pouco mais de um ano de prisão, pena depois reduzida, e muitos italianos o trataram com simpatia.

## A volta para casa

Antes de devolver o quadro, a Itália exibiu-o em Florença, em Roma e em Milão, diante de multidões. Em janeiro de 1914, a Mona Lisa voltou ao Louvre, recebida como uma celebridade. Nunca mais seria apenas um quadro.

## O que o roubo criou

Antes de 1911, a Mona Lisa era muito admirada, mas não era a pintura mais conhecida do planeta. A sua fama de hoje deve muito àqueles dois anos de ausência, que puseram o seu rosto em todos os jornais do mundo. Desde então, o retrato passou a viver atrás de vidros cada vez mais resistentes, e as salas onde é exposto estão entre as mais visitadas de qualquer museu.

Para o mercado de arte, o caso deixou uma lição que vale até hoje: o valor de uma obra também se constrói pela sua história, e poucas histórias são tão poderosas quanto a de um desaparecimento.`,
    en: `On Tuesday 22 August 1911 a painter arrived at the Louvre to work in front of the Mona Lisa and found, where the picture should have been, four iron pegs on the wall. The guards assumed it had been taken away to be photographed. Hours later the truth sank in: Leonardo da Vinci's portrait had been stolen. Its disappearance lasted more than two years and turned a masterpiece admired by specialists into the most famous painting in the world.

## A theft without an alarm

The museum closed on Mondays for cleaning and maintenance. It was on that day, 21 August, that the thief struck. Vincenzo Peruggia, an Italian glazier who had worked at the Louvre itself, fitting glass cases to protect the paintings, knew the corridors and the staff's habits. Wearing the white smock of the museum's workers, he took the picture off the wall, removed the frame on a service staircase and walked out with the painting on wood hidden under his clothes.

No one noticed. At the time the museum had few guards for hundreds of rooms, and works were often taken down for photography or restoration without notice.

## Paris in shock

When the theft was confirmed the Louvre closed for a week. Police searched the building from top to bottom and found only the abandoned frame and glass. Newspapers around the world ran the story on their front pages, with a reproduction of the portrait, and hundreds of people queued to see the empty space on the wall when the museum reopened.

The investigation followed unlikely leads. The poet Guillaume Apollinaire was even arrested for a few days, because of his links to a man who had stolen small statuettes from the museum years earlier, and the young painter Pablo Picasso was questioned. Both were released. Peruggia was also interviewed by the police, like the other workers who had passed through the museum, but raised no suspicion.

> A work becomes legend less through what it shows than through what the world feels when it is missing.

## Two years in a trunk

For more than two years the Mona Lisa lay hidden in Peruggia's rented room in Paris, in a trunk with a false bottom. In November 1913 he wrote to a Florentine art dealer, Alfredo Geri, offering the picture. In December he travelled to Italy with the painting and met Geri and the director of the Uffizi Gallery, Giovanni Poggi, who examined the work and confirmed its authenticity. Shortly afterwards police arrested Peruggia at the hotel where he was staying.

The thief said he had acted out of patriotism: he wanted to return to Italy a work he believed had been taken by Napoleon. In fact the picture had reached France centuries earlier with Leonardo himself, invited by King Francis I. Peruggia was sentenced to just over a year in prison, later reduced, and many Italians treated him with sympathy.

## The return home

Before returning the picture, Italy exhibited it in Florence, Rome and Milan, before great crowds. In January 1914 the Mona Lisa returned to the Louvre, welcomed like a celebrity. It would never again be just a painting.

## What the theft created

Before 1911 the Mona Lisa was greatly admired, but it was not the best-known painting on the planet. Its fame today owes much to those two years of absence, which put its face in every newspaper in the world. Since then the portrait has lived behind ever stronger glass, and the rooms where it hangs are among the most visited in any museum.

For the art market the case left a lesson that still holds: a work's value is also built by its history, and few stories are as powerful as a disappearance.`,
  },
};
