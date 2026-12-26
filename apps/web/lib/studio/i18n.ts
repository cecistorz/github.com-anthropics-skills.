/** Studio interface strings. Every string exists in both languages (project rule). */
export type StudioLang = "pt" | "en";

const pt = {
  title: "Studio",
  subtitle: "Centro de comando editorial",
  nav: { overview: "Visão geral", articles: "Matérias", newArticle: "Nova matéria", frontPage: "Primeira página", users: "Equipe", audit: "Auditoria", account: "Minha conta", site: "Ver o jornal", logout: "Sair" },
  login: {
    heading: "Acesso da redação",
    intro: "Área reservada à equipe editorial. Todas as ações são registradas.",
    email: "E-mail", password: "Senha", totp: "Código do autenticador (6 dígitos)", submit: "Entrar",
    invalid: "Credenciais inválidas.", invalidMfa: "Código inválido ou já utilizado. Aguarde o próximo.",
    mfaRequired: "Informe o código do seu aplicativo autenticador.", throttled: "Muitas tentativas. Aguarde um minuto.",
  },
  unavailable: { heading: "Studio indisponível", text: "O site não está conectado à API da redação. Em modo estático, a edição de lançamento é servida diretamente do pacote de conteúdo." },
  common: {
    loading: "Carregando…", save: "Salvar", saving: "Salvando…", saved: "Salvo", cancel: "Cancelar", retry: "Tentar novamente",
    error: "Algo deu errado. A ação não foi concluída.", conflict: "Outra pessoa salvou esta matéria antes de você. Recarregue para ver a versão atual.",
    forbidden: "Seu papel não permite esta ação.", mfaNeeded: "Esta ação exige autenticação em dois fatores. Ative-a em Minha conta.",
    sessionExpired: "Sua sessão expirou. Entre novamente.", wrongPassword: "A senha atual não confere.", none: "—", pt: "Português", en: "English", previous: "Anterior", next: "Próxima", search: "Buscar",
    language: "Idioma da interface",
  },
  status: { draft: "Rascunho", in_review: "Em revisão", approved: "Aprovada", scheduled: "Agendada", published: "Publicada", retracted: "Retirada" },
  actions: { submit: "Enviar para revisão", request_changes: "Pedir alterações", approve: "Aprovar", schedule: "Agendar", publish: "Publicar agora", unschedule: "Cancelar agendamento", retract: "Retirar" },
  roles: { contributor: "Colaborador", editor: "Editor", chief_editor: "Editor-chefe", admin: "Administrador" },
  overview: { heading: "Visão geral", pipeline: "Fluxo editorial", upcoming: (n: number) => (n === 1 ? "1 matéria agendada para publicação futura." : `${n} matérias agendadas para publicação futura.`), recent: "Últimas alterações", mfaWarn: "Você ainda não ativou a autenticação em dois fatores." },
  list: { heading: "Matérias", all: "Todas", mine: "Apenas minhas", empty: "Nenhuma matéria encontrada.", updatedBy: "por", total: (n: number) => `${n} ${n === 1 ? "matéria" : "matérias"}`, col: { title: "Título", section: "Seção", status: "Estado", updated: "Atualizada" } },
  editor: {
    newHeading: "Nova matéria", editHeading: "Editar matéria", meta: "Identificação", slug: "Endereço (slug)", slugHint: "Minúsculas, números e hífens. Não pode mudar após a publicação.",
    section: "Seção", template: "Formato", templates: { feature: "Reportagem", longform: "Longa-metragem", opinion: "Opinião" },
    access: "Acesso", accessOpen: "Aberto", accessMembers: "Membros", title: "Título", dek: "Linha fina", byline: "Assinatura", body: "Texto",
    bodyHint: "Parágrafos separados por linha em branco. “## ” abre um intertítulo; “> ” uma citação em destaque.",
    plate: "Prancha ilustrada", motif: "Motivo", tone: "Tom", caption: "Legenda", tags: "Etiquetas", tagsHint: "Separadas por vírgula (minúsculas e hífens).",
    preview: "Pré-visualização", previewLang: "Idioma da prévia", words: (n: number) => `${n} palavras`, version: (n: number) => `Versão ${n}`,
    workflow: "Fluxo", history: "Histórico de versões", note: "Nota (nos dois idiomas)", notePt: "Nota em português", noteEn: "Nota em inglês", reasonPt: "Justificativa em português", reasonEn: "Justificativa em inglês", publishAt: "Publicar em",
    revisionKind: "Tipo de alteração", revisionUpdated: "Atualização", revisionCorrection: "Correção",
    liveWarning: "Esta matéria está publicada. Toda alteração é mostrada aos leitores no histórico editorial, com a nota abaixo.",
    incomplete: "Campos incompletos:", created: "Matéria criada.", retractedFinal: "Matérias retiradas não podem ser editadas.", unsaved: "Alterações não salvas",
    confirmRetract: "Retirar esta matéria do ar? O endereço permanece com um aviso de retratação.",
  },
  front: { heading: "Primeira página", intro: "Atribua matérias publicadas a cada posição. Posições vazias são preenchidas com o layout de lançamento ou as matérias mais recentes.", auto: "Automático", slots: { cover: "Capa", "lead-1": "Seleção 1", "lead-2": "Seleção 2", "lead-3": "Seleção 3", opinion: "Opinião", "obsidian-1": "Faixa obsidiana 1", "obsidian-2": "Faixa obsidiana 2", longread: "Leitura longa", "quiet-1": "Faixa serena 1", "quiet-2": "Faixa serena 2" } },
  users: { heading: "Equipe", create: "Adicionar pessoa", name: "Nome", email: "E-mail", roles: "Papéis", password: "Senha inicial", mfa: "2FA", active: "Ativa", disabled: "Desativada", locked: "Bloqueada", lastLogin: "Último acesso", disable: "Desativar", enable: "Reativar", unlock: "Desbloquear", resetMfa: "Redefinir 2FA", created: "Pessoa adicionada. Compartilhe a senha inicial por um canal seguro." },
  audit: { heading: "Auditoria", intro: "Registro imutável de todas as ações. Não pode ser alterado nem apagado.", when: "Quando", who: "Quem", what: "Ação", target: "Alvo", more: "Carregar mais", system: "sistema" },
  account: {
    heading: "Minha conta", sessions: "Sessões ativas", current: "esta sessão", revoke: "Encerrar", revokeOthers: "Encerrar todas as outras", device: "Dispositivo", started: "Início", lastSeen: "Última atividade",
    mfa: "Autenticação em dois fatores", mfaOn: "Ativa. Um código do aplicativo autenticador é pedido em cada acesso.", mfaOff: "Inativa. É obrigatória para publicar, curar a primeira página e administrar.",
    mfaStart: "Configurar", mfaSecret: "Adicione esta chave ao seu aplicativo autenticador (TOTP, 30 s, 6 dígitos):", mfaUri: "Ou use este endereço otpauth:", mfaConfirm: "Confirmar com um código", mfaEnable: "Ativar", mfaDone: "Autenticação em dois fatores ativada.",
    password: "Alterar senha", current_pw: "Senha atual", new_pw: "Nova senha (mín. 12 caracteres)", pwDone: "Senha alterada. As outras sessões foram encerradas.",
  },
};

