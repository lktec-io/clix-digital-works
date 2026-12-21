# Stationery Asset & Equipment Inventory — Sprint Report

Date: 2026-12-20 · Status: implemented and tested locally. **Not committed, not pushed, not deployed.**

The new admin module lets you register stationery equipment, gives each item an automatic asset ID and QR code, prints 5 × 10 cm QR labels (one or many at once) and runs stock-takes.

It follows the existing CRM architecture and admin design system and touches no existing table, CRM logic, finance logic or the public site.

---

## 1. Module routes

Sidebar: a new **Stationery** group with a **Stationery Assets** link (`FiPackage` icon).

| Route | Purpose |
|---|---|
| `/admin/stationery` | Summary, stock-taking panel, searchable and filterable inventory, multi-select label printing |
| `/admin/stationery/:id` | Asset details, QR label preview, stock-take history, event history |
| `/admin/stationery/scan/:assetId` | The URL encoded in every QR code; resolves the asset ID and opens its details |
| `/admin/stationery/labels?ids=1,2,3` | Dedicated print page (no admin layout) |

All four routes sit behind the existing `AdminGuard`.

## 2. Files changed

**New (2,299 lines)**
- `server/constants/stationery.js`: categories, conditions, statuses, tracking types, limits, ID format.
- `server/db/migrations/stationery.js`: additive schema.
- `server/routes/stationery.js`: API.
- `src/components/admin/stationery/`:
  - `QrCode.jsx`: vector QR.
  - `AssetLabel.jsx`: the physical label and the logo.
  - `forms.jsx`: register/edit, edit loader, stock-take, status, delete.
- `src/pages/admin/stationery/`: `AdminStationery.jsx`, `AdminStationeryAsset.jsx`, `AdminStationeryScan.jsx`, `AdminStationeryLabels.jsx`.
- `src/styles/stationery.css`: every rule is scoped to `.stn-*`.
- `src/utils/stationery.js`

**Modified (55 lines added, 4 removed)**
- `server/index.js`: mounts the router at `/api/admin/stationery` (+2).
- `server/db/migrate.js`: runs the stationery migration after the CRM one, inside its own try/catch, so a failure there can't affect existing tables or block startup (+9).
- `src/App.jsx`: 4 routes. `AdminGuard` now passes the requested path to the login page (see section 6).
- `src/pages/admin/AdminLogin.jsx`: after sign-in, returns to that path. Only same-site `/admin/...` paths are accepted, so it can't be used as an open redirect.
- `src/pages/admin/AdminLayout.jsx`: sidebar entry.
- `src/config/api.js`: 6 endpoint constants.
- `package.json` / `package-lock.json`: adds **`qrcode-generator` 2.0.4** (MIT, zero dependencies).

**Not touched:** CRM tables and routes, payments/expenses/finance logic, authentication (JWT issue and verify), the public website, `forms.css`, `loading.css`.

## 3. Database (additive migration)

Every statement is `CREATE TABLE IF NOT EXISTS` or `INSERT IGNORE`; there are no `ALTER` or `DROP` statements. It runs automatically at server start, like the CRM migration.

| Table | Contents |
|---|---|
| `stationery_sequences` | One counter row, `('asset', seq_value)`, that issues asset numbers |
| `stationery_assets` | One row per asset |
| `stationery_asset_verifications` | Append-only stock-take checks |
| `stationery_asset_events` | Append-only per-asset history (registered, edited, status changes, checks). Kept separate from the CRM `activity_log`, so the CRM feed is unaffected |

**`stationery_assets`**
- **Keys and indexes:**
  - `UNIQUE (asset_code)`.
  - Indexes on status, category, condition, serial, name, last-verified date and created date.
- **CHECK constraints:**
  - `quantity >= 1`, and an individual item must have quantity 1.
  - `purchase_cost >= 0`.
- **Separate columns** for `asset_condition` (New / Good / Fair / Damaged) and `status` (Active / Under Maintenance / Missing / Retired).
- **Purchase cost** is `DECIMAL(14,2)`.

**Foreign keys:** verifications and events reference the asset with `ON DELETE RESTRICT`.

## 4. API endpoints (`/api/admin/stationery/…`)

Every route goes through `requireAuth` (the existing admin JWT) plus a `role === 'admin'` check, applied once at the top of the router. All SQL is parameterized, and validation uses express-validator with the CRM's `{ error, details }` response shape.

