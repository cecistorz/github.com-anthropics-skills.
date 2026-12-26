# Política de segurança

## Versões suportadas

| Versão | Suportada |
| --- | --- |
| `main` (0.1.x) | Sim |
| Anteriores | Não |

## Como relatar uma vulnerabilidade

**Não abra issue pública.** Use o [relato privado de vulnerabilidades do GitHub](https://github.com/cecistorz/github.com-anthropics-skills./security/advisories/new) e descreva o impacto, os passos para reproduzir e a versão (commit) afetada.

Não teste contra ambientes de produção: rode uma instância local (veja o [README](README.md#rodando-localmente)).

## Escopo

Dentro do escopo:

- Execução de código ou XSS a partir de conteúdo editorial (o corpo das matérias nunca deve virar HTML cru).
- Contorno de autenticação, MFA ou RBAC do Studio; escalada de privilégio; acesso a matéria de outro colaborador.
- Exposição de rascunhos, matérias embargadas ou corpo de conteúdo `members` pela API pública.
- Injeção SQL, CSRF, falhas de CORS, adulteração da trilha de auditoria.
- Falsificação do webhook de revalidação (HMAC).
- Exposição de credenciais, de dados de membros ou da identidade de fontes.

Fora do escopo:

- Ataques que exigem acesso físico a uma máquina já desbloqueada.
- Negação de serviço e força bruta volumétrica.
- Engenharia social.
- Relatórios de scanners automáticos sem prova de exploração.

## Modelo de segurança

Os controles implementados, como foram verificados e os riscos residuais estão no [threat model](docs/threat-model.md).

## Divulgação

Seguimos divulgação coordenada: a correção é publicada primeiro, e quem relatou recebe crédito no [CHANGELOG](CHANGELOG.md), salvo se preferir anonimato.
