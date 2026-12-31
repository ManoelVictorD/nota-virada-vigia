
// regras.js - nucleo da automacao Nota Virada Vigia.
import { REGRAS } from './dados.js';
function dataValida(iso) {
  if (typeof iso !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return false;
  const d = new Date(`${iso}T12:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === iso;
}
function diasEntre(deISO, ateISO) {
  return Math.round((Date.parse(`${ateISO}T12:00:00Z`) - Date.parse(`${deISO}T12:00:00Z`)) / 86400000);
}
function somarDias(iso, dias) {
  const d = new Date(`${iso}T12:00:00Z`); d.setUTCDate(d.getUTCDate() + dias);
  return d.toISOString().slice(0, 10);
}
export function formatarData(iso) {
  if (!dataValida(iso)) return 'data nao informada';
  const [a, m, d] = iso.split('-'); return `${d}/${m}/${a}`;
}
export function classificarCliente(linha) {
  const partes = String(linha).split(';').map((p) => p.trim().toLowerCase());
  if (partes.length < 4 || !partes[0]) return null;
  const [nome, regime, nota, configurado] = partes;
  const nomeOriginal = String(linha).split(';')[0].trim().slice(0, 80);
  let situacao;
  if (regime === 'mei') situacao = 'nao-se-aplica';
  else if (configurado === 'sim') situacao = 'pronto';
  else if (['simples', 'simples-hibrido', 'presumido', 'real'].includes(regime)) situacao = 'pendente';
  else situacao = 'conferir-regime';
  return { nome: nomeOriginal, regime, nota, configurado, situacao };
}
export function analisarCarteira(texto) {
  const linhas = String(texto || '').split(/\r?\n/).map((l) => l.trim()).filter(Boolean).slice(0, 2000);
  return linhas.map(classificarCliente).filter(Boolean);
}
export function validarEntrada(e) {
  if (!e || typeof e !== 'object') return ['Cole a carteira.'];
  const erros = [];
  if (!analisarCarteira(e.carteira).length) erros.push('Cole ao menos um cliente no formato nome;regime;nota;configurado.');
  if (!dataValida(e.hoje)) erros.push('Informe a data da conferencia.');
  return erros;
}
export function avaliar(entrada, hojeISO = '2026-12-27') {
  const erros = validarEntrada(entrada);
  if (erros.length) return { ok: false, erros };
  const clientes = analisarCarteira(entrada.carteira);
  const pendentes = clientes.filter((c) => c.situacao === 'pendente');
  const prontos = clientes.filter((c) => c.situacao === 'pronto');
  const naoSeAplica = clientes.filter((c) => c.situacao === 'nao-se-aplica');
  const conferir = clientes.filter((c) => c.situacao === 'conferir-regime');
  const dias = diasEntre(entrada.hoje, '2026-12-31');
  const sinais = clientes.slice(0, 50).map((c) => ({
    nivel: c.situacao === 'pronto' ? 'ok' : c.situacao === 'pendente' ? 'grave' : 'atencao',
    titulo: `${c.nome}: ${c.situacao}`,
    detalhe: c.situacao === 'pendente'
      ? `Regime ${c.regime}, nota ${c.nota}: configurar o bloco IBS e CBS ate 31/12/2026.`
      : c.situacao === 'pronto' ? 'Configuracao declarada pronta; conferir no emissor antes de janeiro.'
      : c.situacao === 'nao-se-aplica' ? 'MEI fora desta obrigacao no recorte; confirmar no municipio.'
      : 'Regime nao reconhecido: conferir o enquadramento antes de classificar.',
    fonte: REGRAS.virada.fonte, dataFonte: REGRAS.virada.dataFonte,
  }));
  const mensagens = pendentes.map((c) => `Ola, ${c.nome}: para a nota de janeiro informar IBS e CBS, precisamos concluir a configuracao ate 31/12/2026. Pode confirmar o acesso ao emissor hoje?`);
  return {
    ok: true, veredito: pendentes.length ? 'carteira-pendente' : 'carteira-pronta',
    rotulo: pendentes.length ? `${pendentes.length} cliente(s) pendente(s) para a virada` : 'Carteira pronta para a virada',
    tituloResumo: 'NOTA VIRADA VIGIA - triagem da carteira',
    resumo: `${clientes.length} cliente(s): ${prontos.length} pronto(s), ${pendentes.length} pendente(s), ${naoSeAplica.length} nao se aplica, ${conferir.length} para conferir regime. Prazo em ${dias} dia(s).`,
    metricas: [
      { rotulo: 'Clientes na carteira', valor: String(clientes.length) },
      { rotulo: 'Pendentes', valor: String(pendentes.length) },
      { rotulo: 'Prontos', valor: String(prontos.length) },
      { rotulo: 'Dias ate 31/12/2026', valor: dias >= 0 ? String(dias) : 'vencido' },
    ],
    sinais,
    listaConferencia: [
      'Enviar a mensagem pronta para cada cliente pendente.',
      'Conferir a configuracao no emissor, nao so na planilha.',
      'Emitir nota de teste em homologacao quando o emissor permitir.',
      'Repetir a triagem ate zerar pendente.',
    ],
    textoPronto: mensagens.length ? mensagens.join('\n') : 'Carteira pronta: nenhum cliente pendente nesta triagem.',
    roteiro: [
      'Triar a carteira e separar pendentes.',
      'Mensagem pronta por cliente, com prazo nomeado.',
      'Configurar e conferir no emissor.',
      'Nova triagem registrada antes de 31/12/2026.',
    ],
    alertas: [
      'Cerca de 72 mil empresas tinham indicios de destaque ausente ou parcial ate 15/11/2026.',
      'Cliente hibrido tem resposta diferente: confira o regime antes de configurar.',
      'A carteira colada fica neste aparelho.',
    ],
  };
}
