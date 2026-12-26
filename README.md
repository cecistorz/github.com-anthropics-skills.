# High Luxury Journal

*Uma crônica diária do extraordinário.* Um jornal digital bilíngue (português e inglês) dedicado ao universo high luxury: alta relojoaria, alta joalheria, alta-costura, arte, residências, iatismo, aviação, automóveis, gastronomia, viagens, patrimônio e sociedade.

## O que existe

- **Primeira página editorial** com mastro próprio, matéria de capa assimétrica, destaques em colunas, faixa de opinião, faixa noturna *Mar & Máquina*, trecho do arquivo, leitura longa, *Lugares & Mesas*, The Society Calendar, programas editoriais e The Inner Circle.
- **Arquivo Histórico** (`/pt/heritage`, `/en/heritage`): 78 marcos do mundo high luxury, de 1570 a 2022, narrados em capítulos (cada época com ensaio próprio), filtráveis por época e domínio, com faixa "neste mês, na história" e ligação às reportagens completas. A leitura não depende de JavaScript.
- **15 reportagens** na edição de lançamento, incluindo a The Legacy Series (Concorde, Fabergé, Palladio, Carnegie, a Temporada).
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

## Rodando localmente

Requisitos: Node 22+, pnpm 10, PostgreSQL 16 (ou Docker).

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
2. No web (`apps/web/.env.local`), defina `HLJ_API_ORIGIN=http://localhost:4000` e o mesmo `REVALIDATE_SECRET`.
3. Crie o primeiro usuário. A senha é lida da entrada padrão, nunca da linha de comando:

```bash
pnpm --filter @hlj/api studio:create-user --email chefe@example.org --name "Editora-chefe" --roles admin,chief_editor
```

4. Entre em http://localhost:3000/studio e cadastre o segundo fator (TOTP) em *Conta*. Publicar, curar a primeira página, gerir usuários e ler a auditoria exigem MFA.

Sem `HLJ_API_ORIGIN`, o site serve a edição de lançamento do pacote de conteúdo e o Studio informa que está indisponível; nada é simulado.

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

`TEST_DATABASE_URL` precisa apontar para um banco descartável: o schema é recriado a cada execução.

## Documentação

- [Arquitetura e roadmap](docs/architecture.md)
- [Design system](docs/design-system.md)
- [Threat model e riscos residuais](docs/threat-model.md)
- [Diretrizes editoriais](docs/editorial-guidelines.md)
- [ADRs](docs/adr/)
- [Solução de problemas](docs/troubleshooting.md)
- [Como contribuir](CONTRIBUTING.md) · [Segurança](SECURITY.md) · [Código de Conduta](CODE_OF_CONDUCT.md) · [Changelog](CHANGELOG.md)
- Regras para agentes: [AGENTS.md](AGENTS.md) (`CLAUDE.md` aponta para ele)
- Skills de negócio (Founder skill pack): [.claude/skills](.claude/skills/README.md)
