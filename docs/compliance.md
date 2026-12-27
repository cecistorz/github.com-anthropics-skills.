# Conformidade

Quadro do que a lei e as boas práticas pedem, do que o projeto já faz e do que depende de quem opera o jornal. Não substitui a revisão de um advogado.

## Segurança

| Item | Situação | Onde |
|---|---|---|
| Autenticação, senhas e segundo fator | Feito | `apps/api/src/studio/auth.service.ts`, `crypto.ts` |
| Controle de acesso e privilégio de administrador | Feito: papéis e permissões, com auditoria | `rbac.ts`, `audit.service.ts` |
| Criptografia | Feito para segundo fator (AES-256-GCM), tokens e cópias. Disco do banco cifrado depende da hospedagem | `crypto.ts`, `scripts/backup.sh` |
| HTTPS, cabeçalhos, CORS, CSRF, XSS e injeção SQL | Feito | [threat model](threat-model.md) |
| Limite de tentativas | Feito por instância. WAF depende de contratação | `app.module.ts` |
| Dependências, revisão de código e testes | Feito no CI: audit, CodeQL, gitleaks, testes. Pentest externo depende de contratação | `.github/workflows` |
| Registros sem dados pessoais | Feito | `security_event` nos registros |
| Aviso de ameaça ao dono | Feito quando `SECURITY_ALERT_EMAIL` e o SMTP estão preenchidos | `auth.service.ts` |
| Aviso à pessoa: navegador novo e troca de senha | Feito quando o SMTP está preenchido | `auth.service.ts` |
| Cópias de segurança | Script pronto. Agendar todo dia, em outra máquina, depende de quem opera | `scripts/backup.sh` |
| Resposta a incidentes | Feito | [plano](incident-response.md) |

## Privacidade (LGPD e GDPR)

| Item | Situação | Onde |
|---|---|---|
| Política de privacidade, finalidades e bases legais | Feito em português e inglês | `apps/web/lib/legal.ts` |
| Minimização | Feito: ler não exige cadastro | política de privacidade |
| Consentimento | Feito: newsletter só depois da confirmação por e-mail | `newsletter.service.ts` |
| Cookies | Não há cookie opcional, por isso não há aviso | política de privacidade |
| Exclusão e retenção | Feito: cancelar apaga na hora; inscrição não confirmada some em 7 dias; cópias em 14 dias | `newsletter.service.ts`, `scripts/backup.sh` |
| Outros direitos do titular | Atendidos pelo contato de privacidade. O endereço depende de quem opera | política de privacidade |
| Contratos com operadores | Depende de quem opera: hospedagem, banco, SMTP e Anthropic | |

## Marco Civil da Internet

| Item | Situação |
|---|---|
| Guardar data, hora e IP dos acessos por 6 meses (Lei 12.965/2014, art. 15) | **Depende da hospedagem.** As páginas são estáticas, então o acesso é registrado na borda, e não pela aplicação. Ligue a retenção de 184 dias no provedor, com acesso restrito, e entregue os dados só por ordem judicial |

## Consumidor e conteúdo

| Item | Situação |
|---|---|
| Termos de uso | Feito |
| Preços, cobrança, cancelamento e reembolso | Não se aplica: nada é vendido. Se o Inner Circle abrir, preço total, cancelamento pelo site e 7 dias de arrependimento (CDC, art. 49) entram antes da primeira venda |
| Identificação do fornecedor | Depende de quem opera: razão social, CNPJ, endereço e e-mail |
| Publicidade e depoimentos | Não há publicidade nem depoimentos. Se houver, vai identificada; leitor inventado é proibido |
| Licenças de imagens e fontes | Feito: página de créditos com autor e licença de cada foto; fontes sob OFL |
| Transparência sobre IA | Feito: aviso nas matérias automatizadas e na política de privacidade |
