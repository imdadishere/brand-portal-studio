#!/usr/bin/env node
// Copies the skill to where an agent finds it, and says what else is needed. Run it again to update.
//   node install.mjs --for claude     ~/.claude/skills    Claude Code. Also the default
//   node install.mjs --for codex      ~/.agents/skills    Codex, Cursor, Gemini CLI, Copilot and most others. Their names work too
//   node install.mjs --project        only for this project: ./.claude/skills, or ./.agents/skills together with --for codex
//   node install.mjs --to <folder>    somewhere else: <folder>/brand-portal-studio
import { cpSync, existsSync, mkdirSync, readFileSync, renameSync, rmSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { findBrowser } from './lib/browser.mjs';

const NAME = 'brand-portal-studio', skill = resolve(dirname(fileURLToPath(import.meta.url)), '..'), a = process.argv.slice(2), after = (flag) => a.includes(flag) ? a[a.indexOf(flag) + 1] : '';
const stop = (m) => { console.error(m); process.exit(1); }, where = after('--to'), who = after('--for');
if ((a.includes('--to') && !where) || (a.includes('--for') && (!who || who.startsWith('--')))) stop('Say where: --for claude, --for codex, or --to <folder>');
const odd = a.find((x) => x.startsWith('--') && !['--for', '--project', '--to'].includes(x)); if (odd) stop(`Nothing was installed. "${odd}" is not an option here`);
const base = where ? resolve(where) : join(a.includes('--project') ? process.cwd() : homedir(), !who || /^claude/i.test(who) ? '.claude' : '.agents', 'skills'), to = join(base, NAME);
if (to !== skill) {
  if (existsSync(to) && !(existsSync(join(to, 'SKILL.md')) && new RegExp(`^name: ${NAME}\\s*$`, 'm').test(readFileSync(join(to, 'SKILL.md'), 'utf8')))) stop(to + ' exists and is something else. Nothing was changed.');     // only ever replaces an older copy of this very skill
  const fresh = to + '.new'; mkdirSync(base, { recursive: true }); rmSync(fresh, { recursive: true, force: true });
  cpSync(skill, fresh, { recursive: true, filter: (p) => !/(^|[\\/])(evals|review)([\\/]|$)/.test(relative(skill, p)) });
  rmSync(to, { recursive: true, force: true }); renameSync(fresh, to);                       // the old copy goes only when the new one is complete
}
const node = +process.versions.node.split('.')[0], browser = findBrowser();
console.log(`Installed: ${to}
Node ${process.versions.node}: ${node >= 22 ? 'fine' : 'works, but version 22 or newer is needed to look at the pages and read PDFs'}
Browser: ${browser || 'no Chrome, Edge, Brave or Chromium found. The portal still gets built, but nobody can check it by looking'}

Next, for the agent: read ${join(to, 'SKILL.md')} now and begin with its section "The first message". No restart needed.
Later, in any session: "Make a brand portal from <a PDF, a Figma link, a folder, a logo>."`);
