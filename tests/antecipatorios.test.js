import { describe, it, expect } from 'vitest';
import { avaliar, analisarCarteira, classificarCliente } from '../src/lib/regras.js';

// Testes antecipatorios (A109): metamorfico e combinatorial sobre a
// triagem da carteira, ligados a superficie real do contador.
describe('antecipatorios da carteira', () => {
  const base = [
    'Padaria Sol;simples;nfse;nao',
    'Oficina Central;simples;nfse;sim',
    'Loja Bairro;mei;nfse;nao',
  ].join('\n');

  it('metamorfico: embaralhar a ordem nao muda os totais', () => {
    const a = avaliar({ carteira: base, hoje: '2026-12-27' });
    const invertida = base.split('\n').reverse().join('\n');
    const b = avaliar({ carteira: invertida, hoje: '2026-12-27' });
    expect(b.metricas).toEqual(a.metricas);
    expect(b.veredito).toBe(a.veredito);
  });

  it('metamorfico: marcar pendente como configurado zera o pendente', () => {
    const antes = avaliar({ carteira: base, hoje: '2026-12-27' });
    const depois = avaliar({ carteira: base.replace('nfse;nao', 'nfse;sim'), hoje: '2026-12-27' });
    expect(Number(antes.metricas[1].valor)).toBe(1);
    expect(Number(depois.metricas[1].valor)).toBe(0);
    expect(depois.veredito).toBe('carteira-pronta');
  });

  it('combinatorial: regime x configurado cobre as 4 situacoes', () => {
    const casos = [
      ['A;mei;nfse;nao', 'nao-se-aplica'],
      ['A;mei;nfse;sim', 'nao-se-aplica'],
      ['A;simples;nfse;sim', 'pronto'],
      ['A;simples;nfse;nao', 'pendente'],
      ['A;presumido;nfe;nao', 'pendente'],
      ['A;real;nfe;sim', 'pronto'],
      ['A;simples-hibrido;nfse;nao', 'pendente'],
      ['A;desconhecido;nfse;nao', 'conferir-regime'],
    ];
    for (const [linha, situacao] of casos) {
      expect(classificarCliente(linha).situacao, linha).toBe(situacao);
    }
    expect(analisarCarteira(casos.map(([l]) => l).join('\n'))).toHaveLength(8);
  });

  it('golden: mensagem pronta do pendente nao muda sem revisao', () => {
    const r = avaliar({ carteira: 'Padaria Sol;simples;nfse;nao', hoje: '2026-12-27' });
    expect(r.textoPronto).toBe(
      'Ola, Padaria Sol: para a nota de janeiro informar IBS e CBS, precisamos concluir a configuracao ate 31/12/2026. Pode confirmar o acesso ao emissor hoje?',
    );
  });
});
