# What stays true for every brand

Colors, typefaces and tastes change. These did not change between any of the portals this skill was made from, or in the public ones
we studied. Each has a reason and a way to check it.

## People

**1. They come with a job, not to read.**
Someone needs the logo for a slide, a color for a button, an answer to "may I put this on that". People ignore a table of contents
while they look around and use it when they need one specific thing ([NN/g](https://www.nngroup.com/articles/in-page-links-content-navigation/)).
So: the first screen has a direct way to the logo, Find is always there, every rule has its own link.
*Check: name the five jobs people come with. Each is done in under three clicks.*

**2. Read a rule, use a tool, take a file.**
Every chapter goes in the same order: what it is, a tool to use it, the rules, what to avoid, real work. People learn the order once.
A web page beats a PDF for this: readers get lost in PDFs even when these have clickable contents
([NN/g](https://www.nngroup.com/articles/pdf-unfit-for-human-consumption/)).

**3. A chapter has to help somebody decide something.**
"What does a person do differently after reading this?" No answer, no chapter. In the first portal behind this skill, two sections
that looked fine and said nothing useful were removed after four rounds. Remove them in round one.

**4. The first words carry it.**
People scan the first lines and the first words of lines ([NN/g](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/)).
Put the answer first and the reason after it. Two sentences under a heading are normal, four are too many.

## Truth

**5. Everything comes from somewhere.**
Every value in `brand.json` has a `from`. When two sources disagree, ask, and write the decision into `NOTES.md`.
Never average, never guess, never "improve" a value.

**6. Show what is real.**
Real work, real words, real screens. If something had to be made for the page, say so or make it obviously a drawing.
A gap is told to the owner. It is never papered over, and the visitor never reads "coming soon".

**7. Don't invent a style the brand doesn't have.**
No motion rules? Then only feedback moves: a button that answers, a name that appears. No illustration style? No decorative drawings.
The portal is where invented things become rules by accident.

## Tools

**8. A tool ends where the guideline ends.**
Sliders stop at the allowed values. Backgrounds the logo may not sit on are not offered. The result is always correct, so nobody has
to know the rule to follow it.

**9. The preview is the file.**
What people see on the stage is what they save. Same drawing, same colors, full size.

**10. A tool and its title fit on one screen.**
What you choose sits next to what you make. If people scroll between the two, the tool is too tall.
*Check: `look.mjs` reports tools taller than the screen.*

## The page

**11. Quiet frame, loud brand.**
The menu is on the left, the page is white, black or almost, and both stay that way for every brand. People come back to a guideline, they don't get sold
to by it. Brand color belongs to the opening, the overview, the stages of tools and real work. The menu, the labels and the buttons step back. Labels are small and say what a thing is. No decoration explains the interface.

**12. Things you use sit on the margin. Only pictures and plain color run to the edge.**
Otherwise panels stick to the border on wide screens, and the page looks broken on exactly the monitors designers own.

**13. It fits the screen it is on.**
From 320 px to 2560 px and more. Sizes grow with a big monitor instead of leaving empty margins. Pages have to work at 320 px without
sideways scrolling ([WCAG 1.4.10](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html)).

**14. Everyone can use it.**
| What | Limit | Often missed |
|---|---|---|
| Text on its background | 4.5 to 1 | Never round up: 4.49 fails |
| Large text, from 24 px or 19 px bold | 3 to 1 | Brand colors get no exception. Only words inside a logo do ([WCAG 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)) |
| Things to press | 24 by 24 px, better 44 on phones | Links inside a sentence are exempt ([WCAG 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)) |
| Movement | Off when the visitor turned animations off | Clips need a play button then |
| Keyboard | Everything, with a visible focus | The menu, Find and every tool |

**15. Fast, and nothing from elsewhere.**
Fonts, scripts and pictures live in the folder. No other server hears about the visitor, nothing breaks when a service closes, and it
opens from a USB stick. Aim for the page to stand within 2.5 seconds and not to jump while it loads
([web.dev](https://web.dev/articles/vitals): 2.5 s, 200 ms, 0.1).

**16. Plain files.**
HTML, CSS and a little JavaScript. Any developer can host it in ten minutes, and it still opens in ten years.

## After it is built

**17. Somebody owns it, and it says when it changed.**
Almost none of the public portals we read name a person or an update date. That is how a portal slowly becomes wrong.
Name a role to ask, a version and a date, at the bottom of the page.

**18. Machines read it too.**
Assistants now write and design for brands. They need short, clear rules with exact values, and what must never happen, separate from
what may flex ([Frontify](https://www.frontify.com/en/guide/brand-guidelines-for-ai)). That is `DESIGN.md`, made from the same facts as the page.
It adds to the page and never replaces it.

**19. One place for values.**
The page, the downloads and the AI file come from the same `brand.json`. A color that has to be changed in two places will be wrong in one.
