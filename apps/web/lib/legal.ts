import type { Locale } from "@hlj/content";

/**
 * Who answers for the data (LGPD art. 41, GDPR arts. 13 and 37). Facts only the publisher knows:
 * while any is null, the legal pages say plainly that it is still to be filled in. Never guess them.
 */
export const CONTROLLER: { name: string | null; registration: string | null; email: string | null } = {
  name: null,
  registration: null,
  email: null,
};
export const controllerReady = Boolean(CONTROLLER.name && CONTROLLER.registration && CONTROLLER.email);

/** Date of the last change to either text. Update it together with the copy below. */
export const LEGAL_UPDATED = "2026-12-27";

type Item = { id: string; title: string; paragraphs: string[] };
type StoredRow = { name: string; purpose: string; kind: string; duration: string };
type LegalPage = { kicker: string; title: string; intro: string; items: Item[] };

export const legalUi: Record<Locale, {
  updated: string; pending: string; contact: string; responsible: string; registration: string; missing: string;
  stored: { caption: string; name: string; purpose: string; kind: string; duration: string; rows: StoredRow[] };
  clear: { title: string; text: string; action: string; done: string; failed: string };
}> = {
  pt: {
    updated: "Atualizado em",
    pending: "A preencher antes do lançamento: os dados do responsável por este site ainda não foram informados.",
    contact: "Contato para privacidade", responsible: "Responsável (controlador)", registration: "Registro", missing: "a informar",
    stored: {
      caption: "O que o site guarda no seu navegador", name: "Nome", purpose: "Para que serve", kind: "Onde fica", duration: "Por quanto tempo",
      rows: [
        { name: "hlj-theme", purpose: "Lembra o tema claro ou escuro que você escolheu.", kind: "Armazenamento local; não é enviado", duration: "Até você apagar" },
        { name: "hlj-library", purpose: "Guarda as matérias que você salvou.", kind: "Armazenamento local; não é enviado", duration: "Até você apagar" },
        { name: "hlj-locale", purpose: "Lembra o idioma quando você o troca.", kind: "Cookie próprio", duration: "1 ano" },
      ],
    },
    clear: {
      title: "Apagar o que está neste dispositivo", text: "Remove o tema, o idioma e as matérias salvas deste navegador. Não dá para desfazer.",
      action: "Apagar meus dados daqui", done: "Pronto. Nada deste site ficou guardado neste navegador.", failed: "O navegador não permitiu apagar tudo. Limpe os dados deste site nas configurações do navegador.",
    },
  },
  en: {
    updated: "Updated",
    pending: "To be completed before launch: the details of the party responsible for this site have not been provided yet.",
    contact: "Privacy contact", responsible: "Controller", registration: "Registration", missing: "to be provided",
    stored: {
      caption: "What the site stores in your browser", name: "Name", purpose: "What it is for", kind: "Where it lives", duration: "How long",
      rows: [
        { name: "hlj-theme", purpose: "Remembers the light or dark theme you chose.", kind: "Local storage; never sent", duration: "Until you clear it" },
        { name: "hlj-library", purpose: "Keeps the stories you saved.", kind: "Local storage; never sent", duration: "Until you clear it" },
        { name: "hlj-locale", purpose: "Remembers the language when you switch it.", kind: "First-party cookie", duration: "1 year" },
      ],
    },
    clear: {
      title: "Clear what is on this device", text: "Removes the theme, the language and your saved stories from this browser. This cannot be undone.",
      action: "Clear my data here", done: "Done. Nothing from this site is stored in this browser.", failed: "The browser did not allow everything to be cleared. Clear this site’s data in your browser settings.",
    },
  },
};

