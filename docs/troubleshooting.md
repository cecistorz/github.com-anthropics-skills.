# Solução de problemas

## Diagnóstico rápido

| Verificação | Comando |
| --- | --- |
| Versão do Node (22+) | `node -v` |
| Versão do pnpm (10) | `pnpm -v` |
| PostgreSQL no ar | `docker compose ps postgres` |

## Web ou API não compilam: módulo `@hlj/content` não encontrado

Web e API consomem o `dist/` do pacote de conteúdo. Compile-o primeiro, e de novo depois de mudar algo em `packages/content`:

```bash
pnpm --filter @hlj/content build
```

## A API não sobe e reclama de configuração

As variáveis de ambiente são validadas com Zod na inicialização; a mensagem diz qual variável falta, sem mostrar valores. Compare `apps/api/.env` com `apps/api/.env.example`. Para usar o Studio, `STUDIO_SECRET_KEY` (32 bytes aleatórios em base64) e `REVALIDATE_SECRET` (32+ caracteres) precisam estar definidos.

## O Studio diz que está indisponível

Sem `HLJ_API_ORIGIN` em `apps/web/.env.local`, o site serve a edição de lançamento do pacote de conteúdo e o Studio fica desligado. Defina `HLJ_API_ORIGIN=http://localhost:4000` e o mesmo `REVALIDATE_SECRET` da API.

## Não consigo publicar, curar a primeira página ou ler a auditoria

Essas ações exigem o segundo fator. Cadastre o TOTP em *Conta* no Studio.

## Publiquei e o site não mudou

A revalidação é feita pelo webhook assinado. Confira se `WEB_REVALIDATE_URL` na API aponta para o web (`/api/revalidate`) e se `REVALIDATE_SECRET` é igual nos dois lados. Sem o webhook, a primeira página e as matérias se atualizam pelo ISR em até 5 minutos (o Arquivo Histórico, em até 24 horas).

## Testes de integração apagaram meus dados

`TEST_DATABASE_URL` precisa apontar para um banco descartável: o schema é recriado a cada execução. Nunca use o banco de desenvolvimento.

## Testes end-to-end não encontram o navegador

```bash
pnpm --filter @hlj/web exec playwright install --with-deps chromium
```

Rode `pnpm build` antes de `pnpm test:e2e`.
