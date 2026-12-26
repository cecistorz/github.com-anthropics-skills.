# Changelog

Mudanças visíveis do High Luxury Journal. Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/); versões seguem [SemVer](https://semver.org/lang/pt-BR/).

Cada mudança visível adiciona uma linha em `[Unreleased]` no mesmo commit, escrita para quem lê ou edita o jornal.

## [Unreleased]

### Added
- Founder skill pack em `.claude/skills/` para decisões de negócio do jornal (preço, oferta, marketing, contas).
- `SECURITY.md`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, este changelog e o guia de [solução de problemas](docs/troubleshooting.md).

### Changed
- As regras para agentes passam a viver em `AGENTS.md`; `CLAUDE.md` é um link para ele.

## [0.1.0] — 2026-12-06

### Added
- Fundação do jornal: primeira página editorial, 17 seções, páginas de artigo com três templates, calendário social, biblioteca pessoal, SEO jornalístico, RSS e sitemap, em `pt` e `en`.
- API pública NestJS + PostgreSQL (`/v1/feed`, `/v1/sections`, `/v1/articles`, `/v1/milestones`, health checks).
- Studio: redação com login, TOTP, papéis, fluxo de revisão e publicação, correções e retratações, versões e trilha de auditoria append-only.
- Edição servida pela API com ISR e revalidação imediata por webhook assinado (HMAC).
- Arquivo Histórico narrado em capítulos e a The Legacy Series.
- Busca no próprio dispositivo e cartões de compartilhamento gerados por matéria.
- Testes end-to-end para busca, cartões, capítulos e Studio; documentação de arquitetura, design system, threat model e diretrizes editoriais.
