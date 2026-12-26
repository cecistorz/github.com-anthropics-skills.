# Diretrizes editoriais (técnicas)

- **Fatos:** todo dado do Arquivo Histórico e dos artigos de referência segue registros históricos amplamente aceitos. Quando a tradição diverge dos documentos, o texto diz isso (ex.: a frase "Não há segundo" da America's Cup).
- **Nada inventado:** nenhuma citação, fonte, personagem ou notícia fictícia. As assinaturas da edição de lançamento são institucionais ("A Redação").
- **Calendário:** cada evento tem o mês habitual. Datas exatas só quando anunciadas pelo organizador (ou por veículo que cite esse anúncio), sempre com a fonte e a data da verificação (`NEXT` em `packages/content/src/calendar.ts`).
- **Programas:** cada produto exibe seu estado real ("em preparação" / "disponível").
- **IA — edição de lançamento (decisão do publisher, dezembro de 2026):** as reportagens de referência e os textos de opinião do lançamento foram redigidos com IA (Claude, da Anthropic), por encomenda do publisher, sem revisão humana prévia. Isso é declarado na página de padrões editoriais (seção "Inteligência artificial"). Mantêm as regras de sempre: nada inventado, divergências declaradas no texto, imagens só em domínio público ou licença aberta, correções públicas. Se novos textos forem redigidos com IA fora da redação automatizada, a declaração da página precisa continuar verdadeira.
- **Redação automatizada (decisão do publisher, dezembro de 2026):** uma matéria por dia é pesquisada, escrita e publicada sem revisão humana, por decisão explícita do publisher. Em troca, ela segue regras mais rígidas que as da redação humana:
  - só fatos lidos em fontes públicas durante a pesquisa daquele dia, com pelo menos duas fontes independentes e evento dos últimos 3 dias;
  - nenhuma citação direta e nenhum pull quote; frases das fontes nunca são reproduzidas (checagem automática de 8 palavras seguidas);
  - checagem de fatos independente, feita por uma segunda chamada ao modelo com as fontes, antes da publicação; até duas revisões, e se nenhuma versão passar, **nada é publicado nem enviado naquele dia**;
  - assinatura institucional "Redação automatizada do High Luxury Journal", aviso de IA e lista de fontes visíveis no site e no e-mail;
  - sem fofoca, boatos, tragédias ou vida privada de pessoas;
  - a redação automatizada não escreve opinião nem entrevistas; entrevistas exigem conversa real com a pessoa entrevistada e nunca são simuladas.
  Correções seguem o processo normal pelo Studio (editar com nota de correção, ou retirar).
- **Correções:** toda alteração gera uma entrada em `revisions` (`published` | `updated` | `correction`), exibida no artigo.
- **Separação:** opinião usa o template `opinion` (rótulo, `OpinionNewsArticle`, aviso). Conteúdo patrocinado, quando existir, terá template próprio e nunca a assinatura da redação.

## Como adicionar um artigo hoje

1. Crie `packages/content/src/stories/<endereço-da-matéria>.ts` a partir de uma matéria existente e coloque-a na lista de `stories/index.ts`, com corpo em pt e en e a mesma estrutura de blocos (o teste verifica).
2. Marcação: parágrafos separados por linha em branco, `## ` para intertítulos, `> texto — atribuição` para pull quotes.
3. Para a primeira página, edite `frontPage` (curadoria manual).
4. `pnpm test && pnpm build`.
