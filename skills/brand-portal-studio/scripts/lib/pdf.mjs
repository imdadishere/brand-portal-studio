// Reads what is really inside a PDF: the text with its font and size, the drawn shapes of a page (logos, patterns, icons) and the pictures. No packages.
// It does not know every kind of font and color space. For looking at pages use pdf.mjs without options.
import { readFileSync } from 'node:fs';
import { inflateSync } from 'node:zlib';

const WS = /[\0\t\n\f\r ]/, END = /[\0\t\n\f\r ()<>[\]{}/%]/;
export class Op { constructor(v) { this.v = v; } }
export class Ref { constructor(id) { this.id = id; } }

function reader(t, i = 0) {                                    // t: the bytes as latin1 text
  const skip = () => { for (;;) { while (i < t.length && WS.test(t[i])) i++; if (t[i] !== '%') return; while (i < t.length && t[i] !== '\n' && t[i] !== '\r') i++; } };
  function next(refs = true) {
    skip(); if (i >= t.length) return undefined; const c = t[i];
    if (c === '/') { let j = ++i; while (j < t.length && !END.test(t[j])) j++; const n = t.slice(i, j).replace(/#([\da-f]{2})/gi, (_, h) => String.fromCharCode(parseInt(h, 16))); i = j; return '/' + n; }
    if (c === '<' && t[i + 1] === '<') { i += 2; const d = {}; for (;;) { skip(); if (t[i] === '>' || i >= t.length) { i += 2; return d; } const k = next(refs); if (typeof k !== 'string') return d; d[k.slice(1)] = next(refs); } }
    if (c === '[') { i++; const a = []; for (;;) { skip(); if (t[i] === ']' || i >= t.length) { i++; return a; } a.push(next(refs)); } }
    if (c === '(') { let depth = 0, s = ''; for (; i < t.length; i++) { const x = t[i]; if (x === '\\') { const e = t[++i], o = /^[0-7]{1,3}/.exec(t.slice(i, i + 3)); if (o) { s += String.fromCharCode(parseInt(o[0], 8) & 255); i += o[0].length - 1; } else if (e === '\r' || e === '\n') { if (e === '\r' && t[i + 1] === '\n') i++; } else s += { n: '\n', r: '\r', t: '\t', b: '\b', f: '\f' }[e] ?? e; continue; } if (x === '(' && depth++ === 0) continue; if (x === ')' && --depth === 0) { i++; break; } s += x; } return { text: s }; }
    if (c === '<') { const j = t.indexOf('>', i), s = t.slice(i + 1, j); i = j + 1; return { hex: s }; }
    if (/[>\])}{]/.test(c)) { i++; return new Op(c); }
    let j = i; while (j < t.length && !END.test(t[j])) j++; const w = t.slice(i, j); i = j;
    if (/^[+-]?(\d+\.?\d*|\.\d+)$/.test(w)) { if (refs && /^\d+$/.test(w)) { const m = /^\s+\d+\s+R(?![\w])/.exec(t.slice(i, i + 24)); if (m) { i += m[0].length; return new Ref(+w); } } return +w; }
    return w === 'true' ? true : w === 'false' ? false : w === 'null' ? null : new Op(w);
  }
  return { next, get at() { return i; }, set at(v) { i = v; } };
}

function unpredict(b, p) {
  const kind = p?.Predictor || 1; if (kind < 10) return b;
  const n = Math.max(1, ((p.Colors || 1) * (p.BitsPerComponent || 8)) >> 3), w = Math.ceil((p.Colors || 1) * (p.BitsPerComponent || 8) * (p.Columns || 1) / 8), rows = Math.floor(b.length / (w + 1)), o = Buffer.alloc(rows * w);
  for (let y = 0; y < rows; y++) { const f = b[y * (w + 1)]; for (let x = 0; x < w; x++) { const v = b[y * (w + 1) + 1 + x], a = x >= n ? o[y * w + x - n] : 0, u = y ? o[(y - 1) * w + x] : 0, c = x >= n && y ? o[(y - 1) * w + x - n] : 0; let r = 0;
    if (f === 1) r = a; else if (f === 2) r = u; else if (f === 3) r = (a + u) >> 1; else if (f === 4) { const q = a + u - c, A = Math.abs(q - a), U = Math.abs(q - u), C = Math.abs(q - c); r = A <= U && A <= C ? a : U <= C ? u : c; }
    o[y * w + x] = v + r; } }
  return o;
}

