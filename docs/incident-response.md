# Resposta a incidentes

Vale para invasão, vazamento, perda de dados, publicação indevida ou chave exposta. Na dúvida, trate como incidente.

## Como um incidente aparece

- E-mail para `SECURITY_ALERT_EMAIL`: uma conta do Studio foi bloqueada por senhas erradas.
- E-mail à pessoa: a conta dela no Studio foi aberta em um navegador novo ou teve a senha trocada, e não foi ela.
- Registros da API: `security_event` (login recusado, conta bloqueada, limite atingido, acesso proibido) e `unhandled_error`.
- Auditoria do Studio: publicação, mudança de papel ou login que ninguém da equipe reconhece.
- Relato de fora pelo canal do [SECURITY.md](../SECURITY.md).

## Primeira hora: conter

1. Anote a hora em que você soube. O prazo legal conta a partir daí.
2. Guarde os registros antes de reiniciar ou apagar qualquer coisa.
3. Conta comprometida: desative o usuário no Studio, o que encerra as sessões dele.
4. Chave exposta: troque na origem (banco, SMTP, `ANTHROPIC_API_KEY`, `REVALIDATE_SECRET`) e depois no servidor. Trocar `STUDIO_SECRET_KEY` obriga todos a cadastrar o segundo fator de novo e gera um aviso de navegador novo para cada pessoa. Trocar `NEWSLETTER_SECRET` invalida os links de cancelamento já enviados.
5. Matéria falsa ou adulterada: retrate pelo Studio. A auditoria não pode ser apagada.

## Recuperar

1. Volte para a última versão boa do código.
2. Restaure o banco em um banco vazio:

   ```bash
   DATABASE_URL=… BACKUP_PASSPHRASE=… sh apps/api/scripts/restore.sh /outro-disco/hlj-2026-12-27.dump.gpg
   ```

3. Antes de religar o envio de e-mails, apague de novo quem cancelou a newsletter depois da data da cópia. A cópia ainda contém essas pessoas.
4. Confira login, segundo fator, publicação e auditoria.

## Avisar

| Quem | Quando | Regra |
|---|---|---|
| ANPD e pessoas afetadas | Até 3 dias úteis depois de saber que dados pessoais foram afetados, se houver risco ou dano relevante | Resolução CD/ANPD 15/2024 |
| ANPD, complemento | Até 20 dias úteis depois da comunicação | Resolução CD/ANPD 15/2024 |
| Autoridade europeia | Até 72 horas, quando o GDPR se aplicar | GDPR, art. 33 |

O aviso diz, em linguagem simples: o que aconteceu, quais dados, quais riscos, o que já foi feito, o que a pessoa deve fazer e como falar conosco. Quem decide sobre a comunicação é o responsável legal, com advogado.

## Depois

Registre data, causa, dados e pessoas afetados, medidas tomadas e o motivo de comunicar ou não. Guarde o registro por pelo menos 5 anos. Corrija a causa com teste de regressão e atualize o [threat model](threat-model.md).

## Ensaio

A cada três meses, restaure a última cópia em um banco vazio e meça quanto tempo levou.
