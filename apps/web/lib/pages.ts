import type { Locale } from "@hlj/content";

/** Long-form institutional copy for the Inner Circle and Editorial Standards pages. */
export const innerCircle: Record<Locale, { kicker: string; title: string; intro: string; status: string; pillars: { title: string; text: string }[]; principlesTitle: string; principles: string[] }> = {
  pt: {
    kicker: "The Private Edition",
    title: "The Inner Circle",
    intro: "Uma camada de membros pensada para leitores que valorizam profundidade, discrição e acesso. A exclusividade que propomos é sustentada por trabalho editorial — nunca por escassez fabricada.",
    status: "Estado atual: em preparação. As adesões ainda não estão abertas, e nenhum pagamento é solicitado neste site. A abertura será anunciada nesta página.",
    pillars: [
      { title: "Briefings privados", text: "The Morning Brief e análises reservadas sobre mercados de arte, relojoaria, joalheria e patrimônio." },
      { title: "Acesso antecipado", text: "As grandes reportagens e a Annual Edition, antes da publicação aberta." },
      { title: "Biblioteca pessoal", text: "Coleções de matérias e preferências de leitura — já disponível neste dispositivo, sem conta." },
      { title: "Agenda e encontros", text: "Conversas com editores e convites para eventos culturais, quando houver." },
    ],
    principlesTitle: "Princípios",
    principles: [
      "Sem contadores falsos, prazos artificiais ou mecanismos enganosos de conversão.",
      "Cancelamento tão simples quanto a adesão.",
      "Coleta mínima de dados; perfis privados por padrão; nenhuma venda de dados.",
      "Controle de acesso verificado no servidor, nunca apenas na interface.",
      "Autenticação resistente a phishing (passkeys) prevista desde a primeira versão.",
    ],
  },
  en: {
    kicker: "The Private Edition",
    title: "The Inner Circle",
    intro: "A membership layer for readers who value depth, discretion and access. The exclusivity we propose is sustained by editorial work — never by manufactured scarcity.",
    status: "Current status: in preparation. Membership is not yet open, and no payment is requested on this site. The opening will be announced on this page.",
    pillars: [
      { title: "Private briefings", text: "The Morning Brief and reserved analysis of the art, watch, jewellery and heritage markets." },
      { title: "Early access", text: "Major reporting and the Annual Edition, ahead of open publication." },
      { title: "Personal library", text: "Story collections and reading preferences — already available on this device, with no account." },
      { title: "Calendar & gatherings", text: "Conversations with editors and invitations to cultural events, where they take place." },
    ],
    principlesTitle: "Principles",
    principles: [
      "No fake counters, artificial deadlines or deceptive conversion tactics.",
      "Cancelling is as simple as joining.",
      "Minimal data collection; private profiles by default; no sale of data.",
      "Access control enforced on the server, never only in the interface.",
      "Phishing-resistant authentication (passkeys) planned from the first release.",
    ],
  },
};

