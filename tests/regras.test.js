
import { describe, it, expect } from 'vitest';
import { avaliar, analisarCarteira, classificarCliente, validarEntrada } from '../src/lib/regras.js';
import { EXEMPLO } from '../src/lib/dados.js';
import { normalizarEntrada } from '../src/lib/validators.js';
describe('nota virada', () => {
  it('exemplo tria a carteira', () => {
    const r = avaliar(EXEMPLO, '2026-12-27');
    expect(r.ok).toBe(true); expect(r.metricas[0].valor).toBe('5');
    expect(r.metricas[1].valor).toBe('3');
    expect(r.textoPronto).toContain('Padaria Sol');
  });
  it('mei nao se aplica e regime estranho confere', () => {
    expect(classificarCliente('Loja;mei;nfse;nao').situacao).toBe('nao-se-aplica');
    expect(classificarCliente('X;desconhecido;nfse;nao').situacao).toBe('conferir-regime');
    expect(classificarCliente('linha quebrada')).toBeNull();
  });
  it('carteira pronta e validacao', () => {
    const r = avaliar({ carteira: 'A;simples;nfse;sim', hoje: '2026-12-27' });
    expect(r.veredito).toBe('carteira-pronta');
    expect(validarEntrada({ carteira: '', hoje: 'x' }).length).toBe(2);
    expect(analisarCarteira('')).toEqual([]);
    expect(normalizarEntrada(EXEMPLO)).toEqual(EXEMPLO);
  });
});
