# ADR 0001 — Monólito modular

**Estado:** aceita · 2026-12-06

## Decisão

Uma única API NestJS com módulos de domínio, um frontend Next.js e um pacote de domínio compartilhado.

## Justificativa

Microsserviços e Kubernetes aumentariam custo e complexidade operacional sem benefício mensurável na escala atual. A fronteira entre módulos permite extrair serviços no futuro, se medições justificarem.
