# Which chapters, and what goes into them

Contents: Choosing · The order · The parts of a chapter · Catalog · For AI · Writing the texts

## Choosing

A chapter earns its place when the brand has real material for it **and** somebody can decide something with it.
Say the question it answers. If you can't, leave it out and tell the owner why.

Leave out without regret: values nobody uses, history, a second tool that shows the same as the first, tables only a machine needs (they are
in the tokens), a "tone of voice" made of four adjectives.

## The order

Most needed first, not in the order of the PDF.
- **Mostly freelancers, partners, press:** Logo, Color, Type, then the rest. Strategy last, or not at all.
- **Mostly the own team, new people:** Why we are here, Voice, then Logo and the rest.
- **One thing they make all the time** (signs, posters, cards): that goes first or second, with its tool.
- Downloads always last. Everything in it is also offered where it is explained.

Name chapters with the words people use: "Color", "The ticket", "Show cards". Not "Visual expression".

## The parts of a chapter

1. **Head:** the name, large, and one or two sentences. The answer, not an introduction.
2. **The tool**, right under it, so both fit on one screen.
3. **Blocks:** one rule each. A short title, one to three sentences, and next to them the thing itself.
4. **What to avoid:** three to six mistakes that really happen, drawn, with a word under each. Color alone never says right or wrong.
5. **Real work**, if there is any.

In `index.html`: `<section class="chapter" id="logo" data-name="Logo">`, a `.chapter__head`, the tool as `<div data-tool="logo" id="logo-picker" data-name="Get the logo">`,
then `.block` elements with an `id`. Everything with an `id` and a `data-name` (or an `h3` in a block) appears in the menu and in Find by itself.
Ready pieces: `.pairs` (right and wrong), `.answers` (short answer, long one on demand), `.files`, `.bleed`, `.actions`.

## Catalog

| Chapter | It answers | Goes in when | Tool | Often done wrong |
|---|---|---|---|---|
| **Logo** | Which file, on which background, how much space | Always | `logo` | A wall of versions with no advice. Rules nobody gave |
| **Color** | Which color leads, what goes on what | Always | `palette`, `contrast` | Forty swatches of the same size. Names nobody can read on dark |
| **Type** | Which font, how large, how tight | There is a typeface | `type` | A specimen poster instead of help. Sliders that allow anything |
| **Layout** | Where things sit in a format | There are grid rules or fixed formats | `layout` | Grid theory without a real layout |
| **Icons** | Which icon, which size | There is a set | `icons` | A picture of all icons that nobody can copy |
| **Illustration** | What our pictures are made of | There is a style with rules | `gallery`, `parts` | Showing pictures without saying what makes them ours |
| **Photography** | Would this photo fit | There are real photos and permission | `gallery` | Adjectives. Better: three that fit, three that don't, and why. Clear rules but no photo you may show: keep the rules, as two short lists |
| **Pattern, graphic device** | How to use it, how to cut it | It exists | `pattern`, or one of your own if it follows a rule | Letting people stretch or recolor it freely |
| **Motion** | How things move here | There are rules or clips | `motion`, clips that play when seen | Curves on a grid. Inventing motion for a brand that has none |
| **Sound** | Which sound, where | There are files | audio with a clear play button | Sound that starts by itself |
| **Voice** | How would we say this | There are examples, or enough real texts to learn from | `rewrite` | Four adjectives. Better: five sentences, before and after |
| **Words, names** | How to write our name, what we never say | There are rules | a simple two-column list | Long grammar rules |
| **Strategy** | Why we exist, who we talk to, what we promise | Readers need the why to do their work | `.answers`, a strong sentence edge to edge | The whole deck. Take the sentences people can act on |
| **Numbers, charts** | How we show data | There are rules, or the brand publishes numbers | one of your own | Copying a chart library |
| **Signs, packaging, uniforms, cards** | How it looks in the real world | It is a main thing they make | `parts`, or a maker of your own | Mockups that look like stock |
| **Product screens** | How the product looks like us | There is a design system | link to it, show the basics | A second design system that gets old |
| **With partners** | How two logos stand together | It happens often | a small picker or two drawn examples | Letting a partner's logo look like an endorsement |
| **In use** | How it all comes together | At least three real pieces | `gallery`, `parts` | Fake mockups |
| **Accessibility** | Can everyone read this | Better inside Color, Type and Motion than alone | `contrast` | A chapter with rules the page itself breaks |
| **Templates** | Where do I start | There are files | links, `.files` | Old templates |
| **For press** | Logo, facts, pictures, contact | Press is an audience | `.files` | Making them register |
| **Downloads** | Give me everything | Always | `.files` | File names only. Show what is inside |

**Strategy in an unusual form** works well here: one belief edge to edge, three rules as large cards, four audiences as questions that open.
Nobody reads a positioning statement in a paragraph, and everybody reads one sentence.

## For AI

`ai.md` becomes `DESIGN.md`. An assistant reads it without seeing the page, so write rules it can follow blind.
- Exact and testable: "Text on yellow is night or green, never white." Not: "Use color with care."
- Say what must never happen separately from what may flex.
- Word lists work: we say, we never say.
- One example of a finished thing in words: what sits where on a poster.
- Leave out what is only true for the page, and everything internal. This file is public.

## Writing the texts

- Plain words, short sentences, the brand's own voice if it has one. When it has none, stay neutral and friendly.
- Speak to one person who is busy: "Pick the background, take the file that belongs on it."
- Say the rule and the reason in the same breath: "Times have numbers of equal width, so the columns stay straight."
- Buttons and titles are not clever. A line under them may be.
- Use their sentences where they have good ones, and don't touch agreed wording such as a positioning line.
- Read it aloud. Whatever sounds like a brochure goes.
