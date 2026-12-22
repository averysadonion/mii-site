# mii-site

My personal portfolio, inspired by the Nintendo Wii Menu.
React + TypeScript + Vite, deployed as a static site.

- **Live site:** _TODO: add the production URL once deployed._
- **Design reference:** [`docs/WII_PORTFOLIO_MVP.md`](docs/WII_PORTFOLIO_MVP.md)
- **How the code fits together:** [`docs/architecture.md`](docs/architecture.md)

---

## Setup

Requires Node 20 or newer (developed on Node 23).

```bash
npm install
npm run dev          # http://localhost:5173
```

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Type-check, then build to `dist/` |
| `npm run preview` | Serve the production build locally on :4173 |
| `npm run lint` | oxlint — finds bugs and accessibility issues |
| `npm run lint:fix` | Same, applying auto-fixes |
| `npm run typecheck` | TypeScript only, no build output |
| `npm run format` | Rewrite every file with Prettier |
| `npm run format:check` | Check formatting without writing |

Run `npm run lint && npm run typecheck && npm run build` before pushing.

---

## Updating content

**All portfolio copy, URLs and media references live in [`src/data/`](src/data/).**
Components never contain portfolio text. To change what the site says, you should
only ever need to edit these six files:

| File | Holds |
| --- | --- |
| [`channels.ts`](src/data/channels.ts) | The 12 grid tiles |
| [`projects.ts`](src/data/projects.ts) | Featured projects + the Digital Onion case study |
| [`experience.ts`](src/data/experience.ts) | Work history |
| [`media.ts`](src/data/media.ts) | Photos for the Media channel |
| [`friends.ts`](src/data/friends.ts) | Colleagues in the Friends channel |
| [`identity.ts`](src/data/identity.ts) | Name, tagline, contact email |

Two things worth knowing:

- **Array order is display order.** `channels.ts` index 0 is the top-left tile and
  index 11 is bottom-right. Reordering the grid means reordering that array — no
  layout code changes.
- **`id` doubles as the URL segment.** A project with `id: 'x-tuner'` is served at
  `/projects/x-tuner`.

Both projects and experience use the same [`Card`](src/data/types.ts) type. The same
five slots mean different things by context:

| Slot | Project | Experience |
| --- | --- | --- |
| `title` | project name | company name |
| `subtitle` | technology stack | job title |
| `date` | `"08/2026"` | `"09/2025 - 04/2026"` |
| `links` | repo, demo, store | usually none |

### Adding a project

Append a `Card` to the `projects` array in `projects.ts`. That is the whole change —
it appears in the Projects index and gets its own detail route automatically.

### Adding a friend

1. In the [Mii Creator](https://mii.nxw.pw/app), open their Mii's custom render, pick
   a pose, then **Render → Export animated video (WebM)**. Accept the green background
   and leave the camera where it is.
2. Convert it. This removes the background and writes a small still plus the hover
   animation into `src/assets/friends/`:

   ```bash
   python3 scripts/convert-mii.py ~/Downloads/their_export.webm alex
   ```

   Needs `brew install libavif` and
   `pip install numpy opencv-python-headless pillow`.
3. Add them to [`friends.ts`](src/data/friends.ts), using that same id (`alex`).
4. Export a PNG headshot of their Mii too. The channel's thumbnail is a placeholder
   crowd until there are enough Miis for some variety; this replaces it with one made
   from everyone's headshots:

   ```bash
   python3 scripts/make-friends-tile.py ~/Downloads/*_render_headshot.png
   ```

Everyone spaces themselves out across the plaza, so there is no layout to adjust. Poses
that start and end standing still loop most cleanly.

---

## Missing content checklist

16 `TODO` markers remain. List them at any time with:

```bash
grep -rn "TODO" src/
```

Nothing on this list has been invented or guessed. Where a real value was unknown, the
field was left explicitly unresolved rather than filled with a plausible placeholder.

### Blocking launch

- [ ] **GitHub profile URL** — `channels.ts`. The tile renders as a disabled
      "Link coming soon" cell until this is set.
- [ ] **LinkedIn profile URL** — `channels.ts`. Same.
- [ ] **`public/resume.pdf`** — the Resume tile points here and currently 404s.
- [ ] **Contact email** — `identity.ts`.

### Content (Day 3)

- [ ] **Experience:** job titles and dates for Chromatic Data and Kevares Autonomous
      Services; 2–3 measurable accomplishment bullets per role.
- [ ] **Confirm the RBC card** — title, dates and the "800+ apps" figure were taken
      from `docs/card_template.png` and need verifying before a recruiter reads them.
- [ ] **Projects:** problem, contributions and outcomes for X Tuner, HoloChess and
      ResyDestroyer; dates for HoloChess and ResyDestroyer.
- [ ] **Digital Onion:** stack, dates, and measurable business outcomes.
- [ ] **About Me** and **Interests** copy.
- [ ] **Media / Photos** — this channel comes from the mockup rather than the spec,
      and what belongs in it has not been decided.
- [ ] **Friends** — the five in `friends.ts` linking to example.com are stand-ins.
- [ ] **Project media** — logos for X Tuner and RBC, board photos for HoloChess.

### Visual (Day 2)

- [ ] Channel tile artwork, keyed off the existing `channel.artwork` field.
- [ ] Original Mii-style avatar on the identity tile.

---

## Deployment

Static build, no server. Configured for **Vercel**, which auto-detects Vite
(`npm run build` → `dist/`).

[`vercel.json`](vercel.json) rewrites every path to `index.html`. This is required:
without it, loading `/about` directly — or refreshing while on it — returns a 404,
because no such file exists on disk. The route only exists inside the app.

To deploy: push to `main`, then import the repo at
[vercel.com/new](https://vercel.com/new). Subsequent pushes get preview URLs
automatically.

Hosting elsewhere means providing the same fallback: Cloudflare Pages and Netlify use
a `_redirects` file containing `/* /index.html 200`.

---

## Intentional deviations from the reference document

Per the reference's implementation rule 10, deliberate departures are recorded here.

**1. oxlint instead of ESLint.** The current Vite template ships oxlint, and it covers
the same ground for this project roughly 50× faster with far less config. The cost is
no type-aware linting — `npm run typecheck` under `strict` covers most of that gap.

**2. `ChannelKind` extended with `identity` and `placeholder`.** The reference defines
three kinds; the mockup's grid has two non-navigable cells — the name/tagline tile and
the greyed "More coming soon" slot. Adding these kinds keeps every cell of the grid in
`channels.ts` in display order, rather than special-casing the first and last cells
inside `ChannelGrid`.

**3. One `Card` type replaces `Project` and `Experience`.** Projects and work history
share an identical layout (see `docs/card_template.png`), so they share one type and
one component. Detail-only fields (`problem`, `contributions`, `outcomes`) are
optional and simply omitted by experience entries.

**4. Files not in the reference structure:** `data/identity.ts` (so identity copy
stays out of the component, per the reference's own rule), plus `features/media/` and
`features/digital-onion/`.

**5. No code or assets from Wii Menu clone projects.** `github.com/jerosajose/onliine`
was evaluated and rejected: it is AGPL-3.0, which would compel this repository to be
published under AGPL, and it redistributes Nintendo's copyrighted channel art, audio,
and the commercial Rodin typeface. Observing any such project's visual proportions is
fine; copying its code or assets is not. **All artwork, CSS, and any future audio here
must be original.**

---

## Stack

React 19 · TypeScript (strict) · Vite 8 · React Router 8 · CSS Modules · oxlint ·
Prettier
