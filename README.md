# High Luxury Journal

*Uma crônica diária do extraordinário.* Um jornal digital bilíngue (português e inglês) dedicado ao universo high luxury: alta relojoaria, alta joalheria, alta-costura, arte, residências, iatismo, aviação, automóveis, gastronomia, viagens, patrimônio e sociedade.

## O que existe

- **Primeira página editorial** com mastro próprio, matéria de capa assimétrica, destaques em colunas, faixa de opinião, faixa noturna *Mar & Máquina*, trecho do arquivo, leitura longa, *Lugares & Mesas*, The Society Calendar, programas editoriais e The Inner Circle.
- **Arquivo Histórico** (`/pt/heritage`, `/en/heritage`): 78 marcos do mundo high luxury, de 1570 a 2022, narrados em capítulos (cada época com ensaio próprio), filtráveis por época e domínio, com faixa "neste mês, na história" e ligação às reportagens completas. A leitura não depende de JavaScript.
- **15 reportagens** na edição de lançamento, incluindo a The Legacy Series (Concorde, Fabergé, Palladio, Carnegie, a Temporada).
- **A edição para folhear** (`/pt/edition`): doze páginas que viram em 3D, com impressão em A4 e PDF.
- **Ouvir a matéria:** leitura com a voz do aparelho do leitor.
- **Busca** (`/pt/search`): índice no próprio dispositivo sobre reportagens e marcos, sem acentos obrigatórios e com `?q=` compartilhável; nada do que se digita é enviado.
- **Studio** (`/studio`): redação com login + TOTP, papéis (colaborador, editor, editor-chefe, admin), fluxo rascunho → revisão → aprovação → agendamento/publicação → correção/retratação, versões, curadoria da primeira página, gestão de usuários e trilha de auditoria append-only.
- **Páginas de artigo** com três templates (reportagem, long-form com índice, opinião): capitular, pull quotes, barra de progresso, tempo de leitura, salvar na biblioteca pessoal, compartilhar, modo leitura, histórico editorial e matérias relacionadas.
- **17 seções** com atmosferas visuais distintas, **calendário social**, **padrões editoriais**, **biblioteca pessoal** (só no dispositivo).
- **SEO jornalístico:** `NewsArticle` e `OpinionNewsArticle`, canonical, hreflang, Open Graph com cartões gerados por matéria (`next/og`), sitemap, RSS por idioma, robots.
- **API** NestJS + PostgreSQL: `/v1/feed` (edição completa), `/v1/sections`, `/v1/articles` (cursor), `/v1/articles/:slug`, `/v1/milestones`, `/v1/studio/*` (autenticado), `/health/live`, `/health/ready`.
- **Publicação sem rebuild:** com `HLJ_API_ORIGIN` configurado, o site lê a edição da API (ISR de 5 min) e é revalidado na hora por um webhook assinado (HMAC) a cada publicação, correção ou retratação.

## Estrutura

```
apps/web          Next.js 16 — jornal público (SSG/ISR, pt/en) e interface do Studio
apps/api          NestJS 11 + Drizzle + PostgreSQL — API pública e API do Studio
packages/content  Modelo editorial, conteúdo validado (Zod), Arquivo Histórico
docs/             Arquitetura, design system, threat model, diretrizes, ADRs
```

## Onde mexer

| Quero mudar… | Vá a |
|---|---|
| Uma matéria | `packages/content/src/stories/<endereço>.ts` (um arquivo por matéria) |
| A ordem da primeira página | `packages/content/src/front-page.ts`, ou *Primeira página* no Studio |
| Uma imagem de matéria, seu crédito ou foco | `packages/content/src/images.ts` |
| Calendário social, arquivo histórico, editorias | `packages/content/src/calendar.ts`, `milestones.ts`, `sections.ts` |
| Um texto da interface | `apps/web/lib/dictionary/pt.ts` e `en.ts` |
| Privacidade, termos e dados da empresa | `apps/web/lib/legal.ts` (`CONTROLLER` no topo) |
| Cores, fontes e espaços | `apps/web/styles/tokens.css` |
| O visual de uma área | `apps/web/styles/<área>.css` (`masthead`, `story`, `front`, `article`, `archive`, `calendar`, `paper`…) |
| Quais editorias aparecem no topo | `apps/web/lib/portal.ts` |
| Uma página do site | `apps/web/app/[locale]/<página>/page.tsx` |
| O virar de folha e a leitura em voz alta | `apps/web/lib/leaf-turn.ts` e `speech.ts` |
| Como a redação automatizada pesquisa e confere | `apps/api/src/newsroom/` |
| E-mail da manhã | `apps/api/src/newsletter/templates.ts` |
| Regras de publicação e papéis do Studio | `apps/api/src/studio/workflow.ts` e `rbac.ts` |
| Tabelas do banco | `apps/api/src/database/schema.ts` |

## Rodando localmente

Requisitos: Node 24.7+, pnpm 10, PostgreSQL 16 (ou Docker).

```bash
pnpm install
```

