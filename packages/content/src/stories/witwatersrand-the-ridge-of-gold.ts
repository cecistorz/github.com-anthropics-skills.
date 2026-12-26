import { EDITORS, LAUNCH_DATE, plate, referenced, type Story } from "./shared.js";

export const story: Story = {
  slug: "witwatersrand-the-ridge-of-gold",
  section: "energy-mining",
  template: "feature",
  access: "open",
  title: { pt: "Witwatersrand: a serra do ouro", en: "Witwatersrand: the ridge of gold" },
  dek: {
    pt: "Em 1886, um garimpeiro encontrou ouro numa fazenda do Transvaal. Em poucos anos, ali havia uma cidade, uma nova aristocracia — e as minas mais profundas do mundo.",
    en: "In 1886, a prospector found gold on a farm in the Transvaal. Within a few years there stood a city, a new aristocracy — and the deepest mines in the world.",
  },
  byline: EDITORS, publishedAt: LAUNCH_DATE, updatedAt: LAUNCH_DATE,
  plate: plate("star", "cognac", "um veio dourado.", "a golden seam."),
  tags: ["gold", "mining", "south-africa", "history"],
  revisions: referenced,
  body: {
    pt: `A palavra Witwatersrand significa, em africâner, algo como a serra das águas brancas. Em 1886, ela passou a significar outra coisa. Numa fazenda chamada Langlaagte, no planalto do Transvaal, um garimpeiro chamado George Harrison identificou um afloramento de rocha com ouro. Ele vendeu sua concessão por pouco e seguiu viagem. Nunca soube o que tinha encontrado.

## Uma cidade em meses

O que havia debaixo da serra não era um filão comum, mas uma bacia imensa, inclinada para dentro da terra, que se revelaria uma das maiores fontes de ouro já descobertas. Ainda em 1886 foi demarcada Johannesburgo. Barracas viraram ruas; ruas viraram uma cidade que, em pouco mais de uma década, se tornou uma das maiores da África Austral.

O ouro do Rand era abundante, mas pobre e profundo. Extraí-lo exigia capital pesado, engenharia e processos químicos novos. Isso mudou quem enriqueceria ali: não o garimpeiro com sua bateia, mas o financista com acesso a Londres.

## Os Randlords

Assim nasceu uma aristocracia nova, a dos Randlords. Muitos vinham dos diamantes de Kimberley, como Cecil Rhodes, Alfred Beit e Barney Barnato. Construíram mansões em Londres, coleções de arte e fundações, e seus nomes passaram a circular nos mesmos salões que os da velha nobreza europeia.

A riqueza teve um custo humano e político enorme: trabalho migrante em condições duras, tensões que desembocaram na Guerra Anglo-Bôer e um sistema de exploração que marcou a história sul-africana por todo o século XX.

## O ouro do fundo da terra

A mineração seguiu o veio cada vez mais para baixo, e as minas da região figuram entre as mais profundas do planeta, a vários quilômetros da superfície. Boa parte do ouro que repousa hoje em cofres de bancos centrais e em joias de família saiu daquela serra. Poucas fortunas da era moderna deixaram uma marca tão literal: um buraco que desce até o calor das rochas.`,
    en: `In Afrikaans the word Witwatersrand means something like the ridge of white waters. In 1886 it came to mean something else. On a farm called Langlaagte, on the Transvaal plateau, a prospector named George Harrison identified an outcrop of gold-bearing rock. He sold his claim for little and moved on. He never knew what he had found.

## A city in months

What lay beneath the ridge was not an ordinary reef but an immense basin, dipping into the earth, that would prove one of the largest sources of gold ever discovered. Johannesburg was laid out that same year, 1886. Tents became streets; streets became a city that, in little more than a decade, was one of the largest in southern Africa.

The gold of the Rand was abundant but low-grade and deep. Extracting it required heavy capital, engineering and new chemical processes. That changed who would grow rich there: not the prospector with his pan, but the financier with access to London.

## The Randlords

So a new aristocracy was born, the Randlords. Many came from the diamonds of Kimberley, like Cecil Rhodes, Alfred Beit and Barney Barnato. They built London mansions, art collections and foundations, and their names began to circulate in the same drawing rooms as those of the old European nobility.

The wealth carried an enormous human and political cost: migrant labour in harsh conditions, tensions that led to the Anglo-Boer War and a system of exploitation that marked South African history for the whole twentieth century.

## Gold from the depths of the earth

Mining followed the reef ever deeper, and the region's mines are among the deepest on the planet, several kilometres below the surface. Much of the gold resting today in central-bank vaults and in family jewellery came out of that ridge. Few modern fortunes have left so literal a mark: a hole that descends into the heat of the rock.`,
  },
};
