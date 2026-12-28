// Reads TTF, OTF, WOFF and WOFF2 without packages: names, license text, axes, line metrics, average width. Writes WOFF2.
import { readFileSync } from 'node:fs';
import { brotliCompressSync, brotliDecompressSync, inflateSync, constants } from 'node:zlib';
const TAGS = 'cmap head hhea hmtx maxp name OS/2 post cvt_ fpgm glyf loca prep CFF_ VORG EBDT EBLC gasp hdmx kern LTSH PCLT VDMX vhea vmtx BASE GDEF GPOS GSUB EBSC JSTF MATH CBDT CBLC COLR CPAL SVG_ sbix acnt avar bdat bloc bsln cvar fdsc feat fmtx fvar gvar hsty just lcar mort morx opbd prop trak Zapf Silf Glat Gloc Feat Sill'.split(' ').map((t) => t.replace('_', ' '));

export function open(file) {
  const b = readFileSync(file), sig = b.toString('latin1', 0, 4), T = {}; let flavor = b.readUInt32BE(0);
  if (sig === 'wOF2') {
    flavor = b.readUInt32BE(4); const n = b.readUInt16BE(12), size = b.readUInt32BE(20); let p = 48; const list = [];
    const num = () => { let v = 0; for (let i = 0; i < 5; i++) { const c = b[p++]; v = v * 128 + (c & 127); if (!(c & 128)) break; } return v; };
    for (let i = 0; i < n; i++) { const f = b[p++], k = f & 63, ver = f >> 6; let tag; if (k === 63) { tag = b.toString('latin1', p, p + 4); p += 4; } else tag = TAGS[k]; const orig = num(), changed = tag === 'glyf' || tag === 'loca' ? ver !== 3 : ver !== 0; list.push({ tag, changed, len: changed ? num() : orig }); }
    const d = brotliDecompressSync(b.subarray(p, p + size)); let o = 0; for (const t of list) { if (!t.changed) T[t.tag] = d.subarray(o, o + t.len); o += t.len; }
  } else {
    const woff = sig === 'wOFF', n = b.readUInt16BE(woff ? 12 : 4); if (woff) flavor = b.readUInt32BE(4);
    if (!woff && ![0x00010000, 0x4F54544F, 0x74727565].includes(flavor)) throw new Error(file + ' is not a font this script can read');
    for (let i = 0; i < n; i++) { const e = woff ? 44 + i * 20 : 12 + i * 16, tag = b.toString('latin1', e, e + 4), at = b.readUInt32BE(e + (woff ? 4 : 8)), len = b.readUInt32BE(e + (woff ? 8 : 12)), raw = b.subarray(at, at + len); T[tag] = woff && len < b.readUInt32BE(e + 12) ? inflateSync(raw) : raw; }
  }
  return { file, flavor, tables: T, bytes: b.length };
}

