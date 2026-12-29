# Finding this brand's look

Contents: Where the brand may be loud · Read the brand · Three decisions · Alive · The opening · The overview · What never to repeat · Sizes · Details that make it feel made

The kit gives you a page that works and looks like nobody. Your job is the third layer. Do it in `css/custom.css`, in the pictures you
draw into `index.html`, and in one tool of your own.

## Where the brand may be loud

| Loud, on purpose | Calm, always |
|---|---|
| The opening: one full screen, the brand at its largest | The menu: on the left, the color of the page |
| The overview: every tile another color, shape or picture | The page: white, black, or a very light or very dark tint |
| The stages of tools, the palette, real work | Chapters, texts, panels, buttons, the foot |

A color looks strong because of the quiet around it. In an early version of this skill a yellow brand got a yellow menu, a yellow opening, yellow cards
and a yellow logo stage. Every single choice came from the guideline, and together they ruined the palette. Two rules prevent it:
- **One loud thing per screen.** Next to a stage in full color everything else is neutral. Cards for text are never filled with the main color.
- **The first thing on a stage is calm.** The logo picker starts on white or on a light ground, so list that ground first in `brand.json`.

`look.mjs` measures it: it reports a chapter where one color fills half the screen, and a color that is loud on most screens.

## Read the brand first

Look at all its material at once and write three sentences into `NOTES.md`:
1. **What it is built from.** Not "modern and friendly" but "bars, half circles and one yellow thing per picture".
2. **How it takes up space.** Loud and full, or quiet with air. Level or tilted. Sharp or round. Cropped or whole.
3. **What only this brand could say or show.** A ferry line has destinations. A radio station has show names. A kitchen has tables.

The third sentence is the most valuable one. It gives you the opening and the one tool nobody else has.
Can't write it? Then you haven't understood the brand yet. Ask what they make every week.

## Three decisions

Make each one from the material and be able to say why.

| Decision | Choices | Set in |
|---|---|---|
| **Ground** | White, black, or the lightest or darkest tint of the brand. Never a color | `theme.page` |
| **Corners and lines** | The brand's own: sharp, a little, very round. Lines thin, thick or none | `theme.radius`, `.tool` |
| **Volume** | How large headlines get, how much air is around things, whether pictures bleed | `custom.css` |

If all three end up at the kit's default, stop and look at the brand again.

## Alive

A PDF lies still. A portal may answer, and that is half of its charm. Keep it small and make it mean something:
- **One moment on arrival**, in the opening, made from the brand's own shape: pieces that find their order, a ferry that sails in, a mark that draws itself.
  Under two seconds, once.
- **Every tile answers the pointer** with one thing that belongs to its content. The photo shows the original, the swatches turn round, the letter gets bold.
- **Drawings explain by moving:** how the logo is built can be drawn line by line when somebody gets there.
- Everything else moves only as an answer to a click. No fading in while scrolling, nothing that loops next to text, nothing for people who turned animations off.
- A brand with its own films and motion rules can do more. Use what they have, never invent a motion style for them.

**Check colors early.** Main colors are often too close for small text (red on pink, white on yellow, light blue on white). Use such pairs
for large words, and a readable color of the same brand for everything small. `build.mjs` measures it.

## The opening

The first screen says in two seconds whose page this is. It holds: a line in the brand's own words, one sentence on who this is for,
a button to the logo, a button to the second most needed thing. The rest is the brand itself, large.

Ways to open, from quiet to loud. Pick by the brand, or find another:
- one sentence in the headline type, set as large as it goes
- the brand's main shape or product, cropped large
- a real picture the brand owns, edge to edge
- the pattern or an illustration as a landscape behind the words
- the tool people need most, right there

A line that already exists ("Small station, big evenings") beats one you write. Writing one: say what is true about them, skip the
words brand, identity, guidelines, home and welcome.

## The overview

For size M and L. The whole brand on one screen, one tile per chapter, in a grid with gaps (`.bento`). It is a picture of the brand and a
menu at the same time.

- **Every tile shows something else.** The logo tile shows the logo, the voice tile says a sentence, the numbers tile counts something. If the
  same photo, shape or color sits in three tiles, it reads as decoration.
- **Different sizes, on purpose.** What the brand is known for gets the largest tile.
- **The name is small**, in the corner, on hover, always visible on phones. The picture does the talking.
- **Hover does one small thing** that belongs to the content: the ferry moves on, the swatch opens. Not a zoom on everything.
- **Nothing is cut by accident.** Words and logos keep their distance from the edge.
- It fits on one screen on a laptop and on a 2K monitor.

Sizes inside a tile: `cqw` and `cqh` measure the tile, but only on something inside it. Put them on `.tile__in` or a child, never on the tile. In your own parts, `cqh` is zero
as long as the part around it has no height of its own, and then a picture disappears without a message.

## What never to repeat

These are the habits that make a page look made by a machine. They are fine when the brand itself works that way, and then you keep them: a brand that sets the important word of every
headline in italics gets exactly that (`roles.emphasis`).

- cream paper, a high-contrast serif and terracotta. Near-black with one neon color. Purple gradients
- everything in the same rounded card with the same soft shadow
- small capital labels above every heading, "01 / 02 / 03" where nothing is a sequence, a monospaced font for "technical" labels
- one word of the headline in italics or in another color
- floating shapes, 3D blobs, glass, noise, for no reason
- generic charts and curves: an easing curve on a grid explains nothing. Show the brand's own thing moving
- drawings that explain the interface, arrows, connecting lines
- three adjectives in a row, "elevate", "seamless", "crafted with care"
- every section sliding up and fading in

Test: put your page next to one for a different brand in the same trade. If you could swap the logos, start the third layer again.

## Sizes

`portal.css` handles 320 px to beyond 2560 px. Stay inside its system and new parts will scale too:

| For | Use | Why |
|---|---|---|
| Text, controls, small gaps | `rem` | 16 px up to a 1920 screen, then slowly up to 19 px. Respects the visitor's own text size |
| Headlines, large gaps, pictures | `clamp(small, calc(var(--cw) * n), calc(n * var(--u)))` | `--cw` is 1 % of the page next to the menu. `--u` is 1 px that grows to 1.42 px on big monitors |
| Side margin | `var(--m)` | Tools, tables and text sit on it |
| Edge to edge | `.bleed`, or no margin | Pictures and plain color only |
| Height | `svh`, minus `var(--bar)` and `var(--dock)` | So nothing hides behind the menu |

Font sizes in the page and in the tools may differ: the type tester always shows the true number next to a sample that is scaled to fit.

## Details that make it feel made

- Put line breaks where a person would pause. `text-wrap: balance` for headlines, `pretty` for text. No single word on the last line of a
  short text.
- Every picture has width and height, so nothing jumps.
- Fonts get a stand-in of the same width (the build writes it), so headlines don't break differently for a moment.
- Buttons say what happens: "Save SVG", "Copy as CSS", "Make a sign". After pressing, the same button says "Copied".
- A download shows what is inside, on the background it is made for.
- Does the brand have its own icons? Then the menu uses them (`js/icons.js`).
- A line of dry humor in the brand's own voice is welcome where nothing is at stake. "Tilt it. It is not sinking." Never in a tool, a legal
  note or an error.
