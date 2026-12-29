# Checking it like a stranger

You built it, so you will rate it too high. Go through this list with fresh eyes, and look at the pictures, not at the code.

## 1. Let the scripts find what is broken

```
node scripts/build.mjs <folder>
node scripts/check.mjs <folder>
node scripts/look.mjs <folder>
```
"Fix" in `check.mjs` has to be empty. `look.mjs` should find nothing. If you leave a finding, you can say why in one sentence.
While you work, use `--sizes 390x844,1440x900` and `--only chapter-id`, it takes seconds.

## 2. Look at every sheet in `review/`

The scripts miss big things, because they only measure. In a real test the picture of an opening was gone and the script said "0 problems". So open the pictures every time.
Phone (390), laptop (1440), big monitor (2560). For each size:
- **First screen:** whose page is it? Would you know with the logo covered?
- **Overview:** one screen, nothing cut, no picture twice, names readable on phones.
- **Each chapter:** the name and the tool together on one screen. No panel stuck to the edge, no empty half of a screen.
- **Orphans:** one card alone in the last row, one word alone on the last line.
- **Big monitor:** things grew. No small island in the middle, no text lines wider than about 80 letters.
- **Phone:** nothing important is cropped away, headlines don't break inside words, words in pictures are still readable.

## 3. Use it

Press everything once: every option of every tool, save an SVG and a PNG and open both, copy a color, a text style. Open Find, type a color name,
"red", "zip", nonsense. Open a link to one rule in a new window: it has to land there. Go through it with the Tab key only. Turn animations off.
Open `site/index.html` with a double click, not only through the server.

## 4. Ask the five hard questions

1. Is there anything on this page the brand never said? Go through every sentence and number. And does the page itself follow what the brand says about writing, such as Title Case?
2. What would the owner be embarrassed about if a customer saw it? (Internal notes, people, plans, a proposal shown as a rule.)
3. Which chapter would nobody miss? Take it out.
4. Where does it look like every other page? See "What never to repeat" in `design.md`.
5. If the brand had to defend one thing on this page as "only us", what is it? If there is nothing, the work isn't done.

## 5. Tell them the truth

Name what you fixed and what is still open. Say what you did **not** test, such as a real iPhone, a real printer or an Adobe program. Don't send
scores. For a brand that matters a lot, offer a second look by a fresh session that only gets the brief, the pictures and this file.

## Mistakes that really happened

All of these were found by a person after the page looked finished.

| What they saw | What it was | What prevents it |
|---|---|---|
| "Everything has turned yellow, the palette looks like trash" | Menu, opening, cards and logo stage all in the main color. Each choice alone was correct | One loud thing per screen. `look.mjs` measures how much one color fills |
| "This is a landing page, not a guideline" | The menu on top, a huge slogan, the whole page in a brand color | The menu stays on the left, the page stays calm. `check.mjs` refuses the rest |
| An empty screen where the overview should be, and the check said "0 problems" | One typo in `grid-template-areas` made every tile 0 px wide | `look.mjs` now reports tiles without a size. Still look at the pictures |
| The headline broke into three lines and all panels stuck to the edge, on a 2K monitor | Sizes stopped growing at a fixed width | `--u`, `--m`, and always looking at 2560 |
| "The logo switch does nothing" on an iPhone | The page swapped the file of an image | Draw logos in the page |
| Links to a rule landed somewhere else | Tools and pictures above arrived late and pushed it down | `portal.js` holds the target in place |
| Names of colors nobody could read | White text on a mid-tone | `P.inkOn()`, measured, not guessed |
| "What is this section for?" | Two chapters with facts nobody could use | The question in `chapters.md` |
| "This looks AI made" | Easing curves, a turning 3D cube, icons for decoration | The brand's own things instead |
| "Too much, too loud" | A large name block on every tile, on hover | Small names, one small effect |
| The same photo in three tiles | It was the best photo | One idea per tile |
| The page took seconds, sometimes | It asked a slow connection first, although the browser had a copy | Keep everything local and small. Add offline copies only when somebody needs them, and test how they update |
| Sliders reached values the guideline forbids | The range was guessed | `range` in `brand.json`, or no slider |
| "What does Copy CSS do?" | A word only developers know | Explain it once, next to the tool |
| A mail template with somebody's name and photo | A real mail was used as it was | Read pictures for private things too |
| A download that was only a file name | Nobody could tell which logo it was | Show it on the background it is made for |
