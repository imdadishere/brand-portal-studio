#!/usr/bin/env node
// Turns brand.json (the facts) into everything the portal and other people's tools need.
//   node build.mjs <project>          run it again after every change in brand.json
// Writes into <project>/site: css/brand.css, js/brand.js, llms.txt and in downloads/: brand.css, tokens.tokens.json, colors.ase, DESIGN.md, <id>-brand-kit.zip
import { readFileSync, writeFileSync, existsSync, mkdirSync, statSync } from 'node:fs';
import { join, basename, resolve } from 'node:path';
import { open, info, standIn } from './lib/font.mjs';
import { mix, ratio, rgb, zip, ase, list } from './lib/files.mjs';

const dir = resolve(process.argv[2] || '.'), site = join(dir, 'site'), src = join(dir, 'brand.json');
if (!existsSync(src)) { console.error('No brand.json in ' + dir + '\nUse: node build.mjs <project folder>'); process.exit(1); }
let B; try { B = JSON.parse(readFileSync(src, 'utf8')); } catch (e) { console.error('brand.json is not valid JSON: ' + e.message); process.exit(1); }
const bad = [], tell = [], stop = (m) => bad.push(m), at = (p) => join(site, p), has = (p) => existsSync(at(p)), slug = (s) => String(s).toLowerCase().normalize('NFKD').replace(/[^\w\s-]/g, '').trim().replace(/[\s_]+/g, '-');
const put = (p, data) => { mkdirSync(join(at(p), '..'), { recursive: true }); writeFileSync(at(p), data); };

if (!B.name) stop('"name" is missing'); B.id ||= slug(B.name || 'brand');

