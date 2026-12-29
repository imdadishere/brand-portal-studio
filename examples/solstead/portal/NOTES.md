# Notes

The demo of Brand Portal Studio. Nothing was given, everything is made up for it.

## Decided
- Solstead is a made-up brand that lends its portal to anyone. The opening starts as the empty outline of a logo and takes whatever somebody picks.
- The tool only this one has is `site/js/tools/yours.js`: name, logo, color, headlines, corners, page. It works inside the page and sends nothing anywhere.
- One color is picked, four are worked out around it: a dark for text, a pale for panels, a spark, and white. Buttons use the main color only where it can be read.
- The logo is a stand-in: a sun cut at the horizon, the two halves moved apart, next to a name in tight Inter Display. Typing another name keeps the symbol. The letters are real outlines (`site/js/letters.js`), so the saved file is a proper SVG.
- Fonts are free (SIL Open Font License), cut to the letters this demo needs. Details in `site/fonts/OFL.txt`.

## When you change it
`docs/index.html` in this repository is this portal in one file. Make it new after a change:
`node skills/brand-portal-studio/scripts/bundle.mjs examples/solstead/portal docs/index.html`
