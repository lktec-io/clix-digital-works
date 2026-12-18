# Public Website Redesign — Report (2026-12-18)

Scope: the public site only. `/admin`, CRM, CardHub, `server/`, auth, database and admin CSS were not modified.
Nothing has been committed, pushed or deployed.

## 1. What changed

- **Visual direction.** Deep navy surfaces now alternate with white and paper-grey sections. Clix blue (`#3B7DFF`) is the primary accent and teal (`#19C39B`) is used sparingly. Backgrounds use a fine technical grid. The old neon green, heavy glows and blobs are gone. Corner radius is 5–8px throughout. There is no custom cursor.
- **Typography.**
  - Plus Jakarta Sans for headings.
  - Inter for body text, navigation, buttons and forms.
  - **Space Mono** for small technical labels: eyebrows, badges, form labels and metadata. It is applied with `!important` on those selectors only, as requested.
  - All three come from a single Google Fonts request with `display=swap`. Nunito stays in the request for the admin panel.
- **Scoping.** The public layer lives under a `.site` wrapper in `App.jsx`. Tokens shared with admin are pinned back for `.admin-app`, `.admin-login-page` and `.crm-modal-backdrop`. The form primitives shared with admin moved, unchanged, into `forms.css`, so admin forms look exactly as before.
- **Motion.**
  - Built with the existing Framer Motion and CSS; no new dependencies.
  - A `Reveal` component provides staggered scroll reveals that run once.
  - Hero: 3D entrance and light parallax.
  - Portfolio: the case study screenshot reveals as you scroll, and the filter highlight slides between filters.
  - Solutions: the tab highlight slides between tabs.
  - TechStack: the architecture diagram draws itself in.
  - Process: a progress rail fills as you scroll.
  - Testimonials: auto-advance pauses on hover or focus and stays off when reduced motion is on.
  - `MotionConfig reducedMotion="user"` and the CSS reduced-motion rules switch all of this off for users who ask for less motion.

## 2. Routes redesigned

| Route | Changes |
|---|---|
| `/` | Hero, Services, Portfolio, Solutions, TechStack, Why Clix, Process, Testimonials, Blog, CTA band, Contact |
| `/services` | Page hero with a facts panel; services grouped as Build / Automate / Run |
| `/solutions` | Page hero with a sector grid; tabs with sticky positioning and keyboard support |
| `/portfolio` | Page hero; Baraka case study; filterable project grid |
| `/about` | Team photo collage; story, facts and values; Mindset videos; all 6 team cards |
| `/blog` | Page hero; featured article plus a list |
| `/contact` | Page hero with "What happens next"; restyled form (same fields, same API payload) |

Restyled through shared components: Navbar, mobile Sidebar (now with a WhatsApp row) and Footer.

Unchanged: `/privacy`, `/terms`, `/sitemap`, 404, LoadingScreen, QuoteModal and the newsletter banner. They inherit the new tokens but were not redesigned.

SEO props, canonical URLs, JSON-LD, analytics, routes, WhatsApp, phone and email links, and the contact, newsletter and quote integrations are all preserved.

## 3. Images

**Used (all generated as WebP or JPEG copies; the originals are untouched):**
- `public/images/work/baraka-lending-dashboard-{900,1600}.webp`: the hero image and the case study (24KB and 49KB)
- `public/images/team/*.webp`: team portraits (15–102KB)
- `public/media/motivation/*.jpg`: poster frames for the Mindset videos (44–61KB)

**Still missing:**
- Real screenshots for the other 9 portfolio projects. Until they exist, those cards show labelled SVG illustrations (`ProjectVisual`).
  - To use a real screenshot, add `image` and `srcSet` to the project in `src/data/projects.js`.

## 4. Content to confirm (left unchanged; nothing new was invented)

1. **Testimonials and portfolio impact figures** (percentages, "days → minutes"). These are existing claims. Please confirm they are real and approved before launch.
2. **Hero stats** (50+ projects, 10+ technologies, 24/7, 100%). These are existing claims.
3. **Baraka Microcredit.** Confirm Clix built it and that it may be named publicly. The image came from `project-accounting.jpg` / `project-sacco.jpg`, which are identical files.
4. **Christina's photos.** The photo for both of her roles is identical, and her name badge reads differently from her name. Please confirm it is the correct photo.
5. **Blog posts.** There are no article pages yet, so the cards link to `/blog`.
6. **Footer newsletter form removed.** It never submitted anything (`preventDefault` only) and duplicated the working newsletter banner just above it, so the banner now covers sign-ups.
7. **Solutions page link.** The "View Case Studies" button pointed back to `/solutions` itself. It is now "See our work" → `/portfolio`.

## 5. Checks

- **Build:** `vite build` passes. The >500KB chunk warning existed before the redesign.
- **Lint:** 46 problems, against 47 at HEAD. All are pre-existing and in files not touched by this redesign (server, QuoteModal, SEO, admin and so on). The redesigned files lint clean.
- **Admin:** `git status` shows no admin, CRM, server, auth or config files changed.
- **Visual QA:** checked in a headless browser at 1440px and 390px. No forms were submitted.
- **Responsive sweep:** 11 routes × 12 widths (320–1600). Results are in the final summary.

## 6. Files

- **New:**
  - `src/components/{Reveal,PageHero,CtaBand,ProjectVisual}.jsx`
  - `src/data/projects.js`
  - `src/utils/motion.js`
  - `src/styles/{forms,ctaband,teamphoto}.css`
  - the image assets listed in section 3
- **Modified:** 43 files:
  - `index.html`
  - `App.jsx`
  - Navbar, Sidebar, Footer and TeamPhoto
  - `team.js`
  - 7 page components
  - 11 section components (all rewritten except Mindset, which was edited)
  - their stylesheets, plus `variables.css` and `global.css`