export const privacy: Record<Locale, LegalPage> = {
  pt: {
    kicker: "Seus dados",
    title: "Privacidade",
    intro: "Ler este jornal não exige cadastro. Não rastreamos, não fazemos perfil e não vendemos dados.",
    items: [
      { id: "summary", title: "O que não fazemos", paragraphs: ["Não usamos cookies de rastreamento, ferramentas de análise, pixels, publicidade de terceiros nem fontes ou scripts carregados de outros sites. Por isso não há aviso de cookies: não existe nada opcional para aceitar ou recusar."] },
      { id: "device", title: "O que fica no seu navegador", paragraphs: ["Só o necessário para lembrar escolhas que você mesmo fez. A tabela abaixo é a lista completa para quem lê o jornal. A busca também acontece no seu dispositivo: o que você digita não é enviado, a não ser que você abra um endereço que já traga o termo (?q=)."] },
      { id: "server", title: "O que o servidor recebe", paragraphs: ["Como em qualquer site, seu navegador envia o endereço IP e dados técnicos do pedido para que a página chegue até você. A nossa aplicação não grava o endereço IP nos seus registros de acesso. O provedor de hospedagem pode mantê-los por razões de segurança e porque o Marco Civil da Internet (Lei 12.965/2014, art. 15) manda guardar data, hora e IP dos acessos por 6 meses, em sigilo.", "A base legal é o legítimo interesse em entregar o site e mantê-lo seguro (LGPD, art. 7º, IX; GDPR, art. 6(1)(f))."] },
      { id: "newsletter", title: "A edição da manhã por e-mail", paragraphs: ["Se você se inscrever, guardamos o seu e-mail, o idioma escolhido, a data do seu consentimento e o registro de cada envio. A base legal é o seu consentimento (LGPD, art. 7º, I; GDPR, art. 6(1)(a)). Só enviamos depois que você confirma pelo link que chega ao seu e-mail.", "Inscrição não confirmada é apagada em 7 dias. Todo e-mail traz um link para cancelar, e cancelar apaga o seu endereço e os registros de envio na hora. Não medimos abertura nem cliques. O provedor que entrega os e-mails recebe o seu endereço apenas para isso."] },
      { id: "incidents", title: "Cópias de segurança e incidentes", paragraphs: ["O banco de dados tem cópias de segurança cifradas, apagadas em até 14 dias. Até lá, um endereço que você cancelou ainda existe dentro delas, sem uso.", "Se houver um incidente com risco relevante para você, avisamos você e a ANPD em até 3 dias úteis (Resolução CD/ANPD 15/2024) e, quando o GDPR se aplicar, a autoridade europeia em até 72 horas."] },
      { id: "automation", title: "Inteligência artificial e leitura em voz alta", paragraphs: ["A redação automatizada pesquisa e escreve com inteligência artificial a partir de fontes públicas. Nenhum dado de leitor é enviado a ela.", "O botão “Ouvir” usa as vozes do seu próprio aparelho. Alguns navegadores geram certas vozes pela internet: nesse caso, o texto da matéria, que já é público, passa pelo fabricante do navegador."] },
      { id: "newsroom", title: "Equipe da redação", paragraphs: ["Quem trabalha no Studio, nossa área interna, tem conta com nome, e-mail, senha guardada apenas em forma cifrada irreversível e, quando ativado, um segundo fator. Guardamos as sessões abertas, com o tipo de navegador, e um histórico de ações editoriais, para proteger as contas e a integridade do que publicamos. Um cookie de sessão (__Host-hlj_studio) mantém o acesso por até 12 horas, e o registro da sessão é apagado 30 dias depois que ela termina. Outro cookie (__Host-hlj_studio_browser) reconhece por um ano o navegador de cada pessoa, para avisá-la por e-mail quando a conta é aberta em um navegador novo. Também avisamos quando a senha é trocada."] },
      { id: "sharing", title: "Com quem compartilhamos", paragraphs: ["Com os provedores que hospedam o site e o banco de dados, apenas para mantê-los no ar, e com autoridades quando a lei obrigar. Se algum provedor estiver fora do Brasil, a transferência seguirá as regras da LGPD e do GDPR."] },
      { id: "rights", title: "Seus direitos", paragraphs: ["Você pode pedir confirmação do tratamento, acesso, correção, portabilidade, eliminação, informação sobre compartilhamento e oposição (LGPD, art. 18; GDPR, arts. 15 a 22). Basta escrever para o contato de privacidade desta página. Também é possível reclamar à Autoridade Nacional de Proteção de Dados (ANPD) ou à autoridade do seu país."] },
      { id: "changes", title: "Mudanças", paragraphs: ["Se passarmos a tratar outros dados, por exemplo com a abertura do Inner Circle, esta página muda antes, com nova data. O que depender do seu consentimento será pedido de forma clara."] },
    ],
  },
  en: {
    kicker: "Your data",
    title: "Privacy",
    intro: "Reading this journal requires no account. We do not track you, profile you or sell data.",
    items: [
      { id: "summary", title: "What we do not do", paragraphs: ["We use no tracking cookies, analytics tools, pixels, third-party advertising, or fonts and scripts loaded from other sites. That is why there is no cookie banner: there is nothing optional to accept or refuse."] },
      { id: "device", title: "What stays in your browser", paragraphs: ["Only what is needed to remember choices you made yourself. The table below is the full list for readers. Search also runs on your device: what you type is not sent, unless you open an address that already carries the term (?q=)."] },
      { id: "server", title: "What the server receives", paragraphs: ["As with any website, your browser sends its IP address and technical details of the request so the page can reach you. Our application does not write the IP address to its access logs. The hosting provider may keep it for security reasons and because Brazil’s internet law (Lei 12.965/2014, art. 15) requires the date, time and IP address of each access to be kept confidentially for 6 months.", "The legal basis is our legitimate interest in delivering the site and keeping it secure (LGPD, art. 7, IX; GDPR, art. 6(1)(f))."] },
      { id: "newsletter", title: "The morning edition by e-mail", paragraphs: ["If you subscribe, we keep your e-mail address, your chosen language, the date of your consent and a record of each delivery. The legal basis is your consent (LGPD, art. 7, I; GDPR, art. 6(1)(a)). We only write to you after you confirm through the link sent to your inbox.", "An unconfirmed sign-up is erased within 7 days. Every e-mail carries an unsubscribe link, and unsubscribing erases your address and the delivery records at once. We do not measure opens or clicks. The provider that delivers the e-mails receives your address for that purpose only."] },
      { id: "incidents", title: "Backups and incidents", paragraphs: ["The database has encrypted backups, erased within 14 days. Until then, an address you unsubscribed still exists inside them, unused.", "If an incident poses a relevant risk to you, we notify you and Brazil’s data protection authority (ANPD) within 3 business days (Resolution CD/ANPD 15/2024) and, where the GDPR applies, the European authority within 72 hours."] },
      { id: "automation", title: "Artificial intelligence and reading aloud", paragraphs: ["The automated newsroom researches and writes with artificial intelligence from public sources. No reader data is ever sent to it.", "The “Listen” button uses the voices of your own device. Some browsers generate certain voices online: in that case the story’s text, which is already public, passes through the browser’s maker."] },
      { id: "newsroom", title: "Newsroom staff", paragraphs: ["People who work in the Studio, our internal area, have an account with a name, an e-mail address, a password kept only as an irreversible hash and, once enabled, a second factor. We keep open sessions, with the type of browser, and a history of editorial actions, to protect accounts and the integrity of what we publish. A session cookie (__Host-hlj_studio) keeps them signed in for up to 12 hours, and the record of the session is erased 30 days after it ends. Another cookie (__Host-hlj_studio_browser) recognises each person's browser for one year, so that we can e-mail them when their account is opened in a new browser. We also e-mail them when their password is changed."] },
      { id: "sharing", title: "Who we share with", paragraphs: ["The providers that host the site and its database, only to keep them running, and authorities where the law requires it. If a provider is outside Brazil, the transfer will follow the LGPD and the GDPR."] },
      { id: "rights", title: "Your rights", paragraphs: ["You may ask for confirmation of processing, access, correction, portability, erasure, information on sharing, and you may object (LGPD, art. 18; GDPR, arts. 15 to 22). Write to the privacy contact on this page. You may also complain to Brazil’s data protection authority (ANPD) or to the authority in your country."] },
      { id: "changes", title: "Changes", paragraphs: ["If we begin to process other data, for example when the Inner Circle opens, this page changes first, with a new date. Anything that depends on your consent will be asked for clearly."] },
    ],
  },
};

