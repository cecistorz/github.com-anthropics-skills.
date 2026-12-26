import type { ArticleSource } from "./types.js";

/**
 * Reference features for the sport and combat-sports desks. Dates, names and results follow the
 * established record; traditions and legends are identified as such. No invented quotations.
 */
const EDITORS = { pt: "A Redação", en: "The Editors" };
const DATE = "2026-12-06";
const published = [{ date: DATE, kind: "published" as const, note: { pt: "Publicado como reportagem de referência.", en: "Published as a reference feature." } }];
const plate = (motif: "arches" | "horizon" | "dial" | "facet" | "colonnade" | "drape" | "laurel" | "wing" | "star" | "vine", tone: "ivory" | "obsidian" | "bordeaux" | "green" | "midnight" | "cognac", pt: string, en: string) =>
  ({ motif, tone, caption: { pt, en } });

export const sportArticles: ArticleSource[] = [
  {
    slug: "wimbledon-1877-the-tournament-of-a-croquet-club",
    section: "sport-season",
    template: "feature",
    access: "open",
    title: { pt: "Wimbledon, 1877: o torneio de um clube de croquet", en: "Wimbledon, 1877: a croquet club's tournament" },
    dek: {
      pt: "Para pagar o conserto de um rolo de grama, um clube londrino organizou uma competição de um esporte recém-inventado. Nasceu o torneio mais tradicional do tênis.",
      en: "To pay for the repair of a lawn roller, a London club organised a competition in a newly invented sport. So began the most traditional tournament in tennis.",
    },
    byline: EDITORS, publishedAt: DATE, updatedAt: DATE,
    plate: plate("laurel", "green", "uma coroa de louros.", "a laurel wreath."),
    tags: ["tennis", "wimbledon", "sport", "tradition"],
    revisions: published,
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
  },
  {
    slug: "polo-the-game-of-kings",
    section: "sport-season",
    template: "feature",
    access: "open",
    title: { pt: "Polo, o jogo dos reis", en: "Polo, the game of kings" },
    dek: {
      pt: "Da Pérsia antiga aos campos de Palermo, em Buenos Aires: como um esporte de cavaleiros se tornou o mais elegante e o mais caro dos jogos de equipe.",
      en: "From ancient Persia to the fields of Palermo in Buenos Aires: how a horseman's sport became the most elegant and most expensive of team games.",
    },
    byline: EDITORS, publishedAt: DATE, updatedAt: DATE,
    plate: plate("horizon", "cognac", "um campo de grama ao entardecer.", "a grass field at dusk."),
    tags: ["polo", "argentina", "horses", "sport"],
    revisions: published,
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
  },
  {
    slug: "golf-from-st-andrews-to-the-green-jacket",
    section: "sport-season",
    template: "feature",
    access: "open",
    title: { pt: "Golfe: de St Andrews ao paletó verde", en: "Golf: from St Andrews to the green jacket" },
    dek: {
      pt: "Um clube de cavalheiros escoceses, um cinturão de couro e um campo na Geórgia que vale mais que qualquer troféu: a história do esporte dos negócios.",
      en: "A club of Scottish gentlemen, a leather belt and a course in Georgia worth more than any trophy: the story of the sport of business.",
    },
    byline: EDITORS, publishedAt: DATE, updatedAt: DATE,
    plate: plate("horizon", "green", "um campo de golfe à beira-mar.", "a seaside links."),
    tags: ["golf", "st-andrews", "masters", "sport"],
    revisions: published,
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
  },
  {
    slug: "badminton-the-game-named-after-a-house",
    section: "sport-season",
    template: "feature",
    access: "open",
    title: { pt: "Badminton, o jogo que tem nome de mansão", en: "Badminton, the game named after a house" },
    dek: {
      pt: "Num salão de uma propriedade inglesa, um passatempo de criança virou esporte. Hoje, a peteca é o objeto mais rápido de qualquer esporte de raquete.",
      en: "In the hall of an English country house, a children's pastime became a sport. Today the shuttlecock is the fastest object in any racket sport.",
    },
    byline: EDITORS, publishedAt: DATE, updatedAt: DATE,
    plate: plate("drape", "ivory", "plumas em movimento.", "feathers in motion."),
    tags: ["badminton", "sport", "england", "olympics"],
    revisions: published,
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
  },
  {
    slug: "queensberry-rules-how-the-gentlemen-tamed-the-ring",
    section: "combat-sports",
    template: "feature",
    access: "open",
    title: { pt: "As regras de Queensberry: como os cavalheiros domaram o ringue", en: "The Queensberry Rules: how the gentlemen tamed the ring" },
    dek: {
      pt: "Luvas, assaltos de três minutos e contagem até dez: em 1867, doze regras transformaram a briga de punhos nus no boxe moderno. Um século depois, veio a luta na selva.",
      en: "Gloves, three-minute rounds and a count of ten: in 1867, twelve rules turned bare-knuckle brawling into modern boxing. A century later came the rumble in the jungle.",
    },
    byline: EDITORS, publishedAt: DATE, updatedAt: DATE,
    plate: plate("facet", "obsidian", "um ringue sob a luz.", "a ring under the lights."),
    tags: ["boxing", "combat-sports", "history", "ali"],
    revisions: published,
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
  },
  {
    slug: "judo-and-karate-the-ways-of-the-empty-hand",
    section: "combat-sports",
    template: "feature",
    access: "open",
    title: { pt: "Judô e caratê: os caminhos do Japão", en: "Judo and karate: the ways of Japan" },
    dek: {
      pt: "Um professor de Tóquio transformou técnicas de samurai num método de educação. Um mestre de Okinawa levou a arte da mão vazia ao mundo. Ambos chegaram aos Jogos Olímpicos.",
      en: "A Tokyo teacher turned samurai techniques into a method of education. A master from Okinawa took the art of the empty hand to the world. Both reached the Olympic Games.",
    },
    byline: EDITORS, publishedAt: DATE, updatedAt: DATE,
    plate: plate("star", "ivory", "uma faixa preta.", "a black belt."),
    tags: ["judo", "karate", "japan", "olympics"],
    revisions: published,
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
  },
  {
    slug: "from-belem-to-the-octagon",
    section: "combat-sports",
    template: "longform",
    access: "open",
    title: { pt: "De Belém ao octógono", en: "From Belém to the octagon" },
    dek: {
      pt: "Um judoca japonês desembarcou na Amazônia, uma família carioca transformou suas lições num estilo próprio, e uma noite em Denver, em 1993, mudou as lutas para sempre.",
      en: "A Japanese judoka landed in the Amazon, a Rio family turned his lessons into a style of its own, and a night in Denver in 1993 changed fighting for ever.",
    },
    byline: EDITORS, publishedAt: DATE, updatedAt: DATE,
    plate: plate("dial", "obsidian", "um octógono visto de cima.", "an octagon seen from above."),
    tags: ["jiu-jitsu", "mma", "ufc", "brazil"],
    revisions: published,
    body: {
      pt: `A história do esporte de combate que mais cresceu nas últimas décadas começa num porto da Amazônia. Em meados da década de 1910, chegou a Belém do Pará Mitsuyo Maeda, um judoca formado no Kodokan de Jigoro Kano que havia percorrido o mundo enfrentando lutadores de todos os estilos. Conhecido como Conde Koma, ele se estabeleceu na cidade. Oitenta anos depois, um neto espiritual dos seus alunos entrou numa jaula em Denver, nos Estados Unidos, de quimono, magro, sem músculos aparentes, e mudou para sempre a forma como o mundo entende uma luta. Entre os dois momentos, há uma família, uma academia no Rio de Janeiro e uma obsessão: provar que a técnica vence a força.

## O conde que vinha do Japão

Maeda nasceu em 1878 e treinou no Kodokan, a escola fundada por Jigoro Kano em Tóquio, onde o antigo jiu-jitsu dos samurais estava sendo transformado em judô, um método de educação física e moral. Em 1904, partiu para os Estados Unidos numa missão de demonstração. O plano era mostrar a arte japonesa a universidades e militares americanos. Na prática, Maeda descobriu que o público queria ver lutas de verdade.

Durante uma década, ele viajou pelos Estados Unidos, pela Europa, pelo México, por Cuba e pela América Central, aceitando desafios de boxeadores, lutadores de luta livre e praticantes de outras artes. Lutou centenas de vezes. Foi na Espanha que ganhou o apelido de Conde Koma, que adotaria pelo resto da vida. Em 1914, chegou ao Brasil com uma trupe de lutadores e, depois de passar por outras cidades, instalou-se em Belém, onde se envolveu também com projetos de imigração japonesa para a Amazônia. Morreu na cidade em 1941, longe do Japão que deixara quase quatro décadas antes.

## O professor japonês

Segundo a história contada pela própria família, foi com Maeda que Carlos Gracie, filho de uma família de Belém, aprendeu a arte, ainda adolescente. O pai, Gastão Gracie, era um homem de negócios da cidade e teria ajudado o japonês a se estabelecer. Maeda teve outros alunos em Belém, e há linhagens do jiu-jitsu brasileiro que descendem dele sem passar pelos Gracie. Mas foi a família de Carlos que levou o ensinamento mais longe.

A técnica que Maeda ensinava vinha do judô e das antigas escolas de jiu-jitsu japonês, com ênfase na luta agarrada e no solo, exatamente onde um lutador menor podia vencer um maior. A ideia central era simples e revolucionária: a maior parte das lutas reais termina no chão, e no chão a força bruta vale menos do que a posição.

## O jiu-jitsu dos Gracie

Em 1925, os Gracie mudaram-se para o Rio de Janeiro e abriram uma academia. Hélio Gracie, irmão mais novo de Carlos, era franzino e, segundo a tradição da família, frágil demais para executar muitos dos movimentos com força. Passou anos observando as aulas e adaptou as técnicas para depender menos da força e mais da alavanca, do tempo e da paciência. Nasceu assim o que o mundo chamaria de jiu-jitsu brasileiro.

Para provar a eficácia do método, a família lançava desafios a lutadores de outras modalidades, em combates com pouquíssimas regras, que os jornais chamavam de vale-tudo. Esses desafios, ao longo de décadas, construíram uma reputação que logo atravessaria o continente. Carlos, por sua vez, cuidava da disciplina e da dieta da família com rigor quase religioso, e teve muitos filhos que se tornariam lutadores e professores.

## Kimura no Maracanã

O combate mais famoso da era heroica aconteceu em 1951, no estádio do Maracanã, diante de uma multidão. Hélio enfrentou Masahiko Kimura, um dos maiores judocas da história, muito mais pesado e mais forte. Kimura venceu com uma chave de braço tão perfeita que, no mundo do jiu-jitsu, o golpe passou a levar o seu nome. Hélio recusou-se a desistir, e foi o seu irmão Carlos quem jogou a toalha para evitar que o braço fosse quebrado.

A derrota, paradoxalmente, aumentou o prestígio de Hélio: um homem pequeno havia resistido ao gigante japonês por longos minutos. Poucos anos depois, ele lutaria contra um ex-aluno, Waldemar Santana, num combate que durou quase quatro horas e entrou para a história como um dos mais longos já disputados. Hélio perdeu. A lenda cresceu de novo.

> No tatame, ninguém pergunta quem você é. O chão responde por você.

## Uma noite em Denver

Nos anos 1970 e 1980, filhos de Hélio levaram a arte para os Estados Unidos. Rorion Gracie instalou-se na Califórnia, deu aulas na garagem de casa e repetiu a tática dos desafios: qualquer um, de qualquer estilo, podia enfrentar um Gracie. A fama cresceu no boca a boca, até que Rorion se associou a produtores de televisão para criar um torneio que resolveria, diante das câmeras, uma velha discussão de bar: qual é a arte marcial mais eficaz?

Em 12 de novembro de 1993, na McNichols Sports Arena, em Denver, aconteceu o primeiro Ultimate Fighting Championship. A proposta era simples: lutadores de estilos diferentes, boxe, caratê, savate, luta livre, enfrentando-se num octógono cercado por grades, com regras mínimas. O vencedor foi Royce Gracie, filho de Hélio, magro e de quimono, que derrotou três adversários na mesma noite usando finalizações. Entre eles estavam um boxeador profissional e um lutador muito mais pesado. O resultado chocou o público e reescreveu a pergunta: o lutador completo precisava saber lutar no chão. Royce venceria ainda outros dois dos primeiros torneios.

## Do vale-tudo ao MMA

O espetáculo sem regras atraiu audiência e também escândalo. Políticos americanos chamaram-no de briga de galos humana, e o evento foi banido de muitos estados e da televisão a cabo. A sobrevivência exigiu uma transformação. Nos anos seguintes, vieram categorias de peso, luvas, assaltos com tempo definido e regras unificadas adotadas por comissões atléticas americanas a partir do início dos anos 2000.

Em 2001, uma nova empresa comprou o UFC, então à beira da falência, e apostou num reality show de lutadores na televisão, que transformou o esporte num fenômeno popular. Em 2016, a organização foi vendida por cerca de quatro bilhões de dólares, numa das maiores transações da história do esporte. Nascia, de vez, o MMA, as artes marciais mistas, em que boxe, muay thai, wrestling e jiu-jitsu se combinam no mesmo atleta.

## O Brasil no octógono

O país que inventou o jiu-jitsu moderno tornou-se também uma das grandes potências do MMA. Lutadores brasileiros como Anderson Silva, José Aldo, Júnior dos Santos e Amanda Nunes conquistaram cinturões do UFC e tornaram-se ídolos dentro e fora do país. Amanda Nunes, campeã em duas categorias ao mesmo tempo, é considerada por muitos a maior lutadora da história do esporte.

O jiu-jitsu, por sua vez, ganhou estrutura de esporte olímpico sem estar nas Olimpíadas: federações internacionais, campeonatos mundiais disputados todos os anos desde a década de 1990 e um sistema de faixas que pode levar mais de uma década até a faixa-preta.

## O tatame dos executivos

O jiu-jitsu brasileiro tornou-se uma das artes marciais mais praticadas do mundo, presente em academias de Nova York a Dubai. Nos Emirados Árabes Unidos, chegou a ser incluído em programas escolares. Em Abu Dhabi, todos os anos, um campeonato internacional reúne os melhores do planeta. Entre os praticantes, há uma proporção notável de empresários e executivos. Mark Zuckerberg, fundador do Facebook, competiu e ganhou medalhas num torneio na Califórnia em 2023.

O que atrai esse público é um tipo raro de humildade. No tatame, nenhum patrimônio ajuda a sair de uma chave de braço, e um estudante de vinte anos pode finalizar um bilionário em segundos. A arte que Maeda trouxe para a Amazônia ensina, antes de tudo, a perder com dignidade e a recomeçar. De um porto amazônico a uma arena americana, e daí para academias do mundo inteiro, a jornada do Conde Koma continua a cada treino.`,
      en: `The story of the combat sport that has grown fastest in recent decades begins in an Amazon port. In the mid-1910s Mitsuyo Maeda arrived in Belém do Pará, a judoka trained at Jigoro Kano's Kodokan who had travelled the world taking on fighters of every style. Known as Conde Koma, he settled in the city. Eighty years later, a spiritual grandson of his pupils stepped into a cage in Denver, in the United States, wearing a gi, slim, with no visible muscle, and changed for ever the way the world understands a fight. Between those two moments there is a family, an academy in Rio de Janeiro and an obsession: to prove that technique beats strength.

## The count who came from Japan

Maeda was born in 1878 and trained at the Kodokan, the school Jigoro Kano had founded in Tokyo, where the old jujutsu of the samurai was being turned into judo, a method of physical and moral education. In 1904 he left for the United States on a demonstration tour. The plan was to show the Japanese art to American universities and soldiers. In practice Maeda discovered that the public wanted to see real fights.

For a decade he travelled through the United States, Europe, Mexico, Cuba and Central America, accepting challenges from boxers, wrestlers and practitioners of other arts. He fought hundreds of times. It was in Spain that he acquired the nickname Conde Koma, which he would keep for the rest of his life. In 1914 he reached Brazil with a troupe of fighters and, after passing through other cities, settled in Belém, where he also became involved in projects for Japanese immigration to the Amazon. He died in the city in 1941, far from the Japan he had left almost four decades earlier.

## The Japanese teacher

According to the story told by the family itself, it was from Maeda that Carlos Gracie, the son of a Belém family, learned the art as a teenager. His father, Gastão Gracie, was a local businessman and is said to have helped the Japanese master settle. Maeda had other pupils in Belém, and there are lineages of Brazilian jiu-jitsu that descend from him without passing through the Gracies. But it was Carlos's family that carried the teaching furthest.

The technique Maeda taught came from judo and the old schools of Japanese jujutsu, with an emphasis on grappling and groundwork, exactly where a smaller fighter could beat a bigger one. The central idea was simple and revolutionary: most real fights end on the ground, and on the ground brute strength counts for less than position.

## The Gracies' jiu-jitsu

In 1925 the Gracies moved to Rio de Janeiro and opened an academy. Hélio Gracie, Carlos's younger brother, was slight and, according to family tradition, too frail to execute many of the moves by force. He spent years watching the classes and adapted the techniques to depend less on strength and more on leverage, timing and patience. So was born what the world would call Brazilian jiu-jitsu.

To prove the method worked, the family issued challenges to fighters of other disciplines, in bouts with very few rules that the newspapers called vale-tudo, anything goes. Over the decades these challenges built a reputation that would soon cross the continent. Carlos, for his part, governed the family's discipline and diet with almost religious rigour, and had many children who would become fighters and teachers.

## Kimura at the Maracanã

The most famous bout of the heroic era took place in 1951, at the Maracanã stadium, before a large crowd. Hélio faced Masahiko Kimura, one of the greatest judokas in history, much heavier and stronger. Kimura won with an arm lock so perfect that, in the world of jiu-jitsu, the hold came to bear his name. Hélio refused to give up, and it was his brother Carlos who threw in the towel to keep his arm from being broken.

The defeat, paradoxically, increased Hélio's prestige: a small man had withstood the Japanese giant for long minutes. A few years later he fought a former pupil, Waldemar Santana, in a bout that lasted almost four hours and went down in history as one of the longest ever fought. Hélio lost. The legend grew again.

> On the mat, no one asks who you are. The ground answers for you.

## A night in Denver

In the 1970s and 1980s Hélio's sons took the art to the United States. Rorion Gracie settled in California, taught in his garage and repeated the tactic of the challenges: anyone, of any style, could face a Gracie. Word of mouth spread his fame, until Rorion joined television producers to create a tournament that would settle, in front of the cameras, an old bar-room argument: which martial art is the most effective?

On 12 November 1993, at the McNichols Sports Arena in Denver, the first Ultimate Fighting Championship took place. The idea was simple: fighters of different styles, boxing, karate, savate, wrestling, facing one another in an octagon enclosed by fencing, with minimal rules. The winner was Royce Gracie, Hélio's son, slim and in a gi, who beat three opponents in a single night with submissions. Among them were a professional boxer and a much heavier wrestler. The result stunned the audience and rewrote the question: the complete fighter had to know how to fight on the ground. Royce would go on to win two more of the early tournaments.

## From vale-tudo to MMA

The no-rules spectacle drew audiences and also scandal. American politicians called it human cockfighting, and the event was banned in many states and dropped by cable television. Survival demanded a transformation. In the following years came weight classes, gloves, timed rounds and unified rules adopted by American athletic commissions from the early 2000s.

In 2001 a new company bought the UFC, then close to bankruptcy, and bet on a television reality show about fighters that turned the sport into a popular phenomenon. In 2016 the organisation was sold for about four billion dollars, one of the largest transactions in the history of sport. MMA, mixed martial arts, in which boxing, muay thai, wrestling and jiu-jitsu combine in a single athlete, was born for good.

## Brazil in the octagon

The country that invented modern jiu-jitsu also became one of the great powers of MMA. Brazilian fighters such as Anderson Silva, José Aldo, Júnior dos Santos and Amanda Nunes won UFC belts and became idols at home and abroad. Amanda Nunes, champion in two divisions at the same time, is considered by many the greatest female fighter in the history of the sport.

Jiu-jitsu, for its part, acquired the structure of an Olympic sport without being in the Olympics: international federations, world championships held every year since the 1990s and a belt system that can take more than a decade to reach black.

## The executives' mat

Brazilian jiu-jitsu has become one of the most widely practised martial arts in the world, found in academies from New York to Dubai. In the United Arab Emirates it has even been included in school programmes. In Abu Dhabi an international championship gathers the best on the planet every year. Among practitioners there is a notable share of entrepreneurs and executives. Mark Zuckerberg, the founder of Facebook, competed and won medals at a tournament in California in 2023.

What draws this public is a rare kind of humility. On the mat no fortune helps you escape an arm lock, and a twenty-year-old student can submit a billionaire in seconds. The art Maeda brought to the Amazon teaches, above all, how to lose with dignity and start again. From an Amazon port to an American arena, and from there to academies all over the world, Conde Koma's journey goes on with every training session.`,
    },
  },
  {
    slug: "muay-thai-the-art-of-eight-limbs",
    section: "combat-sports",
    template: "feature",
    access: "open",
    title: { pt: "Muay thai, a arte das oito armas", en: "Muay thai, the art of eight limbs" },
    dek: {
      pt: "Punhos, cotovelos, joelhos e canelas, ao som de uma orquestra. Nos estádios de Bangkok, o esporte nacional da Tailândia é também ritual, música e herança.",
      en: "Fists, elbows, knees and shins, to the sound of an orchestra. In Bangkok's stadiums, Thailand's national sport is also ritual, music and heritage.",
    },
    byline: EDITORS, publishedAt: DATE, updatedAt: DATE,
    plate: plate("laurel", "bordeaux", "uma guirlanda sagrada.", "a sacred garland."),
    tags: ["muay-thai", "thailand", "combat-sports", "tradition"],
    revisions: published,
    body: {
      pt: `Antes do primeiro golpe, há uma dança. No centro do ringue, os lutadores de muay thai executam o wai khru ram muay, um ritual lento de reverência aos mestres, à família e ao lugar. Uma pequena orquestra acompanha o gesto com oboé e tambores, e a mesma música continua durante a luta, acelerando conforme os golpes se tornam mais intensos.

## Oito armas

O muay thai é chamado de arte das oito armas porque usa oito pontos de contato: dois punhos, dois cotovelos, dois joelhos e duas canelas. A combinação faz dele uma das formas de luta em pé mais completas e mais duras. Os chutes com a canela e as joelhadas no clinch, o agarre em pé, são suas marcas registradas.

Os lutadores entram no ringue com o mongkhon, uma faixa cerimonial na cabeça, retirada antes do combate, e muitos usam o pra jiad, faixa amarrada no braço como amuleto.

## A lenda de Nai Khanom Tom

A tradição tailandesa conta a história de Nai Khanom Tom, lutador que, segundo a lenda, teria vencido em sequência vários adversários quando prisioneiro na Birmânia, no século XVIII. A Tailândia celebra o Dia Nacional do Muay Thai em 17 de março, em sua memória. Os historiadores tratam o episódio como lenda fundadora, mais do que como registro documentado.

## Os templos de Bangkok

Os grandes palcos do esporte são dois estádios da capital. O Rajadamnern foi inaugurado em 1945; o Lumpinee, em 1956, transferido em 2014 para uma nova sede. Vencer o título de um desses estádios é, para um lutador tailandês, o equivalente a uma coroa.

## Do ringue ao retiro

Nas últimas décadas, o muay thai tornou-se também um destino. Campos de treinamento em Bangkok, Phuket e Chiang Mai recebem visitantes do mundo inteiro, de atletas profissionais a executivos que trocam o resort tradicional por semanas de treino. É uma forma de luxo diferente: a de aprender, na fonte, uma arte que é ao mesmo tempo combate, música e devoção.`,
      en: `Before the first blow, there is a dance. In the centre of the ring, muay thai fighters perform the wai khru ram muay, a slow ritual of reverence to their teachers, their family and the place. A small orchestra accompanies the gesture with oboe and drums, and the same music continues during the fight, quickening as the exchanges intensify.

## Eight limbs

Muay thai is called the art of eight limbs because it uses eight points of contact: two fists, two elbows, two knees and two shins. The combination makes it one of the most complete and toughest forms of stand-up fighting. Shin kicks and knees from the clinch, the standing grapple, are its trademarks.

Fighters enter the ring wearing the mongkhon, a ceremonial headband removed before the bout, and many wear the pra jiad, a band tied around the arm as an amulet.

## The legend of Nai Khanom Tom

Thai tradition tells of Nai Khanom Tom, a fighter who, according to legend, defeated several opponents in a row while a prisoner in Burma in the eighteenth century. Thailand celebrates National Muay Thai Day on 17 March in his memory. Historians treat the episode as a founding legend rather than a documented record.

## The temples of Bangkok

The sport's great stages are two stadiums in the capital. Rajadamnern opened in 1945; Lumpinee in 1956, moving to a new site in 2014. Winning the title of one of these stadiums is, for a Thai fighter, the equivalent of a crown.

## From the ring to the retreat

In recent decades muay thai has also become a destination. Training camps in Bangkok, Phuket and Chiang Mai receive visitors from around the world, from professional athletes to executives who trade the traditional resort for weeks of training. It is a different kind of luxury: learning, at the source, an art that is at once combat, music and devotion.`,
    },
  },
];
