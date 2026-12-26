# Design system — High Luxury Journal

O jornal é desenhado como o mostrador de um relógio de vestir: fundo opalino, impressão preta, trilho de minutos
como régua da casa e aço azulado apenas no que o leitor pode acionar. Nenhum elemento copia publicações existentes.

## Princípios

1. **Hierarquia antes de decoração.** Cada elemento tem uma razão editorial.
2. **Uma assinatura.** O trilho de minutos sob o nome do jornal, com a data na janela das três horas, volta como filete das faixas. O resto é silêncio.
3. **Azul é ação.** O aço azulado só aparece em editorias, links e estado atual. O salmão aparece uma vez, no relógio da newsletter.
4. **Honestidade.** Todo crédito, licença e uso de inteligência artificial é dito onde acontece.

## Tokens (`apps/web/styles/tokens.css`)

Camadas: **primitivos, papéis semânticos, atmosferas**. Componentes usam só os papéis: `--surface`, `--surface-raised`,
`--surface-sunk`, `--ink`, `--ink-soft`, `--ink-muted`, `--rule`, `--rule-strong`, `--accent`, `--accent-ink`, `--focus`.

As atmosferas (`data-atmosphere="heritage | obsidian | quiet"`) redefinem os papéis no trecho em que são aplicadas.
O tema claro ou escuro é `data-theme` no `<html>`, aplicado antes da primeira pintura.

## Tipografia

| Papel | Família | Licença |
|---|---|---|
| Nome, manchetes e numerais | Bodoni Moda (variável, com tamanho óptico) | SIL OFL |
| Leitura | Source Serif 4 (variável) | SIL OFL |
| Navegação, rótulos e botões | Jost (variável) | SIL OFL |

Fontes hospedadas no próprio site (`lib/fonts.ts`). No celular o nome usa um corte óptico menor, para os traços finos não sumirem.
Rótulos em caixa normal, sem pontos no meio, sem setas em links e sem numeração que não seja sequência.

## Estilos por área (`apps/web/styles/`)

`tokens` e `base` valem para tudo. Depois: `layout`, `masthead`, `story`, `front`, `lists`, `article`, `archive`,
`calendar`, `pages`, `footer`, `motion` e `print`, importados nessa ordem em `app/[locale]/layout.tsx`.
`paper` é só da edição para folhear; `studio` é só da redação.
Quando duas folhas de estilo aparecem em mais de um layout, mantenha a mesma ordem nos dois: o Next junta os arquivos.

## Imagens

Fotografias e obras licenciadas ficam em `packages/content/src/images.ts` com legenda, autoria, licença, origem e ponto focal.
`components/story/Plate.tsx` desenha as pranchas usadas quando não há imagem pertinente.

## Movimento (`styles/motion.css`)

- Ao abrir: o trilho de minutos se desenha, a data entra na janela e o nome ganha foco.
- Ao rolar: faixas e fotografias entram por animação ligada à rolagem, em CSS.
- Por ação do leitor: a folha vira em 3D na edição para folhear (`lib/leaf-turn.ts`).
- `prefers-reduced-motion` desliga tudo que não é essencial. O conteúdo aparece sem depender de movimento.

## Acessibilidade

WCAG 2.2 AA conferido com axe em 21 páginas, 2 temas e 2 tamanhos de tela (84 verificações), a cada execução de `pnpm test:e2e`.
Alvos de toque com 24 px ou mais, foco visível, `lang` por idioma, contagens em `role="status"`.
