# ADR 0005 — Pranchas em SVG em vez de fotografia de banco

**Estado:** aceita · 2026-12-06

## Decisão

Até haver fotografia original licenciada, cada matéria usa uma prancha ilustrada em SVG gerada por código.

## Justificativa

O briefing proíbe fotos genéricas de banco de imagens. As pranchas são originais, leves (0 bytes de imagem), acessíveis (role=img + legenda) e coerentes com a paleta. O pipeline next/image (AVIF e WebP) já está configurado para a fotografia futura.