/* ── Colors ── */
const C = []; for (const g of B.colors ||= []) for (const c of g.colors) { c.id ||= slug(c.name); if (!/^#([\da-f]{3}|[\da-f]{6})$/i.test(c.hex || '')) { stop(`color "${c.name}": hex "${c.hex}" is not a HEX value`); c.hex = '#000000'; } c.hex = c.hex.length === 4 ? c.hex.replace(/[\da-f]/gi, '$&$&').toUpperCase() : c.hex.toUpperCase(); if (C.some((x) => x.id === c.id)) stop(`two colors share the id "${c.id}"`); C.push(c); }
const TAKEN = ['page', 'surface', 'quiet', 'line', 'accent', 'on-accent', 'focus', 'soft', 'softer', 'field', 'shadow', 'nav', 'dock', 'ease', 'cw', 'u', 'm', 'strong', 'top', 'sign', 'fill'];          // names the portal's own styles use
for (const c of C) if (TAKEN.includes(c.id)) stop(`color "${c.name}": the id "${c.id}" is a name the portal uses itself. Keep the name and set another id, like "${c.id}-color"`);
if (!C.length) stop('"colors" is empty');
const col = (v, where) => { if (/^#/.test(v || '')) return v.toUpperCase(); const c = C.find((x) => x.id === v); if (!c) stop(`${where} points to "${v}", which is not a color id`); return c ? c.hex : '#000000'; };
for (const p of B.pairs ||= []) { p.ratio = +ratio(col(p.text, 'pairs'), col(p.on, 'pairs')).toFixed(2); if (p.ratio < 3) tell.push(`Pair "${p.text}" on "${p.on}" has a contrast of ${p.ratio}. Below 3 nobody should set text in it. Ask the owner.`); else if (p.ratio < 4.5) tell.push(`Pair "${p.text}" on "${p.on}": ${p.ratio}. Large type only, and the portal says so.`); }

/* ── The portal's own look, from the brand's colors. Anything not given is worked out so that it stays readable. ── */
const t = B.theme || {}, T = { page: col(t.page, 'theme.page'), ink: col(t.ink, 'theme.ink'), accent: col(t.accent, 'theme.accent') };
const tint = (h) => { const v = rgb(h).map((c) => (c /= 255) <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4), l = Math.cbrt(.4122214708 * v[0] + .5363325363 * v[1] + .0514459929 * v[2]), m = Math.cbrt(.2119034982 * v[0] + .6806995451 * v[1] + .1073969566 * v[2]), s = Math.cbrt(.0883024619 * v[0] + .2817188376 * v[1] + .6299787005 * v[2]); return { light: .2104542553 * l + .793617785 * m - .0040720468 * s, color: Math.hypot(1.9779984951 * l - 2.428592205 * m + .4505937099 * s, .0259040371 * l + .7827717662 * m - .808675766 * s) }; };
{ const p = tint(T.page), calm = p.light > .5 ? p.light > .93 && p.color < .022 : p.light < .32 && p.color < .055; if (!calm && !t.loud) stop(`theme.page ${T.page} is a color, not a calm ground. On a colored page the brand's own colors disappear and long reading gets tiring. Use white, black, or a very light or very dark tint. Only if the owner really asks for it: "loud": "who asked, and when" in theme`); }
T.surface = t.surface ? col(t.surface, 'theme.surface') : ratio(T.ink, '#FFFFFF') <= ratio(T.ink, '#000000') ? mix(T.ink, T.page, .06) : C.some((c) => ratio(c.hex, '#FFFFFF') < 1.03) ? '#FFFFFF' : T.page;      // white panels only when the brand has a white
const read = (from, on) => { for (let k = .6; k <= 1; k += .02) { const h = mix(from, on, k); if (ratio(h, T.page) >= 4.8 && ratio(h, T.surface) >= 4.8 && ratio(h, mix(T.ink, T.page, .06)) >= 4.5) return h; } return from; };
T.quiet = t.quiet ? col(t.quiet, 'theme.quiet') : read(T.ink, T.page); T.line = t.line ? col(t.line, 'theme.line') : mix(T.ink, T.page, .15);
T.onAccent = t.onAccent ? col(t.onAccent, 'theme.onAccent') : [T.page, T.ink, '#FFFFFF', '#000000'].reduce((a, b) => ratio(b, T.accent) > ratio(a, T.accent) + (ratio(a, T.accent) >= 4.5 ? 99 : 0) ? b : a);
T.focus = t.focus ? col(t.focus, 'theme.focus') : ratio(T.accent, T.page) >= 3 && ratio(T.accent, T.surface) >= 3 ? T.accent : T.ink;
for (const [a, b, min, what] of [['ink', 'page', 4.5, 'text on the page'], ['ink', 'surface', 4.5, 'text on panels'], ['quiet', 'page', 4.5, 'quiet text on the page'], ['quiet', 'surface', 4.5, 'quiet text on panels'], ['onAccent', 'accent', 4.5, 'text on buttons']]) if (ratio(T[a], T[b]) < min) stop(`theme: ${what} has a contrast of ${ratio(T[a], T[b]).toFixed(2)}, it needs ${min}. Pick another color for "${a}" or "${b}"`);

/* ── Type ── */
const Y = B.type ||= {}, faces = [], stands = []; Y.families ||= []; Y.styles ||= [];
for (const f of Y.families) {
  f.id ||= slug(f.name); let stand = '';
  for (const x of f.files ||= []) {
    if (!has(x.src)) { stop(`font file missing: site/${x.src}`); continue; }
    const kind = { woff2: 'woff2', woff: 'woff', ttf: 'truetype', otf: 'opentype' }[x.src.split('.').pop().toLowerCase()]; let i = null; try { i = info(open(at(x.src))); } catch (e) { tell.push(`${x.src}: could not be read (${e.message})`); }
    const ax = i ? i.axes : {}; faces.push(`@font-face { font-family: "${f.name}"; src: url("../${x.src}") format("${kind}"); font-weight: ${x.weight || (ax.wght ? ax.wght[0] + ' ' + ax.wght[2] : i ? i.weight : 400)};${ax.wdth ? ` font-stretch: ${ax.wdth[0]}% ${ax.wdth[2]}%;` : ''} font-style: ${x.style || 'normal'}; font-display: swap; }`);
    if (i && !stand && (x.style || 'normal') === 'normal') { stand = f.name + ' stand-in'; stands.push(standIn(i, stand)); }
    if (i && i.embedding === 'restricted') stop(`${x.src}: the font file is marked "restricted". It may not be embedded in a website without a license that says so`);
    if (kind !== 'woff2') tell.push(`${x.src} is ${kind}. If the license allows converting, "node font.mjs woff2" makes it about half the size.`);
  }
  if (!f.license || /unknown|not known|unclear|\?/i.test(f.license)) tell.push(`Font "${f.name}": the license is not known. Fine on this computer, but nothing goes online or to anyone else before somebody knows it (field "license").`);
  f.stack = [`"${f.name}"`, stand && `"${stand}"`, f.fallback || 'system-ui, sans-serif'].filter(Boolean).join(', ');
}
const fam = (id) => Y.families.find((f) => f.id === id);
for (const s of Y.styles) { s.id ||= slug(s.name); if (!fam(s.family)) stop(`type style "${s.name}" uses the family "${s.family}", which is not in type.families`); for (const k of ['size', 'line', 'weight']) if (typeof s[k] !== 'number') stop(`type style "${s.name}": "${k}" has to be a number`); if (s.line > 4) stop(`type style "${s.name}": write the line height as a factor, 1.2 and not ${s.line}`); if (Math.abs(s.tracking || 0) > .5) stop(`type style "${s.name}": write the tracking in em, -0.02 and not ${s.tracking}`); }
const roles = Y.roles || {}, role = (r, alt) => Y.styles.find((s) => s.id === roles[r]) || Y.styles.find((s) => s.id === alt) || Y.styles[0], head = role('headline'), sub = role('title', roles.headline), body = role('text', (Y.styles.find((s) => s.size >= 14 && s.size <= 20) || {}).id), lean = Y.styles.find((s) => s.id === roles.emphasis);
const one = (s) => s ? `${s.style === 'italic' ? 'italic ' : ''}${s.weight} 1em/${s.line} ${fam(s.family)?.stack || 'system-ui'}` : 'inherit';

/* ── Shapes, layout, logos, patterns, icons ── */
const own = (svg, key) => { const ids = [...svg.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]); for (const i of ids) svg = svg.replaceAll(`id="${i}"`, `id="${key}-${i}"`).replaceAll(`url(#${i})`, `url(#${key}-${i})`).replaceAll(`href="#${i}"`, `href="#${key}-${i}"`);
  if (!/<style/.test(svg)) return svg;                              // Illustrator calls the colors of every file .cls-1. On one page the last file would color all the others
  const names = new Set([...svg.matchAll(/\sclass="([^"]+)"/g)].flatMap((m) => m[1].trim().split(/\s+/)));
  return svg.replace(/\sclass="([^"]+)"/g, (_, c) => ` class="${c.trim().split(/\s+/).map((x) => `${key}-${x}`).join(' ')}"`).replace(/(<style[^>]*>)([\s\S]*?)(<\/style>)/g, (_, a, css, z) => { if (/(^|[},])\s*[a-z][\w-]*\s*[{,]/i.test(css.replace(/@[^{]+\{/g, ''))) tell.push(`${key}: its style block colors every shape on the page, not only its own. Write the colors onto the shapes (fill="...")`); return a + css.replace(/\.([A-Za-z_][\w-]*)/g, (q, n) => names.has(n) ? `.${key}-${n}` : q) + z; }); };
const svgOf = (p, key) => { if (!has(p)) { stop('file missing: site/' + p); return ''; }
  if (/\.png$/i.test(p)) { const b = readFileSync(at(p)), x = b.readUInt32BE(16), y = b.readUInt32BE(20); tell.push(`${p} is pixels, ${x} by ${y}. It works, but nobody can enlarge it. Ask for the SVG.`); return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${x} ${y}" data-pixels><image width="${x}" height="${y}" href="data:image/png;base64,${b.toString('base64')}"/></svg>`; }
  const s = readFileSync(at(p), 'utf8').replace(/<\?xml[\s\S]*?\?>|<!DOCTYPE[\s\S]*?>|<!--[\s\S]*?-->|<metadata[\s\S]*?<\/metadata>|<title>[\s\S]*?<\/title>/g, '').trim(); if (!/viewBox=/.test(s)) stop(p + ' has no viewBox, so it cannot be resized'); if (/<script|\son\w+=/i.test(s)) stop(p + ' contains a script. Take it out'); if (/<text[\s>]/.test(s)) tell.push(p + ' contains live text. Outline it, or it changes on computers without the font.'); if (/<image[\s>]/.test(s)) tell.push(p + ' has a pixel image inside. Ask for the real vector file.'); return own(s, key); };
for (const v of B.logos ||= []) { v.id ||= slug(v.name); for (const f of v.files) { f.id ||= slug(f.name); f.svg = svgOf(f.src, `${v.id}-${f.id}`); f.grounds = list(f.grounds); if (!f.grounds.length) stop(`logo "${v.name}, ${f.name}": say which backgrounds it may sit on ("grounds")`); f.grounds.forEach((g) => col(g, `logo "${v.name}"`)); } }
for (const p of B.patterns ||= []) { p.id ||= slug(p.name); if (p.src) p.svg = svgOf(p.src, p.id); (p.pairs ||= []).forEach((x) => Object.keys(x).forEach((k) => k !== 'name' && col(x[k], `pattern "${p.name}"`))); if (!p.pairs.length) stop(`pattern "${p.name}" needs at least one color pair`); }
if (B.icons) for (const i of B.icons.list ||= []) { i.id ||= slug(i.name); if (i.src) i.svg = svgOf(i.src, 'icon-' + i.id); }
if (B.motion?.src) B.motion.svg = svgOf(B.motion.src, 'motion');
const R = { control: 8, card: 12, ...(t.radius || {}) }, corners = Object.entries(B.corners || {}).filter(([k, v]) => k !== 'from' && (typeof v === 'number' || typeof v === 'string'));      // R is only the look of this page. A rule of the brand stands in "corners"

if (bad.length) { console.error('Not built. Fix these in brand.json first:\n' + bad.map((m) => '  - ' + m).join('\n')); process.exit(1); }

/* ── css/brand.css ── */
const vars = C.map((c) => `  --${c.id}: ${c.hex};${c.role ? ` /* ${c.role.replace(/\*\//g, '')} */` : ''}`).join('\n'), when = B.updated || new Date().toISOString().slice(0, 10), px = (n) => typeof n === 'number' ? n + 'px' : n;
const styles = Y.styles.map((s) => `.t-${s.id} { font: ${s.style === 'italic' ? 'italic ' : ''}${s.weight} ${s.size}px/${s.line} ${fam(s.family).stack}; letter-spacing: ${s.tracking || 0}em;${s.stretch ? ` font-stretch: ${s.stretch};` : ''}${s.case ? ` text-transform: ${s.case};` : ''} }${s.use ? ` /* ${s.use.replace(/\*\//g, '')} */` : ''}`).join('\n');
const track = (s) => s ? (s.tracking || 0) + 'em' : '0';
put('css/brand.css', `/* ${B.name}: colors and type. Written by build.mjs from brand.json on ${when}. Change values there, not here. */
${[...faces, ...stands].join('\n')}

:root {
${vars}

  /* The portal's own look, made of the colors above */
  --page: ${T.page}; --surface: ${T.surface}; --ink: ${T.ink}; --quiet: ${T.quiet}; --line: ${T.line};
  --accent: ${T.accent}; --on-accent: ${T.onAccent}; --focus: ${T.focus};
  --r-control: ${px(R.control)}; --r-card: ${px(R.card)};
  --font-text: ${body ? fam(body.family).stack : 'system-ui, sans-serif'}; --text-weight: ${body ? body.weight : 400}; --text-track: ${track(body)}; --strong: ${Y.strong || (body && body.weight >= 500 ? 700 : 600)};
  --font-head: ${head ? fam(head.family).stack : 'inherit'}; --head-font: ${one(head)}; --head-line: ${head ? head.line : 1}; --head-track: ${track(head)}; --head-stretch: ${head?.stretch || 'normal'}; --head-case: ${head?.case || 'none'};
  --sub-font: ${one(sub)}; --sub-track: ${track(sub)};
}
${body?.stretch ? `body { font-stretch: ${body.stretch}; }\n` : ''}
/* Text styles */
${styles}
${lean ? `\n/* Words that stand out inside a headline: <h2>Brand <em>Logo</em></h2> */\n.page :is(h1, h2, h3, .t-${head.id}) em { font-family: ${fam(lean.family).stack}; font-weight: ${lean.weight}; font-style: ${lean.style || 'normal'}; letter-spacing: ${lean.tracking || 0}em; }\n` : ''}`);

/* ── js/brand.js: what the tools read. Notes about sources stay in brand.json and never go online. ── */
const pub = JSON.parse(JSON.stringify(B, (k, v) => ['from', 'sources', 'todo', 'private', 'license'].includes(k) || k.startsWith('_') ? undefined : v)); pub.theme = T;
put('js/brand.js', `/* Written by build.mjs from brand.json. Change values there, not here. */\nwindow.BRAND = ${JSON.stringify(pub).replace(/<\/(script)/gi, '<\\/$1')};\n`);

/* ── Files for other people's tools ── */
put('downloads/brand.css', `/* ${B.name}: colors and type as CSS. ${B.version ? 'Version ' + B.version + ', ' : ''}${when} */\n:root {\n${vars}\n}\n\n${styles.replace(/, "[^"]+ stand-in"/g, '')}\n`);
const tokens = { $description: `${B.name} brand tokens, ${when}. Format: Design Tokens Community Group, 2025.10`, color: { $type: 'color' }, font: { $type: 'fontFamily' }, type: { $type: 'typography' } };
for (const g of B.colors) { const o = tokens.color[slug(g.name || 'colors')] = {}; for (const c of g.colors) o[c.id] = { $value: { colorSpace: 'srgb', components: rgb(c.hex).map((v) => +(v / 255).toFixed(4)), alpha: 1, hex: c.hex.toLowerCase() }, ...(c.role ? { $description: c.role } : {}) }; }
for (const f of Y.families) tokens.font[f.id] = { $value: [f.name, ...(f.fallback || 'system-ui, sans-serif').split(',').map((x) => x.trim().replace(/"/g, ''))] };
for (const s of Y.styles) tokens.type[s.id] = { $value: { fontFamily: `{font.${s.family}}`, fontSize: { value: s.size, unit: 'px' }, fontWeight: s.weight, letterSpacing: { value: +((s.tracking || 0) * s.size).toFixed(3), unit: 'px' }, lineHeight: s.line }, ...(s.use || s.style === 'italic' ? { $description: [s.style === 'italic' ? 'Set in italics.' : '', s.use || ''].join(' ').trim() } : {}) };
for (const [k, v] of corners) if (typeof v === 'number') (tokens.radius ||= { $type: 'dimension' })[k] = { $value: { value: v, unit: 'px' } };
put('downloads/tokens.tokens.json', JSON.stringify(tokens, null, 2) + '\n');
put('downloads/colors.ase', ase(B.colors.map((g) => ({ name: g.name || B.name, colors: g.colors }))));

/* DESIGN.md: the brand for AI assistants. The numbers come from brand.json, the words from ai.md next to it. */
const q = (s) => JSON.stringify(String(s)), key = C.find((c) => c.hex === T.accent) || C[0], words = existsSync(join(dir, 'ai.md')) ? readFileSync(join(dir, 'ai.md'), 'utf8').replace(/<!--[\s\S]*?-->/g, '').trim() : '', nm = (id) => C.find((c) => c.id === id)?.name || id;
if (!words) tell.push('No ai.md yet. DESIGN.md has the numbers but none of the rules. Write ai.md (see references/chapters.md, "For AI").');
const sect = (h) => { const m = words.match(new RegExp(`(?:^|\\n)## ${h}[^\\n]*\\n([\\s\\S]*?)(?=\\n## |$)`)); return m ? m[1].trim() : ''; }, ORDER = ['Overview', 'Colors', 'Typography', 'Layout', 'Elevation & Depth', 'Shapes', 'Motion & Micro-interaction', 'Voice & Content Strategy', 'Components', "Do's and Don'ts"];
const auto = {
  Colors: '| Color | HEX | What for |\n|---|---|---|\n' + C.map((c) => `| ${c.name} | ${c.hex} | ${c.role || ''} |`).join('\n') + (B.pairs.length ? '\n\nText on color, only these pairs:\n' + B.pairs.map((p) => `- ${nm(p.text)} on ${nm(p.on)}${p.ratio < 4.5 ? ', large type only' : ''}`).join('\n') : ''),
  Typography: Y.styles.length ? '| Style | Font | Weight | Size | Line height | Tracking | What for |\n|---|---|---|---|---|---|---|\n' + Y.styles.map((s) => `| ${s.name} | ${fam(s.family).name} | ${s.weight}${s.style === 'italic' ? ' italic' : ''} | ${s.size} px | ${Math.round(s.line * 100)}% | ${+((s.tracking || 0) * 100).toFixed(2)}% | ${s.use || ''} |`).join('\n') : '',
  Layout: (B.layout?.formats || []).map((f) => `- ${f.name}, ${f.w} × ${f.h}: margin ${f.margin} px${f.cols ? `, ${f.cols} columns` : ''}${f.rows ? `, ${f.rows} rows` : ''}${f.gap ? `, gap ${f.gap} px` : ''}`).join('\n'),
  Shapes: corners.length ? `Corners: ${corners.map(([k, v]) => `${k} ${px(v)}`).join(', ')}.` : '',
  Components: B.logos.length ? 'Logo files:\n' + B.logos.flatMap((v) => v.files.map((f) => `- ${v.name}, ${f.name}: ${f.src.replace(/^downloads\//, '')}, on ${f.grounds.map(nm).join(', ')}`)).join('\n') : '' };
const extra = [...words.matchAll(/(?:^|\n)## ([^\n]+)/g)].map((m) => m[1].trim()).filter((h) => !ORDER.includes(h)); if (extra.length) tell.push(`ai.md has headings the DESIGN.md format does not know, they were left out: ${extra.join(', ')}. Known: ${ORDER.join(', ')}`);
const md = `---\nversion: alpha\nname: ${q(B.name)}\n${B.description ? `description: ${q(B.description)}\n` : ''}colors:\n  primary: ${q(key.hex)}\n${C.filter((c) => c.id !== 'primary').map((c) => `  ${c.id}: ${q(c.hex)}`).join('\n')}\n${Y.styles.length ? 'typography:\n' + Y.styles.map((s) => `  ${s.id}:\n    fontFamily: ${q(fam(s.family).name)}\n    fontSize: ${s.size}px\n    fontWeight: ${s.weight}\n    lineHeight: ${s.line}\n    letterSpacing: ${s.tracking || 0}em`).join('\n') + '\n' : ''}${corners.length ? 'rounded:\n' + corners.map(([k, v]) => `  ${k}: ${px(v)}`).join('\n') + '\n' : ''}---\n\n# ${B.name}\n\n${ORDER.map((h) => [h, [sect(h.replace(/[&']/g, (x) => x)), auto[h]].filter(Boolean).join('\n\n')]).filter((x) => x[1]).map(([h, x]) => `## ${h}\n\n${x}`).join('\n\n')}\n`;
put('downloads/DESIGN.md', md);

const url = (B.url || '').replace(/\/?$/, '/'), link = (p) => (B.url ? url : '') + p;
put('llms.txt', `# ${B.name} brand portal\n\n> ${B.description || 'The brand: rules, tools and files.'}\n\n## The brand\n\n- [DESIGN.md](${link('downloads/DESIGN.md')}): colors, type, logo use and voice in one file. Read this first\n- [Design tokens](${link('downloads/tokens.tokens.json')}): colors and type as data\n\n## Logo files\n\n${B.logos.flatMap((v) => v.files.map((f) => `- [${v.name}, ${f.name}](${link(f.src)}): for ${f.grounds.map(nm).join(', ')}`)).join('\n')}\n`);

const kit = []; for (const v of B.logos) for (const f of v.files) for (const p of [f.src, ...list(f.also)]) if (has(p)) kit.push({ name: 'logos/' + basename(p), data: readFileSync(at(p)) });
for (const p of B.patterns) if (p.src && has(p.src)) kit.push({ name: 'patterns/' + basename(p.src), data: readFileSync(at(p.src)) }); if (B.icons) for (const i of B.icons.list) kit.push({ name: `icons/${i.id}.svg`, data: i.svg });
for (const p of list(B.extras)) if (has(p)) kit.push({ name: 'more/' + basename(p), data: readFileSync(at(p)) }); else tell.push(`"extras" names site/${p}, which is not there`);
for (const f of ['colors.ase', 'tokens.tokens.json', 'brand.css', 'DESIGN.md']) kit.push({ name: f, data: readFileSync(at('downloads/' + f)) });
put(`downloads/${B.id}-brand-kit.zip`, zip(kit));

console.log(`${B.name}: ${C.length} colors, ${Y.styles.length} text styles, ${B.logos.length} logo versions${B.patterns.length ? ', ' + B.patterns.length + ' patterns' : ''}${B.icons ? ', ' + B.icons.list.length + ' icons' : ''}. Brand kit: ${kit.length} files, ${Math.round(statSync(at(`downloads/${B.id}-brand-kit.zip`)).size / 1024)} KB.`);
if (tell.length) console.log('Worth a look:\n' + tell.map((m) => '  - ' + m).join('\n'));
