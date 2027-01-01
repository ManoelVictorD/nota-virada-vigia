# Especialistas do Nota Virada Vigia

Vereditos de 2026-12-31, amarrados a arvore desta correcao e ao HEAD
que o CI conferir. Cada linha traz referencia, decisao e evidencia
especifica deste produto. Departamento sem superficie entra como nao
aplicavel nomeado, nunca pulado.

| ID | Departamento | Veredito | Referencia, decisao e evidencia |
|---|---|---|---|
| ESP-01 | Produto e requisitos | PASSA | Dor da virada NFS-e IBS e CBS em 01/01/2027: triagem da carteira do contador com mensagem pronta por cliente pendente, exemplo de 5 clientes com 3 pendentes conferido no nucleo |
| ESP-02 | Arquitetura de software | PASSA | Nucleo puro em `src/lib/regras.js`, dados com fonte em `src/lib/dados.js`, UI fina em `src/ui.js` com 86 linhas e CLI local sem rede |
| ESP-03 | UX, UI e design system | PASSA | Ficha de carteira em papel carbono, tokens em `src/styles.css`, estados carregando, vazio, erro e salvo, alvo de 44px e foco visivel |
| ESP-04 | Front-end | PASSA | Lint real em 36 arquivos verde, zero innerHTML executavel, renderizacao por textContent e console silencioso no CI |
| ESP-05 | Back-end e API | N/A | Sem servidor, API ou banco: superficie inexistente. Validacao local em `src/lib/validators.js` cobre o aplicavel |
| ESP-06 | Dados e BI | PASSA | Regra da virada com fonte Atos Conjuntos RFB/CGIBS 4/2026 e 7/2026, data 2026-12-21, frescor ate 2027-01-31 com gate que falha ao vencer |
| ESP-07 | Mobile | PASSA | PWA responsiva de 320 a 1920px, baselines desktop, tablet e mobile versionadas e gate visual no CI |
| ESP-08 | Desktop | N/A | Sem aplicativo desktop empacotado: superficie inexistente. A CLI local nao e janela desktop |
| ESP-09 | IoT e embarcado | N/A | Sem firmware nem hardware: superficie inexistente |
| ESP-10 | Cloud, DevOps e SRE | PASSA | GitHub Pages com custo zero, CI com CodeQL, Semgrep, Gitleaks, Trivy, SBOM, ZAP e uptime, runbook proprio em `docs/RUNBOOK.md` |
| ESP-11 | Seguranca ofensiva | PASSA | Carteira hostil, regime forjado e importacao gigante atacados em fuzz de 4000 iteracoes e testes de validadores, sem excecao nem tela quebrada |
| ESP-12 | Seguranca defensiva e AppSec | PASSA | CSP restritiva, frame-buster, actions pinadas por SHA com actions.lock, canario A49 plantado com trava e catalogo A57 a A64 no THREAT-MODEL |
| ESP-13 | Privacidade, LGPD e governanca de IA Aplicada | PASSA | Carteira fica no aparelho, nada e enviado, nenhum pedido de senha de cliente e veredito deterministico sem modelo decidindo |
| ESP-14 | QA e testes em todas as camadas | PASSA | Vitest com coverage threshold 85/70/75/80, Stryker com break 92, fuzz, visual, axe e testes antecipatorios metamorficos e combinatoriais novos em `tests/antecipatorios.test.js` |
| ESP-15 | Performance | PASSA | Budget em `scripts/performance-budget.mjs`, CSS de 7638 bytes e gate visual medindo carregamento e deslocamento no CI |
| ESP-16 | Acessibilidade | PASSA | Axe sem critical ou serious no gate visual, foco visivel, `aria-busy` no carregando e cores forcadas com CanvasText e Highlight em `src/styles.css` |
| ESP-17 | Codigo limpo e higiene | PASSA | Lint real verde em 36 arquivos, knip no CI, nenhum arquivo de UI acima de 800 linhas e sem residuo de modelo |
| ESP-18 | Documentacao e DX | PASSA | README, DESIGN, arquitetura, matriz A65, runbook, auditoria especializada e este registro de especialistas atualizados na mesma passada |
| ESP-19 | Release e supply chain | PASSA | Lockfile npm, SBOM CycloneDX, Dependabot com cooldown, actions pinadas por SHA e secret scanning com push protection |
| ESP-20 | Observabilidade e incidente | PASSA | Uptime da pagina, canario A49, plano em `docs/INCIDENT-RESPONSE.md` e runbook com subida, saude, diagnostico, rollback e escalacao do contador |
| ESP-21 | Dados, ML e IA Aplicada | N/A | Sem modelo, ML ou IA propria: superficie inexistente. A classificacao e regra auditavel por regime e configuracao declarada |

## Arsenal aplicado (referencia, decisao, evidencia)

Arsenal de 851 referencias, incluindo a varredura de 31/12/2026 e a
fila A108. Referencia pertinente sem aplicacao reprova.

| Referencia estudada | Decisao sustentada | Evidencia no produto |
|---|---|---|
| Zipstack/unstract (A108, 31/12) | documento e carteira viram dado estruturado sem acessar conta | parser CSV local em `src/lib/regras.js` |
| apache/kafka (arsenal, eventos) | triagem como evento repetivel ate zerar pendente | CLI com codigo de saida e nova triagem registrada |
| d3/d3 (arsenal, visualizacao) | leitura item por item sem grafico decorativo | sinais por cliente com fonte e data na tela |