export function load(file) {
  const raw = readFileSync(file), t = raw.toString('latin1'), O = new Map();
  const re = /(?:^|[\r\n\s])(\d+)\s+\d+\s+obj\b/g;
  for (let m; (m = re.exec(t));) {
    const r = reader(t, m.index + m[0].length); let v; try { v = r.next(); } catch { continue; }
    let k = r.at; while (WS.test(t[k] || '')) k++;
    if (t.startsWith('stream', k)) { let a = k + 6; if (t[a] === '\r') a++; if (t[a] === '\n') a++; let e = typeof v?.Length === 'number' && /^\s*endstream/.test(t.slice(a + v.Length, a + v.Length + 20)) ? a + v.Length : t.indexOf('endstream', a); if (e < 0) e = t.length; O.set(+m[1], { dict: v || {}, raw: raw.subarray(a, e) }); re.lastIndex = e; }
    else { O.set(+m[1], { dict: v }); re.lastIndex = Math.max(re.lastIndex, r.at); }
  }
  const get = (v) => { for (let n = 0; v instanceof Ref && n < 20; n++) { const o = O.get(v.id); v = o ? (o.raw ? o : o.dict) : null; } return v; };
  const dict = (v) => { v = get(v); return v?.raw ? v.dict : v || {}; };
  function data(o) {                                           // unpacked bytes, and the name of a filter that stays (a JPEG stays a JPEG)
    let b = o.raw, left = null; const F = [get(o.dict.Filter)].flat().filter(Boolean).map(get), P = [get(o.dict.DecodeParms)].flat().map(get);
    F.forEach((f, i) => { if (left) return; if (f === '/FlateDecode' || f === '/Fl') { b = inflateSync(b, { finishFlush: 2 }); b = unpredict(b, P[i]); } else left = f.slice(1); });
    return { bytes: b, left };
  }
  if (/\/Encrypt\s+\d+\s+\d+\s+R/.test(t)) throw new Error('This PDF is locked. Ask for one without a password.');
  for (const o of [...O.values()]) if (o.raw && o.dict.Type === '/ObjStm') { try { const s = data(o).bytes.toString('latin1'), r = reader(s), ids = []; for (let i = 0; i < get(o.dict.N); i++) ids.push([r.next(false), r.next(false)]); for (const [id, at] of ids) { const q = reader(s, get(o.dict.First) + at); if (!O.has(id)) O.set(id, { dict: q.next() }); } } catch { /* a damaged list, the rest still works */ } }
  const pages = []; (function walk(ref, up, seen) { const d = dict(ref); if (!d || seen.has(d)) return; seen.add(d); const mine = { ...up }; for (const k of ['Resources', 'MediaBox', 'CropBox', 'Rotate']) if (d[k] !== undefined) mine[k] = d[k]; if (d.Kids) for (const k of get(d.Kids)) walk(k, mine, seen); else pages.push({ ...mine, ...d }); })([...O.values()].find((o) => o.dict?.Type === '/Catalog')?.dict.Pages, {}, new Set());
  return { O, get, dict, data, pages };
}

