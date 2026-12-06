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
      { id: "ai", title: "Inteligência artificial", text: "Ferramentas de IA podem apoiar pesquisa, tradução e revisão. Nenhum conteúdo jornalístico gerado por IA é publicado sem revisão e responsabilidade humanas." },
      { id: "imagery", title: "Imagens", text: "Até que tenhamos fotografia original licenciada, usamos ilustrações desenhadas pelo nosso estúdio e identificadas como tal. Não usamos fotografia genérica de banco de imagens." },
      { id: "privacy", title: "Privacidade", text: "Este site não usa cookies de rastreamento nem ferramentas de publicidade de terceiros. Preferências de tema, idioma e matérias salvas ficam apenas no seu dispositivo." },
      { id: "launch", title: "Edição de lançamento", text: "Os artigos desta primeira edição são textos de referência, atemporais, assinados pela redação. A cobertura diária de notícias começa com a operação do nosso sistema editorial." },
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
      { id: "ai", title: "Artificial intelligence", text: "AI tools may support research, translation and copy-editing. No AI-generated journalism is published without human review and accountability." },
      { id: "imagery", title: "Imagery", text: "Until we hold original licensed photography, we use illustrations drawn by our studio and labelled as such. We do not use generic stock photography." },
      { id: "privacy", title: "Privacy", text: "This site uses no tracking cookies and no third-party advertising tools. Theme, language and saved stories stay on your device." },
      { id: "launch", title: "Launch edition", text: "The articles in this first edition are evergreen reference pieces bylined by the newsroom. Daily news coverage begins once our editorial system is in operation." },
    ],
  },
};
