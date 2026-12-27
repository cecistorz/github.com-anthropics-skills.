# Segurança, LGPD e acessibilidade — dezembro de 2026

Revisão do High Luxury Journal pela lista de segurança, LGPD e acessibilidade do publisher. Base técnica: `docs/threat-model.md`.

## Mudança desta rodada

- **Senhas da redação (Studio) agora com Argon2id** (parâmetros OWASP: 19 MiB, 2 passagens), pela função nativa do
  Node 24.7+. As senhas antigas (scrypt) continuam válidas e são convertidas sozinhas no próximo login, só se não
  tiverem mudado no meio. Hashes adulterados com custo abusivo são recusados. Exigência do projeto: Node ≥ 24.7.
- Testes: API 78/78 (2 novos), web e2e 120/120 (incluindo WCAG 2.2 AA com axe, claro e escuro, desktop e celular).

## A lista, item por item

| Item | Situação |
|---|---|
| Autenticação | ✅ Studio com senha Argon2id + TOTP obrigatório por papel, bloqueio após erros, tempo igual para conta inexistente |
| Proteger o banco | ✅ PostgreSQL só no servidor; segredo TOTP cifrado (AES-256-GCM); consultas Drizzle parametrizadas |
| HTTPS | ✅ HSTS com preload, `upgrade-insecure-requests`; certificado da hospedagem |
| Validação no servidor | ✅ Zod em toda entrada da API (`parseInput`) |
| XSS | ✅ Conteúdo nunca vira HTML cru (`parseBody` em blocos); CSP; React escapa texto |
| Monitorar atividades suspeitas | ✅ Trilha de auditoria append-only no Studio, logs sem e-mails nem tokens |
| Rotas de admin | ✅ `/studio` com login + TOTP + papéis; `noindex` e `no-store` |
| Variáveis de ambiente | ✅ Validadas na partida (`env.test.ts`); API nunca exposta ao navegador |
| Limite de requisições | ✅ Throttler global + limite próprio de login |
| Cabeçalhos | ✅ CSP, HSTS, nosniff, frame DENY, Referrer-Policy, Permissions-Policy, COOP, CORP |
| Cookies de sessão | ✅ HttpOnly, SameSite=Strict, primeira parte (proxy na mesma origem) |
| CSRF | ✅ SameSite=Strict + mesma origem; API pública só GET |
| Links que expiram | ✅ Confirmação e descadastro da newsletter assinados e com prazo |
| Tipos e tamanhos de arquivo | ✅ Sem upload de usuário; fotos só de fontes livres escolhidas pelo servidor |
| Debug em produção | ✅ `poweredByHeader: false`, erros genéricos |
| Dependências | ✅ `pnpm audit --prod`: nenhuma vulnerabilidade |
| Arquivos expostos / segredos no Git | ✅ `.env` fora do Git; histórico sem chaves |
| CORS | ✅ API só GET/HEAD/OPTIONS e só às origens listadas |
| ⚠️ Risco residual | CSP com `'unsafe-inline'` em scripts no site público (o Studio já usa nonce por requisição; as páginas estáticas não têm nonce); mitigado por nunca renderizar HTML cru e por SRI nos scripts |

## LGPD, conteúdo e acessibilidade

| Item | Situação |
|---|---|
| Privacidade e termos | ✅ Página "Sobre" com políticas de correções, fontes e uso de IA. ⚠️ Falta revisão por advogado e dados legais da empresa |
| Cookies | ✅ Nenhum cookie de rastreamento; tema, idioma e biblioteca ficam só no aparelho |
| Analytics / scripts de terceiros | ✅ Nenhum |
| Newsletter | ✅ Dupla confirmação, consentimento explícito, descadastro em um clique |
| Coleta mínima | ✅ Só o e-mail para a newsletter |
| Depoimentos falsos / promessas | ✅ Nenhum; assinatura institucional "A Redação"; aviso de matérias automatizadas |
| Direitos autorais | ✅ Fotos com licença livre, crédito e link para a fonte em cada imagem; fontes OFL |
| Acessibilidade | ✅ axe WCAG 2.2 AA sem falhas, alvos de toque ≥ 24 px, foco visível, animações respeitam "reduzir movimento" |
