import { EDITORS, LAUNCH_DATE, referenced, type Story } from "./shared.js";

export const story: Story = {
  slug: "biltmore-the-largest-house-in-america",
  section: "architecture-estates",
  template: "feature",
  access: "open",
  title: { pt: "Biltmore, a maior casa dos Estados Unidos", en: "Biltmore, the largest house in America" },
  dek: {
    pt: "Um herdeiro dos Vanderbilt construiu um castelo do Loire nas montanhas da Carolina do Norte. Mais de um século depois, a família ainda é dona dele.",
    en: "A Vanderbilt heir built a Loire château in the mountains of North Carolina. More than a century later, the family still owns it.",
  },
  byline: EDITORS, publishedAt: LAUNCH_DATE, updatedAt: LAUNCH_DATE,
  plate: { motif: "colonnade", tone: "green", caption: { pt: "a fachada de um castelo nas montanhas.", en: "a château façade in the mountains." } },
  tags: ["estates","architecture","family business","united states"],
  revisions: referenced,
  body: {
    pt: `Nas montanhas da Carolina do Norte, no fim de uma estrada de quase cinco quilômetros que serpenteia entre florestas, ergue-se uma casa que parece ter sido transportada do vale do Loire. Tem cerca de 250 cômodos, uma fachada de pedra calcária com torres e telhados íngremes, e uma área construída que passa de 16 mil metros quadrados. É a Biltmore, a maior residência particular dos Estados Unidos, construída por um herdeiro da família mais rica da Era Dourada americana, e ainda hoje nas mãos dos seus descendentes.

## O neto do comodoro

George Washington Vanderbilt II era neto de Cornelius Vanderbilt, o comodoro, que fizera uma das maiores fortunas do século XIX com navios a vapor e ferrovias. Ao contrário dos irmãos, que construíam palacetes na Quinta Avenida e em Newport, George era um homem reservado, leitor voraz e colecionador de livros e de arte. Numa viagem às montanhas de Asheville, em meados da década de 1880, encantou-se com a paisagem e o clima ameno, e começou a comprar terras.

Chegou a reunir dezenas de milhares de hectares. Ali decidiu construir não apenas uma casa, mas uma propriedade completa, nos moldes das grandes casas de campo europeias, capaz de se sustentar com agricultura, florestas e criação de animais.

## Um castelo francês nos Apalaches

Para desenhar a casa, Vanderbilt chamou Richard Morris Hunt, o arquiteto preferido da sua família, primeiro americano formado na École des Beaux-Arts de Paris. Hunt inspirou-se nos castelos renascentistas do Loire, como Blois e Chambord. A obra começou em 1889 e mobilizou centenas de operários; uma ferrovia particular foi construída só para levar o material até o canteiro.

Para os jardins e a paisagem, Vanderbilt contratou Frederick Law Olmsted, o criador do Central Park de Nova York, já idoso. Biltmore foi um dos seus últimos grandes projetos: jardins formais junto à casa, bosques desenhados para parecer naturais e a longa estrada de acesso que esconde a casa até o último instante.

A residência foi inaugurada na véspera do Natal de 1895. Tinha luz elétrica, aquecimento central, elevadores, refrigeração, uma piscina interna aquecida e uma biblioteca com cerca de dez mil volumes. Para a época, era o auge do conforto moderno escondido atrás de fachadas do século XVI.

> As grandes casas não são feitas para uma vida. São feitas para atravessar várias.

## O berço da silvicultura americana

As terras de Biltmore tinham sido exploradas e desmatadas durante décadas. Por sugestão de Olmsted, Vanderbilt contratou o jovem Gifford Pinchot para recuperar as florestas com métodos científicos, uma novidade no país. Mais tarde, o alemão Carl Schenck assumiu o trabalho e fundou na propriedade, em 1898, a primeira escola de engenharia florestal dos Estados Unidos.

Depois da morte de George, em 1914, a viúva, Edith, vendeu ao governo federal uma grande parte da floresta, que se tornou o núcleo da Floresta Nacional de Pisgah. O luxo de um herdeiro acabou por criar um dos primeiros grandes espaços de conservação do país.

## A casa abre as portas

Em 1930, em plena Grande Depressão, a filha de George, Cornelia, e o marido, John Cecil, abriram a casa à visitação pública, a pedido da cidade de Asheville, que esperava atrair turistas. Durante a Segunda Guerra Mundial, Biltmore abrigou em segredo obras da National Gallery of Art de Washington, protegidas de um eventual ataque.

## Um patrimônio que se sustenta

Hoje, a propriedade pertence aos descendentes de Vanderbilt e funciona como um negócio familiar: recebe visitantes durante todo o ano, produz vinho na sua própria vinícola e mantém hotéis no terreno. A casa continua a ser a maior residência particular do país.

A história de Biltmore ensina algo que as grandes famílias europeias sabem há séculos: uma residência histórica só sobrevive se encontrar uma função. Vanderbilt construiu um castelo para viver em reclusão. Os seus netos transformaram-no num lugar que se paga sozinho, e foi isso que o salvou.`,
    en: `In the mountains of North Carolina, at the end of a road of almost five kilometres that winds through forest, stands a house that looks as if it had been carried over from the Loire valley. It has some 250 rooms, a limestone façade with towers and steep roofs, and a floor area of more than 16,000 square metres. It is Biltmore, the largest private residence in the United States, built by an heir of the richest family of America's Gilded Age, and still in the hands of his descendants today.

## The commodore's grandson

George Washington Vanderbilt II was a grandson of Cornelius Vanderbilt, the commodore, who had made one of the greatest fortunes of the nineteenth century from steamships and railways. Unlike his brothers, who built mansions on Fifth Avenue and in Newport, George was a reserved man, a voracious reader and a collector of books and art. On a trip to the mountains around Asheville in the mid-1880s he fell for the landscape and the mild climate, and began buying land.

He came to assemble tens of thousands of hectares. There he decided to build not just a house but a complete estate, on the model of the great European country houses, able to support itself through farming, forestry and livestock.

## A French château in the Appalachians

To design the house Vanderbilt called on Richard Morris Hunt, his family's favourite architect and the first American to train at the École des Beaux-Arts in Paris. Hunt drew on the Renaissance châteaux of the Loire, such as Blois and Chambord. Work began in 1889 and employed hundreds of workers; a private railway was built just to carry materials to the site.

For the gardens and landscape Vanderbilt hired Frederick Law Olmsted, the creator of New York's Central Park, by then an old man. Biltmore was one of his last great projects: formal gardens by the house, woods designed to look natural and the long approach road that hides the house until the last moment.

The residence was opened on Christmas Eve 1895. It had electric light, central heating, lifts, refrigeration, a heated indoor swimming pool and a library of some ten thousand volumes. For its time it was the height of modern comfort hidden behind sixteenth-century façades.

> Great houses are not made for one life. They are made to outlast several.

## The cradle of American forestry

Biltmore's land had been logged and cleared for decades. At Olmsted's suggestion Vanderbilt hired the young Gifford Pinchot to restore the forests by scientific methods, a novelty in the country. Later the German Carl Schenck took over the work and founded on the estate, in 1898, the first school of forestry in the United States.

After George's death in 1914 his widow, Edith, sold a large part of the forest to the federal government, which became the core of Pisgah National Forest. An heir's luxury ended up creating one of the country's first great conservation areas.

## The house opens its doors

In 1930, in the depths of the Great Depression, George's daughter Cornelia and her husband John Cecil opened the house to visitors, at the request of the city of Asheville, which hoped to attract tourists. During the Second World War Biltmore secretly sheltered works from the National Gallery of Art in Washington, protected from a possible attack.

## A heritage that pays its way

Today the estate belongs to Vanderbilt's descendants and is run as a family business: it receives visitors all year round, makes wine at its own winery and runs hotels on the grounds. The house remains the largest private residence in the country.

Biltmore's story teaches something the great European families have known for centuries: a historic residence survives only if it finds a purpose. Vanderbilt built a château in which to live in seclusion. His grandchildren turned it into a place that pays for itself, and that is what saved it.`,
  },
};