| Method | Path | Notes |
|---|---|---|
| GET | `/options` | Categories, conditions, statuses and limits |
| GET | `/summary?since=` | Totals: registered, active, under maintenance, missing, retired, damaged; stock-take progress |
| GET | `/assets` | Server-side search across ID, name, brand, model, serial, location and supplier; filters for category, condition, status, tracking and stock-take (`pending` / `verified` since a date); pagination; sort |
| GET | `/assets-ids` | Every ID matching the current filters (powers "Select all matching"; capped at 300) |
| POST | `/labels` | Label data for up to 300 IDs: code, QR payload, name, category, brand, model only — never cost, supplier or notes |
| GET | `/scan/:code` | Resolves `CLIX-ST-…` to an asset (case-insensitive; malformed input returns 422) |
| GET | `/assets/:id` | Asset plus its last 50 checks and 50 events |
| POST | `/assets` | Register. `units: 1–50` creates one record per device |
| PUT | `/assets/:id` | Edit. Never writes `asset_code` or `qr_payload` |
| POST | `/assets/:id/status` | Mark active, under maintenance, missing or retired (with an optional note) |
| POST | `/assets/:id/verify` | Stock-take check |
| DELETE | `/assets/:id` | Only for a record registered by mistake (see section 7) |

## 5. Asset ID generation

- **Format:** `CLIX-ST-` followed by 6 digits, e.g. `CLIX-ST-000001`.
- **Generated on the server only.** Any `asset_code` or `qr_payload` sent by the browser is ignored; this is tested.
- **How:**
  - Inside the registration transaction, `UPDATE stationery_sequences SET seq_value = LAST_INSERT_ID(seq_value + 1)` takes a row lock until commit.
  - Two simultaneous registrations therefore can't receive the same number. Tested with 20 parallel requests: 20 distinct IDs.
  - A rolled-back registration gives its number back.
  - The `UNIQUE` key on `asset_code` is the final guarantee.
- **Never reused.** After a mistaken record is deleted, the next asset still gets a new number (tested).
- **One record per device.** Registering 3 identical laptops creates 3 records, 3 IDs and 3 QR codes. Optional serial numbers can be given one per line; serials must be unique, case-insensitively.
- **Counted batches.** Small identical items (e.g. 12 staplers) can instead be registered as a *counted batch*: one record carrying a quantity. Stock quantity and individual equipment are never mixed up.

## 6. QR code generation and scanning

- **What the QR contains:** the scan URL `https://clixworks.co.tz/admin/stationery/scan/CLIX-ST-000001`, and nothing else.
  - The base URL comes from `ADMIN_APP_URL` (default `https://clixworks.co.tz`).
  - No cost, supplier, notes or serial number. The detail page is only shown after admin sign-in.
- **Stable:**
  - The payload is written once to `qr_payload` at registration, and no update path touches it.
  - The QR is drawn deterministically from that stored payload: a vector SVG, error correction level M, with a 4-module quiet zone.
  - Editing an asset never changes its QR (tested).
- **Scanning while signed in:** opens the asset with a "Opened from QR label" banner and a one-tap **Record stock-take check** button.
- **Scanning while signed out** (e.g. a phone camera opening a new tab): the existing admin login appears, then returns straight to the scanned asset (tested end to end).
- **Handheld scanners:** the "Find by asset ID or QR scan" box on the list page accepts a typed ID or the full scanned URL, so keyboard-style USB/Bluetooth scanners work.
- **Unknown or deleted IDs** show a clear message.

## 7. Stock-taking workflow

1. On the list page, set the **round start date** (defaults to the 1st of the month). The panel shows "*X of Y assets checked since …*" with a progress bar. Retired items aren't counted.
2. Open **To check** (assets not checked since that date, oldest check first), scan a label, or open any asset.
3. Click **Stock-take check** → **Found** or **Not found**:
   - **Found:**
     - Optionally record the condition seen (updates the asset), the location seen and notes.
     - For counted batches, record the counted quantity; a mismatch is flagged.
     - A Missing asset found again goes back to Active.
   - **Not found:** the asset is marked **Missing**. Nothing is deleted.
4. The check is saved with the server's date/time and the signed-in admin as verifier. It appears in the asset's stock-take history and the summary updates.

**Status changes and deletion**
- Quick actions (*Mark under maintenance / active / missing*, *Retire*) are in each row's **More** menu and on the detail page. Each is logged in the asset's history.
- **Delete** exists only for records registered by mistake:
  - The admin must type the exact asset ID to confirm.
  - The server refuses once any stock-take history exists; such assets should be marked Retired or Missing instead.

## 8. Label printing — dimensions and layout

