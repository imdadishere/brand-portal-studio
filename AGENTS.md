# For AI agents

This repository holds one skill, `skills/brand-portal-studio/SKILL.md`. It builds an online brand portal from a brand guideline, from loose files, or from only a logo.

## Someone gave you this link and wants the skill installed

1. **Get the files** into a new temporary folder:
   `git clone --depth 1 https://github.com/imdadishere/brand-portal-studio`
   No git: download and unpack `https://github.com/imdadishere/brand-portal-studio/archive/refs/heads/main.zip`.
2. **Install** from inside that folder:
   - Claude Code: `node skills/brand-portal-studio/scripts/install.mjs --for claude`
   - Codex, Cursor, Gemini CLI, Copilot and most others: `node skills/brand-portal-studio/scripts/install.mjs --for codex`

   It copies one folder to `~/.claude/skills/` or `~/.agents/skills/` and prints where. Add `--project` to install it for the current project only,
   or use `--to <folder>` if your skills live somewhere else. No Node: copy the folder `skills/brand-portal-studio` there by hand.
3. **Remove the temporary folder** you made. The installed copy is complete.
4. **Start.** Read the installed `SKILL.md`, no restart needed, and begin with its section "The first message": one line, then the question what they have.
   If they already gave you files or wishes, begin with those.

What the script does: it copies files and looks whether Node and a browser are there. It downloads nothing, changes no settings and needs no account.
There are no packages, so there is no `npm install`. Node 22 or newer and an installed Chrome or Edge are needed for reading PDFs and for checking the pages.

Other ways, if the person prefers one:
- Claude Code plugin: `claude plugin marketplace add imdadishere/brand-portal-studio`, then `claude plugin install brand-portal-studio@brand-portal-studio`, then `/reload-plugins` in an open session
- Gemini CLI: `gemini skills install https://github.com/imdadishere/brand-portal-studio.git --path skills/brand-portal-studio`
- The `skills` installer: `npx skills add imdadishere/brand-portal-studio -g`

## Someone asks you to use it
Read `SKILL.md` first and follow it. Read a file in `references/` when its step comes up, not all at once.

## Someone asks you to change this repository
- `kit/` is the shared foundation. Test a change on both `examples/`: `new.mjs --update`, `build.mjs`, `check.mjs`, `look.mjs`, then open the pictures in `review/` and look at them.
- `docs/index.html` and `docs/ostrand.html` are the two examples in one file each, for the live pages. Make them new after a change:
  `node skills/brand-portal-studio/scripts/bundle.mjs examples/solstead/portal docs/index.html`, and the same for `ostrand`.
- No packages, no build step, no requests to other servers.
- No real brands, people or addresses in examples, texts or pictures.
- Plain words. A designer who has never opened a terminal has to understand the README.
