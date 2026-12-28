# Brand Portal Studio

**A skill for Claude (and other AI agents) that turns your brand guideline into a website people really use.**
Give it a PDF, a Figma link, a folder of loose files or just a logo. It asks a few good questions, then builds a brand portal in
your own look: rules to read, tools to use, files to take.

![Left: the pages of a ferry company's PDF guideline. Right: the portal built from it](docs/in-and-out.jpg)

*A made-up ferry company. On the left is the PDF it sent, with two different yellows, buttons nobody can read and an internal page. On the right is the portal.*

---

## Why

Most brand guidelines are a PDF nobody opens. People want the logo for a slide, they want it now, and they end up with an old one from a mail.

A brand portal fixes that when it does three things: **people read a rule, use a tool, take a file.** Building one by hand takes a
designer and a developer weeks. An AI can write the page in minutes, but it usually looks like every other page, invents rules
you never had, and breaks on a phone.

This skill is the difference. It was made from building a real portal for a real company, with every mistake that a picky creative director
found on the way.

## What you get

- **A guideline, not a landing page.** The menu is on the left and the page stays calm, for every brand. So people find things, and your colors are the only loud thing on the screen.
- **Your look, in the places that count.** The opening, the overview and one tool are made new from your material, and they move a little.
- **Tools that can't go off-brand.** A logo picker that only offers allowed backgrounds. Type sliders that stop where your guideline stops. Text on color, measured. Icons to search, patterns to cut.
- **One tool only you have.** Signs for a ferry line. Photos in your colors and your frame, ready to post. For you, it finds what your team makes every week.
- **Only the chapters you need.** No motion rules? No motion chapter. More strategy than visuals? Then strategy comes first.
- **Files for everyone.** SVG and PNG logos, swatches for Adobe apps, CSS, design tokens, one ZIP, and a `DESIGN.md` so AI assistants stick to your brand too.
- **Honest work.** Every value has a source. When your PDF says two different yellows, it asks. When a page says "internal", it stays out.
- **A plain website.** No framework, no packages, no tracking, no requests to other servers. Open it with a double click, host it anywhere.

![The same portal on phones](docs/phones.jpg)

## Install

**Claude Code**, in a session:

```
/plugin marketplace add imdadishere/brand-portal-studio
/plugin install brand-portal-studio@brand-portal-studio
```

**Claude app, without a terminal:** download `brand-portal-studio.zip` from the latest release and upload it where you manage your skills
(Customize, then Skills, then Upload a skill). Code execution has to be on in the settings.

**Codex, Cursor, Gemini CLI and others:**

```bash
npx skills add imdadishere/brand-portal-studio
```

**Or let your agent do it.** Paste this:

> Install the skill from https://github.com/imdadishere/brand-portal-studio

It works best with [Node](https://nodejs.org) 22 or newer and Chrome or Edge on the computer. Nothing else gets installed, and there is no account and no paid service.

## Use it

Say what you have. You don't need the right words for it.

```
Here is our brand guideline (guideline.pdf) and a folder with the logos. Make a brand portal out of it.
```
```
We only have a logo, two colors and a font. People keep asking me for the logo. Can you make a small page for that?
```
```
Our guideline is in this Figma file: <link>. Mostly freelancers will use the portal. Strategy can stay out.
```
```
Our strategy is a 40-page deck nobody reads. Make it something our team opens.
```

What happens then:

1. It reads everything and tells you what it found, what doesn't fit together and what is missing.
2. It asks up to five questions, each with a suggestion. "Yes to all" is a complete answer.
3. You see the opening, the overview and one chapter first. You say if it feels like you.
4. It builds the rest and checks it at seven screen sizes, in a real browser.
5. You get a folder. Double-click `site/index.html` and it runs.

Nothing goes online until you say so.

## What it can read

| You have | It works like this |
|---|---|
| A PDF guideline | Reads the text for values, looks at every page, and takes the logo, icons, patterns and photos out as real files |
| A Figma file | Through the Figma connection of your agent, read only. No connection? A PDF export and SVG logos do the same |
| A website | Uses it as evidence for fonts, colors and voice, and asks before it treats it as a rule |
| Loose files | Sorts them, finds the old logo, asks which one counts |
| A strategy document | Keeps the sentences people can act on, leaves the internal ones out |
| Only a logo | Builds a small page with what is certain, and offers proposals that are marked as proposals |

## What is inside

```
skills/brand-portal-studio/
  SKILL.md        the way of working
  references/     principles, reading material and asking, design, chapters, tools, checking, handing over, examples
  kit/            the foundation: a page that works from 320 px to a 2K monitor, and eleven tools
  scripts/        start, build, check, look at seven sizes, pack into one file, read PDFs and fonts. No packages
examples/         a made-up brand: what was given, and the finished portal. Open portal/site/index.html
```

## Good to know

- **It doesn't design your brand.** It shows the one you have. If something is missing, it asks or offers a proposal.
- **Check your font license** before a portal is public. The skill reads what the font file says and tells you, but it is not a lawyer.
- **A weak guideline stays honest.** Faint text, missing sizes, rules that exclude each other: it tells you, suggests a fix from your own colors, and waits for your yes.
- **You decide what is true.** Look through the values once before you share the link.

## Credits

- The way of working and all lessons come from my own practice as a brand designer, together with Claude Code.
- `DESIGN.md` follows [the format by Google Labs](https://github.com/google-labs-code/design.md). Tokens follow the [Design Tokens Community Group](https://www.designtokens.org).
- The research behind the principles is linked in `references/principles.md`, most of it by the Nielsen Norman Group and the W3C.
- The example brand is made up. Its typeface, Archivo, is free under the SIL Open Font License.

Made by [Imdad](https://github.com/imdadishere). MIT licensed: use it, change it, build your brand's home with it.
