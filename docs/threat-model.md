# Threat model e controles de segurança

Escopo: site público (SSG/ISR), API pública somente leitura, Studio autenticado e webhook de revalidação. Referências: OWASP ASVS 4.0.3
(L2 como meta), OWASP Top 10 2021, OWASP API Security Top 10 2023.

> Nenhum sistema é invulnerável. Este documento registra controles implementados, como foram
> verificados e os riscos que permanecem.

## Ativos

| Ativo | Sensibilidade |
|---|---|
| Integridade do conteúdo editorial | Alta (reputação, risco jurídico) |
| Dados de membros (Nível II) | Muito alta: público de alto patrimônio e alta exposição |
| Identidade de fontes jornalísticas | Crítica |
| Credenciais de infraestrutura | Crítica |

## Atores e ameaças (STRIDE resumido)

| Ameaça | Vetor | Controle implementado | Verificação |
|---|---|---|---|
| XSS | Conteúdo editorial renderizado | Marcação editorial vira **árvore de blocos**, nunca HTML; React escapa texto; JSON-LD escapa `<` | Teste unitário do parser; revisão de código (nenhum `dangerouslySetInnerHTML` com conteúdo) |
| Clickjacking | iframes | `frame-ancestors 'none'`, `X-Frame-Options: DENY` | Teste e2e de headers |
| Injeção SQL | Query string | Drizzle com consultas parametrizadas; slugs com regex estrita; schemas `strict()` | Teste de integração com payloads |
| Exposição de rascunhos / embargo | Enumeração de slugs | Filtro de visibilidade no servidor (`published` + `published_at <= now()`) | Teste de integração |
| Vazamento de conteúdo premium | API | Corpo omitido no servidor para `access='members'` | Teste de integração |
| Abuso / scraping agressivo | API | Rate limit global (`@nestjs/throttler`), CDN/WAF planejado | — |
| Vazamento de detalhes internos | Erros | Filtro global: 500 genérico + request id; validação lista caminhos, não valores | Teste de integração |
| CORS permissivo | Navegador | Allowlist explícita por variável de ambiente; só GET/HEAD/OPTIONS | Teste de integração |
| Segredos no repositório | Git | `.env*` ignorados, `.env.example` sem valores reais, gitleaks no CI | CI |
| Dependências vulneráveis | Supply chain | `pnpm audit`, Dependabot, CodeQL (SAST), lockfile congelado no CI | `pnpm audit`: 0 vulnerabilidades |
| Configuração insegura | Deploy | Env validado com Zod no boot; produção não sobe sem chave do Studio, origens https e, se houver revalidação, URL e segredo juntos; mensagens sem valores | Teste unitário |
| Roubo de sessão do Studio | XSS, rede | Cookie `HttpOnly; SameSite=Strict`, em produção `__Host-hlj_studio` com `Secure`; só o sha256 do token é guardado; expiração absoluta (12 h) e por inatividade (2 h); revogação individual e "encerrar as outras"; troca de senha invalida as demais sessões; registro apagado 30 dias após o fim | Testes de integração |
| Força bruta / credential stuffing | Login | scrypt; bloqueio após 5 falhas por 15 min, com contagem atômica (tentativas paralelas também contam); limite por cliente (`STUDIO_LOGIN_RATE_PER_MINUTE`); hash fictício contra enumeração por tempo; resposta idêntica para conta inexistente | Testes de integração |
| Ataque de senha sem ninguém perceber | Login | E-mail para `SECURITY_ALERT_EMAIL` quando uma conta do Studio é bloqueada, sem dizer qual; envio fora da resposta, para o tempo não revelar o bloqueio | Teste de integração |
| Entrada com senha roubada sem a pessoa perceber | Login | E-mail à própria pessoa quando a conta abre em navegador sem a marca dela, e quando a senha muda. A marca é uma assinatura (HMAC, chave derivada de `STUDIO_SECRET_KEY`) em cookie `HttpOnly` por pessoa, sem lista de aparelhos no banco; trocar a senha invalida todas. Sem SMTP não há e-mail, mas a auditoria guarda `newBrowser`. Quem copiar os cookies do navegador não dispara o aviso | Teste de integração |
| Perda do banco | Falha, exclusão, extorsão | Cópia diária cifrada (GPG, AES-256), aberta e lida antes de valer, 14 dias; restauração só em banco vazio (`apps/api/scripts/`) | Ida e volta executada em PostgreSQL 16 |
| Conta privilegiada comprometida | Senha vazada | TOTP (RFC 6238) obrigatório para publicar, editar matéria já no ar, curar, gerir usuários e ler auditoria; segredo cifrado com AES-256-GCM; código aceito uma única vez, inclusive em paralelo; ativar o segundo fator pede a senha de novo | Testes unitários (vetores RFC) e de integração |
| CSRF | Navegador | Cabeçalho `x-hlj-studio: 1` obrigatório + allowlist de `Origin`; API exposta no mesmo domínio por rewrite | Testes de integração |
| Escalada de privilégio / BOLA | API do Studio | RBAC por permissão; colaborador só edita o próprio rascunho; proteção do último admin e contra autobloqueio | Testes de integração |
| Edição concorrente / perda de texto | Studio | Concorrência otimista (`expectedVersion`) e snapshot de cada versão | Testes de integração |
| Alteração silenciosa de matéria publicada | Studio | Edição pós-publicação exige revisão pública (atualização ou correção com nota); retratação registrada e corpo retirado; slug travado | Testes de integração |
| Repúdio / adulteração da auditoria | Banco | `audit_log` append-only por trigger (bloqueia UPDATE, DELETE, TRUNCATE); FK `restrict` para o autor | Teste de integração |
| Revalidação forjada | Webhook | HMAC-SHA256 `t=…,v1=…` com tolerância de 5 min, comparação em tempo constante, limite de tamanho | Revisão; fluxo e2e |
| Rastreamento de leitores | Privacidade | Sem cookies de rastreamento, sem terceiros; tema/idioma/biblioteca locais | Revisão; CSP `connect-src 'self'` |