const mul = (m, n) => [m[0] * n[0] + m[1] * n[2], m[0] * n[1] + m[1] * n[3], m[2] * n[0] + m[3] * n[2], m[2] * n[1] + m[3] * n[3], m[4] * n[0] + m[5] * n[2] + n[4], m[4] * n[1] + m[5] * n[3] + n[5]];
const hex = (c) => '#' + c.map((v) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0')).join('').toUpperCase();
const cmyk = ([c, m, y, k]) => [(1 - c) * (1 - k), (1 - m) * (1 - k), (1 - y) * (1 - k)];

// Every drawn shape of a page, top left is 0,0: { d, fill, stroke, width, alpha, box: [x0, y0, x1, y1], clip }. Also which pictures sit where.
export function shapes(P, n) {
  const page = P.pages[n - 1]; if (!page) throw new Error(`There is no page ${n}`);
  const box = P.get(page.CropBox || page.MediaBox).map(P.get), W = box[2] - box[0], H = box[3] - box[1], out = [], clips = [], pics = [], f = (v) => +v.toFixed(3);
  function space(v, res) {                                     // how many numbers a color has, and how to make RGB of them
    v = P.get(v); if (typeof v === 'string') { const own = P.dict(res.ColorSpace)[v.slice(1)]; if (own !== undefined && own !== v) return space(own, res); return /Gray|^\/G$/.test(v) ? (c) => [c[0], c[0], c[0]] : /CMYK/.test(v) ? cmyk : /Pattern/.test(v) ? () => null : (c) => c; }
    const k = v?.[0]; if (k === '/ICCBased') { const N = P.get(P.dict(v[1]).N); return N === 1 ? (c) => [c[0], c[0], c[0]] : N === 4 ? cmyk : (c) => c; }
    if (k === '/CalGray') return (c) => [c[0], c[0], c[0]]; if (k === '/Pattern') return () => null;
    if (k === '/Separation' || k === '/DeviceN') { const alt = space(v[2], res), fn = P.dict(v[3]); if (fn.C1) return (c) => alt(P.get(fn.C1).map((b, i) => { const a = P.get(fn.C0)?.[i] || 0; return a + c[0] * (b - a); })); return (c) => [1 - c[0], 1 - c[0], 1 - c[0]]; }
    return (c) => c;
  }
  function run(bytes, res, ctm, S0, depth) {
    const r = reader(bytes.toString('latin1')), st = [], a = []; let S = { ...S0, ctm }, d = '', x = 0, y = 0, sx = 0, sy = 0, bx = null, clipNext = false;
    const pt = (px, py) => { const m = S.ctm, X = px * m[0] + py * m[2] + m[4], Y = px * m[1] + py * m[3] + m[5]; bx = bx ? [Math.min(bx[0], X), Math.min(bx[1], Y), Math.max(bx[2], X), Math.max(bx[3], Y)] : [X, Y, X, Y]; return f(X) + ' ' + f(Y); };
    const done = (fill, stroke, rule) => { if (d && (fill || stroke) && !((fill && !S.fill) && !stroke)) out.push({ d, fill: fill ? S.fill : null, stroke: stroke ? S.stroke : null, width: f(S.lw * Math.sqrt(Math.abs(S.ctm[0] * S.ctm[3] - S.ctm[1] * S.ctm[2]))), rule, alpha: fill ? S.fa : S.sa, box: bx, clip: S.clip }); if (clipNext && d) { clips.push({ d, up: S.clip, box: bx }); S.clip = clips.length; } clipNext = false; d = ''; bx = null; };
    for (let t; (t = r.next(false)) !== undefined;) {
      if (!(t instanceof Op)) { a.push(t); if (a.length > 64) a.shift(); continue; }
      const o = t.v;
      switch (o) {
        case 'q': st.push({ ...S }); break; case 'Q': if (st.length) S = st.pop(); break;
        case 'cm': S.ctm = mul(a.slice(-6), S.ctm); break; case 'w': S.lw = a.at(-1); break;
        case 'm': [x, y] = a.slice(-2); [sx, sy] = [x, y]; d += 'M' + pt(x, y); break;
        case 'l': [x, y] = a.slice(-2); d += 'L' + pt(x, y); break;
        case 'c': { const q = a.slice(-6); d += 'C' + pt(q[0], q[1]) + ' ' + pt(q[2], q[3]) + ' ' + pt(q[4], q[5]); [x, y] = q.slice(4); break; }
        case 'v': { const q = a.slice(-4); d += 'C' + pt(x, y) + ' ' + pt(q[0], q[1]) + ' ' + pt(q[2], q[3]); [x, y] = q.slice(2); break; }
        case 'y': { const q = a.slice(-4); d += 'C' + pt(q[0], q[1]) + ' ' + pt(q[2], q[3]) + ' ' + pt(q[2], q[3]); [x, y] = q.slice(2); break; }
        case 'h': d += 'Z'; [x, y] = [sx, sy]; break;
        case 're': { const [X, Y, w, h] = a.slice(-4); d += 'M' + pt(X, Y) + 'L' + pt(X + w, Y) + 'L' + pt(X + w, Y + h) + 'L' + pt(X, Y + h) + 'Z'; [x, y] = [X, Y]; break; }
        case 'W': case 'W*': clipNext = true; break; case 'n': done(false, false); break;
        case 'f': case 'F': done(true, false); break; case 'f*': done(true, false, 'evenodd'); break;
        case 'S': done(false, true); break; case 's': d += 'Z'; done(false, true); break;
        case 'B': done(true, true); break; case 'B*': done(true, true, 'evenodd'); break; case 'b': d += 'Z'; done(true, true); break; case 'b*': d += 'Z'; done(true, true, 'evenodd'); break;
        case 'g': S.fill = hex([a.at(-1), a.at(-1), a.at(-1)]); break; case 'G': S.stroke = hex([a.at(-1), a.at(-1), a.at(-1)]); break;
        case 'rg': S.fill = hex(a.slice(-3)); break; case 'RG': S.stroke = hex(a.slice(-3)); break;
        case 'k': S.fill = hex(cmyk(a.slice(-4))); break; case 'K': S.stroke = hex(cmyk(a.slice(-4))); break;
        case 'cs': S.fs = space(a.at(-1), res); S.fill = '#000000'; break; case 'CS': S.ss = space(a.at(-1), res); S.stroke = '#000000'; break;
        case 'sc': case 'scn': { const c = (S.fs || ((v) => v))(a.filter((v) => typeof v === 'number')); S.fill = c && c.length >= 3 ? hex(c.slice(0, 3)) : null; break; }
        case 'SC': case 'SCN': { const c = (S.ss || ((v) => v))(a.filter((v) => typeof v === 'number')); S.stroke = c && c.length >= 3 ? hex(c.slice(0, 3)) : null; break; }
        case 'gs': { const g = P.dict(P.dict(res.ExtGState)[String(a.at(-1)).slice(1)]); if (g.ca !== undefined) S.fa = P.get(g.ca); if (g.CA !== undefined) S.sa = P.get(g.CA); break; }
        case 'BI': { const e = /[\s]EI[\s]/g; e.lastIndex = r.at; const m = e.exec(bytes.toString('latin1')); if (m) r.at = m.index + 3; break; }
        case 'Do': { const ref = P.dict(res.XObject)[String(a.at(-1)).slice(1)], X = P.get(ref); if (!X?.raw) break;
          if (X.dict.Subtype === '/Form') { if (depth < 12) { const m = X.dict.Matrix ? P.get(X.dict.Matrix).map(P.get) : [1, 0, 0, 1, 0, 0]; run(P.data(X).bytes, X.dict.Resources ? P.dict(X.dict.Resources) : res, mul(m, S.ctm), S, depth + 1); } }
          else { const m = S.ctm, q = [[0, 0], [1, 0], [0, 1], [1, 1]].map(([u, v]) => [u * m[0] + v * m[2] + m[4], u * m[1] + v * m[3] + m[5]]); pics.push({ id: ref.id, w: P.get(X.dict.Width), h: P.get(X.dict.Height), box: [Math.min(...q.map((p) => p[0])), Math.min(...q.map((p) => p[1])), Math.max(...q.map((p) => p[0])), Math.max(...q.map((p) => p[1]))].map(f), clip: S.clip }); } }
      }
      a.length = 0;
    }
  }
  const C = [P.get(page.Contents)].flat().map(P.get).filter((o) => o?.raw).map((o) => P.data(o).bytes);
  run(Buffer.concat(C.flatMap((b) => [b, Buffer.from('\n')])), P.dict(page.Resources), [1, 0, 0, -1, -box[0], box[3]], { fill: '#000000', stroke: '#000000', lw: 1, fa: 1, sa: 1, clip: 0 }, 0);
  return { w: W, h: H, shapes: out, clips, pics };
}

/* ── Text ── */
const NAMES = { space: ' ', period: '.', comma: ',', colon: ':', semicolon: ';', hyphen: '-', endash: '–', emdash: '—', quoteright: '’', quoteleft: '‘', quotedblleft: '“', quotedblright: '”', quotesingle: "'", quotedbl: '"', parenleft: '(', parenright: ')', slash: '/', percent: '%', ampersand: '&', numbersign: '#', exclam: '!', question: '?', at: '@', bullet: '•', plus: '+', equal: '=', underscore: '_', asterisk: '*', degree: '°', copyright: '©', registered: '®', trademark: '™', fi: 'fi', fl: 'fl', ff: 'ff', ffi: 'ffi', ffl: 'ffl', adieresis: 'ä', odieresis: 'ö', udieresis: 'ü', Adieresis: 'Ä', Odieresis: 'Ö', Udieresis: 'Ü', germandbls: 'ß', eacute: 'é', egrave: 'è', ccedilla: 'ç', zero: '0', one: '1', two: '2', three: '3', four: '4', five: '5', six: '6', seven: '7', eight: '8', nine: '9' };
const bytesOf = (t) => t.hex !== undefined ? Buffer.from(t.hex.replace(/\s/g, '').replace(/^(.(?:..)*)$/, '$10'), 'hex').toString('latin1') : t.text, utf16 = (h) => { let o = ''; for (let i = 0; i + 3 < h.length; i += 4) o += String.fromCharCode(parseInt(h.slice(i, i + 4), 16)); return o; };
function fontOf(P, ref) {                                       // what the codes of a font mean, and how wide the letters are
  const d = P.dict(ref), wide = d.Subtype === '/Type0', sub = wide ? P.dict(P.get(d.DescendantFonts)[0]) : d, map = new Map(), W = new Map(), num = (h) => parseInt(h, 16), tu = P.get(d.ToUnicode);
  if (tu?.raw) { const c = P.data(tu).bytes.toString('latin1');
    for (const m of c.matchAll(/beginbfchar([\s\S]*?)endbfchar/g)) for (const p of m[1].matchAll(/<([\da-f\s]+)>\s*<([\da-f\s]*)>/gi)) map.set(num(p[1].replace(/\s/g, '')), utf16(p[2].replace(/\s/g, '')));
    for (const m of c.matchAll(/beginbfrange([\s\S]*?)endbfrange/g)) for (const p of m[1].matchAll(/<([\da-f]+)>\s*<([\da-f]+)>\s*(?:<([\da-f]+)>|\[([^\]]*)\])/gi)) { const a = num(p[1]), z = Math.min(num(p[2]), a + 65535); if (p[4] !== undefined) [...p[4].matchAll(/<([\da-f]+)>/gi)].forEach((x, i) => map.set(a + i, utf16(x[1]))); else { const base = p[3].slice(0, -4), last = num(p[3].slice(-4)); for (let i = a; i <= z; i++) map.set(i, utf16(base) + String.fromCharCode(last + i - a)); } } }
  if (!wide) { const e = P.get(d.Encoding), diff = e && typeof e === 'object' && P.get(e.Differences); if (diff) { let c = 0; for (const x of diff.map(P.get)) if (typeof x === 'number') c = x; else { const n = x.slice(1).split('.')[0], u = NAMES[n] ?? (n.length === 1 ? n : /^uni[\dA-F]{4}$/.test(n) ? String.fromCharCode(num(n.slice(3))) : undefined); if (u !== undefined && !map.has(c)) map.set(c, u); c++; } } const win = new TextDecoder('windows-1252'); if (map.size === 0 || !tu) for (let c = 32; c < 256; c++) if (!map.has(c)) map.set(c, win.decode(Uint8Array.of(c)));
    (P.get(d.Widths) || []).forEach((w, i) => W.set((P.get(d.FirstChar) || 0) + i, P.get(w))); }
  else { const w = (P.get(sub.W) || []).map(P.get); for (let i = 0; i < w.length;) if (Array.isArray(w[i + 1])) { w[i + 1].forEach((v, k) => W.set(w[i] + k, P.get(v))); i += 2; } else { for (let c = w[i]; c <= w[i + 1] && c - w[i] < 65536; c++) W.set(c, w[i + 2]); i += 3; } }
  const base = P.dict(P.dict(sub.FontDescriptor)).FontName || d.BaseFont || '/?'; return { name: String(base).slice(1).replace(/^[A-Z]{6}\+/, ''), wide, map, known: map.size > 0, width: (c) => W.get(c) ?? (wide ? P.get(sub.DW) ?? 1000 : 500) };
}
// The text of a page, line by line: [{ x, y, size, font, color, text }]. Sizes are points on the page as the PDF has it.
export function text(P, n) {
  const page = P.pages[n - 1]; if (!page) throw new Error(`There is no page ${n}`); const box = P.get(page.CropBox || page.MediaBox).map(P.get), bits = [], fonts = new Map(); let lost = 0;
  const run = (bytes, res, ctm, S0, depth) => {
    const src = bytes.toString('latin1'), r = reader(src), st = [], a = []; let S = { ...S0, ctm }, tm = [1, 0, 0, 1, 0, 0], lm = tm;
    const show = (t) => { const F = S.font; if (!F || !t) return; const b = bytesOf(t); let s = ''; const m0 = mul(tm, S.ctm), k = F.wide ? 2 : 1; let adv = 0; for (let i = 0; i + k <= b.length; i += k) { const c = k === 2 ? b.charCodeAt(i) << 8 | b.charCodeAt(i + 1) : b.charCodeAt(i), u = F.map.get(c); if (u === undefined) lost++; s += u ?? '\uFFFD'; adv += (F.width(c) / 1000 * S.size + S.tc + (k === 1 && c === 32 ? S.tw : 0)) * S.th; } tm = mul([1, 0, 0, 1, adv, 0], tm); const m1 = mul(tm, S.ctm); if (s && !(S.mode === 3)) bits.push({ x: m0[4], y: m0[5] - S.rise * m0[3], end: m1[4], size: Math.abs(S.size) * Math.hypot(m0[2], m0[3]), turn: Math.abs(m0[1]) > Math.abs(m0[0]), font: F.name, color: S.fill, s }); };
    const line = (x, y) => { lm = mul([1, 0, 0, 1, x, y], lm); tm = lm; };
    for (let t; (t = r.next(false)) !== undefined;) {
      if (!(t instanceof Op)) { a.push(t); if (a.length > 64) a.shift(); continue; }
      switch (t.v) {
        case 'q': st.push({ ...S }); break; case 'Q': if (st.length) S = st.pop(); break; case 'cm': S.ctm = mul(a.slice(-6), S.ctm); break;
        case 'BT': tm = lm = [1, 0, 0, 1, 0, 0]; break; case 'Tf': { const ref = P.dict(res.Font)[String(a.at(-2)).slice(1)], key = ref instanceof Ref ? ref.id : ref; if (!fonts.has(key)) { let f = null; try { f = fontOf(P, ref); } catch { /* a font this reader does not know */ } fonts.set(key, f); } S.font = fonts.get(key); S.size = a.at(-1); break; }
        case 'Tc': S.tc = a.at(-1); break; case 'Tw': S.tw = a.at(-1); break; case 'Tz': S.th = a.at(-1) / 100; break; case 'TL': S.lead = a.at(-1); break; case 'Ts': S.rise = a.at(-1); break; case 'Tr': S.mode = a.at(-1); break;
        case 'Td': line(a.at(-2), a.at(-1)); break; case 'TD': S.lead = -a.at(-1); line(a.at(-2), a.at(-1)); break; case 'Tm': tm = lm = a.slice(-6); break; case 'T*': line(0, -S.lead); break;
        case 'Tj': show(a.at(-1)); break; case "'": line(0, -S.lead); show(a.at(-1)); break; case '"': S.tw = a.at(-3); S.tc = a.at(-2); line(0, -S.lead); show(a.at(-1)); break;
        case 'TJ': for (const x of a.at(-1) || []) if (typeof x === 'number') tm = mul([1, 0, 0, 1, -x / 1000 * S.size * S.th, 0], tm); else show(x); break;
        case 'g': S.fill = hex([a.at(-1), a.at(-1), a.at(-1)]); break; case 'rg': S.fill = hex(a.slice(-3)); break; case 'k': S.fill = hex(cmyk(a.slice(-4))); break;
        case 'cs': S.n = a.at(-1); break; case 'sc': case 'scn': { const c = a.filter((v) => typeof v === 'number'); S.fill = c.length === 1 && !/Gray/.test(String(S.n)) ? S.fill : c.length === 1 ? hex([c[0], c[0], c[0]]) : c.length === 3 ? hex(c) : c.length === 4 ? hex(cmyk(c)) : S.fill; break; }
        case 'BI': { const e = /[\s]EI[\s]/g; e.lastIndex = r.at; const m = e.exec(src); if (m) r.at = m.index + 3; break; }
        case 'Do': { const X = P.get(P.dict(res.XObject)[String(a.at(-1)).slice(1)]); if (X?.raw && X.dict.Subtype === '/Form' && depth < 12) run(P.data(X).bytes, X.dict.Resources ? P.dict(X.dict.Resources) : res, mul(X.dict.Matrix ? P.get(X.dict.Matrix).map(P.get) : [1, 0, 0, 1, 0, 0], S.ctm), S, depth + 1); }
      }
      a.length = 0;
    }
  };
  run(Buffer.concat([P.get(page.Contents)].flat().map(P.get).filter((o) => o?.raw).flatMap((o) => [P.data(o).bytes, Buffer.from('\n')])), P.dict(page.Resources), [1, 0, 0, -1, -box[0], box[3]], { fill: '#000000', tc: 0, tw: 0, th: 1, lead: 0, rise: 0, size: 1, mode: 0 }, 0);
  // In the order it was written, so two columns don't get mixed. A piece that sits on the same line, right behind the last one, belongs to it
  const out = []; let cur = null; for (const b of bits.filter((q) => !q.turn)) { const gap = cur ? b.x - cur.end : 0, same = cur && Math.abs(cur.y - b.y) < b.size * .3 && gap > -b.size * .6 && gap < b.size * 1.6 && cur.font === b.font && cur.color === b.color && Math.abs(cur.size - b.size) < .3; if (same) { cur.text += (gap > b.size * .18 && !/\s$/.test(cur.text) && !/^\s/.test(b.s) ? ' ' : '') + b.s; cur.end = b.end; } else out.push(cur = { x: b.x, y: b.y, end: b.end, size: b.size, font: b.font, color: b.color, text: b.s }); }
  for (const b of bits.filter((q) => q.turn)) { const l = out.at(-1); if (l?.turned && l.font === b.font) l.text += b.s; else out.push({ ...b, text: b.s, turned: true }); }
  return { lines: out.filter((l) => l.text.trim()).map((l) => ({ ...l, text: l.text.replace(/\s+/g, ' ').trim() })), lost };
}

