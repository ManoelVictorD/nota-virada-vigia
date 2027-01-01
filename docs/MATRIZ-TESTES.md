# Matriz de testes - Nota Virada Vigia

| Camada | Evidencia |
|---|---|
| Unidade e regras | tests/regras.test.js |
| Componente e estados de UI | tests/ui.test.js |
| Estatico, frescor e canario | tests/static.test.js |
| Fuzz das funcoes puras | scripts/fuzz.mjs, seed fixo |
| Mutacao | Stryker sobre o nucleo, workflow semanal |
| Visual, axe, console, performance | Gate visual do CI em tres tamanhos e matriz de larguras |
| Seguranca | CodeQL, Semgrep, Gitleaks, Trivy, SBOM, ZAP baseline |
| Firmware e HIL | Nao aplicavel: sem superficie de hardware neste produto |
| Carga | Nucleo puro local, sem servidor; orcamento de performance no gate |

## Camadas conferidas em 2026-12-31 (matriz A65)

| Camada | Ferramenta real, comando ou nao aplicavel |
|---|---|
| Unidade e regras | Vitest, `npm test`, incluindo `tests/regras.test.js` |
| Antecipatorios A109 | `tests/antecipatorios.test.js`: metamorfico de ordem e de configuracao, combinatorial regime x configurado com 8 casos e golden da mensagem pronta |
| Coverage com threshold | `npm run test:coverage`, thresholds 85/70/75/80 em `vitest.config.js` |
| Mutacao com break | Stryker, `npm run test:mutation`, break 92 em `stryker.conf.json`, workflow semanal |
| Fuzz | `npm run fuzz`, 4000 iteracoes com seed fixo, verde nesta passada |
| Visual, axe, console e performance | `npm run gate-visual` no CI, baselines desktop, tablet e mobile |
| Cores forcadas | Bloco `@media (forced-colors: active)` em `src/styles.css`, estado por borda e Highlight, nunca so por cor |
| Seguranca | CodeQL, Semgrep, Gitleaks, TruffleHog, Trivy, SBOM e ZAP baseline no CI |
| Frescor | `npm run check:frescor`, validade 2027-01-31 com fonte e data por regra |
| Firmware e HIL | Nao aplicavel: sem superficie de hardware neste produto |
| Carga | Nao aplicavel como servidor: nucleo local sem processo longo, performance medida no gate |
