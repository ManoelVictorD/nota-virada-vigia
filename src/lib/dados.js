// dados.js - fatos, fontes e validade de Nota Virada Vigia.
// Cada regra carrega fonte e data. validoAte e a marca de frescor: o
// teste de frescor falha quando a data passa. Numero que a fonte nao
// publica nao e inventado.
export const FRESCOR = { atualizadoEm: '2026-12-31', validoAte: "2027-01-31" };
export const REGRAS = {
  virada: { fonte: "NFS-e do Simples passa a informar IBS e CBS em 01/01/2027, com configuracao pronta ate 31/12/2026, conforme guias de 14 a 21/12/2026 com base nos Atos Conjuntos RFB/CGIBS numero 4/2026 e numero 7/2026", dataFonte: "2026-12-21" },
  indicios: { fonte: "Receita apontou cerca de 72 mil empresas com indicios de ausencia ou preenchimento parcial de CBS e IBS nas notas ate 15/11/2026, no recorte divulgado em dezembro de 2026", dataFonte: "2026-12-21" }
};
export const OPCOES = {};
export const ROTULOS_OPCAO = {};
export const CAMPOS_TEXTO = ["carteira", "hoje"];
export const EXEMPLO = {
  "carteira": "Padaria Sol;simples;nfse;nao\nOficina Central;simples;nfse;sim\nClinica Vida;presumido;nfe;nao\nLoja Bairro;mei;nfse;nao\nConsultoria Alfa;simples-hibrido;nfse;nao",
  "hoje": "2026-12-27"
};
export const AVISO = "Automacao local de triagem: nao acessa conta, nao emite nota e nao substitui a conferencia no sistema emissor de cada cliente. Confira a regra vigente do seu municipio e do regime antes de enviar a mensagem.";
