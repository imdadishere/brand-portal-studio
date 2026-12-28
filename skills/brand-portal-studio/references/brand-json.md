# brand.json

The only place where values live. `scripts/build.mjs` reads it and writes everything else. All file paths start inside `site/`.
Every field with a rule in it can have a `from` ("guide, page 7"). It stays in this file and never goes online, like `license`, `sources`, `todo`
and everything that starts with `_`.

```json
{
  "name": "Ostrand",
  "id": "ostrand",
  "description": "Five ferry lines between the mainland and nine islands.",
  "version": "2.1",
  "updated": "2026-12-29",
  "contact": "The brand team",
  "url": "https://example.com/brand/",
  "sources": [{ "id": "guide", "title": "Brand guideline 2.1, PDF, March 2026" }],

  "colors": [
    { "name": "Core", "colors": [
      { "name": "Ferry green", "id": "green", "hex": "#0E4A3A", "cmyk": "86 45 75 46", "pantone": "", "role": "Signs, the hull", "share": 45, "from": "guide, page 6" }
    ] }
  ],
  "pairs": [{ "text": "white", "on": "green", "from": "guide, page 6" }],

  "theme": { "page": "white", "ink": "night", "accent": "green", "onAccent": "white", "radius": { "control": 6, "card": 6 } },

  "type": {
    "strong": 600,
    "families": [{ "id": "archivo", "name": "Archivo", "files": [{ "src": "fonts/archivo.woff2" }], "fallback": "Arial, sans-serif", "license": "Open Font License 1.1" }],
    "roles": { "headline": "headline", "title": "title", "text": "text" },
    "styles": [
      { "name": "Headline", "id": "headline", "family": "archivo", "size": 64, "weight": 700, "weightName": "Bold", "stretch": "125%", "line": 1.05, "tracking": -0.02,
        "use": "One per page.", "range": { "size": [32, 96], "line": [1, 1.1], "tracking": [-0.03, -0.01] } }
    ]
  },

  "logos": [
    { "name": "Logo", "id": "logo", "clear": 0.37, "min": "6 mm high in print", "note": "", "files": [
      { "name": "Green", "id": "green", "src": "downloads/logos/ostrand-green.svg", "grounds": ["white", "foam"], "also": ["downloads/logos/ostrand-green.pdf"] }
    ] }
  ],

  "icons": { "sizes": [20, 24, 32], "colors": ["night", "green"], "list": [{ "name": "Ferry", "group": "Getting there", "words": "boat ship", "src": "downloads/icons/ferry.svg" }] },
  "patterns": [{ "name": "Tablecloth", "src": "img/tablecloth.svg", "scale": [2, 7, 4], "pairs": [{ "name": "Blue on white", "a": "blue", "b": "white" }] }],
  "layout": { "grounds": ["white", "green"], "formats": [{ "name": "Story", "w": 1080, "h": 1920, "margin": 60, "gap": 20, "cols": 6, "rows": 0, "safe": { "top": 250, "bottom": 340 }, "logo": "bottom-start" }] },
  "motion": { "moves": [{ "id": "arrive", "name": "Arrive", "ease": "cubic-bezier(.2,.8,.5,1)", "ms": 320, "from": "translate(-80%, 0)", "to": "none", "fade": true, "use": "Things that come in" }] },

  "words": { "find": "Find", "findHint": "A color, a rule, a file", "copied": "Copied" },
  "todo": ["six icons are missing"]
}
```

Leave out whole parts the brand doesn't have. Only `name`, `colors` and `theme` are required.

| Field | Good to know |
|---|---|
| `colors[].share` | How much of a layout this color fills. Only when the guideline gives it. If you set it from a sentence such as "yellow leads", write that into `NOTES.md` and don't print the number |
| `cmyk`, `pantone` | Copy them. Never calculate them from HEX, the result looks different in print |
| `pairs` | Text and background the brand really uses, best first. The build measures each one |
| `theme` | The look of the portal itself. `page` is a calm ground: white, black, or a very light or very dark tint. The build refuses a color there. Color ids or HEX. `surface`, `quiet`, `line` and `focus` are worked out so that text stays readable, set them only to override. `accent` with `onAccent` is the button, so this pair needs 4.5 |
| `line`, `tracking` | A factor (1.05) and em (-0.02), not percent |
| `range` | Where the sliders of the type tester end. No range, no slider |
| `stretch`, `case` | Width of a variable font, `uppercase` when the brand sets headlines in capitals |
| `roles` | Which style the portal uses for its own headlines, titles and text |
| `logos[].clear` | Empty space around the logo, as a share of the logo's height |
| `files[].grounds` | Colors this file may sit on. The picker offers nothing else and starts with the first one, so put a calm ground first |
| `files[].also` | Other formats of the same file for the ZIP (PDF, EPS, PNG) |
| SVG files | Need a `viewBox`, outlined text and no scripts. Icons should draw with `currentColor` |
| Pattern files | One tile. Write its colors as `var(--a)`, `var(--b)`. `"repeat": false` for one large drawing that gets cropped |
| `words` | The words of the interface, for portals in another language or another English: `"Color": "Colour"`, `"Save SVG": "SVG speichern"`. For the tools the English text is the key, the keys of the menu and Find are at the top of `js/portal.js`. Set `lang` (and `dir="rtl"`) in `index.html` too |

## What the build writes

| File | For |
|---|---|
| `css/brand.css` | The page |
| `js/brand.js` | The tools |
| `downloads/brand.css` | Developers: colors and text styles |
| `downloads/tokens.tokens.json` | Design tools and code, in the [Design Tokens format 2025.10](https://www.designtokens.org/tr/2025.10/format/) |
| `downloads/colors.ase` | Illustrator, InDesign, Photoshop: load it as swatches |
| `downloads/DESIGN.md` | AI assistants. It follows Google's [DESIGN.md](https://github.com/google-labs-code/design.md) form, which is still marked alpha. Words from `ai.md`, numbers from here |
| `downloads/<id>-brand-kit.zip` | People who want everything at once |
| `llms.txt` | A short index for AI tools that look for it. Costs nothing, few of them do so far |

`ai.md` uses only these headings, in this order: Overview, Colors, Typography, Layout, Elevation & Depth, Shapes, Motion & Micro-interaction,
Voice & Content Strategy, Components, Do's and Don'ts.
