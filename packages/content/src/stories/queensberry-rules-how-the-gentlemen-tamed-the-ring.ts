import { EDITORS, LAUNCH_DATE, plate, referenced, type Story } from "./shared.js";

export const story: Story = {
  slug: "queensberry-rules-how-the-gentlemen-tamed-the-ring",
  section: "combat-sports",
  template: "feature",
  access: "open",
  title: { pt: "As regras de Queensberry: como os cavalheiros domaram o ringue", en: "The Queensberry Rules: how the gentlemen tamed the ring" },
  dek: {
    pt: "Luvas, assaltos de três minutos e contagem até dez: em 1867, doze regras transformaram a briga de punhos nus no boxe moderno. Um século depois, veio a luta na selva.",
    en: "Gloves, three-minute rounds and a count of ten: in 1867, twelve rules turned bare-knuckle brawling into modern boxing. A century later came the rumble in the jungle.",
  },
  byline: EDITORS, publishedAt: LAUNCH_DATE, updatedAt: LAUNCH_DATE,
  plate: plate("facet", "obsidian", "um ringue sob a luz.", "a ring under the lights."),
  tags: ["boxing", "combat-sports", "history", "ali"],
  revisions: referenced,
  body: {
    pt: `Antes das luvas, havia os punhos nus. As lutas do século XIX inglês seguiam as regras do London Prize Ring: assaltos que só terminavam quando um dos lutadores ia ao chão, combates que podiam durar horas, apostas pesadas e plateias que misturavam aristocratas e malandros. O boxe era popular, brutal e, em muitos lugares, ilegal.

## Doze regras

Em 1867, o esportista galês John Graham Chambers redigiu um novo conjunto de doze regras, publicado sob o patrocínio de John Sholto Douglas, o nono marquês de Queensberry — e foi o nome do aristocrata que ficou na história.

As regras de Queensberry instituíram o que hoje parece óbvio: luvas acolchoadas, assaltos de três minutos com um minuto de descanso, a contagem de dez segundos para o lutador caído e a proibição de agarrar e derrubar o adversário. O boxe deixava de ser uma briga e se tornava um esporte de técnica, velocidade e estratégia.

## A nobre arte

Com as novas regras, o boxe ganhou respeitabilidade, academias, clubes e o apelido que o acompanha até hoje: a nobre arte. Em poucas décadas, os grandes combates de campeonato mundial passaram a mobilizar plateias e fortunas em várias partes do mundo.

## A luta na selva

Em 30 de outubro de 1974, em Kinshasa, no então Zaire, Muhammad Ali enfrentou o campeão George Foreman, mais jovem e considerado favorito. Ali passou boa parte da luta encostado nas cordas, absorvendo golpes e deixando o adversário se cansar — a tática que chamou de rope-a-dope. No oitavo assalto, contra-atacou e venceu por nocaute. A luta, transmitida para o mundo inteiro, ficou conhecida como The Rumble in the Jungle.

## O ringue como palco

Mais de um século e meio depois, as regras de Queensberry continuam a ser a base do boxe. E as grandes noites de título seguem como raros eventos em que celebridades, magnatas e torcedores comuns dividem a mesma emoção — à volta de um quadrado de cordas sob a luz.`,
    en: `Before gloves, there were bare fists. Fights in nineteenth-century England followed the London Prize Ring rules: rounds that ended only when one fighter went down, bouts that could last hours, heavy betting and crowds that mixed aristocrats and rogues. Boxing was popular, brutal and, in many places, illegal.

## Twelve rules

In 1867 the Welsh sportsman John Graham Chambers drew up a new set of twelve rules, published under the sponsorship of John Sholto Douglas, the 9th Marquess of Queensberry — and it was the aristocrat's name that passed into history.

The Queensberry Rules established what now seems obvious: padded gloves, three-minute rounds with a minute's rest, the ten-second count for a fallen fighter and a ban on wrestling and throwing the opponent. Boxing ceased to be a brawl and became a sport of technique, speed and strategy.

## The noble art

With the new rules, boxing gained respectability, gyms, clubs and the nickname that still accompanies it: the noble art. Within a few decades the great world-championship fights were drawing crowds and fortunes in many parts of the world.

## The rumble in the jungle

On 30 October 1974, in Kinshasa, in what was then Zaire, Muhammad Ali faced the champion George Foreman, younger and considered the favourite. Ali spent much of the fight leaning on the ropes, absorbing punches and letting his opponent tire — the tactic he called rope-a-dope. In the eighth round he counter-attacked and won by knockout. The fight, broadcast across the world, became known as The Rumble in the Jungle.

## The ring as a stage

More than a century and a half later, the Queensberry Rules remain the foundation of boxing. And the great title nights are still rare occasions on which celebrities, magnates and ordinary fans share the same emotion — around a square of ropes under the lights.`,
  },
};
