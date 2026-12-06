# Diretrizes editoriais (técnicas)

- **Fatos:** todo dado do Arquivo Histórico e dos artigos de referência segue registros históricos amplamente aceitos. Antes de republicar, passa por checagem humana. Quando a tradição diverge dos documentos, o texto diz isso (ex.: a frase "Não há segundo" da America's Cup).
- **Nada inventado:** nenhuma citação, fonte, personagem ou notícia fictícia. As assinaturas da edição de lançamento são institucionais ("A Redação").
- **Calendário:** publicamos apenas o mês habitual dos eventos. Datas exatas só depois de confirmadas com os organizadores.
- **Programas:** cada produto exibe seu estado real ("em preparação" / "disponível").
- **IA:** pode apoiar pesquisa, tradução e revisão. Nenhum conteúdo gerado por IA é publicado sem revisão humana.
- **Correções:** toda alteração gera uma entrada em `revisions` (`published` | `updated` | `correction`), exibida no artigo.
- **Separação:** opinião usa o template `opinion` (rótulo, `OpinionNewsArticle`, aviso). Conteúdo patrocinado, quando existir, terá template próprio e nunca a assinatura da redação.

## Como adicionar um artigo hoje

1. Adicione a entrada em `packages/content/src/articles.ts`, com corpo em pt e en e a mesma estrutura de blocos (o teste verifica).
2. Marcação: parágrafos separados por linha em branco, `## ` para intertítulos, `> texto — atribuição` para pull quotes.
3. Para a primeira página, edite `frontPage` (curadoria manual).
4. `pnpm test && pnpm build`.
