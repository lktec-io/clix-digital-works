# Clix Digital Works — e-GA-inspired public website redesign (v3)

Sprint date: 2026-12-20 · Status: complete locally, **not committed, not pushed, not deployed**.

Reference studied: https://ega.go.tz/ · Target: https://clixworks.co.tz/ (public site only — `/admin` untouched).

---

## 1. Summary

The public site was restructured around the e-GA information architecture and page patterns, rebuilt in Clix's own identity: **navy + Clix green**, Plus Jakarta Sans / Inter / Space Grotesk, 6px radii, Clix logo, services, projects, team and contact details. Nothing from e-GA (logos, government identity, text, photos) was copied or hotlinked — only layout and interaction patterns.

Main changes:

- **Two-tier global header** (brand bar + navigation bar) with mega-menu dropdowns, a right-edge utility dock, and an expandable mobile menu.
- **Homepage rebuilt section by section** after e-GA's homepage: hero slider → overlapping services carousel → about intro with vision/mission/motto → sectors → stacked project deck → newsroom → why Clix → video → CTA → contact → wave footer.
- **Every inner page** now has the e-GA title banner + breadcrumb bar, followed by page-specific structured sections.
- **About Us photos removed completely**; About is now a text-led company profile. Portraits live on the new **/team** page.
- **New `/team` route** (e-GA "Management / Our team" equivalent), added to sitemap.xml and the HTML sitemap.

## 2. e-GA UI patterns studied and recreated

Inspected directly with headless Chrome at 1440px and 390px: home, the "Mifumo na Huduma" mega dropdown, *Who we are*, *Products/Systems*, *Contact us* and *News*.

| e-GA pattern | Clix implementation |
|---|---|
| Two-tier header: logo + centred name/tagline bar, then nav bar | `Navbar.jsx`: brand bar (logo, name, tagline, Call/Email items, *Get a quote*, *Start a project*) + nav bar; the brand bar folds away on scroll and a mini logo + CTA appear |
| Caret dropdowns, accent underline on active item | Link + separate caret button per item; animated green underline (`layoutId`) |
| Mega dropdown: title panel with divider + tile grid | `MegaPanel`: eyebrow/title/text/CTA panel + icon tiles (About Us: 4, Services: 9 + "All 12 services", Solutions: 8 sectors) |
| Right floating utility dock | `UtilityDock.jsx`: WhatsApp, Call, Email, Free quote with slide-out labels (≥1340px only, where the gutter fits) |
| Hero slider: two-tone headline, meta row with rules, button + circle-arrow, framed visual | `Hero.jsx`: 4 slides, two-tone headlines, meta row, `btn-arrow` (label + square arrow tile), offset green frame, progress tabs, prev/next, autoplay paused on hover/focus/reduced motion |
| "Huduma Zetu" services carousel overlapping the hero on a circuit panel | `ServicesShowcase.jsx`: 12 service cards in a scroll-snap track, arrows + page dots |
| About block with Vision / Mission / Motto cards and core values | `AboutIntro.jsx` + `.pillars` on home and /about; Core Values grid on /about |
| Publications panel with stacked card deck | `WorkDeck.jsx`: real projects in a stacked deck with "now showing" panel |
| Newsroom: title + CTA left, cards right | `Newsroom.jsx` (3 latest insights) |
| Inner pages: circuit title banner + breadcrumb bar (home icon › items, accent rule) | `PageHero.jsx` (all inner pages) |
| Products page: centred search + card grid with *Read more* | Portfolio search + compact cards + *View details* modal |
| News list + archive sidebar | /blog: insights list + Topics filter sidebar with counts + CTA box |
| Contact: HQ labelled rows + map | /contact: Head office info rows + click-to-load Google map |
| FAQ page | `Faq.jsx` accordion on /services (`#faq`) and /solutions, using the same data as the FAQ schema |
| Footer: wave divider, contact / related / services columns, 24h team block, bottom legal links | `Footer.jsx`: wave, brand row, 4 columns (Contact, Company, Services, Industries), "Reach our team" band, Contact/Sitemap/FAQs/Privacy/Terms + copyright |

**Deliberate deviation:** e-GA's mobile nav is a horizontal scrolling strip, which is awkward on small phones. Clix keeps a hamburger with expandable groups that mirror the mega menus.

## 3. Public routes updated

`/`, `/services`, `/solutions`, `/portfolio`, `/about`, **`/team` (new)**, `/blog` (Insights), `/contact`, plus the shared header, mobile menu, utility dock and footer on every route.

`/privacy`, `/terms`, `/sitemap` and the 404 page pick up the new tokens and header offsets. Deep links such as `/services#mobile-apps` and `/solutions#saccos` scroll to and highlight the target.

## 4. About Us photo removal

- **Removed:** the 3-photo collage in the /about hero.
- **Removed:** the founder portrait in the *Why Clix* section (used on both home and /about), together with its `TeamPhoto` import and image container.
- **Removed:** the photo-based team grid on /about, replaced by a text "team teaser" (initials, names, roles) linking to /team.
- **Result:**
  - The About layout is now story + fact chips → Vision/Mission/Motto cards → Core Values → Why Clix → team teaser → video → process → reviews.
  - There are no empty boxes, placeholders or stock replacements.
- **Kept:** team portraits on **/team**, so team information is preserved. Portfolio imagery is unchanged.

## 5. Fonts

All three are loaded through one Google Fonts request in `index.html`, with `display=swap`. Nunito is still loaded for the admin.

| Role | Font | Used for |
|---|---|---|
| Display | **Plus Jakarta Sans** 500–800 | hero, page and section headings, card titles |
| Body / UI | **Inter** 400–700 | paragraphs, nav, buttons, forms, descriptions |
| Technical accent | **Space Grotesk** 400–700 | eyebrow labels, meta rows, project tags, badges (replaces Space Mono from v2) |

