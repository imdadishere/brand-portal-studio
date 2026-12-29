# Brand Portal Studio

**Turn your brand guideline into a website people really use.** A free skill for Claude Code, Codex, Cursor and other coding agents.

[![The demo portal changing its color, type and corners](docs/demo.gif)](https://imdadishere.github.io/brand-portal-studio/)

**[Try the demo with your own logo](https://imdadishere.github.io/brand-portal-studio/).** Drop it in, pick a color, and every page follows. Nothing leaves your computer.

## Install

Paste this into your coding agent:

> Install the skill from https://github.com/imdadishere/brand-portal-studio, then ask me what you need to start.

It installs itself and asks what you have. Any of these is enough:

| You have | It does this |
|---|---|
| **A PDF guideline** | Reads every page, notes where each value comes from, and takes the logo, icons, patterns and photos out as real files |
| **A Figma file** | Reads it through your agent's Figma connection and never changes it. No connection? A PDF export and SVG logos do the same |
| **A folder of loose files** | Sorts them, finds the old logo, asks which one counts |
| **Only a website** | Takes fonts, colors and voice from it as evidence, and asks before it calls anything a rule |
| **A strategy document** | Keeps the sentences people can act on, leaves the internal ones out |
| **A logo and two colors** | Builds a small, clean page. What is missing becomes a suggestion, marked as one |
| **Nothing yet** | Play with [the demo](https://imdadishere.github.io/brand-portal-studio/). Its last button copies your choices as a text for your agent |

<details>
<summary><b>Other ways to install</b></summary>

**Claude Code**, in a session:

```
/plugin marketplace add imdadishere/brand-portal-studio
/plugin install brand-portal-studio@brand-portal-studio
```

**Codex, Cursor, Copilot and others**, in a terminal:

```bash
npx skills add imdadishere/brand-portal-studio -g
```

**Gemini CLI**, in a terminal:

```bash
gemini skills install https://github.com/imdadishere/brand-portal-studio.git --path skills/brand-portal-studio
```

**The Claude app, without a terminal:** download `brand-portal-studio.zip` from the [latest release](https://github.com/imdadishere/brand-portal-studio/releases/latest)
and upload it where you manage your skills. Code execution has to be on in the settings.

**By hand:** copy the folder `skills/brand-portal-studio` to `~/.claude/skills/` for Claude Code, or to `~/.agents/skills/` for most other agents.

</details>

It works best with [Node](https://nodejs.org) 22 or newer and Chrome or Edge on the computer. Nothing else gets installed. There is no account, no subscription and no tracking.

## Why

Most brand guidelines are a PDF nobody opens. People want the logo for a slide, they want it now, and they end up with an old one from a mail.

A brand portal fixes that when it lets people do three things: **read a rule, use a tool, take a file.** An AI can write such a page in minutes. But left alone it
usually looks like every other page, invents rules you never had, and breaks on a phone.

This skill is the difference. I made it from building a real portal, [the one for Skelementor](https://skelementor.com/brand/), with every mistake I found on the way.

## What comes out

![A guideline as PDF on the left, the portal made from it on the right](docs/in-and-out.jpg)

*Ostrand is a made-up ferry company. On the left is the PDF it sent, with two different yellows, buttons nobody can read and an internal page. On the right is
[the portal](https://imdadishere.github.io/brand-portal-studio/ostrand.html), with one yellow, readable buttons and no internal page.*

- **A guideline, not a landing page.** The menu is on the left and the page stays calm, for every brand. Your colors are the only loud thing on the screen.
- **Your look, in the places that count.** The opening, the overview and one tool are made new from your material, and they move a little.
- **Tools that can't go off-brand.** A logo picker that only offers backgrounds that work. Type sliders that stop where your guideline stops. Text on color, measured. Icons to search, patterns to cut.
- **One tool only you have.** Signs for a ferry line, show cards for a radio station, photos in your colors. It finds out what your team makes every week.
- **Only the chapters you need.** No motion rules? No motion chapter. More strategy than visuals? Then strategy comes first.
- **Files for everyone.** SVG and PNG logos, swatches for Adobe apps, CSS, design tokens, one ZIP, and a `DESIGN.md` so AI assistants stick to your brand too.
- **A plain website.** No framework, no packages, no requests to other servers. Open it with a double click, host it anywhere.

![The demo on phones, in five different looks](docs/phones.jpg)

## How it goes

1. It reads everything and tells you what it found, what doesn't fit together and what is missing.
2. It asks up to five questions, each with a suggestion. "Yes to all" is a complete answer.
3. You see the opening, the overview and one chapter first. You say if it feels like you.
4. It builds the rest and checks it at eight screen sizes, in a real browser.
5. You get a folder. Double-click `site/index.html` and it runs. Nothing goes online until you say so.

You don't need the right words for it. Say it the way you would tell a colleague:

```
Here is our brand guideline (guideline.pdf) and a folder with the logos. Make a brand portal out of it.
```
```
We only have a logo, two colors and a font. People keep asking me for the logo. Can you make a small page for that?
```
```
Our guideline is in this Figma file: <link>. Mostly freelancers will use the portal. Strategy can stay out.
```

## How good will mine be?

As good as the brand behind it. The skill brings the foundation: the frame, the tools, the phone version, the checks. You bring the brand: the logo, the colors, the type, and
the thinking that makes them belong together. The Skelementor portal looks the way it does because months of brand work came before it.

A thin guideline still gives you an honest, clean portal, and it can grow with the brand. And when your guideline has weak spots, such as faint text or two rules
that exclude each other, the skill tells you, suggests a fix from your own colors and waits for your yes. It never redesigns your brand behind your back.

**Made one? [Show me](https://github.com/imdadishere/brand-portal-studio/issues).** I'd love to see how it turned out, and what went wrong helps the most.

## What is inside

```
skills/brand-portal-studio/
  SKILL.md        the way of working
  references/     principles, reading material and asking, design, chapters, tools, checking, handing over
  kit/            the foundation: a page that works from 320 px to a 2K monitor, and eleven tools
  scripts/        start, build, check, look at eight sizes, pack into one file, read PDFs and fonts. No packages
examples/
  solstead/       the demo, a made-up brand you can dress as your own
  ostrand/        a made-up ferry company: what it gave, and the finished portal
```

Coding agents find the exact steps in [AGENTS.md](AGENTS.md).

## Good to know

- **Check your font license** before a portal is public. The skill reads what the font file says and tells you, but it is not a lawyer.
- **You decide what is true.** Look through the values once before you share the link.
- **It is made by one person** and shared as it is. I read every issue, but I can't promise support.

## Credits

- The way of working and all lessons come from my own practice as a brand designer, together with Claude Code.
- `DESIGN.md` follows [the format by Google Labs](https://github.com/google-labs-code/design.md). Tokens follow the [Design Tokens Community Group](https://www.designtokens.org).
- The research behind the principles is linked in [principles.md](skills/brand-portal-studio/references/principles.md), most of it by the Nielsen Norman Group and the W3C.
- Solstead and Ostrand are made up. Their typefaces, Inter, Archivo, Fraunces and Nunito, are free under the SIL Open Font License.

Made by [Imdad](https://github.com/imdadishere). MIT licensed: use it, change it, build your brand's home with it.
