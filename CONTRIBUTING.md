# Contribuindo com o High Luxury Journal

## Ambiente

Siga [Rodando localmente](README.md#rodando-localmente) no README. Requisitos: Node 24.7+, pnpm 10, PostgreSQL 16 (ou Docker). Problemas comuns estão em [docs/troubleshooting.md](docs/troubleshooting.md).

## Regras do projeto

As regras valem para pessoas e agentes e estão em [AGENTS.md](AGENTS.md) (`CLAUDE.md` aponta para ele). Em resumo:

- Conteúdo editorial nunca vira HTML cru; o corpo passa por `parseBody()`.
- Nunca invente fatos, citações, fontes, pessoas ou notícias ([diretrizes editoriais](docs/editorial-guidelines.md)).
- Todo texto visível existe em `pt` e `en`.
- Componentes usam tokens semânticos ([design system](docs/design-system.md)).
- Toda entrada da API é validada com Zod; consultas parametrizadas; filtro público de visibilidade preservado.
- Mudança de schema: edite `apps/api/src/database/schema.ts`, rode `pnpm --filter @hlj/api db:generate` e revise o SQL antes de commitar.

## Fluxo

1. Crie um branch a partir de `main` atualizado.
2. Faça a menor mudança que resolve o problema. Correção de bug vem com teste de regressão.
3. Atualize a documentação no mesmo commit e adicione uma linha em `## [Unreleased]` no [CHANGELOG](CHANGELOG.md) para mudanças visíveis.
4. Rode a verificação completa:

```bash
pnpm lint && pnpm typecheck
```

```bash
TEST_DATABASE_URL=postgres://hlj:change-me@localhost:5432/hlj_test pnpm test
```

```bash
pnpm build && pnpm test:e2e
```

5. Commits no formato Conventional Commits: `type(scope): assunto` (por exemplo `fix(api): ...`, `docs: ...`).
6. Abra o pull request com uma explicação curta do que muda para o leitor ou para a redação, e como testar.

## Segurança

Vulnerabilidades não vão em issue pública: veja [SECURITY.md](SECURITY.md).

## Conduta

Participar do projeto implica seguir o [Código de Conduta](CODE_OF_CONDUCT.md).
