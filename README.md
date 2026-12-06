# High Luxury Journal

*Uma crônica diária do extraordinário.* Um jornal digital bilíngue (português e inglês) dedicado ao universo high luxury: alta relojoaria, alta joalheria, alta-costura, arte, residências, iatismo, aviação, automóveis, gastronomia, viagens, patrimônio e sociedade.

## O que existe

- **Primeira página editorial** com mastro próprio, matéria de capa assimétrica, destaques em colunas, faixa de opinião, faixa noturna *Mar & Máquina*, trecho do arquivo, leitura longa, *Lugares & Mesas*, The Society Calendar, programas editoriais e The Inner Circle.
- **Arquivo Histórico** (`/pt/heritage`, `/en/heritage`): 50 marcos do mundo high luxury, de 1729 a 2022, filtráveis por época e domínio, sem depender de JavaScript para a leitura.
- **Páginas de artigo** com três templates (reportagem, long-form com índice, opinião): capitular, pull quotes, barra de progresso, tempo de leitura, salvar na biblioteca pessoal, compartilhar, modo leitura, histórico editorial e matérias relacionadas.
- **17 seções** com atmosferas visuais distintas, **calendário social**, **padrões editoriais**, **biblioteca pessoal** (só no dispositivo).
- **SEO jornalístico:** `NewsArticle` e `OpinionNewsArticle`, canonical, hreflang, Open Graph, sitemap, RSS por idioma, robots.
- **API** NestJS + PostgreSQL: `/v1/sections`, `/v1/articles` (cursor), `/v1/articles/:slug`, `/v1/milestones`, `/health/live`, `/health/ready`.

## Estrutura

```
apps/web          Next.js 16 — jornal público (SSG, pt/en)
apps/api          NestJS 11 + Drizzle + PostgreSQL — API pública somente leitura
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
