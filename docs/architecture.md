# Arquitetura — High Luxury Journal

## Visão geral

```
Leitores (web · mobile)            Redação (Studio, /studio)
          │                                   │
          ▼                                   ▼
   CDN + WAF (Cloudflare ou equivalente — a contratar)
          │
          ▼
 apps/web  Next.js 16 (SSG + ISR)  ──/v1/feed, /api/studio──►  apps/api  NestJS 11
          │                                   │
          └──────── packages/content ─────────┤
                    (modelo editorial,         ▼
                     validação Zod)       PostgreSQL 16
```

**Monólito modular, sem microsserviços.** Um único serviço de API com módulos de domínio
(`editorial`, `heritage`, `health`, `studio`), um frontend estático e um pacote de domínio compartilhado.
Microsserviços, Kubernetes, filas e busca dedicada só entram quando houver uma necessidade mensurável
(ver ADR-0001).

## Pacotes

| Caminho | Responsabilidade |
|---|---|
| `packages/content` | Tipos, schemas Zod, seções, artigos da edição de lançamento, Arquivo Histórico, calendário, parser de marcação segura. Fonte única de verdade para web e API. |
| `apps/web` | Jornal público bilíngue (pt/en), pré-renderizado e revalidado (ISR). Busca no dispositivo, cartões Open Graph, Studio (layout raiz próprio), design system, SEO, RSS, sitemap, acessibilidade. |
| `apps/api` | API pública `/v1` (feed, seções, artigos com cursor, marcos), API do Studio `/v1/studio` (auth, MFA, RBAC, fluxo, primeira página, usuários, auditoria), health checks, migrações e seed. |

## Fluxo de conteúdo

1. A redação escreve no Studio; cada gravação é validada (Zod), versionada e auditada.
2. Publicar, corrigir, retratar ou curar a primeira página dispara um POST assinado (HMAC) para `apps/web/app/api/revalidate`, que invalida a tag `edition`.
3. `apps/web` relê `/v1/feed`, valida matéria a matéria (um registro inválido é ignorado e registrado, nunca derruba a edição) e regenera as páginas. Sem sinal, a edição é revalidada a cada 5 minutos.
4. Se a API configurada estiver fora do ar, o build falha e, em produção, o Next continua servindo a última edição boa; nunca recai em conteúdo empacotado, o que poderia ressuscitar uma matéria retratada.
5. Sem `HLJ_API_ORIGIN`, o site serve a edição de lançamento de `packages/content` (modo estático), que também semeia o banco (`db:seed`, que não sobrescreve matérias editadas no Studio).

## Decisões de engenharia

- **Escrita só no Studio.** A API pública não aceita corpos; o parser JSON (512 kB) existe apenas em `/v1/studio`, sempre com `Cache-Control: no-store`.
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
| II — Prestige | Studio com RBAC, MFA, fluxo editorial, agendamento, auditoria, revalidação sob demanda | **Implementado** (mídia e Inner Circle com passkeys: planejado) |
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
