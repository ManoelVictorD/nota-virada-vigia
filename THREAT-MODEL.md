# Modelo de ameacas - Nota Virada Vigia

## Superficie

Aplicacao estatica local (PWA) publicada no GitHub Pages. Nenhum dado do usuario sai do aparelho, nenhum servidor recebe formulario, nenhuma credencial e pedida. A carteira colada fica no aparelho; a CLI le arquivo local e nao envia dado para rede.

## Ameacas consideradas

| Ameaca | Prevencao | Deteccao | Teste |
|---|---|---|---|
| XSS por texto colado ou importado | Renderizacao so com textContent, sem innerHTML com dado externo, CSP restritiva | Semgrep e CodeQL no CI | Testes de UI com marcacao hostil |
| Importacao malformada ou gigante | Tetos de tamanho, validacao de forma e de opcoes fechadas | Fuzz com seed fixo | Fuzz e testes de importacao |
| Link forjado mudando veredito | URL aceita so exemplo=1, nenhuma regra vem da URL | Teste estatico | Testes de parametros |
| Framing e clickjacking | Frame-buster em JS, registrado aqui porque Pages nao permite header | Gate visual | Teste estatico |
| Regra vencida exibida como atual | Frescor com validade e gate que falha ao vencer | Workflow diario de frescor | Teste de frescor |
| Vazamento por armazenamento local | So a conferencia salva pela pessoa, exportacao explicita | Revisao de codigo | Testes de store |
| Dependencia comprometida | Lockfile, auditoria, Dependabot, SBOM, actions pinadas por SHA | CI de seguranca | Workflows do repositorio |
| Copia nao autorizada do repositorio | Canary token A49 plantado, nunca acessado pela equipe | Alerta do canario | Workflow canary-trava |

- **Canary token (A49) plantado em 31/12/2026:** URL - https://irzcj7lvf06k0alzq8xn5s9q5.canarytokens.com/

## Fora de escopo declarado

Automacao local de triagem: nao acessa conta, nao emite nota e nao substitui a conferencia no sistema emissor de cada cliente. Confira a regra vigente do seu municipio e do regime antes de enviar a mensagem.

## Cobertura por catalogo de ameacas (A57 a A64) e matriz A65

- **A57 catalogo de ameacas:** a superficie e a ficha local da carteira do contador. Cliente colado com marcacao hostil, CSV gigante e regime forjado sao as ameacas centrais, tratadas na tabela acima. Servidor, login e banco sao superficie inexistente.
- **A58 ASVS:** nivel 1 para pagina estatica sem autenticacao. Validacao de entrada em `src/lib/validators.js`, saida so por textContent e CSP restritiva cobrem o aplicavel. Niveis 2 e 3 pedem sessao e transacao, que nao existem aqui.
- **A59 LLM, agente e MCP:** nao aplicavel. A triagem e regra deterministica sobre regime e configuracao declarada, sem modelo gerando veredito nem ferramenta de agente exposta.
- **A60 KEV contra inventario:** o inventario e o lockfile npm com SBOM CycloneDX no CI. Dependabot, Trivy e auditoria npm cruzam o que esta instalado; nao ha biblioteca fora do lockfile para cruzar.
- **A61 SLSA e proveniencia:** nao ha binario publico. A pagina sai do commit da branch principal pelo workflow de Pages, com SBOM como artefato. Release binaria mudaria esta linha.
- **A62 nuvem, Kubernetes, IoT, mobile e desktop:** nao aplicavel alem da PWA instalavel no navegador. Nenhum cluster, aparelho ou aplicativo nativo faz parte da entrega.
- **A63 fator humano:** o risco humano e o contador enviar a mensagem pronta sem conferir o emissor. A tela separa pronto de pendente e manda conferir no emissor antes de janeiro, sem pedir senha de cliente.
- **A64 deteccao e resposta exercitada:** canario A49 com trava no CI, uptime da pagina e plano em `docs/INCIDENT-RESPONSE.md`. O cenario exercitado e regra vencida exibida como atual, barrado pelo gate de frescor com validade 2027-01-31.
- **A65 matriz de testes por camada:** `docs/MATRIZ-TESTES.md` registra cada camada com ferramenta e comando, ou nao aplicavel por superficie inexistente. Nenhuma camada aplicavel fica sem prova nomeada.
