# Design system — High Luxury Journal

> **Atualização de 6 de dezembro de 2026 — linguagem de jornal internacional.** Duas famílias: **Newsreader** (variável, com eixo de tamanho óptico) no masthead, manchetes (48–64 px na principal), títulos (24–32 px) e corpo (20 px, ~70 caracteres por linha); **Inter** pequena (11–13 px) em navegação, metadados e rótulos. Papel marfim `#f6f2e9`, preto de impressão `#161514`, cinza mineral `#5f5b54`, bordô `#6a2232` nos rótulos de editoria, dourado envelhecido `#9b7d4e` só em filetes e no monograma, azul-marinho `#13213a` no rodapé e faixas institucionais. Cantos retos (0–2 px), nenhuma sombra, filetes finos e duplos organizando a página, grid de 12 colunas, transições de 150–250 ms. Masthead com o nome em grande presença, data, "Edição internacional", busca, idioma e navegação centrada que quebra linha em vez de cortar. Fotografias e obras licenciadas (`packages/content/src/images.ts`) com legenda, crédito, licença e ponto focal; quando não há imagem pertinente, a matéria é só tipográfica. Estilos em `apps/web/styles/portal.css`.

Uma linguagem visual própria: herança editorial impressa, quiet luxury e modernismo europeu.
Nenhum elemento copia publicações existentes.

## Princípios

1. **Hierarquia antes de decoração.** Cada elemento precisa de uma razão estética e funcional.
2. **Ritmo, não repetição.** A primeira página alterna proporções (7/5, 3 colunas, faixa tipográfica, 4/1/6, 5/1/4) em vez de uma grade de cards iguais.
3. **Silêncio.** Espaço negativo generoso, filetes finos, quase nenhum raio de borda (2px), nenhuma sombra, nenhum gradiente decorativo, nenhum dourado brilhante.
4. **Honestidade.** Ilustrações do estúdio são identificadas como tal; estados "em preparação" são ditos claramente.

## Tokens (`apps/web/styles/tokens.css`)

Camadas: **primitivos → papéis semânticos → atmosferas**. Componentes usam só papéis semânticos.

| Primitivo | Hex | Uso |
|---|---|---|
| Obsidian | `#0C0C0D` | Tinta, superfícies noturnas |
| Imperial Ivory | `#F6F3EB` | Papel |
| Champagne | `#BCA478` | Filetes, acentos, losango ◆ |
| Champagne Deep | `#6B5630` | Champagne para texto sobre marfim (contraste AA) |
| Platinum | `#C9C9C7` | Linhas em pranchas noturnas |
| Bordeaux | `#491C28` | Pranchas, foco, correções |
| British Green | `#17372C` | Pranchas |
| Midnight | `#101B2D` | Pranchas |
| Cognac | `#79523B` | Pranchas |

Papéis: `--surface`, `--surface-sunk`, `--ink`, `--ink-soft`, `--ink-muted`, `--rule`, `--rule-strong`, `--accent`, `--accent-ink`, `--focus`.

### Atmosferas

| Atmosfera | Onde | Caráter |
|---|---|---|
| `heritage` (padrão) | Primeira página, notícias, sociedade, opinião | Marfim, preto, composição clássica |
| `obsidian` | Relojoaria, joalheria, iatismo, automóveis, Inner Circle | Preto profundo, champagne, pranchas cinematográficas |
| `quiet` | Moda, arte, residências, viagens | Branco quente, mais ar, itálicos |

Aplicadas com `data-atmosphere="…"` em qualquer contêiner; os papéis semânticos são redefinidos no escopo.
Temas claro/escuro: `data-theme` no `<html>`, aplicado antes da primeira pintura (script inline mínimo).

## Tipografia

| Papel | Família | Licença |
|---|---|---|
| Display (mastro, manchetes, números) | Cormorant Garamond (variável) | SIL OFL |
| Texto (corpo, legendas) | Newsreader (variável, desenhada para notícias) | SIL OFL |
| Interface (rótulos, navegação) | Inter (variável) | SIL OFL |

Fontes auto-hospedadas via `next/font/local` (preload das faces latinas + fallback com métricas
ajustadas → CLS 0 medido). Escala fluida `--step--2 … --step-6` com `clamp()` entre 360px e 1440px.
Detalhes: capitulares (`.dropcap`), numeração editorial (Nº 05, algarismos romanos), versaletes espaçados em rótulos, aspas tipográficas.

## Grid e espaçamento

Contêiner máximo 92rem (104rem em ultrawide), margens fluidas, medida de leitura 38rem.
Escala de espaço fluida `--space-3xs … --space-3xl`.

## Pranchas (`components/Plate.tsx`)

Ilustrações em SVG de linha fina, desenhadas por código: arcadas, horizonte, mostrador, lapidação,
colunata, drapeado, louros, asa/trem, estrela, vinha — em seis tons. Zero bytes de imagem,
nítidas em qualquer densidade, sem layout shift. Substituem a fotografia até haver acervo licenciado.

## Movimento

- Revelação progressiva via **scroll-driven animations** em CSS (`animation-timeline: view()`) — sem JavaScript.
- Assentamento tipográfico do mastro; sublinhados que crescem; zoom de 2,5% nas pranchas ao passar o mouse.
- `prefers-reduced-motion: reduce` desliga todo movimento não essencial. Sem scroll hijacking, sem cursores customizados.

## Acessibilidade

WCAG 2.2 AA verificado com axe em 9 páginas × 2 temas × 2 dispositivos (36 verificações, 0 violações):
contraste, alvos ≥ 24px (2.5.8), nome acessível contém o texto visível (2.5.3), link "pular para o conteúdo",
foco visível, hierarquia de títulos, `lang` correto por idioma, filtros com `aria-pressed` e contagem em `role=status`.
