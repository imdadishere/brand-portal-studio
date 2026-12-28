#!/usr/bin/env node
// Starts a portal: copies the kit into a new folder.   node new.mjs <folder>
// Brings an existing portal up to date with a newer kit: node new.mjs --update <folder>     (only the shared files; your page, custom.css, icons.js and your own tools stay as they are)
import { copyFileSync, cpSync, existsSync, readdirSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const up = process.argv[2] === '--update', arg = process.argv[up ? 3 : 2], to = resolve(arg || ''), kit = join(dirname(fileURLToPath(import.meta.url)), '..', 'kit');
if (!arg) { console.log('node new.mjs <folder>\nnode new.mjs --update <folder>'); process.exit(1); }
if (up) { const a = join(kit, 'site'), b = join(to, 'site'); if (!existsSync(join(b, 'js/portal.js'))) { console.error('No portal in ' + to); process.exit(1); } const list = ['css/portal.css', 'js/portal.js', ...readdirSync(join(a, 'js/tools')).map((f) => 'js/tools/' + f)].filter((f) => existsSync(join(b, f))); for (const f of list) copyFileSync(join(a, f), join(b, f)); console.log('Updated: ' + list.join(', ')); process.exit(0); }
if (existsSync(to) && readdirSync(to).length) { console.error(to + ' already has files in it. Pick a new folder, nothing was changed.'); process.exit(1); }
cpSync(kit, to, { recursive: true });
console.log(`Ready: ${to}\n  brand.json   the facts. Fill it in first\n  ai.md        the rules in words, for the AI file\n  NOTES.md     what was found, what is missing, what was decided\n  site/        the portal. Only this folder goes online\nThen: node build.mjs "${to}"`);
