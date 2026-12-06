# ADR 0002 — Geração estática do frontend

**Estado:** aceita · 2026-12-06

## Decisão

O jornal público é gerado estaticamente (SSG) a partir de packages/content; na fase do Studio, passa a ISR com revalidação por tag disparada na publicação.

## Justificativa

Disponibilidade máxima (HTML servido por CDN, sem dependência de runtime), LCP baixo, superfície de ataque mínima. Custo aceito: CSP sem nonce (ver threat model).
