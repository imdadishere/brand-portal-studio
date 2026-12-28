#!/usr/bin/env node
// Fonts without packages.
//   node font.mjs info  <file ...>                 name, weights, and what the font file itself says about its license
//   node font.mjs woff2 <in.ttf|otf> <out.woff2>   smaller file for the web. Only when the license allows converting (the Open Font License does)
import { writeFileSync } from 'node:fs';
import { open, info, toWoff2 } from './lib/font.mjs';
const [cmd, ...a] = process.argv.slice(2);
if (cmd === 'info' && a.length) for (const f of a) {
  const i = info(open(f)), ax = Object.entries(i.axes).map(([k, v]) => `${k} ${v[0]} to ${v[2]}`).join(', ');
  console.log(`${f}\n  ${i.family}, ${i.style}, weight ${i.weight}${ax ? '\n  variable: ' + ax : ''}\n  ${Math.round(i.bytes / 1024)} KB, embedding flag: ${i.embedding}\n  maker: ${i.maker || 'not named'}\n  license: ${(i.license || 'the file says nothing. Find the license text before you publish').replace(/\s+/g, ' ').slice(0, 260)}\n  ${i.licenseUrl || ''}`);
} else if (cmd === 'woff2' && a.length === 2) { const f = open(a[0]), b = toWoff2(f); writeFileSync(a[1], b); console.log(`${a[1]}: ${Math.round(b.length / 1024)} KB (was ${Math.round(f.bytes / 1024)} KB)`); }
else { console.log('node font.mjs info <file ...>\nnode font.mjs woff2 <in.ttf|otf> <out.woff2>'); process.exit(1); }
