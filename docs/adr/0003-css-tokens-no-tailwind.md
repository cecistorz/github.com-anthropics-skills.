# ADR 0003 — CSS com tokens próprios, sem Tailwind

**Estado:** aceita · 2026-12-06

## Decisão

Estilos em CSS puro com custom properties em três camadas (primitivos, papéis, atmosferas), sem framework utilitário nem biblioteca de componentes.

## Justificativa

Uma identidade proprietária pede um vocabulário próprio; utilitários genéricos empurram para a estética de template. Zero dependência de runtime; 9 KB gzip de CSS. Motion e GSAP também foram dispensados: as animações são CSS, com scroll-driven animations.
