# Arquitetura — High Luxury Journal

## Visão geral

```
Leitores (web · mobile)            Redação (Studio — Nível II)
          │                                   │
          ▼                                   ▼
   CDN + WAF (Cloudflare ou equivalente — a contratar)
          │
          ▼
 apps/web  Next.js 16 (App Router, SSG)  ──►  apps/api  NestJS 11 (monólito modular)
          │                                   │
          └──────── packages/content ─────────┤
                    (modelo editorial,         ▼
                     validação Zod)       PostgreSQL 16
```

**Monólito modular, sem microsserviços.** Um único serviço de API com módulos de domínio
(`editorial`, `heritage`, `health`), um frontend estático e um pacote de domínio compartilhado.
Microsserviços, Kubernetes, filas e busca dedicada só entram quando houver uma necessidade mensurável
(ver ADR-0001).

## Pacotes

| Caminho | Responsabilidade |
|---|---|
| `packages/content` | Tipos, schemas Zod, seções, artigos da edição de lançamento, Arquivo Histórico, calendário, parser de marcação segura. Fonte única de verdade para web e API. |
| `apps/web` | Jornal público bilíngue (pt/en), gerado estaticamente (74 páginas). Design system, SEO, RSS, sitemap, acessibilidade. |
| `apps/api` | API pública somente leitura `/v1`: seções, artigos (paginação por cursor), marcos; health checks; migrações e seed. |

## Fluxo de conteúdo hoje

1. O conteúdo da edição de lançamento vive em `packages/content` e é validado no build (um registro inválido quebra o build, não a página).
2. `apps/web` gera HTML estático a partir dele — sem dependência de runtime da API, o que maximiza disponibilidade e performance.
3. `apps/api` semeia o PostgreSQL a partir do mesmo pacote (`db:seed`, idempotente) e expõe a API pública.

**Próximo passo (Nível II):** o Studio passa a escrever no PostgreSQL; o web passa a ler da API com
revalidação sob demanda (ISR por tag) disparada na publicação. O modelo de dados já suporta o fluxo
(`status`: draft → in_review → approved → scheduled → published → retracted; `article_revisions`).

## Decisões de engenharia

- **Somente leitura pública.** A API não aceita corpos de requisição (`bodyParser: false`) nem métodos de escrita.
- **Visibilidade no servidor.** Só `status = 'published' AND published_at <= now()` é público; o agendamento funciona por construção (testado).
- **Paywall no servidor.** Artigos `access = 'members'` retornam metadados sem corpo enquanto não houver autenticação (testado).
- **Paginação por keyset** (`published_at DESC, id DESC`) com índices compostos dedicados; cursor opaco e validado.
- **Texto localizado em JSONB** `{pt, en}`: adicionar francês ou italiano não exige migração.
- **Configuração validada no boot**: um processo mal configurado não sobe; mensagens nunca ecoam valores (podem conter credenciais).
- **Logs estruturados** (JSON em produção) com request id; sem query strings, corpos ou IPs.
- **Graceful shutdown**: hooks de encerramento fecham o pool do PostgreSQL.
- **Health checks**: `/health/live` (processo) e `/health/ready` (banco).

## Níveis de maturidade

| Nível | Escopo | Estado |
|---|---|---|
| I — Foundation | Monorepo, design system, frontend editorial, API, banco, segurança básica, CI | **Implementado** |
| II — Prestige | Studio (CMS) com RBAC, fluxo editorial, agendamento, mídia, Inner Circle com passkeys | Planejado |
| III — Excellence | RUM de Core Web Vitals, testes de carga, DAST, Redis (cache/rate limit distribuído) | Planejado |
| IV — Intelligence | Busca semântica (pgvector), recomendações, apoio à tradução — sempre com revisão humana | Planejado |
| V — Sovereign | Alta disponibilidade, réplicas, DR testado, observabilidade distribuída (OpenTelemetry) | Planejado |

## Decisões que dependem de orçamento/infra (pendentes de aprovação)

- Provedor de hospedagem do web (Vercel, Cloudflare, ou container próprio) e da API/PostgreSQL gerenciado.
- CDN/WAF e gestão de bots (Cloudflare recomendado).
- Provedor de e-mail transacional para The Morning Brief (com double opt-in).
- Provedor de pagamentos para memberships (Stripe recomendado; webhooks assinados).
- Armazenamento de mídia (S3 ou R2) e licenciamento de fotografia original.
- Domínio definitivo (configurar `NEXT_PUBLIC_SITE_URL`).
