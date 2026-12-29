#!/usr/bin/env node
// Shows the pages of a PDF as pictures, nine on a sheet, with the browser that is already installed. For computers without PDF tools.
//   node pdf.mjs <file.pdf> [out folder] [--pages 1-9] [--large]        --large: two pages on a sheet, for small print
// Reads what is really in it:
//   node pdf.mjs <file.pdf> --text [1-9]                                the text of the pages, with font, size and color. Page 1 is the first page, whatever number is printed on it
// Takes things out, when nobody has the original files:
//   node pdf.mjs <file.pdf> --shapes 5                                  lists every drawn shape of page 5: number, color, left, top, right, bottom
//   node pdf.mjs <file.pdf> logo.svg --svg 5 [--cut 60,60,300,60] [--one #112B19]   the shapes of page 5 as a clean SVG. --cut: left, top, width, height. --one: everything in one color
//   node pdf.mjs <file.pdf> photos --pictures                           saves the photos that are inside. One with a cut-out background becomes a PNG
// The page pictures are for reading. Colors and numbers come from the text and the shapes, never from a picture of a page.
import { writeFileSync, mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { join, resolve, basename } from 'node:path';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';
import { launch, wait } from './lib/browser.mjs';
const a = process.argv.slice(2), rest = a.filter((x, i) => !x.startsWith('--') && !['--pages', '--shapes', '--svg', '--cut', '--one', '--text'].includes(a[i - 1])), file = resolve(rest[0] || ''), out = resolve(rest[1] || 'pdf-pages'), large = a.includes('--large'), span = a.includes('--pages') ? a[a.indexOf('--pages') + 1].split('-').map(Number) : null;
if (!rest[0]) { console.log('node pdf.mjs <file.pdf> [out folder] [--pages 1-9] [--large]\nnode pdf.mjs <file.pdf> --text [1-9]\nnode pdf.mjs <file.pdf> [out] --shapes 5 | --svg 5 [--cut x,y,w,h] [--one #HEX] | --pictures'); process.exit(1); }
const opt = (n) => { const i = a.indexOf('--' + n); return i < 0 ? null : a[i + 1]; };
if (['shapes', 'svg', 'pictures', 'text'].some((n) => a.includes('--' + n))) try {
  const { load, shapes, svg, text } = await import('./lib/pdf.mjs'), P = load(file);
  if (a.includes('--text')) { const [x, y] = /^\d/.test(opt('text') || '') ? opt('text').split('-').map(Number) : [1, P.pages.length]; let lost = 0; for (let n = x; n <= Math.min(y || x, P.pages.length); n++) { const t = text(P, n); lost += t.lost; let was = ''; console.log(`\n== Page ${n}`); for (const l of t.lines) { const now = `${+l.size.toFixed(1)} pt, ${l.font}, ${l.color}${l.turned ? ', turned' : ''}`; if (now !== was) console.log(`[${was = now}]`); console.log('  ' + l.text); } if (!t.lines.length) console.log('  No text here. It may be outlined or a picture: look at the page'); } if (lost) console.log(`\n${lost} letters could not be read, because the PDF does not say what they mean. Compare with the picture of the page`); }
  if (a.includes('--shapes')) { const s = shapes(P, +opt('shapes')); console.log(`Page ${opt('shapes')} is ${s.w} by ${s.h}`); s.shapes.forEach((p, i) => console.log([i, p.fill || '-', p.stroke ? 'line ' + p.stroke : '', p.box.map((v) => +v.toFixed(1)).join(' ')].join('\t'))); }
  if (a.includes('--svg')) { const to = resolve(rest[1] || 'page.svg'), cut = opt('cut')?.split(',').map(Number); writeFileSync(to, svg(shapes(P, +opt('svg')), { cut, one: opt('one') })); console.log(to); }
  if (a.includes('--pictures')) { mkdirSync(out, { recursive: true }); const seen = new Set(), holes = []; let odd = 0; P.pages.forEach((_, i) => { for (const p of shapes(P, i + 1).pics) { if (seen.has(p.id)) continue; seen.add(p.id); const o = P.O.get(p.id), { bytes, left } = P.data(o); if (left !== 'DCTDecode') { odd++; continue; } const name = `page-${i + 1}-${p.id}`, m = P.get(o.dict.SMask); if (m?.raw && P.get(m.dict.BitsPerComponent) === 8) { const d = P.data(m); if (!d.left && d.bytes.length >= P.get(m.dict.Width) * P.get(m.dict.Height) && d.bytes.some((v) => v < 250)) { holes.push({ to: join(out, name + '.png'), jpg: bytes.toString('base64'), mask: d.bytes.toString('base64'), w: P.get(m.dict.Width), h: P.get(m.dict.Height) }); continue; } } const to = join(out, name + '.jpg'); writeFileSync(to, bytes); console.log(`${to}  ${p.w} by ${p.h}`); } });
    if (holes.length) { const B = await launch(); try { const t = await B.tab(200, 200); for (const { to, ...x } of holes) { const r = await t.S('Runtime.evaluate', { awaitPromise: true, returnByValue: true, expression: `(${async (x) => { const im = new Image(); im.src = 'data:image/jpeg;base64,' + x.jpg; await im.decode(); const raw = atob(x.mask), k = document.createElement('canvas'), q = k.getContext('2d'), c = document.createElement('canvas'), y = c.getContext('2d'); k.width = x.w; k.height = x.h; const d = q.createImageData(x.w, x.h); for (let i = 0; i < x.w * x.h; i++) d.data[i * 4 + 3] = raw.charCodeAt(i); q.putImageData(d, 0, 0); c.width = im.naturalWidth; c.height = im.naturalHeight; y.drawImage(im, 0, 0); y.globalCompositeOperation = 'destination-in'; y.drawImage(k, 0, 0, c.width, c.height); return c.toDataURL('image/png').split(',')[1]; }})(${JSON.stringify(x)})` }); if (r.result?.value) { writeFileSync(to, Buffer.from(r.result.value, 'base64')); console.log(`${to}  cut out`); } else console.log(`${to}  could not be cut out`); } } finally { await B.close(); } } if (odd) console.log(`${odd} more are not photos (JPEG) and were left out`); }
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
