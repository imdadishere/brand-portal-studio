# For AI agents

This repository holds one skill, `skills/brand-portal-studio/SKILL.md`. It builds an online brand portal from a brand guideline.

## If someone asks you to install it
- **Claude Code:** `/plugin marketplace add imdadishere/brand-portal-studio`, then `/plugin install brand-portal-studio@brand-portal-studio`.
- **Anything else that reads skills:** copy the folder `skills/brand-portal-studio` into the folder where your skills live. `node skills/brand-portal-studio/scripts/install.mjs` does it for Claude Code.
- It needs Node 22 or newer and Chrome or Edge for the checks. It installs no packages, so don't run `npm install`.

## If someone asks you to use it
Read `SKILL.md` first and follow it. Read a file in `references/` when its step comes up, not all at once.

## If someone asks you to change this repository
- `kit/` is the shared foundation. Test a change on `examples/ostrand`: `new.mjs --update`, `build.mjs`, `check.mjs`, `look.mjs`, then open the pictures in `review/` and look at them.
- No packages, no build step, no requests to other servers.
- No real brands, people or addresses in examples, texts or pictures.
- Plain words. A designer who has never opened a terminal has to understand the README.
