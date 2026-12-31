# Especialistas - Nota Virada Vigia

| Area | Veredito | Evidencia |
|---|---|---|
| Produto e requisitos | PASSA | docs/PRODUTO.md |
| Arquitetura | PASSA | docs/architecture.md |
| UX e design | PASSA | docs/DESIGN.md |
| Seguranca e privacidade | PASSA | THREAT-MODEL.md, PRIVACY.md |
| Testes e qualidade | PASSA | docs/MATRIZ-TESTES.md |
| Dados | PASSA | Fonte, data e frescor por regra |
| Operacao | PASSA | docs/RUNBOOK.md, docs/SLO.md |

## Arsenal aplicado (referencia, decisao, evidencia)

Arsenal de 851 referencias, incluindo a varredura de 31/12/2026 e a fila A108. Referencia pertinente sem aplicacao reprova.

| Referencia estudada | Decisao sustentada | Evidencia no produto |
|---|---|---|
| Zipstack/unstract (A108, 31/12) | documento e carteira viram dado estruturado sem acessar conta | parser CSV local em src/lib/regras.js |
| apache/kafka (arsenal, eventos) | triagem como evento repetivel ate zerar pendente | CLI bin/nota-virada-vigia.mjs com codigo de saida |
| d3/d3 (arsenal, visualizacao) | leitura item por item sem grafico decorativo | sinais por cliente com fonte e data |
