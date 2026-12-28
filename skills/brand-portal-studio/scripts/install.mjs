#!/usr/bin/env node
// Copies the skill to where an agent finds it, and says what else is needed. Run it again to update.
//   node install.mjs               for all projects: ~/.claude/skills/brand-portal-studio
//   node install.mjs --project     for this project: ./.claude/skills/brand-portal-studio
//   node install.mjs --to <dir>    for another agent: <dir>/brand-portal-studio
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { findBrowser } from './lib/browser.mjs';

const NAME = 'brand-portal-studio', skill = resolve(dirname(fileURLToPath(import.meta.url)), '..'), a = process.argv.slice(2);
const base = a.includes('--to') ? resolve(a[a.indexOf('--to') + 1]) : a.includes('--project') ? resolve('.claude/skills') : join(homedir(), '.claude', 'skills'), to = join(base, NAME);
if (resolve(to) !== skill) {
  if (existsSync(to)) {                                             // only ever replaces an older copy of this very skill
    if (!existsSync(join(to, 'SKILL.md')) || !new RegExp(`^name: ${NAME}$`, 'm').test(readFileSync(join(to, 'SKILL.md'), 'utf8'))) { console.error(to + ' exists and is something else. Nothing was changed.'); process.exit(1); }
    rmSync(to, { recursive: true });
  }
  mkdirSync(base, { recursive: true }); cpSync(skill, to, { recursive: true, filter: (p) => !/(^|[\\/])(evals|review)([\\/]|$)/.test(relative(skill, p)) });
}
const node = +process.versions.node.split('.')[0], browser = findBrowser();
console.log(`Installed: ${to}
Node ${process.versions.node}: ${node >= 22 ? 'fine' : 'works, but version 22 or newer is needed to look at the pages and read PDFs'}
Browser: ${browser || 'no Chrome, Edge, Brave or Chromium found. The portal still gets built, but nobody can check it by looking'}

Start a new session and say: "Make a brand portal from the files in <folder>."`);
