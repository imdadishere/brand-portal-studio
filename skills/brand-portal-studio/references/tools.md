# Tools

Contents: The ready ones · The one only this brand has · Writing a tool · Rules for tools

A tool is an element with `data-tool="name"` and its script in `js/tools/`. It gets its data from `brand.json`. Give it an `id` and a `data-name`
and it appears in the menu and in Find. `data-find="words people type"` helps Find.

## The ready ones

| Tool | Reads | Use |
|---|---|---|
| `logo` | `logos` | `<div data-tool="logo">`. Version, allowed backgrounds, clear space, SVG, PNG |
| `palette` | `colors` | `<div class="wide" data-tool="palette" data-group="Core">`. `data-look="list"` for long rows of shades. Press to copy as HEX, RGB, HSL, CMYK, Pantone, CSS |
| `contrast` | `colors`, `pairs` | `data-start="color-id"`, `data-say="A sentence of theirs"` |
| `type` | `type.styles` | `data-say="A line of theirs"`, `data-start="style-id"`. Sliders appear where a style has a `range` |
| `layout` | `layout.formats` | `data-say="A headline"`. Grid, logo place (corners, middle), and what an app covers |
| `icons` | `icons` | Search, sizes, allowed colors, copy and save |
| `pattern` | `patterns` | Color pairs, size, format, SVG, PNG |
| `motion` | `motion.moves` | Plays their curves and times on their logo |
| `rewrite` | the HTML inside | `<div data-tool="rewrite"><ul><li data-where="Poster"><s>Before</s> <b>After</b> <small>Why</small></li></ul></div>` |
| `parts` | the HTML inside | A picture or inline SVG and a list: `<li data-box="0 0 100 20" data-note="...">Logo</li>`. The box is left, top, width, height in percent. For tickets, mails, packaging, signs, letterheads |
| `gallery` | the HTML inside | `<ul data-tool="gallery"><li data-group="On board"><img ...><p>...</p></li></ul>`. Filter and large view |

Load only the scripts you use in `index.html`, and delete the other files from the portal.

## The one only this brand has

One tool that would be useless for anyone else. It is why people come back. Find it with these questions:
- What do they make every week?
- What do people outside the design team build themselves, badly?
- Which rule gets broken most?

| They are | It could be |
|---|---|
| Transport, city, venue | A sign: line, destination, arrow, icons |
| Radio, podcast, magazine | A card for a show or a story |
| Charity, foundation | A number shown as something people can picture |
| Restaurant, shop, market | A price tag, a menu card, an opening hours sign |
| School, university, clinic | A door sign, a timetable, a visitor badge |
| Sports club | A match card with two crests and a score |
| Software | A cover for release notes, a frame for screenshots, a share image |
| Event | A speaker card, a badge |
| Maker of goods | A label with the right order of facts |
| Agency, studio | A cover for a case or an offer |
| Anyone with a photo style | Drop in your own photo, get it back in our colors, in our frame, in the size of a post or a story. The photo never leaves the computer |
| Anyone | A mail signature, a cover image for LinkedIn |

A moving or generated brand (a pattern that turns, a logo that reacts) deserves a tool that plays with exactly that rule and saves the result.
Keep it small: three to five controls. Everything else is decided by the guideline.

## Writing a tool

A complete one. It lives in the portal's own `js/tools/`, not in the kit.

```js
/* This radio station only: a show card. Follows the notes: square, logo top left, the name large at the bottom left, two color pairs. */
Portal.tool('card', function (el, U) {
  var P = Portal, S = 1080, s = { name: 'Late kitchen', look: 'red' };                       // s: everything people can change
  U.frame(el, '<canvas width="1080" height="1080" role="img"></canvas>',                     // the stage
    U.text('name', 'Show') + U.row('Look', U.seg('look', [['red', 'Pink on red'], ['pink', 'Red on pink']])),   // the panel
    U.btn('png', 'Save the card'));                                                          // the end of the panel
  var c = P.$('canvas', el), x = c.getContext('2d');
  function draw(s, out, key) {                                                               // runs after every change
    x.fillStyle = P.color(s.look).hex; x.fillRect(0, 0, S, S);
    /* ... */
    c.setAttribute('aria-label', 'Show card: ' + s.name);
  }
  var go = P.run(el, s, draw, { png: function () { P.saveCanvas(c, 'show-card.png'); } });
  document.fonts.load('700 100px "Zilla Slab"').then(function () { go(); });                 // draw again when the font is there
});
```

**Controls**, each writes into `s` and calls `draw`:
`U.seg(key, [[value, label]])`, `U.swatches(key, [{ id, name, hex }])`, `U.choices(key, [{ id, name, hex, note }])`, `U.slider(key, name, min, max, step)`,
`U.toggle(key, name)`, `U.text(key, name, long)`. `U.row(name, html, outKey)` puts a title above, and `out(outKey, text)` in `draw` writes the value next to it.
`U.btn(action, label, quiet)` calls the action with the same name.

**Helpers:** `P.color(id)`, `P.colors`, `P.ratio(a, b)`, `P.inkOn(hex)` (a readable brand color for text), `P.brand` (all facts), `P.save(name, svg)`,
`P.png(svg, width).then(...)`, `P.saveCanvas(canvas, name)`, `P.picture(svg, ink).then(...)` (an SVG to draw on a canvas), `P.copyFrom(button, text)`, `P.say(button, text)`,
`P.box(svg)`, `P.sized(svg, w, h)`, `P.icon(name)`, `P.esc(text)`, `P.again(['logo', 'palette'])` (starts those tools again after a script changed
`P.brand` and the CSS values, for a second theme or a sub-brand. Without names, all of them).
Own listeners on `el` get `{ signal: el._off.signal }`, so they end when a tool starts again.

**SVG or canvas?**
- Only shapes: SVG. It stays sharp, and people can save both SVG and PNG.
- With photos in it: canvas. Example photos have to be inside a script as `data:` text, because a page opened with a double click may not read pixels of its own files.
- With words in it: canvas. Words in a saved SVG fall back to another font on every computer that doesn't have yours, and an SVG turned into a PNG loses the font too.

## Rules for tools

- Every choice leads to a correct result. If two choices don't go together, the second one is not offered.
- It starts finished: a good example is on the stage before anyone touches it, with their real words.
- Limit text to what fits (14 letters on a sign), and let the type get smaller before it breaks.
- The whole tool fits on a small laptop: about 620 px, so the panel holds four or five rows. More than that gets shorter rows or a list that scrolls (`<div class="long">`), or fewer choices.
- Few controls. Whatever the guideline decides is not a control. No "shuffle" unless the brand is playful by rule.
- Say what the buttons give: "Save PNG", not "Export". A word people may not know gets explained once next to the tool: "Copy as CSS gives a developer the exact numbers."
- Everything works with a finger and with the keyboard. Buttons are real buttons, sliders are real sliders.
- Never swap the file of an `<img>` to change a logo: some phones keep showing the old one. Draw the SVG in the page, like the `logo` tool does.
- Dragging is extra. There is always another way to set the same value.
