# Operacao do Nota Virada Vigia na semana da virada

Este guia e de quem mantem a ficha de triagem que o contador usa para
separar cliente pronto de cliente pendente antes de a NFS-e passar a
informar IBS e CBS em 01/01/2027. Nao existe servidor nosso: a
carteira colada mora no aparelho de quem tria e a CLI le arquivo
local. Incidente aqui quase sempre e regra vencida, pagina fora do ar
ou mensagem pronta errada para o regime do cliente.

## Subida de uma correcao na regra da virada

1. Mexa primeiro em `src/lib/dados.js` quando a fonte mudar, com data
   nova da fonte, e so depois em `src/lib/regras.js` se a classificacao
   mudar. Nunca ajuste texto da tela em `src/ui.js` para esconder regra.
2. Rode `npm test` e `npm run check:frescor` na maquina. O frescor
   reprova depois de 2027-01-31 ate as fontes serem reconferidas.
3. Confira o exemplo de 5 clientes: 3 pendentes, 1 pronto, 1 nao se
   aplica. Se o exemplo mudar sem fonte nova, a subida esta errada.
4. O merge na branch principal publica pelo workflow `pages.yml`.
   Depois da subida, abra a pagina publica e confirme o titulo e o
   exemplo, porque service worker antigo pode servir a ficha velha na
   primeira visita.

## Saude da ficha e dos numeros

Saude aqui e numero certo com fonte viva. O workflow `uptime.yml`
confere a pagina no ar, e o gate de frescor confere a validade da
regra. Os sinais que importam sao tres: pendente de regime simples,
presumido, real ou hibrido sem configuracao declarada; MEI fora do
recorte sem virar pendente; regime desconhecido caindo em conferir,
nunca classificado no chute. Se qualquer um desses tres inverter, e
incidente grave mesmo com a pagina respondendo.

## Diagnostico quando o contador reclama

- Cliente marcado pendente ja configurou: a carteira colada esta
  velha ou o campo configurado veio diferente de sim. Peca a linha
  exata e reproduza em `classificarCliente` antes de mexer em regra.
- Mensagem pronta com prazo errado: confira `src/lib/dados.js` e a
  data de conferencia informada. Prazo vencido aparece como vencido,
  nunca como numero negativo disfarcado.
- Pagina branca depois de publicar: console do navegador e erro de
  modulo primeiro. Publicar de novo troca o hash dos arquivos e
  resolve service worker preso sem pedir limpeza de cache ao contador.
- CI vermelho no gate visual: baixe a captura do artefato, olhe a
  diferenca e corrija a causa. Baseline nova so com diferenca olhada
  e intencional.

## Rollback sem perder a triagem de ninguem

Rollback e republicar a versao anterior pelo fluxo de
`docs/ROLLBACK.md`. Como a carteira salva fica no armazenamento local
do navegador do contador, voltar a pagina nao apaga conferencia
salva nem mensagem ja copiada. Nunca reescreva tag publicada:
correcao de regra sai em versao nova, com fonte e data novas, para o
contador saber qual regra gerou cada mensagem.

## Escalacao e quem chamar

O mantenedor e o dono do repositorio. Regra da virada mudando na
vespera, por exemplo ato novo alterando prazo ou regime, escala na
hora por issue de alerta e a pagina ganha aviso ate a fonte ser
reconferida. Suspeita de pagina clonada pedindo senha de cliente
segue o canal privado de `SECURITY.md`, sem detalhe publico antes da
contencao. Contato de contador com cliente pendente nao espera
release: a orientacao e conferir no emissor, que e onde a nota nasce.
