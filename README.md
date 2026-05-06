# Manager walkthrough deck

A short (~15 min) presenter-driven web deck covering **Viewpoint Field View** and **Project Mosaic**. Built with **React + Modus Web Components** so it matches the Trimble design language you already use day-to-day.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:5173. Use `←` / `→` (or click the toolbar arrows) to move between slides. The theme switcher in the toolbar follows your system theme by default.

## Slides

1. Intro - what I work on
2. Field View & Project Mosaic at a glance
3. Field View - what it is + ROI
4. Field View - users and where it sits in the market
5. My focus - Classic to New (User Management)
6. Project Mosaic - the vision (UX pillars)
7. Project Mosaic - strategy shift (standalone → ProjectSight first)
8. Project Mosaic - the experience (3-step user journey + roadmap)
9. How the two projects connect
10. Wrap up + Q&A

Each slide is its own file in [`src/slides/`](src/slides/). To edit content, just open the matching `0X-*.tsx` file.

## Drop in your assets

Put screenshots / PDFs into `public/assets/` and they will appear automatically.

| Slide | Path it expects | What to put there |
| --- | --- | --- |
| 5 - My focus | `public/assets/field-view-classic/user-mgmt.png` | Miro screenshot of the **classic** Field View user management screen |
| 5 - My focus | `public/assets/field-view-new/user-mgmt.png` | Figma export of the **new web** user management screen |
| 8 - Mosaic | `public/assets/docs/mosaic-prd.pdf` | The PRD PDF you shared |
| 8 - Mosaic | `public/assets/docs/mosaic-mrd.pdf` | The MRD PDF you shared |
| 10 - Wrap | `public/assets/docs/field-view-positioning.pdf` | The Field View positioning PDF |
| 10 - Wrap | `public/assets/docs/mosaic-prd.pdf` | (same as above) |
| 10 - Wrap | `public/assets/docs/mosaic-mrd.pdf` | (same as above) |

If a screenshot file is missing the slide will show a friendly placeholder instead of a broken image - safe to demo before you've finished gathering assets.

## Things to update before you present

- **Slide 1 (`src/slides/01-Intro.tsx`)** - replace the line `Aruna Chandroo - update with your name and team in 01-Intro.tsx` with your name, role and team.
- **Slide 5** - drop in your Classic and New user-management screenshots (see table above). The Figma and Miro link cards already point at the URLs you shared.
- **Slide 8 / 10** - copy the PDF source files into `public/assets/docs/` so the link cards resolve.

## Project structure

```
src/
  main.tsx              entry, wraps app in <ModusWcThemeProvider/>
  index.css             modus-wc-styles imported BEFORE tailwind
  App.tsx               renders <Deck/>
  components/
    Deck.tsx            slide engine (state, keyboard nav, toolbar, theme switcher)
    Slide.tsx           shared slide layout (eyebrow / title / subtitle / body)
    StatTile.tsx        big number tile
    LinkCard.tsx        clickable card linking to docs / Figma / Miro / GitHub
    ImageSlot.tsx       graceful image placeholder
    PersonaChip.tsx     name + role chip
    PillarCard.tsx      icon + title + body card for value pillars
    JourneyStep.tsx     numbered step card (used on slide 8)
    BulletList.tsx      icon-led bullet list
  slides/
    01-Intro.tsx ... 10-Wrap.tsx
public/
  modus-web-components/modus-icons.css   modus icon font (jsDelivr CDN)
  assets/                                drop your screenshots / PDFs here
```

## Modus rules followed

- Modus styles imported before Tailwind in [`src/index.css`](src/index.css).
- Theme provider wraps the app in [`src/main.tsx`](src/main.tsx).
- One primary button per slide (the "next" arrow); everything else outline / tertiary.
- Modus icons everywhere - no emoji.
- All copy through `ModusWcTypography` so it inherits Modus font + dynamic colour variables.
- Backgrounds, surfaces and text use `--modus-wc-color-base-page` / `base-100` / `base-200` / `base-content` variables - no hard-coded hex.
- `--padding-card: 1rem`, `gap-3` between parent cards, `gap-2` between child cards, equal heights on shared rows.
- Open Sans loaded via `@fontsource/open-sans`.

## Build for sharing

```bash
npm run build
npm run preview
```

The built deck lives in `dist/` and can be hosted anywhere static (Netlify, Vercel, internal Trimble static host).

## Keyboard shortcuts

| Key | Action |
| --- | --- |
| `→` `Space` `PageDown` | Next slide |
| `←` `PageUp` | Previous slide |
| `Home` | First slide |
| `End` | Last slide |
