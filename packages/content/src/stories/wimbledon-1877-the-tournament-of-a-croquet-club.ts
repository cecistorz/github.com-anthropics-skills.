import { EDITORS, LAUNCH_DATE, plate, referenced, type Story } from "./shared.js";

export const story: Story = {
  slug: "wimbledon-1877-the-tournament-of-a-croquet-club",
  section: "sport-season",
  template: "feature",
  access: "open",
  title: { pt: "Wimbledon, 1877: o torneio de um clube de croquet", en: "Wimbledon, 1877: a croquet club's tournament" },
  dek: {
    pt: "Para pagar o conserto de um rolo de grama, um clube londrino organizou uma competição de um esporte recém-inventado. Nasceu o torneio mais tradicional do tênis.",
    en: "To pay for the repair of a lawn roller, a London club organised a competition in a newly invented sport. So began the most traditional tournament in tennis.",
  },
  byline: EDITORS, publishedAt: LAUNCH_DATE, updatedAt: LAUNCH_DATE,
  plate: plate("laurel", "green", "uma coroa de louros.", "a laurel wreath."),
  tags: ["tennis", "wimbledon", "sport", "tradition"],
  revisions: referenced,
  body: {
    pt: `O mais aristocrático dos torneios de tênis começou como uma solução prática para um problema de jardinagem. Em 1877, o All England Croquet and Lawn Tennis Club, fundado em 1868 em Wimbledon para o croquet, precisava de dinheiro para consertar o rolo que mantinha seus gramados impecáveis. A ideia foi organizar um campeonato do novo jogo que vinha ganhando adeptos nos jardins ingleses: o lawn tennis.

## Vinte e dois cavalheiros

O primeiro campeonato, disputado em julho de 1877, teve apenas a chave de simples masculina, com 22 jogadores. O vencedor foi Spencer Gore, um jogador de raquetes que subia à rede quando os adversários esperavam no fundo da quadra. As senhoras ganharam seu campeonato em 1884, com vitória de Maud Watson.

O croquet, que dera origem ao clube, perdeu espaço para o esporte que deveria apenas financiá-lo.

## Church Road

Em 1922, o clube mudou-se para a sede atual, em Church Road, com uma quadra central construída para multidões. A partir dali, Wimbledon consolidou os rituais que o distinguem: a grama, quando os outros grandes torneios a abandonaram; o branco obrigatório no vestuário dos jogadores; o camarote real; morangos com creme nas arquibancadas.

Em 1968, com a chegada da Era Aberta, profissionais e amadores passaram a disputar o mesmo torneio — e Wimbledon, sem abrir mão de nenhum rito, entrou no esporte moderno.

## O luxo do imutável

Num calendário esportivo cheio de patrocínios ruidosos, Wimbledon cultiva a discrição como marca. Poucos anúncios, nenhuma cor na roupa, a mesma grama de sempre. É essa recusa da novidade que faz da quinzena de julho em Londres um encontro obrigatório da sociedade — e de um título ali, o mais desejado do tênis.`,
    en: `The most aristocratic of tennis tournaments began as a practical answer to a gardening problem. In 1877 the All England Croquet and Lawn Tennis Club, founded in 1868 at Wimbledon for croquet, needed money to repair the roller that kept its lawns immaculate. The idea was to organise a championship in the new game that was winning followers in English gardens: lawn tennis.

## Twenty-two gentlemen

The first championship, played in July 1877, had only the gentlemen's singles, with 22 players. The winner was Spencer Gore, a rackets player who came to the net when his opponents expected him at the back of the court. The ladies gained their own championship in 1884, won by Maud Watson.

Croquet, which had given the club its origin, lost ground to the sport that was only meant to pay for it.

## Church Road

In 1922 the club moved to its present home in Church Road, with a centre court built for crowds. From then on Wimbledon settled the rituals that set it apart: grass, when the other great tournaments abandoned it; mandatory white in the players' clothing; the Royal Box; strawberries and cream in the stands.

In 1968, with the arrival of the Open Era, professionals and amateurs began to play the same tournament — and Wimbledon, without giving up a single rite, entered modern sport.

## The luxury of the unchanging

In a sporting calendar full of loud sponsorship, Wimbledon cultivates discretion as its brand. Few advertisements, no colour in the clothing, the same grass as ever. It is this refusal of novelty that makes the July fortnight in London an obligatory gathering of society — and a title there the most coveted in tennis.`,
  },
};
