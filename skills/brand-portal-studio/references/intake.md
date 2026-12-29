# Reading what they have, and asking for the rest

Contents: Reading each kind of source · When sources disagree · When the guideline itself is weak · What is missing · The questions · What must not go online · Licenses

Nobody has perfect material. Most people have an old PDF, a newer website and three logo files with "final" in the name. That is
normal. Say thank you, sort it, and tell them what you make of it.

## Reading each kind of source

**PDF guideline**
- Read the text for values: `scripts/pdf.mjs guide.pdf --text 1-9`, with font, size and color of every line. HEX, CMYK, sizes and rules come from the text, never from a picture of the page.
- Then look at every page, because half of a guideline is in what it shows. If your PDF tool can't show pages, run `scripts/pdf.mjs`.
- Note the page of every value. It goes into `from`. Count the pages of the file, the first one is 1, because printed numbers often start later.
- The logo, the icons and the patterns are usually inside as real vectors. `pdf.mjs --shapes 5` shows where they sit, `--svg 5 --cut left,top,width,height --one #HEX`
  takes one out as a clean SVG. Compare it with the page, use it, and still ask for the original. Never take a font out of a PDF.
- `pdf.mjs --pictures` saves the photos, and pictures with a cut-out background as PNG. Being in the PDF doesn't mean they may go online: ask. Look at each one alone, because a PDF also keeps what was
  covered up, such as an old screenshot under a new design.
- The drawn shapes tell you the colors that are really used. Compare them with the printed values.
- Mock-ups carry names, phone numbers and mail addresses, mostly on business cards. Leave those pictures out.
- Read the last pages too. Contacts, internal notes and plans hide there.

**Figma**
- Needs a Figma connection (MCP). Not connected: say how to connect it, or ask for a PDF export and the logos as SVG. Both work.
- Order: variables and styles first (they are the values), then the guideline frames (the rules), then components (logos, icons).
- Read only. Never change their file. If you need a clean export, ask first and work on a copy.
- Old pages and explorations are not the brand. Ask which page counts when it isn't obvious.

**Website**
- The styles show which fonts and colors are really used. That is evidence, not a rule: websites drift.
- Good for voice: headlines, buttons and error messages say more than a page about "tone".
- Take only what belongs to them. No photos of people, no customer logos, unless they say so.

**A folder of loose files**
- List everything, then group it. Compare files by content, not by name: "final", "new" and "v2" mean nothing.
- Several logos: show them side by side and ask which one counts. The others get left out, not offered.
- PNG only: it works, but say that nobody can enlarge it, and ask for the SVG.
- `scripts/font.mjs info` tells you what a font is and what its license says.

**Strategy, decks, workshop notes**
- Find the sentences that already sound like the brand. Keep them word for word.
- Sort: what helps someone write or design today goes on the page. Market figures, targets and internal debate do not.

**Only a logo, or only a name**
- Make a size S portal with what is certain. Offer, don't invent: "I can suggest a small palette and a typeface. I'd mark them as a
  proposal until you say yes." A proposal nobody confirmed is not published.
- Colors come from the logo first. Suggest the rest around it: one dark for text, one light ground, at most one accent. Show them on the page, not as a list of codes.

**Nothing, they are only exploring**
- Offer the demo (its link is in `SKILL.md`), or build a small portal from three answers: a name, one color, one word for the feeling.
- Set the name in a typeface as a stand-in for the logo and write "Stand-in" next to it. You show them what a portal would do for them, you are not designing their identity.
- `todo` in `brand.json` lists what has to become real before anyone else sees it.

**A text copied from the demo**
- It begins with "Install the skill from" and lists a color, corners and a typeface. Those are first wishes, not a guideline. Ask for the real logo file, and whether a guideline exists.

## When sources disagree

Suggest one and say why, in one line. Usual order: what the owner says now, then the newest official guideline, then the design file,
then what the website does. For colors, the value in the logo file is a strong hint.
Typical cases: a yellow with two HEX values, a font that changed on the website, "24 icons" and a folder with 18, a rule that breaks
another rule. Put each into `NOTES.md` with the decision.
The other way round happens too: one name for two different colors. Give the second a plain working name ("Secondary Peach"), put the question into `todo`, and say that the name is yours.

