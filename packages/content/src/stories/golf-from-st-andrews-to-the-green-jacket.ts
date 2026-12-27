import { EDITORS, LAUNCH_DATE, plate, referenced, type Story } from "./shared.js";

export const story: Story = {
  slug: "golf-from-st-andrews-to-the-green-jacket",
  section: "sport-season",
  template: "feature",
  access: "open",
  title: { pt: "Golfe: de St Andrews ao paletó verde", en: "Golf: from St Andrews to the green jacket" },
  dek: {
    pt: "Um clube de cavalheiros escoceses, um cinturão de couro e um campo na Geórgia que vale mais que qualquer troféu: a história do esporte dos negócios.",
    en: "A club of Scottish gentlemen, a leather belt and a course in Georgia worth more than any trophy: the story of the sport of business.",
  },
  byline: EDITORS, publishedAt: LAUNCH_DATE, updatedAt: LAUNCH_DATE,
  plate: plate("horizon", "green", "um campo de golfe à beira-mar.", "a seaside links."),
  tags: ["golf", "st-andrews", "masters", "sport"],
  revisions: referenced,
  body: {
    pt: `Nenhum esporte é tão associado aos negócios quanto o golfe. É no campo, longe das salas de reunião, que muitos acordos começam. Mas, antes de ser o esporte dos executivos, o golfe foi o passatempo de cavalheiros escoceses que caminhavam pelas dunas da costa com tacos de madeira e bolas de couro recheadas de penas.

## A casa do golfe

Em 1754, vinte e dois nobres e cavalheiros fundaram em St Andrews, na Escócia, a Society of St Andrews Golfers. Em 1834, o rei Guilherme IV tornou-se seu patrono, e a sociedade passou a se chamar Royal and Ancient Golf Club. O Old Course, à beira do mar, é chamado até hoje de casa do golfe.

## O primeiro Open

Em 17 de outubro de 1860, oito jogadores disputaram em Prestwick o primeiro campeonato que se tornaria The Open. O vencedor, Willie Park Sr., não recebeu uma taça, mas um cinturão de couro vermelho. A Claret Jug, a jarra de prata que os campeões erguem até hoje, só passou a ser entregue em 1873.

## Augusta

Do outro lado do Atlântico, o jogador amador Bobby Jones e o financista Clifford Roberts fundaram o Augusta National Golf Club, na Geórgia, inaugurado em 1933. O torneio que o clube passou a organizar em 1934 recebeu, anos depois, o nome definitivo: The Masters.

Desde 1949, o vencedor recebe um paletó verde, igual ao usado pelos sócios do clube. Sam Snead foi o primeiro campeão a vesti-lo. O paletó não pode ser comprado; só pode ser ganho — talvez o objeto mais exclusivo de todo o esporte.

## O valor do silêncio

O golfe preserva códigos que outros esportes abandonaram: o silêncio na tacada, a etiqueta das roupas, a honestidade de quem marca a própria pontuação. Para quem frequenta seus clubes, esses códigos são o verdadeiro privilégio — mais do que o handicap, o pertencimento.`,
    en: `No sport is as closely tied to business as golf. It is on the course, far from the boardroom, that many deals begin. But before it was the sport of executives, golf was the pastime of Scottish gentlemen who walked the coastal dunes with wooden clubs and leather balls stuffed with feathers.

## The home of golf

In 1754, twenty-two noblemen and gentlemen founded the Society of St Andrews Golfers in St Andrews, Scotland. In 1834 King William IV became its patron, and the society took the name Royal and Ancient Golf Club. The Old Course, beside the sea, is still called the home of golf.

## The first Open

On 17 October 1860, eight players competed at Prestwick in the first championship that would become The Open. The winner, Willie Park Sr., received not a cup but a red leather belt. The Claret Jug, the silver jug champions still raise today, was first presented in 1873.

## Augusta

Across the Atlantic, the amateur golfer Bobby Jones and the financier Clifford Roberts founded the Augusta National Golf Club in Georgia, opened in 1933. The tournament the club began to hold in 1934 later received its definitive name: The Masters.

Since 1949 the winner has received a green jacket, like the ones worn by the club's members. Sam Snead was the first champion to wear it. The jacket cannot be bought; it can only be won — perhaps the most exclusive object in all of sport.

## The value of silence

Golf preserves codes other sports have abandoned: silence at the stroke, the etiquette of dress, the honesty of players who keep their own score. For those who frequent its clubs, these codes are the real privilege — more than the handicap, belonging.`,
  },
};
