#!/usr/bin/env node
// Reads the finished portal and finds what a person would only notice later: dead links, leftovers, requests to other servers, private things, colors nobody set.
//   node check.mjs <project>          "Fix" has to be empty before anyone else sees it. "Look" is for your judgment.
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, resolve, relative, dirname, extname } from 'node:path';
const dir = resolve(process.argv[2] || '.'), site = existsSync(join(dir, 'site')) ? join(dir, 'site') : dir, fix = [], look = [];
if (!existsSync(join(site, 'index.html'))) { console.error('No index.html in ' + site); process.exit(1); }
const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]), files = walk(site), rel = (f) => relative(site, f).replace(/\\/g, '/'), text = (f) => readFileSync(f, 'utf8');
const B = existsSync(join(dir, 'brand.json')) ? JSON.parse(text(join(dir, 'brand.json'))) : null, pages = files.filter((f) => extname(f) === '.html'), all = pages.concat(files.filter((f) => ['.css', '.js'].includes(extname(f))));
const known = new Set(); if (B) for (const g of B.colors || []) for (const c of g.colors) known.add(c.hex.replace(/^#(.)(.)(.)$/, '#$1$1$2$2$3$3').toUpperCase());
const iconFile = files.find((f) => rel(f) === 'js/icons.js'), icons = iconFile ? new Set([...text(iconFile).matchAll(/^\s{4}([\w-]+|'[\w-]+'):\s*'/gm)].map((m) => 'i-' + m[1].replace(/'/g, ''))) : new Set();

for (const f of pages) {
  const h = text(f), n = rel(f), body = h.replace(/<!--[\s\S]*?-->/g, ''), ids = [...body.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]), seen = new Set(ids), here = (p) => join(dirname(f), decodeURIComponent(p.split(/[?#]/)[0]));
  ids.filter((x, i) => ids.indexOf(x) !== i).forEach((x) => fix.push(`${n}: the id "${x}" is used twice, so a link lands on the wrong one`));
  for (const [, a, v] of body.matchAll(/\s(href|src|poster)="([^"]*)"/g)) {
    if (!v) { fix.push(`${n}: an empty ${a}`); continue; }
    if (v === '#') fix.push(`${n}: a link that goes nowhere (href="#")`); else if (v[0] === '#') { if (!seen.has(v.slice(1)) && !icons.has(v.slice(1))) fix.push(`${n}: "${v}" points to nothing on the page`); } else if (/^(https?:)?\/\//.test(v)) { if (a !== 'href') fix.push(`${n}: loads from another server: ${v}`); } else if (v[0] === '/') fix.push(`${n}: "${v}" starts with a slash. It breaks when the portal sits in a folder like /brand/`);
    else if (!/^(mailto|tel|data|javascript):/.test(v) && !existsSync(here(v))) fix.push(`${n}: missing file "${v}"`);
  }
  for (const m of body.matchAll(/<link[^>]+href="(https?:)?\/\/[^"]+"[^>]*>/g)) if (!/rel="(canonical|alternate)"/.test(m[0])) fix.push(`${n}: loads from another server: ${m[0].slice(0, 90)}`);
  for (const m of body.matchAll(/<img\b[^>]*>/g)) { const s = (/src="([^"]+)"/.exec(m[0]) || [])[1] || '?'; if (!/\salt="/.test(m[0])) fix.push(`${n}: ${s} has no alt text`); if (!/\swidth="/.test(m[0]) || !/\sheight="/.test(m[0])) look.push(`${n}: ${s} has no width and height, so the page jumps while it loads`); }
  if (!/<html[^>]+lang="/.test(h)) fix.push(`${n}: the page does not say its language (lang)`); if (!/<title>[^<]{3,}/.test(h)) fix.push(`${n}: no title`); if (!/name="description" content="[^"]{20,}/.test(h)) look.push(`${n}: no description, so a shared link looks empty`);
  if ((body.match(/<h1[\s>]/g) || []).length !== 1) fix.push(`${n}: there should be exactly one h1`);
  const nav = (/<header[^>]+id="nav"[\s\S]*?<\/header>/.exec(body) || [''])[0], ch = [...body.matchAll(/<section[^>]+class="[^"]*\bchapter\b[^"]*"[^>]*>/g)].map((m) => (/id="([^"]+)"/.exec(m[0]) || [])[1]);
  if (nav) { const l = [...nav.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]).filter((x) => ch.includes(x)); ch.filter((c) => c && !l.includes(c)).forEach((c) => fix.push(`${n}: chapter "${c}" is missing in the menu`)); if (l.join() !== ch.filter((c) => l.includes(c)).join()) fix.push(`${n}: the menu and the page have the chapters in a different order`); }
  if (/data-frame="(?!side)/.test(h) || !/data-frame="side"/.test(h)) fix.push(`${n}: the menu belongs on the left (<html data-frame="side">). With a menu on top it reads as a landing page`);
  if (ch.length && /href="downloads\//.test(body)) { const l = body.indexOf('data-tool="logo"'); if (l < 0 && !/logo[^"]*\.(svg|zip|png)"/i.test(body)) look.push(`${n}: nobody can get the logo here. It is the first thing people come for`); }
  const words = body.replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  for (const [re, m] of [[/\b(lorem ipsum|dolor sit)\b/i, 'filler text'], [/\{\{|\}\}|\bTODO\b|\bTBD\b|\bREPLACE\b/, 'a leftover placeholder'], [/\b(coming soon|under construction)\b/i, '"coming soon". Leave a chapter out until it exists'], [/\b(confidential|internal only|do not share|not for distribution)\b/i, 'something marked as confidential']]) { const x = re.exec(words); if (x) fix.push(`${n}: ${m}: "…${words.slice(Math.max(0, x.index - 25), x.index + 35).trim()}…"`); }
  if (/[A-Z]:\\|\/Users\/|\/home\//.test(body)) fix.push(`${n}: a file path from somebody's computer`);
  [...new Set(body.match(/[\w.+-]+@[\w-]+\.[\w.]+/g) || [])].forEach((m) => look.push(`${n}: the address ${m} is on the page. Is it meant to be public?`));
}
const own_css = files.filter((f) => rel(f) === 'css/custom.css').map(text).join('\n').replace(/\/\*[\s\S]*?\*\//g, '');
for (const m of own_css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) for (const q of m[1].split(',')) if (/(^|\s)(html|body|\.page|\.nav|\.nav__item|\.chapter|\.chapter__head|\.block|\.foot)(\[[^\]]*\]|:hover)*$/.test(q.trim()) && /(^|[;\s])background(-color)?\s*:\s*(?!none|transparent|inherit|var\(--(page|surface|soft|softer)\))/.test(m[2])) fix.push(`custom.css paints "${q.trim()}". The menu, the page and the chapters stay calm, color belongs to the opening, the overview and the tools`);
const own = all.filter((f) => !/^(css\/(portal|brand)\.css|js\/(portal|icons|brand)\.js|js\/tools\/)/.test(rel(f))), odd = new Map();
for (const f of all) { const s = text(f).replace(/\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->/g, ''); for (const m of s.matchAll(/url\(\s*["']?((https?:)?\/\/[^)"']+)|@import\s+["']([^"']+)|(?:fetch|importScripts)\(\s*["'](https?:[^"']+)/g)) if (!/www\.w3\.org/.test(m[0])) fix.push(`${rel(f)}: loads from another server: ${m[0].slice(0, 90)}`);
  if (/\.css$/.test(f)) for (const m of s.matchAll(/url\(\s*["']?([^)"'#][^)"']*)/g)) if (!/^(data:|https?:|\/\/)/.test(m[1]) && !existsSync(join(dirname(f), m[1].split(/[?#]/)[0]))) fix.push(`${rel(f)}: missing file "${m[1]}"`); }
if (known.size) { for (const f of own) for (const m of text(f).replace(/<!--[\s\S]*?-->|\/\*[\s\S]*?\*\/|&#\d+;/g, '').matchAll(/(?<![\w&/-])#([\da-f]{6}|[\da-f]{3})(?![\w-])/gi)) { const h = ('#' + m[1]).replace(/^#(.)(.)(.)$/, '#$1$1$2$2$3$3').toUpperCase(); if (!known.has(h) && !['#000000', '#FFFFFF'].includes(h)) odd.set(h, rel(f)); }
  if (odd.size) look.push(`Colors that are not in brand.json: ${[...odd].slice(0, 12).map(([h, f]) => `${h} (${f})`).join(', ')}${odd.size > 12 ? ` and ${odd.size - 12} more` : ''}. Fine inside pictures, wrong anywhere else`); }
for (const f of files) if (/\.(ai|eps|pdf|svg|indd|idml|psd|ase|docx?|pptx?|key|md|json|css|txt)$/i.test(f) && statSync(f).size < 4e7) { const m = /[A-Z]:[\\/](?:Users|Documents and Settings|[\w .-]{2,40}[\\/][\w .-]{2,40})[\\/][\w .-]{2,40}|\/Users\/[\w.-]{2,30}\/[\w .-]{2,40}/.exec(readFileSync(f, 'latin1')); if (m) fix.push(`${rel(f)}: a file path from somebody's computer inside (${m[0].slice(0, 60)}). Save the file again without linked files, or leave it out`); }
for (const f of files) { const kb = statSync(f).size / 1024, e = extname(f).toLowerCase(), n = rel(f); if (['.jpg', '.jpeg', '.png', '.webp', '.avif', '.gif'].includes(e) && kb > 600 && !n.startsWith('downloads/')) look.push(`${n} is ${Math.round(kb)} KB. Under 400 is enough for almost any picture on a page`); if (['.psd', '.ai', '.indd', '.fig', '.sketch', '.docx', '.key'].includes(e) && !n.startsWith('downloads/')) fix.push(`${n}: a working file in the public folder`); if (/(^|\/)(\.env|brand\.json|NOTES\.md|\.DS_Store|thumbs\.db)$/i.test(n)) fix.push(`${n} does not belong in the public folder`); }
const heavy = files.filter((f) => ['.css', '.js', '.woff2', '.woff', '.ttf', '.otf'].includes(extname(f)) && !rel(f).startsWith('downloads/')).reduce((s, f) => s + statSync(f).size, 0) / 1024; if (heavy > 900) look.push(`Fonts, styles and scripts are ${Math.round(heavy)} KB together. Fewer font files or WOFF2 make it open faster`);
if (B) {
  if (!B.updated) look.push('brand.json has no "updated" date. Say on the page when it was last changed'); if (!B.contact) look.push('Nobody is named for questions ("contact" in brand.json). Even a role is enough');
  const still = [...(B.type?.families || []).filter((f) => !f.license || /unknown|not known|unclear|\?/i.test(f.license)).map((f) => `the license of ${f.name}`), ...(B.colors || []).flatMap((g) => g.colors).filter((c) => !c.from).map((c) => `where the color ${c.name} comes from`), ...(B.todo || [])]; if (still.length) look.push(`Still open: ${still.slice(0, 10).join('; ')}`);
  if (/"_(help|example)"/.test(text(join(dir, 'brand.json'))) || B.name === 'Your brand') fix.push('brand.json still has the starter values');
  const b = join(site, 'js/brand.js'); if (!existsSync(b)) fix.push('js/brand.js is missing. Run build.mjs'); else if (statSync(b).mtimeMs < statSync(join(dir, 'brand.json')).mtimeMs) fix.push('brand.json is newer than the portal. Run build.mjs');
}
const p = (t, l) => console.log(`${t} (${l.length})${l.length ? '\n' + [...new Set(l)].map((m) => '  - ' + m).join('\n') : ''}`); p('Fix', fix); p('Look', look);
console.log(`\n${pages.length} page${pages.length > 1 ? 's' : ''}, ${files.length} files, ${(files.reduce((s, f) => s + statSync(f).size, 0) / 1048576).toFixed(1)} MB`); process.exitCode = fix.length ? 1 : 0;
