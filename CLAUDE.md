# CLAUDE.md

High Luxury Journal: pnpm monorepo (`apps/web` Next.js 16, `apps/api` NestJS 11 + Drizzle + PostgreSQL, `packages/content`).

## Rules
- Next.js 16 differs from older versions (`proxy.ts` instead of middleware, async `params`, `PageProps`/`LayoutProps` globals). Read `apps/web/node_modules/next/dist/docs/` before changing framework code.
- Build `@hlj/content` first: web and api consume its `dist/`.
- Never render editorial content as raw HTML. Bodies go through `parseBody()` into blocks.
- Never invent facts, quotes, sources, people or news. Bylines are institutional until real journalists exist.
- Automated newsroom (`apps/api/src/newsroom`, ADR 0006): publishes without human review by the publisher's decision, so never weaken its gates (grounded URLs, 2+ sources, copy check, no direct quotes, independent fact check, publish nothing on failure).
- Every user-facing string exists in both `pt` and `en` (`apps/web/lib/dictionary.ts`, content `{pt, en}`).
- Components consume semantic tokens (`--surface`, `--ink`, `--accent-ink`…), never primitives.
- API: validate all input with Zod (`parseInput`), keep queries parameterised, and keep the public visibility filter (`published` + `published_at <= now()`).
- Schema changes: edit `apps/api/src/database/schema.ts`, run `pnpm --filter @hlj/api db:generate`, then review and commit the SQL.

## Verify
`pnpm lint && pnpm typecheck && TEST_DATABASE_URL=… pnpm test && pnpm build && pnpm test:e2e`