```bash
pnpm --filter @hlj/content build
```

```bash
pnpm dev
```

O jornal abre em http://localhost:3000 (redireciona para `/pt` ou `/en` conforme o navegador).

API e banco:

```bash
docker compose up -d postgres
```

```bash
cp apps/api/.env.example apps/api/.env
```

```bash
pnpm --filter @hlj/api build && pnpm --filter @hlj/api db:migrate && pnpm --filter @hlj/api db:seed
```

```bash
pnpm dev:api
```

### Studio

1. Na API (`apps/api/.env`), defina `STUDIO_SECRET_KEY` (32 bytes aleatórios em base64), `STUDIO_ORIGINS` e `REVALIDATE_SECRET` (32+ caracteres).
2. No web (`apps/web/.env.local`), defina `HLJ_API_ORIGIN=http://localhost:4000` e o mesmo `REVALIDATE_SECRET`. O endereço da API entra no site durante o `pnpm build`: se ele mudar, compile de novo, com a API no ar.
3. Crie o primeiro usuário. A senha é lida da entrada padrão, nunca da linha de comando:

```bash
pnpm --filter @hlj/api studio:create-user --email chefe@example.org --name "Editora-chefe" --roles admin,chief_editor
```

4. Entre em http://localhost:3000/studio e cadastre o segundo fator (TOTP) em *Conta*. Publicar, curar a primeira página, gerir usuários e ler a auditoria exigem MFA.

Sem `HLJ_API_ORIGIN`, o site serve a edição de lançamento do pacote de conteúdo e o Studio informa que está indisponível; nada é simulado.

### Redação automatizada e edição da manhã (07h00)

Uma matéria original por dia, pesquisada na web, escrita e checada pelo Claude, publicada às 07h00 (Brasília) e enviada por e-mail aos assinantes confirmados. Detalhes e regras em [ADR 0006](docs/adr/0006-automated-newsroom.md).

1. Em `apps/api/.env`, preencha `ANTHROPIC_API_KEY`, `NEWSROOM_ENABLED=true`, `PUBLIC_SITE_URL` (o domínio do site), `SMTP_URL`, `MAIL_FROM`, `NEWSLETTER_SECRET` (32 bytes em base64) e, de preferência, `NEWSROOM_ALERT_EMAIL`.
2. Teste a configuração sem publicar nem enviar nada (pesquisa e escreve a matéria de hoje e mostra o resultado):

```bash
pnpm --filter @hlj/api build && pnpm --filter @hlj/api newsroom:dry-run
```

3. Em produção, rode o worker como um processo à parte, sempre ligado (ao lado da API):

```bash
pnpm --filter @hlj/api worker
```

A pesquisa começa 90 minutos antes das 07h00 (`NEWSROOM_LEAD_MINUTES`). Se nenhuma matéria passar na checagem, nada é publicado nem enviado, e o editor de `NEWSROOM_ALERT_EMAIL` é avisado. Como alternativa a um processo sempre ligado, um cron a cada 5 minutos com `pnpm --filter @hlj/api newsroom:once` faz o mesmo.

Para testar a inscrição localmente sem SMTP, `node --env-file=.env scripts/dev-api.mjs` (em `apps/api`) sobe a API imprimindo os e-mails no terminal.

### Imagens

As imagens das matérias ficam em `apps/web/public/images/stories` (maior lado até 3200 px; o site entrega AVIF/WebP no tamanho certo para cada tela). Cada uma é registrada em `packages/content/src/images.ts` com legenda, autoria, licença, link da origem e ponto focal, e aparece em `/pt/credits`. Use apenas obras em domínio público, com licença aberta (CC0, CC BY, CC BY-SA, mantendo a atribuição) ou fotografias próprias.

## Qualidade

```bash
pnpm lint && pnpm typecheck
```

```bash
TEST_DATABASE_URL=postgres://hlj:change-me@localhost:5432/hlj_test pnpm test
```

```bash
pnpm build && pnpm test:e2e
```

`TEST_DATABASE_URL` precisa apontar para um banco descartável: o schema é recriado a cada execução. Sem Docker, `pnpm --filter @hlj/api test:db` sobe um PostgreSQL local temporário e imprime a URL.

## Documentação

- [Arquitetura e roadmap](docs/architecture.md)
- [Design system](docs/design-system.md)
- [Threat model e riscos residuais](docs/threat-model.md)
- [Plano de resposta a incidentes](docs/incident-response.md) e [conformidade](docs/compliance.md)
- [Diretrizes editoriais](docs/editorial-guidelines.md)
- [ADRs](docs/adr/)
- [Solução de problemas](docs/troubleshooting.md)
- [Como contribuir](CONTRIBUTING.md) · [Segurança](SECURITY.md) · [Código de Conduta](CODE_OF_CONDUCT.md) · [Changelog](CHANGELOG.md)
- Regras para agentes: [AGENTS.md](AGENTS.md) (`CLAUDE.md` aponta para ele)
- Skills de negócio (Founder skill pack): [.claude/skills](.claude/skills/README.md)
