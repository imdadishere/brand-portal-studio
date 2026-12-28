# Handing it over

The person may not know what a host, a repository or a domain is. Explain the step they are at, not the whole system.

## What they get

```
their-portal/
  brand.json    the facts, with where each came from
  ai.md         the rules in words, for AI assistants
  NOTES.md      what was found, missing and decided
  site/         the portal. Only this folder goes online
  review/       your pictures. Can be deleted
```

Open it: double-click `site/index.html`. It works without internet and without installing anything.

## Before it goes online

Go through this with them. Each line needs a yes or a note.
- [ ] Logos are the current ones, and the owner has seen every value that was unclear
- [ ] Fonts: the license allows a public website. Downloads only when it allows that too
- [ ] Photos: the people in them and the photographer agreed
- [ ] Nothing internal is in `site/`, in pictures or in `DESIGN.md`
- [ ] Contact, version and date at the bottom are right
- [ ] Search engines: hidden until they say otherwise (`noindex` in `index.html`)

## Going online

It is a plain static site: no build step, no packages, no database. **Never publish, create an account or push to a public place without a clear yes**
that names where it goes. Ask how their company already hosts its website first, because that is usually the best place.

| Way | Good for | Tell them |
|---|---|---|
| **Their developer adds the folder to the company site** | An official portal | "Put the contents of `site/` at `/brand/`." All paths are relative. The address must end with a slash |
| **A static host** (Vercel, Netlify, Cloudflare Pages) | A link today | The project folder is `site`, framework "Other", no build command. Free plans often exclude company use, check the terms |
| **GitHub Pages** | Open projects | On free plans the repository is public, and so are its files |
| **One file** | A quick look, a mail | `bundle.mjs` makes it. Good for showing, not for living with |

**A subdomain** (`brand.company.com`) or a folder (`company.com/brand`) are both fine. Then add it where people look for it: in the footer, and if they
like, in a right-click menu on the logo, because people who right-click a logo want to save it.

**A repository others work on:** in most services people who may read it can often also change it. Check the rights before inviting someone, or send a ZIP.

## Keeping it alive

- **A value changes:** change `brand.json`, run `build.mjs`, upload `site/` again. Or tell Claude: "Our green is now #0E4A3A, update the portal."
- **A new file:** put it into `site/downloads/`, link it, add it to `brand.json` if it is a logo or an icon.
- **A newer version of this skill:** `new.mjs --update <folder>` renews the shared parts and leaves the brand's own files alone.
- Change `updated` every time. An old date is honest, a wrong date is not.
- One person or role decides what goes in. Without one, the portal is wrong within a year.

## The last message

Short, in this order:
1. That it is done, and where it is: the path or the link.
2. A picture of it, or two.
3. What to look at first: three things.
4. What is still open, and who has to answer.
5. What you did not test.
6. The next step, as one question.

Repeat all paths and links here, even if they came up before.

If someone wants to understand how their portal gets online and stays online, write them one page in plain words and put it next to the project:
what lives on their computer, what lives on the server, what happens when something changes, and how to go back to yesterday's version.
