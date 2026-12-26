# AGENTS.md

High Luxury Journal: pnpm monorepo (`apps/web` Next.js 16, `apps/api` NestJS 11 + Drizzle + PostgreSQL, `packages/content`).

`CLAUDE.md` is a symlink to this file, so Claude Code, Codex, Cursor and other agents read the same rules. Edit this file, never the link.

## Rules
- Next.js 16 differs from older versions (`proxy.ts` instead of middleware, async `params`, `PageProps`/`LayoutProps` globals). Read `apps/web/node_modules/next/dist/docs/` before changing framework code.
- Build `@hlj/content` first: web and api consume its `dist/`.
- Never render editorial content as raw HTML. Bodies go through `parseBody()` into blocks.
- Never invent facts, quotes, sources, people or news. Bylines are institutional until real journalists exist.
- Every user-facing string exists in both `pt` and `en` (`apps/web/lib/dictionary/pt.ts` and `en.ts`, content `{pt, en}`).
- Components consume semantic tokens (`--surface`, `--ink`, `--accent-ink`…), never primitives.
- API: validate all input with Zod (`parseInput`), keep queries parameterised, and keep the public visibility filter (`published` + `published_at <= now()`).
- Automated newsroom (`apps/api/src/newsroom`, ADR 0006): publishes without human review by the publisher's decision, so never weaken its gates (grounded URLs, 2+ sources, copy check, no direct quotes, independent fact check, publish nothing on failure).
- Schema changes: edit `apps/api/src/database/schema.ts`, run `pnpm --filter @hlj/api db:generate`, then review and commit the SQL.

## Scope and readability
- Make the smallest production-ready change that solves the problem. No speculative abstractions, guards, fallbacks or retries.
- Fix the root cause and the whole class of a bug, not only the reported instance.
- Remove dead code and superseded implementations; do not keep commented-out alternatives.
- Default to no comments. Comment only constraints the code cannot express (an upstream workaround, an ordering requirement, an invariant).

## Dependencies
- Add a dependency only when existing ones, the standard library or a small implementation cannot do the job, and say why.
- Before adding one, check that it is maintained (recent releases, open issues answered, security advisories patched). Never add an abandoned package.
- Before upgrading, read the release notes across the whole version jump and audit every call site. Inspect `pnpm-lock.yaml` changes for unintended upgrades.

## Tests
- A bug fix ships with a regression test that fails before the fix and passes after it.
- New or changed behaviour is tested on every surface it reaches: public site, Studio, API, revalidation webhook, both locales.
- Run focused tests while iterating; run the full `Verify` line before pushing.
- Documentation-only changes: check formatting, links and the diff instead of running the suite.

## Docs in the same change
- A change that alters what `README.md`, `CONTRIBUTING.md`, `SECURITY.md`, `docs/**` or this file describe updates those docs in the same commit. Stale docs are bugs.
- Add a one-line entry under `## [Unreleased]` in `CHANGELOG.md` for every user-visible change, written for readers, not as a commit dump.
- Security-relevant changes update `docs/threat-model.md` (control, verification, residual risk).

## Commits
- Conventional Commits: `type(scope): subject` (`feat`, `fix`, `docs`, `test`, `refactor`, `chore`, `ci`), scope optional (`web`, `api`, `content`, `studio`).
- Never commit secrets, real `.env` files or member data.

## Business skills
- `.claude/skills/founder-*` holds the Founder skill pack (MIT, see `.claude/skills/README.md`). Use it for business questions about the journal (pricing of The Inner Circle, marketing, offer, unit economics), not for editorial content.
- Its outputs go in `founder/`. Simulated buyers are research, never testimonials or reader quotes, and no output may appear in the journal as fact.

## Verify
`pnpm lint && pnpm typecheck && TEST_DATABASE_URL=… pnpm test && pnpm build && pnpm test:e2e`
