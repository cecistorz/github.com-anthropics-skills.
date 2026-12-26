import { EDITORS, LAUNCH_DATE, plate, referenced, type Story } from "./shared.js";

export const story: Story = {
  slug: "polo-the-game-of-kings",
  section: "sport-season",
  template: "feature",
  access: "open",
  title: { pt: "Polo, o jogo dos reis", en: "Polo, the game of kings" },
  dek: {
    pt: "Da Pérsia antiga aos campos de Palermo, em Buenos Aires: como um esporte de cavaleiros se tornou o mais elegante e o mais caro dos jogos de equipe.",
    en: "From ancient Persia to the fields of Palermo in Buenos Aires: how a horseman's sport became the most elegant and most expensive of team games.",
  },
  byline: EDITORS, publishedAt: LAUNCH_DATE, updatedAt: LAUNCH_DATE,
  plate: plate("horizon", "cognac", "um campo de grama ao entardecer.", "a grass field at dusk."),
  tags: ["polo", "argentina", "horses", "sport"],
  revisions: referenced,
  body: {
    pt: `Há esportes que se jogam com uma bola. O polo se joga com uma bola, um taco, quatro cavaleiros por equipe e uma tropa inteira de cavalos. É essa equação — atletas, animais, campos de grama do tamanho de vários campos de futebol — que faz dele, há séculos, o esporte associado à realeza e às grandes fortunas.

## Da Pérsia a Manipur

As origens do polo estão na Ásia, e a Pérsia antiga é frequentemente apontada como berço do jogo, praticado por nobres e cavaleiros como treino e como espetáculo. Muitos séculos depois, oficiais e plantadores britânicos o encontraram no nordeste da Índia, em Manipur. Em 1859 fundaram o clube de Silchar, considerado o mais antigo clube de polo do mundo.

O jogo viajou para a Inglaterra, onde, em 1874, o Hurlingham Club redigiu regras que serviriam de base para o esporte moderno. Em 1886, ingleses e americanos disputaram pela primeira vez a Westchester Cup.

## A Argentina

Foi na Argentina, porém, que o polo encontrou sua pátria moderna. Imigrantes britânicos levaram o jogo aos pampas, onde havia cavalos, espaço e cavaleiros nascidos na sela. O Campeonato Argentino Aberto, disputado no Campo Argentino de Polo, em Palermo, Buenos Aires, tornou-se o torneio mais importante do mundo, e os cavalos criados no país, os mais valorizados.

## O handicap

O polo mede seus jogadores por um handicap que vai até 10 gols. Atingir o máximo é raro, e as equipes de alto nível costumam reunir profissionais de elite e patronos — os proprietários que financiam a equipe e jogam ao lado dos craques.

## O jogo social

Entre os chukkers, os intervalos se enchem de convidados que pisam a grama para recolocar no lugar os torrões arrancados pelos cascos — um ritual tão tradicional quanto a partida. Em poucos esportes a arquibancada importa tanto quanto o campo. No polo, ambos são parte do mesmo espetáculo.`,
    en: `There are sports played with a ball. Polo is played with a ball, a mallet, four riders per team and an entire string of horses. It is this equation — athletes, animals, grass fields the size of several football pitches — that has made it, for centuries, the sport associated with royalty and great fortunes.

## From Persia to Manipur

Polo's origins lie in Asia, and ancient Persia is often named as the cradle of the game, played by nobles and horsemen as training and as spectacle. Many centuries later, British officers and planters encountered it in north-east India, in Manipur. In 1859 they founded the Silchar club, regarded as the oldest polo club in the world.

The game travelled to England, where in 1874 the Hurlingham Club drafted rules that would serve as the basis of the modern sport. In 1886 the English and the Americans played for the Westchester Cup for the first time.

## Argentina

It was in Argentina, however, that polo found its modern homeland. British immigrants took the game to the pampas, where there were horses, space and riders born in the saddle. The Argentine Open, played at the Campo Argentino de Polo in Palermo, Buenos Aires, became the most important tournament in the world, and the horses bred in the country the most prized.

## The handicap

Polo rates its players by a handicap that goes up to 10 goals. Reaching the maximum is rare, and high-goal teams usually bring together elite professionals and patrons — the owners who finance the team and play alongside the stars.

## The social game

Between chukkas, the intervals fill with guests who walk onto the grass to tread back the divots torn up by the hooves — a ritual as traditional as the match itself. In few sports does the stand matter as much as the field. In polo, both are part of the same spectacle.`,
  },
};