- **Size:** every label is **50 mm × 100 mm** (`width: 50mm; height: 100mm`). All label sizes use mm/pt, never screen pixels.
- **Page setup:**
  - The print page injects `@page { size: 50mm 100mm; margin: 0 }` only while it is open, so other admin pages print as before.
  - Every label gets its own page (`break-after: page`; none after the last, so no blank trailing page).
- **Layout, top to bottom** (white background, fixed colours, prints the same in the light or dark admin theme):
  1. Clix logo (34 mm wide).
  2. QR code (37 × 37 mm; about 0.9 mm per module).
  3. Asset name: 10 pt. Longer names drop to 8, 7 or 6 pt, up to 7 lines.
  4. "ASSET ID" caption, then the ID in 11.5 pt bold.
  5. Category, plus a short Brand · Model.
- **Printing:**
  - **Single label:** the printer icon on a row, or **Print Label** on the asset page.
  - **Many labels:** tick rows (selection is kept across pages), or **Select all matching** for the current filters (up to 300). Then **Print N labels**: one print job, one label per page.
  - The **Print** button stays disabled until the logo image and fonts have loaded, so no label prints without its logo.
- **Print output** contains only the labels: no sidebar, top bar, buttons, help text or table (verified with print-media emulation).
- **Verification (headless Chrome):**
  - Each label measured exactly 50.00 × 100.00 mm.
  - Content fits inside the label in every case, including a 189-character name with a long brand.
  - Chrome's print-to-PDF produced one page per label: 7 labels gave 7 pages. Each page reads **50.1 × 99.8 mm**, because Chrome rounds PDF page sizes to whole points (0.1–0.2 mm).
  - The printed QR decoded correctly with jsQR at 4×, 2× and 1× (96 dpi) resolution.
- **Not verified on a real printer:** no physical label printer was available, and no physical scan was done.
  - In the print dialog, set paper size 50 × 100 mm (or your label roll), margins *None*, scale *100% / Actual size*, and turn headers and footers off. The print page shows this hint in English and Swahili.

## 9. Clix logo asset reused

- **File:** **`public/favicon.svg`**. It is the official logo the site's Organization schema publishes; `src/assets/images/logo-dark.svg`, `logo-light.svg`, `logo-mark.svg` and `src/assets/logo/logo-placeholder.svg` are byte-identical copies.
- **What it shows:** the full brand artwork — the "CLIX" mark with green swoosh and arrow, "DIGITAL WORKS", and "Innovate · Create · Connect · Grow".
- **How it's used:**
  - The file is unchanged.
  - It declares a fixed 1280 × 853 canvas without a viewBox, so it can't scale as a plain `<img>`. It is drawn through an SVG `<image>`, and a viewBox trims only the empty white margin around the artwork.
  - Because the logo already spells out "CLIX DIGITAL WORKS", no separate text heading was added above it.

## 10. Build, lint and test results

**Build and lint**
- `npx vite build`: **pass**. The only warning is the existing >500 kB chunk notice.
- `npx eslint .`: **46 problems, identical to the existing baseline.** None are in any file added or changed here.
  - The remaining errors are in untouched files. `server/index.js` and `AdminLayout.jsx` were confirmed to report the same errors at HEAD.

**Test setup** — nothing touched production:
- A throwaway MySQL 8.0.43 instance (scratchpad data folder, port 3407) and a test database.
- The API ran locally with every DB/JWT/admin variable overridden and a test-only admin account.
- The dev UI was pointed at that API with `VITE_API_URL`.
- The test UI made no requests to the production API. The only external requests were Google Fonts.
- The production `.env` was never used for writes, and no form was submitted to production.

**API tests: 68 / 68 passed**
- Auth: 401 without a token, with a bad token, and on scan/delete without a token.
- Validation errors (422).
- Example registration from the brief → `CLIX-ST-000002`.
- QR payload contains no cost, notes or serial.
- Duplicate serial rejected, including inside a batch.
- 3 units → 3 records.
- Counted batch stays a single record.
- 20 parallel registrations → 20 unique IDs.
- ID and QR unchanged after edit; edit can't take another asset's serial.
- Scan: case-insensitive, 404 for unknown IDs, 422 for malformed input.
- Stock-take: found → condition updated; not found → Missing (record kept); found again → Active; batch count mismatch flagged.
- Status changes, including a 409 when the status is already set.
- Summary counts.
- Search by model, ID and serial; category/condition/status filters; pagination; LIKE wildcards matched literally.
- Stock-take pending/verified views.
- Label data limits.
- Delete: refused with history; requires the exact ID; ID not reused afterwards.
- Existing `/admin/clients`, `/admin/expenses` and `/admin/stats` still return 200 on the same server.

