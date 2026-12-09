#!/usr/bin/env node
// Gera a página estática do painel de andamento.
// Uso: node .github/andamento/build.mjs status.json _site
// Lê o JSON do status e o template, embute os dados (com `<` escapado) e grava _site/index.html.

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const [statusPath = 'status.json', outDir = '_site'] = process.argv.slice(2);
const here = dirname(fileURLToPath(import.meta.url));

const status = JSON.parse(readFileSync(statusPath, 'utf8'));
const template = readFileSync(join(here, 'index.template.html'), 'utf8');

// JSON dentro de <script type="application/json">: `<` vira < para nunca fechar a tag.
// U+2028 e U+2029 também viram escapes (separadores de linha que quebram parsers antigos).
// Os caracteres são montados por código para não depender de escapes no código-fonte.
const LS = String.fromCharCode(0x2028);
const PS = String.fromCharCode(0x2029);
const safe = JSON.stringify(status)
  .split('<').join('\\u003c')
  .split(LS).join('\\u2028')
  .split(PS).join('\\u2029');

if (!template.includes('__DATA_JSON__')) throw new Error('Placeholder __DATA_JSON__ ausente no template.');

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'index.html'), template.replace('__DATA_JSON__', () => safe));
console.log(`Painel gerado em ${join(outDir, 'index.html')} (${safe.length} bytes de dados).`);