**When a rule can't be read.** Guidelines often allow text that is too faint. Don't hide it and don't quietly change their color.
Say the number, use a readable pair of their own colors on the portal, keep the original pair for large words, and let them decide.

## When the guideline itself is weak

Many guidelines have parts that don't work: text nobody can read, two rules that exclude each other, twelve logo versions, a page of adjectives. You are not there
to repeat them, and not there to redesign the brand. Sort each one:

| It is | Do this |
|---|---|
| **A mistake** (a typo, a leftover "xxx", a value printed twice) | Correct it on the page, list it for the owner |
| **Unsafe** (faint text, a logo that disappears on its ground) | Show the color or logo as it is, but let the tools only offer what works. Give the number and the nearest pair of their own that is readable |
| **Unclear** (no space around the logo, no sizes) | Leave it out. Offer a proposal, marked as one, until they say yes |
| **Not useful** (values nobody acts on, history, twelve near-identical versions) | Leave it out and say why in one line |
| **Not to your taste** | Show it, well. Their yellow stays their yellow. A calm page around it does more for it than another color would |

Say all this in one short list before you build, the most important first. The owner decides, you recommend.

## What is missing

| Missing | Do this |
|---|---|
| Logo as SVG | Ask once. Meanwhile use the PNG |
| Logo rules (space, smallest size) | Leave them out and say so. Offer a proposal |
| Font files | Ask. Until then use the fallback and say the page will change a little |
| Color roles or amounts | Show the colors at equal size. Don't make up percentages |
| Which colors go together | The contrast tool answers with facts. Don't call pairs "ours" that nobody chose |
| Pattern, motion, imagery, icons, voice | No chapter. A brand is allowed not to have one |
| Examples of real work | Ask for three. Without them, no "In use" chapter |
| Someone to ask | "The brand team" is fine |

## The questions

Ask at most five, in one message, each with your recommendation. Choose the ones that change what you build. Don't ask what you can see.

**Nearly always worth asking**
1. **Who will open it most, and what for?** Own team, freelancers, partners, press. It decides the order, the tone and what is public.
   *Recommend from what you saw: "I think mostly freelancers who need the logo and the colors. Then logo first, strategy last."*
2. **What goes wrong most often today?** This is where the one tool only they have comes from. Wrong logo on a dark background,
   homemade event posters, five versions of the same slide.
3. **Which one counts?** For every real contradiction, with your suggestion.
4. **What has to stay inside?** Name what you saw: "Page 15 says internal. I left it out."
5. **Is there a brand site or a feeling you love?** One link says more than ten adjectives. Take the thinking from it, never the look.

**When it fits**
- Public, or only for people with the link? (Default: link only, hidden from search engines.)
- Where will it live, and who keeps it up to date?
- Which languages? (The words of the interface are in `brand.json` under `words`.)
- May visitors download the fonts, or only see them? See Licenses.
- Did the people in the photos agree to be on this page?

**How to ask.** No jargon: "Where will it live?" and not "What is your deployment target?". Give two choices and say which one you would
take. If they don't answer one, take your recommendation, write it into `NOTES.md` and go on.

## What must not go online

Go through the material once only for this. Leave out, and tell them that you did:
- anything marked internal, confidential or draft, and anything about products, places or deals that aren't announced
- names, phone numbers and mail addresses of people, unless they are meant as the contact
- customer names and logos nobody cleared, prices, targets, results
- comments and notes in design files, file names with people's names, paths from somebody's computer

`brand.json`, `ai.md` and `NOTES.md` stay outside `site/` for this reason. Only `site/` goes online. `ai.md` ends up in the public
`DESIGN.md`, so write it for strangers.

## Licenses

- **Showing a font on a page** and **letting people download it** are two different permissions. Many licenses allow neither without paying.
  Look at the license text or the font file (`font.mjs info`), and write the result into `license`.
- Open Font License: you may use, convert and pass it on. Name it, and link to its source.
- Not known, and the portal stays on this computer: use the brand's fonts, write "not known" into `license` and tell them. The build reminds you every time. Before it goes online or to
  anyone else, somebody has to find out. No permission in the end: show the type as outlined words, use the fallback for text, and tell them what to buy or ask.
- Photos, music, icons and customer logos: only with permission. Icon sets need their license named somewhere.
- You are not a lawyer. Say what the text says, not what it means in court.
