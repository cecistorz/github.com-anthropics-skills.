# Changelog

Mudanças visíveis do High Luxury Journal. Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/); versões seguem [SemVer](https://semver.org/lang/pt-BR/).

Cada mudança visível adiciona uma linha em `[Unreleased]` no mesmo commit, escrita para quem lê ou edita o jornal.

## [Unreleased]

### Added
- **A edição para folhear** (`/pt/edition`, `/en/edition`): o jornal do dia em doze páginas que viram em 3D por botão, seta ou dedo; imprime em A4 ou salva em PDF e funciona sem JavaScript.
- **Ouvir a matéria:** leitura em voz alta com a voz do próprio aparelho, marcando o trecho lido, com pausa.
- Política de privacidade cobre a newsletter, a redação com inteligência artificial e a leitura em voz alta.
- Últimas notícias, newsletter e créditos entram no sitemap.
- Founder skill pack em `.claude/skills/` para decisões de negócio do jornal (preço, oferta, marketing, contas).
- `SECURITY.md`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, este changelog e o guia de [solução de problemas](docs/troubleshooting.md).
- Aviso por e-mail (`SECURITY_ALERT_EMAIL`) quando uma conta do Studio é bloqueada por senhas erradas.
- Quem usa o Studio recebe um e-mail quando a própria conta é aberta em um navegador novo e quando a senha é trocada. Contas que já existem recebem um aviso na primeira entrada depois desta versão.
- Cópia de segurança diária do banco, cifrada e testada, com restauração em banco vazio (`apps/api/scripts/backup.sh` e `restore.sh`).
- Plano de [resposta a incidentes](docs/incident-response.md) e quadro de [conformidade](docs/compliance.md). A política de privacidade diz por quanto tempo as cópias existem e em quanto tempo um incidente é avisado.
- Teste das cinco portas na API: chave exposta, dado vindo do navegador, item de outra pessoa, formulário sem limite e área da redação sem senha. Rota nova sem proteção reprova.

### Changed
- Primeira página recomposta: linhas finas nas colunas, duas matérias com imagem sob a principal, seis famílias em duas linhas; os cartões mostram a editoria, e a data só onde informa.
- Código reorganizado: uma matéria por arquivo, textos da interface separados por idioma, estilos por área e componentes por pasta. Nada muda na tela (comparação elemento a elemento em 21 páginas).
- Fontes antigas sem uso saíram das dependências.
- As regras para agentes passam a viver em `AGENTS.md`; `CLAUDE.md` é um link para ele.

### Fixed
- A linha fina pedida para os cartões de texto da primeira página era ignorada.
- Links pequenos no celular (“Ver todas”, “Continuar lendo”, índice da matéria, calendário) têm agora ao menos 24 px de altura.

## [0.1.0] — 2026-12-06

### Added
- Fundação do jornal: primeira página editorial, 17 seções, páginas de artigo com três templates, calendário social, biblioteca pessoal, SEO jornalístico, RSS e sitemap, em `pt` e `en`.
- API pública NestJS + PostgreSQL (`/v1/feed`, `/v1/sections`, `/v1/articles`, `/v1/milestones`, health checks).
- Studio: redação com login, TOTP, papéis, fluxo de revisão e publicação, correções e retratações, versões e trilha de auditoria append-only.
- Edição servida pela API com ISR e revalidação imediata por webhook assinado (HMAC).
- Arquivo Histórico narrado em capítulos e a The Legacy Series.
- Busca no próprio dispositivo e cartões de compartilhamento gerados por matéria.
- Testes end-to-end para busca, cartões, capítulos e Studio; documentação de arquitetura, design system, threat model e diretrizes editoriais.
