// Small helpers the scripts share: colors, a ZIP writer, an Adobe swatch file.
import { deflateRawSync, crc32 as crc } from 'node:zlib';
export const rgb = (h) => { h = h.replace('#', ''); if (h.length === 3) h = h.replace(/./g, '$&$&'); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); };
export const hex = (c) => '#' + c.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('').toUpperCase();
export const mix = (a, b, k) => { const x = rgb(a), y = rgb(b); return hex(x.map((v, i) => v * k + y[i] * (1 - k))); };
const lum = (h) => { const v = rgb(h).map((c) => (c /= 255) <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; };
export const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
const TABLE = Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xEDB88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; });
const crc32 = crc || ((b) => { let c = ~0; for (const x of b) c = TABLE[(c ^ x) & 255] ^ (c >>> 8); return ~c >>> 0; });

export function zip(files) {                                       // files: [{ name, data }]
  const parts = [], dir = []; let at = 0;
  for (const f of files) {
    const name = Buffer.from(f.name.replace(/\\/g, '/')), raw = Buffer.from(f.data), z = deflateRawSync(raw, { level: 9 }), h = Buffer.alloc(30), c = Buffer.alloc(46), sum = crc32(raw) >>> 0;
    h.writeUInt32LE(0x04034B50, 0); h.writeUInt16LE(20, 4); h.writeUInt16LE(0x800, 6); h.writeUInt16LE(8, 8); h.writeUInt16LE(0x21, 12); h.writeUInt32LE(sum, 14); h.writeUInt32LE(z.length, 18); h.writeUInt32LE(raw.length, 22); h.writeUInt16LE(name.length, 26);
    c.writeUInt32LE(0x02014B50, 0); c.writeUInt16LE(20, 4); h.copy(c, 6, 4, 30); c.writeUInt32LE(at, 42);
    parts.push(h, name, z); dir.push(c, name); at += 30 + name.length + z.length;
  }
  const d = Buffer.concat(dir), e = Buffer.alloc(22); e.writeUInt32LE(0x06054B50, 0); e.writeUInt16LE(files.length, 8); e.writeUInt16LE(files.length, 10); e.writeUInt32LE(d.length, 12); e.writeUInt32LE(at, 16);
  return Buffer.concat([...parts, d, e]);
}
export function ase(groups) {                                      // Adobe Swatch Exchange: opens in Illustrator, InDesign and Photoshop
  const u16 = (n) => { const b = Buffer.alloc(2); b.writeUInt16BE(n); return b; }, u32 = (n) => { const b = Buffer.alloc(4); b.writeUInt32BE(n); return b; }, f32 = (n) => { const b = Buffer.alloc(4); b.writeFloatBE(n); return b; };
  const name = (s) => Buffer.concat([u16(s.length + 1), Buffer.from(s + '\0', 'utf16le').swap16()]), block = (type, body) => Buffer.concat([u16(type), u32(body.length), body]), out = [];
  for (const g of groups) { out.push(block(0xC001, name(g.name))); for (const c of g.colors) out.push(block(1, Buffer.concat([name(c.name), Buffer.from('RGB '), ...rgb(c.hex).map((v) => f32(v / 255)), u16(0)]))); out.push(block(0xC002, Buffer.alloc(0))); }
  return Buffer.concat([Buffer.from('ASEF'), u16(1), u16(0), u32(out.length), ...out]);
}
export const list = (v) => Array.isArray(v) ? v : v ? [v] : [];
