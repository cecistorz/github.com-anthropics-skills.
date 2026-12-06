# ADR 0004 — Drizzle ORM e PostgreSQL

**Estado:** aceita · 2026-12-06

## Decisão

PostgreSQL 16 com Drizzle ORM e migrações SQL geradas, revisadas e versionadas.

## Justificativa

Drizzle é leve, tipado, gera SQL legível e não exige driver adapters nem engine binária. Texto localizado em JSONB evita migrações para novos idiomas. pgvector cobre a busca semântica do Nível IV sem um serviço extra.
