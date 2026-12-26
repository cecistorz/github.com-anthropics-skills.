# High Luxury Journal — relatório de entrega

Data: 6 de dezembro de 2026
Branch: `claude/great-pasteur-s6elv8` (repositório `cecistorz/github.com-anthropics-skills.`)

Este arquivo acompanha o código-fonte completo do projeto (pasta `high-luxury-journal/`).
Ficaram de fora `node_modules` e os arquivos gerados pelo build, que são recriados com `pnpm install` e `pnpm build`.

## O que é

Um jornal digital original e bilíngue (português e inglês, com troca de idioma) dedicado ao universo high luxury, com:

- **Site público** (Next.js 16): primeira página editorial, 17 seções com atmosferas visuais próprias, páginas de artigo em três formatos (reportagem, leitura longa e opinião), calendário social, padrões editoriais, biblioteca pessoal salva no aparelho, temas claro e escuro, RSS, sitemap e SEO jornalístico.
- **Arquivo Histórico**: 78 marcos de 1570 a 2022, narrados em capítulos com ensaio por época, filtros por época e domínio, faixa "neste mês, na história" e ligação às reportagens completas.
- **15 reportagens** na edição de lançamento, incluindo a série The Legacy Series (Concorde, Fabergé, Palladio, Carnegie e a Temporada). Nenhum fato, citação, fonte ou pessoa foi inventado; as assinaturas são institucionais.
- **Busca** no próprio aparelho, que encontra palavras digitadas sem acento e gera link compartilhável. Nada do que se digita é enviado.
- **Cartões de compartilhamento** gerados para cada matéria, na tipografia do jornal.
- **Studio, a redação** (`/studio`): login com senha e código de autenticador (TOTP); papéis de colaborador, editor, editor-chefe e admin; fluxo rascunho → revisão → aprovação → agendamento ou publicação → correção ou retratação; versões; aviso de edição simultânea; montagem da primeira página; gestão de usuários; trilha de auditoria que não pode ser alterada nem apagada.
- **API** (NestJS 11 + PostgreSQL 16): edição completa, seções, artigos, marcos, API autenticada do Studio e health checks.
- **Publicação sem rebuild**: publicar, corrigir ou retratar no Studio envia um sinal assinado (HMAC) que atualiza o site na hora; sem sinal, o site se atualiza a cada 5 minutos.

## Histórico de trabalho (commits)

1. `8989e7f` Fundação: monorepo, design system, site editorial, API pública, banco, segurança básica, CI.
2. `b6ba677` Capturas de tela de apresentação.
3. `ead9572` Backend do Studio: autenticação, MFA, papéis, fluxo editorial e auditoria.
4. `d9ea31d` Interface do Studio e site lendo a edição da API.
5. `edf817d` Profundidade editorial: Arquivo Histórico em capítulos e The Legacy Series.
6. `b354d95` Busca e cartões de compartilhamento.
7. `3d91c40` Verificação e documentação.

## Verificação feita

- Lint e checagem de tipos: limpos.
- Testes automatizados: 49 da API (com PostgreSQL real) e 8 do pacote de conteúdo, todos passando.
- Build: concluído.
- Testes de navegador: 84 de 84 passando, em desktop e celular, com acessibilidade (axe, WCAG 2.2 AA) nos temas claro e escuro.
- Fluxo real do Studio com API, banco e site rodando: colaborador escreve, editor-chefe entra com segundo fator, publica, corrige, põe na capa, o site público mostra a matéria e a auditoria registra os eventos.

## Como rodar

Requisitos: Node 24.7+, pnpm 10. Dentro da pasta `high-luxury-journal/`:

    pnpm install
    pnpm --filter @hlj/content build
    pnpm dev

Abra http://localhost:3000. Para ligar a API, o banco e o Studio, siga o `README.md` (seções "Rodando localmente" e "Studio").

## Riscos que continuam

Nenhum sistema é invulnerável. Detalhes em `docs/threat-model.md`. Em resumo:

- A política de segurança de conteúdo ainda aceita scripts inline.
- Os limites de requisições valem por instância do servidor.
- Ainda não há firewall de aplicação, teste de invasão nem passkeys.
- Cinco senhas erradas bloqueiam a conta por 15 minutos, o que pode ser usado para travar um editor de propósito.

## Decisões pendentes (dependem de você)

- Hospedagem do site e da API, e PostgreSQL gerenciado com backup.
- Domínio definitivo (`NEXT_PUBLIC_SITE_URL`).
- Armazenamento de mídia e fotografia original licenciada.
- Pagamentos e passkeys para o Inner Circle.

## Onde está cada coisa

- `apps/web`: site público e interface do Studio
- `apps/api`: API, banco, migrações e testes
- `packages/content`: modelo editorial, reportagens e Arquivo Histórico
- `docs/`: arquitetura, design system, ameaças, diretrizes editoriais, decisões técnicas (ADRs) e capturas de tela
