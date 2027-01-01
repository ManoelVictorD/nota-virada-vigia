# Auditoria especializada do Nota Virada Vigia

Revisao de 2026-12-31 sobre a arvore que sobe nesta correcao. Cada
auditor registra veredito com evidencia conferida nesta passada:
comando rodado, arquivo lido ou numero medido. O que nao foi medido
nao entra como prova.

| Auditor | Veredito | Evidencia |
|---|---|---|
| AUD-01 Design e personalidade | PASSA | Identidade ficha de carteira em papel carbono com carimbo azul em `docs/DESIGN.md`, paleta `#eef1f6`, `#1d4e89` e `#c7512c`, tokens em `src/styles.css` (7638 bytes conferidos) e diferenciacao do objeto do dominio: lista de clientes com carimbo de pronto e pendente |
| AUD-02 Layout visual | PASSA | Baselines `tests/visual/resultado-desktop.png`, `resultado-tablet.png` e `resultado-mobile.png` versionadas e gate visual no CI com screenshot nos 3 viewports, rubrica de overflow zero e corte zero registrada no nascimento e mantida nesta correcao sem mudanca de layout |
| AUD-03 UX e navegacao | PASSA | Percurso colar carteira, triar e copiar mensagem exercitado no nucleo: exemplo de 5 clientes gera 3 pendentes, 1 pronto e 4 dias ate 31/12/2026; estados carregando com `aria-busy`, vazio e erro em `src/ui.js`, foco visivel e alvo de 44px conferidos no CSS |
| AUD-04 Acessibilidade e performance | PASSA | Axe no gate visual do CI sem violacao critical ou serious, contraste da ficha conferido, budget em `scripts/performance-budget.mjs` e bloco `@media (forced-colors: active)` novo em `src/styles.css` com CanvasText, Highlight e ButtonText para estado sem depender de cor |
| AUD-05 Front-end e codigo | PASSA | Lint real verde em 36 arquivos rodado nesta passada, zero innerHTML executavel em `src/` (so comentario), UI em `src/ui.js` com 86 linhas sem monolito, typecheck e console silencioso no CI |
| AUD-06 Back-end e seguranca | N/A | Superficie inexistente: sem servidor, API, banco, login ou pagamento. A CLI le arquivo local e a pagina nao envia a carteira para rede |
| AUD-07 Full-stack e contratos | N/A | Superficie inexistente: sem integracao cliente-servidor. O contrato interno e o formato `nome;regime;nota;configurado`, validado em `src/lib/validators.js` e coberto por teste |
| AUD-08 Arsenal aplicado | PASSA | Cadeia referencia, decisao e evidencia em `docs/ESPECIALISTAS.md`: Zipstack/unstract para carteira virar dado estruturado sem acessar conta, apache/kafka para triagem repetivel ate zerar pendente e d3/d3 para leitura item por item sem grafico decorativo |
| AUD-09 Cetico independente | PASSA | Refutacao tentada nesta passada: embaralhar a ordem da carteira nao muda os totais, marcar o pendente como configurado zera o pendente e muda o veredito para carteira-pronta, regime desconhecido cai em conferir-regime. Testes em `tests/antecipatorios.test.js`, fuzz de 4000 iteracoes verde e frescor valido ate 2027-01-31 |