## 6. Images and videos

- **No new external images or videos were added.** No image-generation tool was available in this environment, and the brief forbids unrelated stock or fake product screenshots.
- **Used:**
  - The real Baraka Microcredit screenshot (hero slide 1, portfolio spotlight).
  - The existing team WebPs (/team).
  - The existing motivation videos and posters (unchanged lazy and autoplay behaviour).
  - Labelled SVG/CSS illustrations (`ProjectVisual`), marked "Illustration" on screen so they cannot be mistaken for real screenshots.
  - Generated SVG covers for insights (`PostCover`).
- **Still missing — please supply:**
  - Real screenshots for the other 9 portfolio projects; drop them in and set `image` in `src/data/projects.js`.
  - Optional office or workspace photography for the hero and contact banner.

## 7. Files changed

**New**
- src/components: `Faq.jsx`, `MapEmbed.jsx`, `PostCover.jsx`, `ProjectModal.jsx`, `UtilityDock.jsx`
- src/data: `company-profile.js`, `navigation.js`, `posts.js`, `services.js`, `solutions.js`
- src/pages: `TeamPage.jsx`
- src/sections: `AboutIntro.jsx`, `Newsroom.jsx`, `SectorGrid.jsx`, `ServicesShowcase.jsx`, `WorkDeck.jsx`
- src/styles: `aboutintro.css`, `faq.css`, `insights.css`, `sectorgrid.css`, `servicesshowcase.css`, `team.css`, `utilitydock.css`, `workdeck.css`

**Modified**
- `index.html`, `public/sitemap.xml`, `src/App.jsx`
- src/components: `Footer.jsx`, `Navbar.jsx`, `PageHero.jsx`, `ProjectVisual.jsx`, `ScrollReset.jsx`, `Sidebar.jsx`
- src/data: `projects.js` (accent colours only)
- src/pages: `AboutPage.jsx`, `BlogPage.jsx`, `ContactPage.jsx`, `Home.jsx`, `NotFoundPage.jsx`, `PortfolioPage.jsx`, `ServicesPage.jsx`, `SitemapPage.jsx`, `SolutionsPage.jsx`
- src/sections: `Hero.jsx`, `Portfolio.jsx`, `Services.jsx`, `Solutions.jsx`, `WhyChooseUs.jsx`
- src/styles: `about.css`, `contact.css`, `ctaband.css`, `footer.css`, `global.css`, `hero.css`, `legal.css`, `motivation.css`, `navbar.css`, `newsletter.css`, `notfound.css`, `pages.css`, `portfolio.css`, `scrollprogress.css`, `scrolltotop.css`, `services.css`, `sidebar.css`, `teamphoto.css`, `variables.css`, `whychooseus.css`

**Deleted** (no remaining references)
- `src/sections/BlogPreview.jsx`, `src/styles/blog.css`. They were replaced by `Newsroom.jsx` and `insights.css`.

**Not touched**
- Admin, CRM/CardHub, server, API, auth, `forms.css` and `loading.css` (shared with admin).
- Contact-form submit logic, QuoteModal logic, SEO component and schema builders.
- The new palette is scoped to `.site`, so admin's `:root` tokens are unchanged. The admin login was checked visually and still renders with Nunito and blue.

## 8. Build / lint

- `npx vite build`: **pass**. The only warning is the existing >500 kB chunk warning.
- ESLint on all 37 changed and new source files: **0 problems**. The repo-wide baseline has pre-existing problems in untouched files.

## 9. Responsive QA

Automated sweep with headless Chrome on the production build (`vite preview`):
- **Scope:** 12 routes × 12 widths = **144 checks**. Routes: `/`, `/services`, `/solutions`, `/portfolio`, `/about`, `/team`, `/blog`, `/contact`, `/privacy`, `/terms`, `/sitemap` and a 404. Widths: 320, 360, 375, 390, 412, 430, 768, 820, 1024, 1280, 1440 and 1600 px.
- **Result:** **144 / 144 passed**, with no horizontal overflow and no console errors.

Visual checks:
- Header, mega menus (About Us, Services) and home at 1440.
- /about, /team, /contact, /blog, /privacy and the portfolio modal at 1440.
- Mobile header, hero, hamburger with an expanded Services group, the portfolio modal and the 404 page at 390.

Fixed during QA:
- The CTA band was still blue.
- The portfolio modal illustration overflowed its column on desktop.
- The modal badge sat under the close button on mobile.
- The 404 page said "Blog" instead of "Insights".

Forms were **not submitted**, because `VITE_API_URL` points at production. Form markup and handlers are unchanged.

## 10. Incomplete items and things to confirm

- **Real project screenshots** are missing for 9 of 10 projects; they currently show labelled illustrations.
- **Insights** has no individual article pages (as before). Cards link to anchors on /blog and to the related service.
- **Claims to confirm before launch:**
  - Testimonials.
  - Portfolio impact lines (e.g. "Reduced admin workload by 70%").
  - Home and About stats (50+, 10+, 24/7, 100%).
  - Wording of the Baraka Microcredit attribution.

  These were all existing content; none were added in this sprint.
- **Team data:**
  - `src/data/team.js` lists one card per role, so Leonard appears three times and Christina twice on /team.
  - The surname is spelled "Francis" on one card and "Fransic" on another.
  - Both are existing data; please confirm the intended presentation and spelling.
- **Map:** the Google map loads only on click (privacy and performance). Until then a styled placeholder with an "Open in Google Maps" link is shown.
- **Utility dock:** hidden below 1340px, where it would overlap content. The header's WhatsApp/Call items cover those widths.