## Headers (web)

`Content-Security-Policy` (default-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self';
frame-ancestors 'none'; upgrade-insecure-requests), `Strict-Transport-Security` (2 anos, preload),
`X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`,
`Permissions-Policy` restritiva, `Cross-Origin-Opener-Policy: same-origin`,
`Cross-Origin-Resource-Policy: same-origin`, sem `X-Powered-By`. Scripts com SRI (sha256).

API: Helmet com CSP `default-src 'none'`, CORP same-site, sem `X-Powered-By`, `trust proxy` configurável.

## Riscos residuais

1. **CSP com `'unsafe-inline'` em `script-src` no site público.** O `/studio` usa nonce por requisição (`apps/web/proxy.ts`) e não aceita scripts inline. As páginas públicas são estáticas; o Next.js injeta scripts inline de payload RSC que não podem ser previstos por hash. **Verificado:** uma política só com hash bloqueia a hidratação. Mitigação: nenhum conteúdo é renderizado como HTML bruto.
2. **Rate limit em memória por instância.** Com múltiplas instâncias o limite efetivo se multiplica. Caminho: storage em Redis e rate limit na borda (WAF).
3. **Sem WAF/anti-DDoS ainda.** Depende de contratação (Cloudflare recomendado).
4. **Sem passkeys ainda.** O Studio usa senha + TOTP; WebAuthn é o próximo passo. O Inner Circle não aceita adesões nem pagamentos.
5. **Sem DAST nem pentest**, que exigem um ambiente de staging autorizado.
6. **Backups** são cifrados e testados por `apps/api/scripts/backup.sh`, mas o agendamento diário, o disco separado e a guarda da senha dependem de quem opera. PITR do PostgreSQL gerenciado continua recomendado; restauração testada trimestralmente.
7. **Bloqueio por conta pode ser usado para negar acesso** a um editor específico (5 tentativas erradas). Mitigação: limite por cliente e janela curta; caminho: rate limit na borda e passkeys.
8. **Sessões e limites em memória/banco de uma única região.** Sem replicação, uma falha do PostgreSQL derruba o Studio (o site público continua servindo a última edição em cache).
9. **Matéria automatizada sem revisão humana (decisão do publisher).** Um erro factual do modelo pode ser publicado e enviado por e-mail antes de qualquer pessoa ler. Mitigação: só URLs realmente acessadas na pesquisa contam como fonte; mínimo de duas fontes independentes; checagem de cópia; proibição de citações diretas; checagem de fatos independente; nada é publicado se uma etapa falhar; aviso de IA e fontes visíveis; correção pública pelo Studio. Risco que permanece: o verificador também é um modelo e pode aprovar um erro.
10. **Injeção de instruções via páginas pesquisadas.** Uma página lida pelo repórter pode conter texto que tenta mudar o comportamento do modelo. Mitigação: o repórter não tem ferramentas com efeito colateral (só busca e leitura); as saídas passam por esquema estrito (Zod), por URLs de fontes conferidas no código e pelos filtros de HTML, links e citações; o texto nunca é renderizado como HTML. Risco que permanece: uma página maliciosa pode distorcer fatos de uma matéria.
11. **Envio de e-mail.** A reputação do remetente depende do provedor SMTP e de SPF/DKIM/DMARC no domínio, que precisam ser configurados na contratação. Endereços de assinantes ficam só no PostgreSQL; logs nunca registram e-mails nem tokens.

## Próximos controles (Inner Circle e evolução do Studio)

- Passkeys (WebAuthn) como método primário; TOTP como alternativa; sem SMS.
- Papel jurídico (revisão legal antes da publicação).
- Uploads: validação de tipo por assinatura, re-encode de imagens, remoção de EXIF/GPS (protege fontes), URLs assinadas.
- Webhooks de pagamento com verificação de assinatura, idempotência e outbox transacional.
- LGPD/GDPR: base legal registrada, minimização, exportação e exclusão de dados, política de retenção.

## Resposta a incidentes

O passo a passo está em [incident-response.md](incident-response.md).
