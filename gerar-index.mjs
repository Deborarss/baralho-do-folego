// Gera o index.html (página completa, para abrir no navegador ou no GitHub Pages)
// a partir de baralho-do-folego.html, que é a versão publicada no Claude (sem cabeçalho).
//
// Uso: node gerar-index.mjs [entrada] [saida]
// Padrão: node gerar-index.mjs baralho-do-folego.html index.html

import { readFileSync, writeFileSync } from 'node:fs';

const [entrada = 'baralho-do-folego.html', saida = 'index.html'] = process.argv.slice(2);
const src = readFileSync(entrada, 'utf8');

const marca = '</style>';
const fimEstilo = src.indexOf(marca);
if (fimEstilo < 0) throw new Error(`Não achei o bloco <style> em ${entrada}.`);

const cabeca = src
  .slice(0, fimEstilo + marca.length)
  .replace(/<meta name="claude:viewport-fit-sides"[^>]*>\r?\n?/, '')
  .trim();
const corpo = src.slice(fimEstilo + marca.length).trim();

// Mesmo reset mínimo que o Claude aplica em volta da página publicada.
const reset = '<style>:root{color-scheme:light;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}body{margin:0;font-size:14px;font-family:system-ui,sans-serif}img{max-width:100%}[hidden]{display:none!important}</style>';

const html = `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="description" content="Um baralho para reduzir o cigarro: toda manhã você tira uma carta que define o limite do dia.">
${reset}
${cabeca}
</head>
<body>
${corpo}
</body>
</html>
`;

writeFileSync(saida, html);
console.log(`Gerado ${saida} a partir de ${entrada}.`);
