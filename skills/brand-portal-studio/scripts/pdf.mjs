#!/usr/bin/env node
// Shows the pages of a PDF as pictures, nine on a sheet, with the browser that is already installed. For computers without PDF tools.
//   node pdf.mjs <file.pdf> [out folder] [--pages 1-9] [--large]        --large: two pages on a sheet, for small print
// Takes out what is really in it, when nobody has the original files:
//   node pdf.mjs <file.pdf> --shapes 5                                  lists every drawn shape of page 5: number, color, left, top, right, bottom
//   node pdf.mjs <file.pdf> logo.svg --svg 5 [--cut 60,60,300,60] [--one #112B19]   the shapes of page 5 as a clean SVG. --cut: left, top, width, height. --one: everything in one color
//   node pdf.mjs <file.pdf> photos --pictures                           saves the photos that are inside
// The page pictures are for reading. Colors and numbers come from the text and the shapes, never from a picture of a page.
import { writeFileSync, mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { join, resolve, basename } from 'node:path';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';
import { launch, wait } from './lib/browser.mjs';
const a = process.argv.slice(2), rest = a.filter((x, i) => !x.startsWith('--') && !['--pages', '--shapes', '--svg', '--cut', '--one'].includes(a[i - 1])), file = resolve(rest[0] || ''), out = resolve(rest[1] || 'pdf-pages'), large = a.includes('--large'), span = a.includes('--pages') ? a[a.indexOf('--pages') + 1].split('-').map(Number) : null;
if (!rest[0]) { console.log('node pdf.mjs <file.pdf> [out folder] [--pages 1-9] [--large]\nnode pdf.mjs <file.pdf> [out] --shapes 5 | --svg 5 [--cut x,y,w,h] [--one #HEX] | --pictures'); process.exit(1); }
const opt = (n) => { const i = a.indexOf('--' + n); return i < 0 ? null : a[i + 1]; };
if (['shapes', 'svg', 'pictures'].some((n) => a.includes('--' + n))) try {
  const { load, shapes, svg } = await import('./lib/pdf.mjs'), P = load(file);
  if (a.includes('--shapes')) { const s = shapes(P, +opt('shapes')); console.log(`Page ${opt('shapes')} is ${s.w} by ${s.h}`); s.shapes.forEach((p, i) => console.log([i, p.fill || '-', p.stroke ? 'line ' + p.stroke : '', p.box.map((v) => +v.toFixed(1)).join(' ')].join('\t'))); }
  if (a.includes('--svg')) { const to = resolve(rest[1] || 'page.svg'), cut = opt('cut')?.split(',').map(Number); writeFileSync(to, svg(shapes(P, +opt('svg')), { cut, one: opt('one') })); console.log(to); }
  if (a.includes('--pictures')) { mkdirSync(out, { recursive: true }); const seen = new Set(); let odd = 0; P.pages.forEach((_, i) => { for (const p of shapes(P, i + 1).pics) { if (seen.has(p.id)) continue; seen.add(p.id); const { bytes, left } = P.data(P.O.get(p.id)); if (left !== 'DCTDecode') { odd++; continue; } const to = join(out, `page-${i + 1}-${p.id}.jpg`); writeFileSync(to, bytes); console.log(`${to}  ${p.w} by ${p.h}`); } }); if (odd) console.log(`${odd} more are not photos (JPEG) and were left out`); }
  process.exit(0);
} catch (e) { console.error('Could not read the PDF: ' + e.message); process.exit(1); }
let count = 1, shape = 1.414; try { const { load } = await import('./lib/pdf.mjs'), P = load(file), b = P.get(P.pages[0].CropBox || P.pages[0].MediaBox).map(P.get); count = P.pages.length; shape = (b[2] - b[0]) / (b[3] - b[1]); } catch (e) { console.error('Could not read the PDF: ' + e.message); process.exit(1); }
const from = span ? span[0] : 1, to = Math.min(count, span ? span[1] || span[0] : count), cols = large ? (shape > 1 ? 1 : 2) : shape > 1 ? 3 : 5, per = large ? 2 : cols * (shape > 1 ? 3 : 2), w = large ? (shape > 1 ? 1500 : 900) : shape > 1 ? 640 : 380, h = Math.round(w / shape) + 14, tmp = mkdtempSync(join(tmpdir(), 'portal-pdf-'));
let b; try {
  b = await launch(); mkdirSync(out, { recursive: true });
  for (let p = from, n = 1; p <= to; p += per, n++) {
    const list = Array.from({ length: Math.min(per, to - p + 1) }, (_, i) => p + i), rows = Math.ceil(list.length / cols), t = await b.tab(cols * (w + 8), rows * (h + 8)), f = join(tmp, n + '.html');
    writeFileSync(f, `<body style="margin:0;display:grid;grid-template-columns:repeat(${cols},${w}px);gap:8px;background:#777">${list.map((i) => `<iframe src="${pathToFileURL(file).href}#page=${i}&view=Fit&toolbar=0&navpanes=0" style="width:${w}px;height:${h}px;border:0"></iframe>`).join('')}</body>`);
    await t.S('Page.navigate', { url: pathToFileURL(f).href }); let last = -1, first = 0; for (let i = 0; i < 26; i++) { await wait(700); const size = (await t.shot(40)).length; first ||= size; if (size === last && i > 2 && (size > first * 1.25 || i > 12)) break; last = size; }   // the viewer has no "ready" sign, so wait until the picture stops changing
    const name = `${basename(file, '.pdf')}-${list[0]}${list.length > 1 ? '-' + list.at(-1) : ''}.jpg`; writeFileSync(join(out, name), await t.shot(86)); console.log(join(out, name)); await t.close();
  }
  console.log(`${count} pages`);
} catch (e) { console.error('Could not show the PDF: ' + e.message); process.exitCode = 1; } finally { await b?.close(); rmSync(tmp, { recursive: true, force: true }); process.exit(); }