function names({ tables: { name: t } }) {
  const out = {}; if (!t) return out; const n = t.readUInt16BE(2), base = t.readUInt16BE(4);
  for (let i = 0; i < n; i++) { const e = 6 + i * 12, plat = t.readUInt16BE(e), lang = t.readUInt16BE(e + 4), id = t.readUInt16BE(e + 6), len = t.readUInt16BE(e + 8), at = base + t.readUInt16BE(e + 10), raw = t.subarray(at, at + len);
    const s = plat === 1 ? raw.toString('latin1') : Buffer.from(raw).swap16().toString('utf16le'); if (!out[id] || (plat === 3 && lang === 0x409)) out[id] = s; }
  return out;
}
function glyphs({ tables: { cmap: t } }) {                          // character to glyph number, format 4 and 12
  const n = t.readUInt16BE(2); let best = 0, kind = 0; for (let i = 0; i < n; i++) { const o = t.readUInt32BE(4 + i * 8 + 4), f = t.readUInt16BE(o); if (f === 12 || (f === 4 && kind !== 12)) { best = o; kind = f; } }
  return (ch) => {
    if (kind === 12) { const g = t.readUInt32BE(best + 12); for (let i = 0; i < g; i++) { const e = best + 16 + i * 12, a = t.readUInt32BE(e); if (ch >= a && ch <= t.readUInt32BE(e + 4)) return t.readUInt32BE(e + 8) + ch - a; } return 0; }
    const s = t.readUInt16BE(best + 6) / 2, E = best + 14, S = E + 2 * s + 2, D = S + 2 * s, R = D + 2 * s;
    for (let i = 0; i < s; i++) if (ch <= t.readUInt16BE(E + 2 * i)) { const a = t.readUInt16BE(S + 2 * i); if (ch < a) return 0; const r = t.readUInt16BE(R + 2 * i), d = t.readInt16BE(D + 2 * i); if (!r) return (ch + d) & 65535; const g = t.readUInt16BE(R + 2 * i + r + 2 * (ch - a)); return g ? (g + d) & 65535 : 0; }
    return 0;
  };
}
const OFTEN = 'eeeeeeeeeeeetttttttttaaaaaaaaooooooooiiiiiiinnnnnnnsssssshhhhhhrrrrrrddddlllluuucccmmmwwffggyyppbbvkEATSOIN    ', ARIAL = 0.48175;   // average width of these letters in Arial, in em
export function info(font) {
  const T = font.tables, N = names(font), up = T.head.readUInt16BE(18), os = T['OS/2'], n = T.hhea.readUInt16BE(34), gid = glyphs(font), adv = (g) => T.hmtx.readUInt16BE(Math.min(g, n - 1) * 4), typo = os && os.readUInt16BE(62) & 128;
  const asc = typo ? os.readInt16BE(68) : T.hhea.readInt16BE(4), desc = typo ? -os.readInt16BE(70) : -T.hhea.readInt16BE(6), gap = typo ? os.readInt16BE(72) : T.hhea.readInt16BE(8);
  const w = T.hmtx ? [...OFTEN].reduce((s, c) => s + adv(gid(c.codePointAt(0))), 0) / OFTEN.length / up : ARIAL, bits = os ? os.readUInt16BE(8) : 0, axes = {};
  if (T.fvar) { const at = T.fvar.readUInt16BE(4), c = T.fvar.readUInt16BE(8), s = T.fvar.readUInt16BE(10); for (let i = 0; i < c; i++) { const e = at + i * s; axes[T.fvar.toString('latin1', e, e + 4)] = [4, 8, 12].map((k) => T.fvar.readInt32BE(e + k) / 65536); } }   // min, default, max
  return { family: N[16] || N[1], style: N[17] || N[2], weight: os ? os.readUInt16BE(4) : 400, axes, copyright: N[0], license: N[13], licenseUrl: N[14], maker: N[9] || N[8],
    embedding: bits & 2 ? 'restricted' : bits & 4 ? 'preview and print' : bits & 8 ? 'editable' : 'installable', upm: up, ascent: asc / up, descent: desc / up, gap: gap / up, width: w, bytes: font.bytes };
}
/** CSS for a stand-in: Arial, resized to the same width and line box, so nothing jumps while the real font loads. */
export function standIn(i, name) {
  const k = i.width / ARIAL, p = (n) => (n / k * 100).toFixed(1) + '%';
  return `@font-face { font-family: "${name}"; src: local("Arial"), local("Helvetica Neue"), local("Liberation Sans"); size-adjust: ${(k * 100).toFixed(1)}%; ascent-override: ${p(i.ascent)}; descent-override: ${p(i.descent)}; line-gap-override: ${p(i.gap)}; }`;
}
export function toWoff2(font) {
  const T = { ...font.tables }; delete T.DSIG; const tags = Object.keys(T).filter((t) => t !== 'loca').sort(); if (T.loca) tags.splice(tags.indexOf('glyf') + 1, 0, 'loca');
  const num = (v) => { const o = [v & 127]; while ((v = Math.floor(v / 128)) > 0) o.unshift((v & 127) | 128); return o; }, dir = []; let sfnt = 12 + tags.length * 16;
  T.head = Buffer.from(T.head); T.head.writeUInt16BE(T.head.readUInt16BE(16) | 2048, 16);
  for (const t of tags) { const k = TAGS.indexOf(t), ver = t === 'glyf' || t === 'loca' ? 192 : 0; dir.push(k < 0 ? 63 : k | ver); if (k < 0) dir.push(...Buffer.from(t, 'latin1')); dir.push(...num(T[t].length)); sfnt += (T[t].length + 3) & ~3; }
  const data = brotliCompressSync(Buffer.concat(tags.map((t) => T[t])), { params: { [constants.BROTLI_PARAM_QUALITY]: 11, [constants.BROTLI_PARAM_MODE]: constants.BROTLI_MODE_FONT, [constants.BROTLI_PARAM_LGWIN]: 22 } });
  const h = Buffer.alloc(48), len = 48 + dir.length + data.length, pad = (4 - len % 4) % 4; h.write('wOF2', 0, 'latin1'); h.writeUInt32BE(font.flavor, 4); h.writeUInt32BE(len + pad, 8); h.writeUInt16BE(tags.length, 12); h.writeUInt32BE(sfnt, 16); h.writeUInt32BE(data.length, 20); h.writeUInt16BE(1, 24);
  return Buffer.concat([h, Buffer.from(dir), data, Buffer.alloc(pad)]);
}