export const standards: Record<Locale, { kicker: string; title: string; intro: string; items: { id: string; title: string; text: string }[] }> = {
  pt: {
    kicker: "Transparência",
    title: "Padrões editoriais",
    intro: "A autoridade de uma publicação se constrói com método. Estes são os compromissos que regem o High Luxury Journal.",
    items: [
      { id: "independence", title: "Independência", text: "As decisões editoriais são tomadas pela redação. Anunciantes, parceiros e personalidades citadas não aprovam, revisam nem encomendam reportagens." },
      { id: "separation", title: "Jornalismo, opinião e conteúdo comercial", text: "Os três são separados e identificados de forma explícita. Opinião é rotulada como opinião. Conteúdo patrocinado, quando existir, será sinalizado como tal, em design distinto, e nunca assinado pela redação." },
      { id: "facts", title: "Verificação", text: "Datas, valores e atribuições são verificados em fontes primárias ou em registros amplamente estabelecidos. Quando tradição e documentos divergem, dizemos isso no texto. Não inventamos citações, fontes ou personagens." },
      { id: "corrections", title: "Correções", text: "Erros são corrigidos publicamente. Cada artigo exibe um histórico editorial com a data e a natureza de cada atualização ou correção." },
      { id: "sources", title: "Política de fontes", text: "Cada fato vem de uma fonte identificável: documentos, comunicados oficiais, registros públicos ou veículos jornalísticos estabelecidos. Preferimos fontes primárias. Não publicamos boatos nem informações de fontes que não possamos verificar, e não reproduzimos textos de terceiros: citamos e atribuímos." },
      { id: "ai", title: "Inteligência artificial", text: "Usamos inteligência artificial de duas formas, e dizemos isso abertamente. Primeiro, a redação automatizada: uma matéria por dia é pesquisada, escrita e checada com IA, sem revisão humana prévia, por decisão da direção. Ela só é publicada com pelo menos duas fontes independentes, sem citações diretas, sem trechos copiados das fontes e depois de uma checagem automática de fatos; quando algo falha, nada é publicado. Essas matérias são identificadas como tal e listam as suas fontes. Segundo, a edição de lançamento: as reportagens de referência e os textos de opinião publicados no lançamento foram redigidos com IA (o modelo Claude, da Anthropic), por encomenda da direção, a partir do registro histórico público, e também não passaram por revisão humana prévia. Eles seguem as mesmas regras: nenhuma citação, fonte ou personagem inventado; quando tradição e documentos divergem, o texto diz isso; as fotografias foram escolhidas entre obras em domínio público ou com licença aberta, com crédito. Os textos de opinião expressam a linha editorial definida pela direção. Encontrou um erro? Corrigimos publicamente, com data e explicação." },
      { id: "imagery", title: "Imagens", text: "Usamos obras em domínio público ou com licença aberta (como acervos de museus e o Wikimedia Commons) e, quando existirem, fotografias próprias. Cada imagem tem relação direta com a matéria e traz autoria, licença e origem; a lista completa está na página de créditos fotográficos. Não usamos imagens sintéticas no lugar de documentação nem fotografia genérica de banco de imagens. Quando não há imagem pertinente, a matéria é apresentada só com tipografia." },
      { id: "masthead", title: "Expediente e contato", text: "A composição do expediente e o endereço de contato da redação serão publicados pela direção do jornal. Até lá, as matérias são assinadas institucionalmente. Não atribuímos textos a jornalistas que não existam." },
      { id: "privacy", title: "Privacidade", text: "Este site não usa cookies de rastreamento nem ferramentas de publicidade de terceiros. Preferências de tema, idioma e matérias salvas ficam apenas no seu dispositivo." },
      { id: "launch", title: "Edição de lançamento", text: "Os artigos desta primeira edição são textos de referência, atemporais, assinados institucionalmente e redigidos com inteligência artificial, como explica a seção sobre IA acima. A cobertura diária de notícias começa com a operação da nossa redação automatizada." },
    ],
  },
  en: {
    kicker: "Transparency",
    title: "Editorial standards",
    intro: "A publication’s authority is built on method. These are the commitments that govern the High Luxury Journal.",
    items: [
      { id: "independence", title: "Independence", text: "Editorial decisions are made by the newsroom. Advertisers, partners and people we write about do not approve, review or commission stories." },
      { id: "separation", title: "Journalism, opinion and commercial content", text: "The three are kept apart and explicitly labelled. Opinion is labelled as opinion. Sponsored content, if it ever appears, will be marked as such, in a distinct design, and never bylined by the newsroom." },
      { id: "facts", title: "Verification", text: "Dates, figures and attributions are checked against primary sources or the established record. Where tradition and documents diverge, we say so. We do not invent quotes, sources or characters." },
      { id: "corrections", title: "Corrections", text: "Errors are corrected publicly. Every article shows an editorial history with the date and nature of each update or correction." },
      { id: "sources", title: "Sources policy", text: "Every fact comes from an identifiable source: documents, official statements, public records or established news organisations. We prefer primary sources. We do not publish rumours or information from sources we cannot verify, and we do not reproduce other people's texts: we quote and attribute." },
      { id: "ai", title: "Artificial intelligence", text: "We use artificial intelligence in two ways, and we say so openly. First, the automated newsroom: one story a day is researched, written and checked with AI, without prior human review, by decision of the publisher. It is published only with at least two independent sources, no direct quotations, no wording copied from the sources and after an automated fact check; when anything fails, nothing is published. These stories are labelled as such and list their sources. Second, the launch edition: the reference features and opinion pieces published at launch were drafted with AI (Anthropic's Claude model), commissioned by the publisher, from the public historical record, and they too were not reviewed by a person beforehand. They follow the same rules: no invented quotations, sources or characters; where tradition and documents diverge, the text says so; photographs were chosen from public-domain or openly licensed works, with credit. The opinion pieces express the editorial line set by the publisher. Found an error? We correct it publicly, with a date and an explanation." },
      { id: "imagery", title: "Imagery", text: "We use public-domain or openly licensed works (such as museum collections and Wikimedia Commons) and, where it exists, our own photography. Every image relates directly to its story and carries its author, licence and source; the full list is on the photo credits page. We never use synthetic images in place of documentation, nor generic stock photography. Where no pertinent image exists, the story is presented in type alone." },
      { id: "masthead", title: "Masthead and contact", text: "The composition of the masthead and the newsroom's contact address will be published by the journal's management. Until then, stories carry institutional bylines. We never attribute texts to journalists who do not exist." },
      { id: "privacy", title: "Privacy", text: "This site uses no tracking cookies and no third-party advertising tools. Theme, language and saved stories stay on your device." },
      { id: "launch", title: "Launch edition", text: "The articles in this first edition are evergreen reference pieces, with institutional bylines, drafted with artificial intelligence as explained in the section on AI above. Daily news coverage begins once our automated newsroom is in operation." },
    ],
  },
};