**UI tests: no console errors, no horizontal overflow**
- **List page:**
  - 1440 and 1280: the table fits.
  - 1024: two-column cards.
  - 390 and 320: phone cards with a selection bar.
  - Dark theme checked.
- **Registration form:** filled through the UI; saving opened the new asset (`CLIX-ST-000028`).
- **Stock-take dialog:** used on desktop and checked at 390.
- **Multi-select printing:** 3 selected → "Select all 19 matching" → Print → 19 labels.
- **Pagination:** page 2 of 2.
- **Existing admin pages:** dashboard, clients, projects, follow-ups, payments, expenses, CardHub events, contacts, quotes and newsletter all load without errors.

## 11. Remaining limitations

- **No real printer or phone camera tested.** Sizes and print output were verified in the browser, and QR decoding by software. Please do one test print on the actual label printer with the settings above.
- **Single admin role.** The system has one admin account and an `admin` JWT role, so every signed-in admin can do everything, including deletion (which is still restricted to mistaken records). Finer roles would need changes to the authentication system, which this brief ruled out.
- **Rate limits.** The existing global rate limit (200 requests per 15 minutes per IP) also applies here. A long stock-take session on one IP could hit it; it was left unchanged, as in the CRM.
- **Production database.** The tables are created when the API restarts after deployment. No production database was touched in this sprint.
- **QR base URL.** If the admin ever moves to another domain, set `ADMIN_APP_URL` before registering assets. Labels already printed keep their original URL by design.
- **Category list.** Categories are a fixed list (12 values in `server/constants/stationery.js`). Adding one is a one-line change, with no migration.
- **Purchase cost for batches** is recorded for the whole batch; for multi-unit registrations it is recorded per unit.

---

## Update 2026-12-21 — automatic label print layout

**Why labels printed oversized and on separate pages:**
- The labels page asked for a 50 × 100 mm page per label, using `@page`.
- On an ordinary A4 office printer Chrome can't use that paper size. It falls back to the printer's own paper (A4) and scales each page to fit it.
- Result: every label was enlarged to fill a whole A4 sheet, and each label got its own sheet.
- Everything was still one print job in one tab; the code never opened extra windows.
- There is no Excel export for labels. Printing is browser-only, so no Excel code was involved or changed.

**What changed** (only `src/pages/admin/stationery/AdminStationeryLabels.jsx` and `src/styles/stationery.css`):

The labels page now has two layouts:

**A4 paper (the default)**
- Sets an A4 page with no margins (`@page { size: 210mm 297mm; margin: 0 }`).
- Labels are placed at actual size, 8 per sheet (4 across × 2 down), starting 5 mm from the paper edge.
- Dashed cut lines separate labels, and each sheet has a small footer with the sheet number and ID range.
- Every office printer has A4, so the browser prints at 100% with nothing to set.
- Pages: 1 label → 1 sheet, 5 → 1, 10 → 2, 20 → 3. No blank trailing page.

**Label printer**
- One 50 × 100 mm page per label, as before, for a real label printer.

**Behaviour**
- The page remembers the layout you used last in this browser.
- The on-screen preview is the same 210 × 297 mm sheet the printer receives. On phones it scrolls sideways rather than shrinking.

**Tests** (headless Chrome, isolated test database):

| Labels | A4 paper: sheets (labels per sheet) | Label printer: pages |
|---|---|---|
| 1 | 1 (1) | 1 |
| 5 | 1 (5) | 5 |
| 10 | 2 (8 / 2) | 10 |
| 20 | 3 (8 / 8 / 4) | 20 |

- Every label measured 50.00 × 100.00 mm in both layouts.
- Nothing was clipped, and labels printed in the order selected.
- The logo appeared on every label.
- The print output hid the toolbar, help text, buttons, sidebar and tables.
- PDF page sizes:
  - A4 paper: 209.9 × 297.0 mm.
  - Label printer: 50.1 × 99.8 mm.
  - The small differences come from Chrome rounding PDF sizes to whole points.
- The QR code of label 20 decoded correctly, including at one-third resolution.
- No new tabs or windows were opened, and there were no console errors.
- At 390 px wide the page has no sideways overflow.
- Lint: 46 problems, the same as before. Build: passes.

**Limits that a web page can't control:**
- Chrome's print dialog remembers your previous choices. If someone once picked *Scale: Fit to page* or *Custom*, set it back to *Default* one time; it then stays.
- Some printer drivers have their own "fit to paper" setting that overrides the page.
- The label-printer layout depends on the driver offering 50 × 100 mm paper.
- Safari applies `@page` sizes less reliably than Chrome and Edge. Use Chrome or Edge.
- No physical printer was tested.