export const terms: Record<Locale, LegalPage> = {
  pt: {
    kicker: "Regras da casa",
    title: "Termos de uso",
    intro: "O que você pode esperar deste jornal e o que pedimos em troca.",
    items: [
      { id: "use", title: "Uso do site", paragraphs: ["A leitura é livre e não exige conta. Pedimos que não tente contornar a segurança, sobrecarregar o serviço ou acessar a área interna da redação sem autorização."] },
      { id: "content", title: "Direitos autorais", paragraphs: ["Textos, ilustrações e a identidade visual pertencem ao High Luxury Journal ou são usados com licença. Você pode compartilhar os endereços e citar trechos com crédito e link. Para reproduzir uma matéria inteira, peça autorização."] },
      { id: "information", title: "Informação, não aconselhamento", paragraphs: ["O conteúdo é jornalístico. Não é recomendação de investimento nem orientação jurídica, fiscal ou de compra. Procure um profissional antes de decidir."] },
      { id: "brands", title: "Marcas citadas", paragraphs: ["Nomes e marcas mencionados pertencem aos seus titulares e aparecem em contexto editorial. A menção não indica parceria, patrocínio ou endosso."] },
      { id: "corrections", title: "Erros e correções", paragraphs: ["Trabalhamos para publicar informação correta, mas erros acontecem. Quando os encontramos, corrigimos em público, no histórico editorial da matéria."] },
      { id: "membership", title: "The Inner Circle", paragraphs: ["As adesões ainda não estão abertas e este site não recebe pagamentos. Quando abrirem, terão condições próprias, apresentadas antes de qualquer cobrança."] },
      { id: "availability", title: "Disponibilidade", paragraphs: ["O site pode mudar ou ficar fora do ar para manutenção. Links para outros sites levam a páginas que não controlamos."] },
      { id: "law", title: "Lei aplicável", paragraphs: ["Estes termos seguem a lei brasileira, sem afastar os direitos que a lei do seu país garante a você como consumidor."] },
    ],
  },
  en: {
    kicker: "House rules",
    title: "Terms of use",
    intro: "What you can expect from this journal, and what we ask in return.",
    items: [
      { id: "use", title: "Using the site", paragraphs: ["Reading is free and requires no account. We ask that you do not try to bypass security, overload the service or enter the newsroom’s internal area without authorisation."] },
      { id: "content", title: "Copyright", paragraphs: ["Texts, illustrations and the visual identity belong to the High Luxury Journal or are used under licence. You may share addresses and quote passages with credit and a link. To reproduce a full story, ask for permission."] },
      { id: "information", title: "Information, not advice", paragraphs: ["Our content is journalism. It is not investment advice, nor legal, tax or purchasing guidance. Speak to a professional before you decide."] },
      { id: "brands", title: "Brands we mention", paragraphs: ["Names and trademarks belong to their owners and appear in an editorial context. A mention does not imply partnership, sponsorship or endorsement."] },
      { id: "corrections", title: "Errors and corrections", paragraphs: ["We work to publish accurate information, but errors happen. When we find them, we correct them in public, in the story’s editorial history."] },
      { id: "membership", title: "The Inner Circle", paragraphs: ["Membership is not yet open and this site takes no payments. When it opens, it will have its own conditions, shown before any charge."] },
      { id: "availability", title: "Availability", paragraphs: ["The site may change or go offline for maintenance. Links to other sites lead to pages we do not control."] },
      { id: "law", title: "Governing law", paragraphs: ["These terms follow Brazilian law, without removing the rights that the law of your country grants you as a consumer."] },
    ],
  },
};
