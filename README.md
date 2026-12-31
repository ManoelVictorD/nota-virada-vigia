# Nota Virada Vigia

Automacao local que le a carteira de clientes do Simples, classifica cada um por regime e tipo de nota, aponta o que falta configurar para a NFS-e informar IBS e CBS em 01/01/2027 e gera a mensagem pronta por cliente, sem acessar conta de ninguem.

**Demo:** https://manoelvictord.github.io/nota-virada-vigia/
**Repositorio:** https://github.com/ManoelVictorD/nota-virada-vigia

## A dor

Em 01/01/2027 a NFS-e do Simples passa a informar IBS e CBS e a configuracao precisa estar pronta ate 31/12/2026. O contador com carteira inteira para conferir na ultima semana nao fecha cliente a cliente na mao, e a resposta muda se o cliente e hibrido ou nao.

## O que a ferramenta faz

Cole a carteira em CSV local, a automacao classifica regime e tipo de nota, marca pronto, pendente ou nao se aplica, conta o prazo ate 31/12/2026 e gera a mensagem pronta por cliente pendente. CLI incluida para rodar na carteira exportada, sem acessar conta de ninguem.

## Numeros do caso, com recorte

- **31/12/2026**: prazo de configuracao da carteira
- **01/01/2027**: NFS-e do Simples informa IBS e CBS
- **72 mil**: empresas com indicios de destaque ausente ou parcial

Numero que a fonte nao publica aparece como nao publicado, nunca como zero inventado.

## Como usar

Abra a demo, responda o formulario e leia o veredito item por item, com fonte e data em cada item. Tudo roda no aparelho: sem cadastro, sem senha, sem coleta e sem envio de dado para servidor. Da para salvar a conferencia neste aparelho, exportar e importar em JSON, copiar o resumo e o texto pronto e imprimir.

## Rodar localmente

```bash
npm ci
npm run dev
npm test
npm run build
```

## Fontes e datas

- NFS-e do Simples passa a informar IBS e CBS em 01/01/2027, com configuracao pronta ate 31/12/2026, conforme guias de 14 a 21/12/2026 com base nos Atos Conjuntos RFB/CGIBS numero 4/2026 e numero 7/2026 (conferido em 2026-12-21).
- Receita apontou cerca de 72 mil empresas com indicios de ausencia ou preenchimento parcial de CBS e IBS nas notas ate 15/11/2026, no recorte divulgado em dezembro de 2026 (conferido em 2026-12-21).

Frescor: dados conferidos em 2026-12-31, validos ate 2027-01-31. O gate de frescor falha ao vencer, para a fonte ser reconferida antes de seguir no ar como atual.

## Limites honestos

Automacao local de triagem: nao acessa conta, nao emite nota e nao substitui a conferencia no sistema emissor de cada cliente. Confira a regra vigente do seu municipio e do regime antes de enviar a mensagem.

## Seguranca

- Sem innerHTML com dado externo, sem eval, CSP restritiva e frame-buster.
- Entrada saneada, importacao com tetos e validacao, armazenamento local validado.
- **Canary token (A49) plantado em 31/12/2026:** URL - https://irzcj7lvf06k0alzq8xn5s9q5.canarytokens.com/
- Detalhes em [THREAT-MODEL.md](THREAT-MODEL.md) e [SECURITY.md](SECURITY.md).

## Licenca

MIT. Veja [LICENSE](LICENSE).
