#!/usr/bin/env node
// CLI da automacao: le carteira CSV local e imprime a triagem em JSON.
// Uso: node bin/nota-virada-vigia.mjs carteira.csv [AAAA-MM-DD]
import { readFileSync } from 'node:fs';
import { avaliar } from '../src/lib/regras.js';
const arquivo = process.argv[2];
if (!arquivo) { console.error('uso: nota-virada-vigia carteira.csv [AAAA-MM-DD]'); process.exit(2); }
const carteira = readFileSync(arquivo, 'utf8').slice(0, 1000000);
const hoje = process.argv[3] || new Date().toISOString().slice(0, 10);
const resultado = avaliar({ carteira, hoje }, hoje);
console.log(JSON.stringify(resultado, null, 2));
process.exit(resultado.ok && !resultado.metricas[1].valor.startsWith('0') ? 1 : 0);