export type StudioDict = typeof pt;

const en: StudioDict = {
  title: "Studio",
  subtitle: "Editorial command centre",
  nav: { overview: "Overview", articles: "Stories", newArticle: "New story", frontPage: "Front page", users: "Team", audit: "Audit trail", account: "My account", site: "View the journal", logout: "Sign out" },
  login: {
    heading: "Newsroom access",
    intro: "Reserved for the editorial team. Every action is recorded.",
    email: "Email", password: "Password", totp: "Authenticator code (6 digits)", submit: "Sign in",
    invalid: "Invalid credentials.", invalidMfa: "Invalid or already-used code. Wait for the next one.",
    mfaRequired: "Enter the code from your authenticator app.", throttled: "Too many attempts. Wait a minute.",
  },
  unavailable: { heading: "Studio unavailable", text: "The site is not connected to the newsroom API. In static mode the launch edition is served straight from the content package." },
  common: {
    loading: "Loading…", save: "Save", saving: "Saving…", saved: "Saved", cancel: "Cancel", retry: "Try again",
    error: "Something went wrong. The action was not completed.", conflict: "Someone else saved this story before you. Reload to see the current version.",
    forbidden: "Your role does not allow this action.", mfaNeeded: "This action requires two-factor authentication. Enable it in My account.",
    sessionExpired: "Your session has expired. Sign in again.", wrongPassword: "That is not your current password.", none: "—", pt: "Português", en: "English", previous: "Previous", next: "Next", search: "Search",
    language: "Interface language",
  },
  status: { draft: "Draft", in_review: "In review", approved: "Approved", scheduled: "Scheduled", published: "Published", retracted: "Withdrawn" },
  actions: { submit: "Submit for review", request_changes: "Request changes", approve: "Approve", schedule: "Schedule", publish: "Publish now", unschedule: "Unschedule", retract: "Withdraw" },
  roles: { contributor: "Contributor", editor: "Editor", chief_editor: "Editor-in-chief", admin: "Administrator" },
  overview: { heading: "Overview", pipeline: "Editorial pipeline", upcoming: (n: number) => (n === 1 ? "1 story scheduled for future publication." : `${n} stories scheduled for future publication.`), recent: "Latest changes", mfaWarn: "You have not enabled two-factor authentication yet." },
  list: { heading: "Stories", all: "All", mine: "Mine only", empty: "No stories found.", updatedBy: "by", total: (n: number) => `${n} ${n === 1 ? "story" : "stories"}`, col: { title: "Title", section: "Section", status: "Status", updated: "Updated" } },
  editor: {
    newHeading: "New story", editHeading: "Edit story", meta: "Identification", slug: "Address (slug)", slugHint: "Lowercase, digits and hyphens. Cannot change after publication.",
    section: "Section", template: "Format", templates: { feature: "Feature", longform: "Long read", opinion: "Opinion" },
    access: "Access", accessOpen: "Open", accessMembers: "Members", title: "Title", dek: "Standfirst", byline: "Byline", body: "Text",
    bodyHint: "Paragraphs separated by a blank line. “## ” opens a subheading; “> ” a pull quote.",
    plate: "Illustrated plate", motif: "Motif", tone: "Tone", caption: "Caption", tags: "Tags", tagsHint: "Comma-separated (lowercase and hyphens).",
    preview: "Preview", previewLang: "Preview language", words: (n: number) => `${n} words`, version: (n: number) => `Version ${n}`,
    workflow: "Workflow", history: "Version history", note: "Note (both languages)", notePt: "Note in Portuguese", noteEn: "Note in English", reasonPt: "Reason in Portuguese", reasonEn: "Reason in English", publishAt: "Publish at",
    revisionKind: "Kind of change", revisionUpdated: "Update", revisionCorrection: "Correction",
    liveWarning: "This story is published. Every change is shown to readers in the editorial history, with the note below.",
    incomplete: "Incomplete fields:", created: "Story created.", retractedFinal: "Withdrawn stories cannot be edited.", unsaved: "Unsaved changes",
    confirmRetract: "Withdraw this story? Its address remains, with a retraction notice.",
  },
  front: { heading: "Front page", intro: "Assign published stories to each position. Empty positions fall back to the launch layout or the latest stories.", auto: "Automatic", slots: { cover: "Cover", "lead-1": "Selection 1", "lead-2": "Selection 2", "lead-3": "Selection 3", opinion: "Opinion", "obsidian-1": "Obsidian band 1", "obsidian-2": "Obsidian band 2", longread: "Long read", "quiet-1": "Quiet band 1", "quiet-2": "Quiet band 2" } },
  users: { heading: "Team", create: "Add a person", name: "Name", email: "Email", roles: "Roles", password: "Initial password", mfa: "2FA", active: "Active", disabled: "Disabled", locked: "Locked", lastLogin: "Last sign-in", disable: "Disable", enable: "Re-enable", unlock: "Unlock", resetMfa: "Reset 2FA", created: "Person added. Share the initial password over a secure channel." },
  audit: { heading: "Audit trail", intro: "Immutable record of every action. It cannot be altered or deleted.", when: "When", who: "Who", what: "Action", target: "Target", more: "Load more", system: "system" },
  account: {
    heading: "My account", sessions: "Active sessions", current: "this session", revoke: "End", revokeOthers: "End all others", device: "Device", started: "Started", lastSeen: "Last activity",
    mfa: "Two-factor authentication", mfaOn: "Enabled. A code from your authenticator app is required at every sign-in.", mfaOff: "Disabled. Required to publish, curate the front page and administer.",
    mfaStart: "Set up", mfaSecret: "Add this key to your authenticator app (TOTP, 30 s, 6 digits):", mfaUri: "Or use this otpauth address:", mfaConfirm: "Confirm with a code", mfaEnable: "Enable", mfaDone: "Two-factor authentication enabled.",
    password: "Change password", current_pw: "Current password", new_pw: "New password (min. 12 characters)", pwDone: "Password changed. Other sessions were ended.",
  },
};

export const studioDict: Record<StudioLang, StudioDict> = { pt, en };