// Shapes to an SVG file. cut: [x, y, w, h] keeps what lies completely inside and makes the picture as tight as the shapes are.
export function svg(s, { cut, one } = {}) {
  const f = (v) => +v.toFixed(3); let L = s.shapes, view = [0, 0, s.w, s.h];
  if (cut) { const [x, y, w, h] = cut; L = L.filter((p) => p.box[0] >= x - .5 && p.box[1] >= y - .5 && p.box[2] <= x + w + .5 && p.box[3] <= y + h + .5); if (!L.length) throw new Error('Nothing lies completely inside this part'); const b = L.reduce((q, p) => [Math.min(q[0], p.box[0]), Math.min(q[1], p.box[1]), Math.max(q[2], p.box[2]), Math.max(q[3], p.box[3])], [1e9, 1e9, -1e9, -1e9]); view = [b[0], b[1], b[2] - b[0], b[3] - b[1]]; }
  const move = (d) => cut ? d.replace(/([MLC])([^MLCZ]+)/g, (_, k, n) => k + n.trim().split(/\s+/).map((v, i) => f(+v - (i % 2 ? view[1] : view[0]))).join(' ')) : d;
  if (one && cut && L.every((p) => p.fill && !p.stroke && p.alpha === 1 && p.rule === L[0].rule)) L = [{ ...L[0], d: L.map((p) => p.d).join('') }];      // one path, so no hairlines show between pieces that touch
  const body = L.map((p) => `<path d="${move(p.d)}"${p.rule ? ' fill-rule="evenodd"' : ''} fill="${p.fill ? one || p.fill : 'none'}"${p.stroke ? ` stroke="${one || p.stroke}" stroke-width="${p.width}"` : ''}${p.alpha < 1 ? ` opacity="${p.alpha}"` : ''}${!cut && p.clip ? ` clip-path="url(#c${p.clip})"` : ''}/>`).join('\n');
  const defs = cut ? '' : `<defs>${s.clips.map((c, i) => `<clipPath id="c${i + 1}"${c.up ? ` clip-path="url(#c${c.up})"` : ''}><path d="${c.d}"/></clipPath>`).join('')}</defs>\n`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${cut ? `0 0 ${f(view[2])} ${f(view[3])}` : view.map(f).join(' ')}">\n${defs}${body}\n</svg>\n`;
}
