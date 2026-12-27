# ADR 0006 — Redação automatizada e edição da manhã por e-mail

Data: 2026-12-06 · Estado: aceita

## Contexto

O publisher decidiu que o jornal publica uma matéria nova por dia, às 07h00 (Brasília), escrita do zero, sobre o mundo do luxo no mundo todo, enviada por e-mail aos assinantes, **sem ninguém escrevendo ou revisando**. Isso contraria a regra anterior ("nenhum conteúdo de IA sem revisão humana"), mas é uma decisão editorial do dono da publicação.

## Decisão

- Um **worker** separado da API (`apps/api/src/newsroom/worker.ts`) roda a cada minuto. Não há fila nem Redis: o PostgreSQL guarda o estado (`newsroom_editions`, uma linha por dia) e as concessões ("leases") com prazo garantem que dois workers não façam o mesmo trabalho.
- **Pipeline** (Claude Opus 5.5, API da Anthropic):
  1. *Repórter*: busca e leitura na web (ferramentas de servidor `web_search` e `web_fetch`) para encontrar uma notícia real dos últimos 3 dias na editoria do dia (22 editorias em rodízio: relógios, joias, desfiles, F1, imóveis, finanças, tênis, arte, iates, polo, automóveis, hotelaria, aviação, gastronomia, cripto, geopolítica, petróleo e energia, mineração, bancos e fintechs, bolsas, grandes transações, jatos). Pode trocar de editoria se não houver notícia boa, ou concluir que não há nada.
  2. *Estruturação*: o dossiê vira um registro com fatos, cada um com a URL que o sustenta.
  3. *Ancoragem em código*: fatos cujas URLs não foram de fato acessadas na pesquisa são descartados. Exige 4+ fatos e 2+ domínios independentes.
  4. *Redator*: texto original em pt-BR e inglês, só com os fatos, sem citações diretas.
  5. *Checagens em código*: tamanho, parágrafos, sem HTML, sem links, sem citações, sem 8 palavras seguidas iguais às fontes.
  6. *Verificador*: segunda chamada, com as fontes, aprova ou rejeita listando problemas. Até duas revisões.
- A matéria é gravada como `scheduled` para as 07h00 (a API já só mostra matérias agendadas na hora certa). Às 07h00 o worker põe a matéria na capa (as anteriores descem uma posição), avisa o site e envia o e-mail.
- **Newsletter**: confirmação dupla, sem rastreamento, descadastro em um clique (RFC 8058) que apaga o endereço; uma linha por (edição, assinante) impede envio duplicado.
- SMTP genérico (`nodemailer`): qualquer provedor (Amazon SES, Postmark, Resend…), sem amarrar o projeto a um fornecedor.

## Consequências

- Custo por dia: chamadas ao Claude (pesquisa com buscas, redação, verificação) e envio de e-mail. Medido por edição em `newsroom_editions.report.usage`.
- Dias sem notícia que passe nas checagens ficam sem matéria e sem e-mail, e o editor de plantão (`NEWSROOM_ALERT_EMAIL`) é avisado. É de propósito.
- Opinião e entrevistas continuam humanas. O Studio continua funcionando para corrigir ou retirar matérias automatizadas.

## Adendo — editoria de fotografia (6 de dezembro de 2026)

Depois da checagem de fatos, a matéria do dia ganha uma imagem do Wikimedia Commons quando existe uma pertinente (`apps/api/src/newsroom/pictures.ts` e `commons.ts`):

1. O modelo sugere até quatro buscas específicas (o prédio, o modelo, o local, a pessoa pública da matéria).
2. Um filtro em código aceita só domínio público, CC0, CC BY e CC BY-SA; rejeita NC, ND, GFDL, arquivos sem autoria, menores que 1200 px, formatos estranhos, logos, mapas e diagramas.
3. O modelo **vê** até 8 candidatas e escolhe a que documenta a matéria, ou nenhuma. A legenda usa só o que é visível e o que a descrição do Commons diz.
4. A imagem é gravada com autoria, licença, link de origem e ponto focal; aparece no site, na página de créditos e no e-mail das 07h.
5. Qualquer falha (Commons fora do ar, nenhuma imagem boa, legenda inválida) deixa a matéria sem foto, apresentada só com tipografia. A publicação nunca é bloqueada. O motivo fica em `newsroom_editions.report.picture`.

Configuração: `NEWSROOM_IMAGES=true` (padrão) e `COMMONS_USER_AGENT` (identificação exigida pela Wikimedia para clientes automáticos; o padrão usa o domínio do site). O site exibe as imagens direto dos servidores do Commons, otimizadas pelo próprio site; se um arquivo for apagado no Commons, a imagem daquela matéria some. Copiar as imagens para um armazenamento próprio resolve isso quando houver hospedagem.
