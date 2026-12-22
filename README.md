# Naengsu Studio · Micro Web Tool 05 — 90-Day Goal & OKR Roadmap (2027 Quarterly OKR Builder · A4 PDF)

**Live:** https://aniag8043-debug.github.io/okr-roadmap/ (GitHub Pages — verified 2026-12-22)
**Hub:** https://aniag8043-debug.github.io/ (untouched by this deploy — separate repository)
**Repo:** `aniag8043-debug/okr-roadmap` (public, standalone — the hub repo is not modified)

A zero-cost, zero-server micro web tool: everything is client-side JavaScript (no API keys, no accounts, no cookies, no analytics, no network calls after the page loads). English + Korean live toggle (EN · 한) with automatic browser-language detection and `?lang=ko` / `?lang=en` override.

## What's inside

### 1 — 90-day window
- **Q1–Q4 quick select** (year 2026–2028) — one click sets the quarter's first day.
- **Any start date** (`<input type="date">`) — the quarter label, 90-day range and the 12 weekly columns recompute from it.
- Shows the computed range, e.g. `Jan 1 – Mar 31, 2027 · 90 days · 12 weekly columns`.
- Optional **Prepared by** name on the sheet.

### 2 — Objectives & Key Results
- **1–3 Objectives** (add up to 3, remove while more than one remains).
- **3 Key Results per Objective** — each with:
  - Key result text
  - **Owner** (담당)
  - **Milestone** (마일스톤)
  - **From / To week** (W1–W12) — the Gantt bar span
  - **Progress % slider** (0–100, step 5)
  - **12 weekly checkpoints** — ticked in the 12-week matrix on the sheet

### 3 — Live sheet (also the A4 print page)
- **Overall achievement summary bar** — big % number + progress bar + counts (`3 objectives · 9 key results · 25 / 108 weekly check-ins`).
- Objective blocks with objective progress % and three KR rows (owner · milestone · progress bar).
- **12-week Gantt & weekly checkpoint matrix** — 12 week columns with each week's start date (`1/1`, `1/8`, …), a tinted span per KR range, and clickable checkpoint cells (✓) with `aria-pressed` / `aria-label`.
- The sheet updates live as you type or drag the sliders.

### 4 — Presets & exports
- **Three one-click example presets** (full 3 × 3 content, localized EN / KO):
  1. **Employee · work results** (직장인 업무 성과)
  2. **Creator · side hustle** (1인 크리에이터·부업)
  3. **Growth · health** (자기계발·건강)
  Switching language while a preset is still active reloads the same preset in the other language; once edited, typed text stays.
- **Export JSON** — full state + quarter dates + computed progress + checkpoints (`okr-roadmap-2027-q1-YYYY-MM-DD.json`).
- **Export CSV** — UTF-8 BOM spreadsheet with one row per key result (objective, progress, owner, milestone, weeks, check-ins).
- **Print / Save as PDF** — `@media print` prints only the sheet on **one A4 portrait page**.
- **localStorage autosave** on every change (`Saved · HH:MM` indicator); first visit pre-fills the work example so the sheet is never empty; **Reset** returns to a blank 3 × 3 sheet.

### Monetisation & traffic
- **AdSense slots reserved (3, hidden while empty):** `#ad-slot-top`, `#ad-slot-side`, `#ad-slot-inline`. `.ad-slot:empty { display: none; }` — no AdSense script is loaded yet (0원 지출).
- **Every outbound link carries `utm_source=webtool5&utm_medium=organic`** (YouTube channel link excluded).
- **Live products only:**
  - Free: Notion Korean Lite, Gumroad Free Starter Kit ($0+), **Gumroad Monday Reset & 3-Line Meeting Summary Pack ($0+ lead magnet)** `monday-reset-meeting-pack`, micro tools 01 `prompt-builder`, 02 `habit-tracker`, 03 `weekly-timeblock`, 04 `work-email-builder`, hub
  - Gumroad, 50% off with `LAUNCH50` (code attached to every link): All-in-One Master Bundle ($39 → $19.50) · Minimalist Planner ($9 → $4.50) · 30 AI Prompts ($7 → $3.50) · Second Brain & Life OS ($12 → $6.00) · Executive AI Prompt Bible ($15 → $7.50) · New Year & Spring Pack ($9 → $4.50) · 4K Wallpaper & Backdrop Pack ($7 → $3.50) · store link
  - Amazon (live 2): Executive AI Prompt Bible — Kindle $7.99 (`B0HX4DQXVJ`) · 2027 Minimalist Daily & Weekly Planner — Paperback $14.99 (`B0HX4LBDPH`)
  - Etsy (Share & Save link `https://naengsustudio.etsy.com/` only — no `www.` Etsy links): planner `4645923815` · 4K backdrop `4646134358` · stickers `4646145510` · shop
  - **Quiet CTA strip** at the bottom: hub · Etsy shop · Amazon live 2 · Gumroad free Monday Reset pack
  - **The paid Korean Notion product URL appears 0 times** — enforced by the publish script (it refuses to publish if the product page id fragment shows up in any file), together with any `www.` Etsy link.
- Done-CTA ribbon after the builder + full resources section + footer AI disclosure.

### SEO from day one
- `<meta name="robots" content="index,follow,max-image-preview:large">`, canonical `https://aniag8043-debug.github.io/okr-roadmap/`, OG/Twitter cards, JSON-LD `WebApplication`.
- `sitemap.xml` and `robots.txt` shipped in the same first publish.
- Local fonts (no third-party requests), `assets/og-image-1200x630.jpg`, `assets/favicon.svg`.

## Files

```
index.html                  single page (inline CSS, local fonts, semantic landmarks; loads app.js?v=1)
app.js                      all logic + EN/KO dictionary + presets (no dependencies)
sitemap.xml                 tool-level sitemap
robots.txt                  tool-level robots (documents the tool's own sitemap)
assets/favicon.svg          brand mark (same as the hub)
assets/og-image-1200x630.jpg  social preview (built by build_og.py)
assets/cover-*.jpg          seven product covers (800×450, copied from the hub assets)
assets/fonts/*.ttf          EB Garamond, Inter, JetBrains Mono (SIL OFL)
README.md                   this file
publish_okr_roadmap.py      creates the standalone repo, uploads, enables Pages, verifies live (local only)
build_og.py                 regenerates the OG image (local only)
screenshots/                desktop + mobile + print QA captures (local only)
```

## Storage keys & privacy

- `naengsu-okr-05-roadmap-v1` — language, year, quarter, start date, prepared-by name, sample preset flag, objectives × 3 key results (text, owner, milestone, start/end week, progress, 12 weekly checkpoints)
- Nothing is sent to a server. Clearing site data removes everything.

## QA record (2026-12-22, KST)

- **Deployed from:** `aniag8043-debug/okr-roadmap` (public, standalone repo — the root hub repo `aniag8043-debug.github.io` and `ledger.md` were never touched).
  Commits: `9189f2e187` seed (README via Contents API) → `643682a232` first publish (21 new blobs: index.html, app.js, sitemap.xml, robots.txt, .nojekyll, 7 covers, 7 fonts, favicon, OG) → `8b11142a2b` print / layout fixes (screen-only breakpoints, printed-sheet top padding, matrix min-width) → `c3595d5d76` temporary `mobile-qa.html` wrapper → `234d23b189` wrapper removed (404) → final README QA commit.
- **GitHub Pages:** status `built`, HTTPS enforced, source `main` / root; live page 88,826 B (88,466 chars), `app.js?v=1` 78,309 B, OG image 109,709 B, favicon 360 B, `sitemap.xml` 370 B and `robots.txt` 323 B all HTTP 200; hub 200; removed QA wrapper 404. Repo topics 10, description/homepage set.
- **i18n coverage:** 137 `data-i18n*` keys in index.html + 63 JS-referenced ui keys — every key present in both `en` and `ko` (201 keys each, no missing, no extras); `esprima` parse of app.js OK.
- **Behaviour tested live (browser, 1920×945, browser locale ko → first visit auto-loaded the 직장인 업무 성과 preset, Q1 2027, 3 objectives / 9 key results, 33 / 108 check-ins, overall 38%):**
  - language toggle EN/한 swaps every static label, title, meta description and the sheet; while a preset is still active it reloads the same preset in the other language; after editing, typed text stays (sample flag cleared → all three preset buttons `aria-pressed=false`).
  - preset buttons: creator preset → 3 objectives, 36 check-ins, overall 44% (toast); work preset → 33 / 108, 38%; growth preset exists.
  - text edit: KR1 text → sheet KR1 line updates live; slider click (60% → 90%) → KR / O1 / overall update (44% → 48%) and sheet bars update.
  - matrix: clicking O1 KR1 W8 toggles `aria-pressed` and the check-in count 36 → 37, focus kept on the cell.
  - quarter buttons: Q2 → start date 2027-04-01, range “Apr 1 – Jun 29, 2027 · 90 days · 12 weekly columns”, week headers 4/1 … 6/17, sheet tag “Q2 2027”; Q1 → 1/1 … 3/19. Start-date input + year select round-trip (1905 → 2027) updated the start date, range note, sheet and year options (an out-of-range year is added as an extra option while active).
  - add / remove objective: remove O3 → 2 / 3 objectives, 6 key results, 0 / 72 check-ins, add button enabled; “+ 목표 추가” → back to 3 / 3 with focus on the new title and the button disabled again.
  - Reset → confirm dialog → blank 3 × 3 sheet (placeholder texts in the sheet, 0%, 0 check-ins), Q1 2027 kept, toast “지웠습니다.”.
  - reload → language, quarter, preset, prepared-by, objectives and checkpoints restored from localStorage. First-visit default = 직장인 업무 성과 (employee) preset.
- **Export JSON:** `downloads/okr-roadmap-2027-q2-2026-12-22.json` (5,688 B) — keys `tool`, `version`, `exportedAt`, `language`, `quarter` (year, quarter, startDate 2027-04-01, endDate 2027-06-29, days 90, weeks 12), `preparedBy`, `samplePreset`, `overallProgress` 48, `checkins` {done 37, total 108}, `objectives[3]` × 3 keyResults with text, owner, milestone, startWeek, endWeek, progress, 12 checkpoints, checkinsDone — verified.
- **Export CSV:** `downloads/okr-roadmap-2027-q2-2026-12-22.csv` (1,511 B, UTF-8 BOM) — metadata rows (title, quarter, prepared by, exported, overall 48%) + 12-column header + 9 KR rows; verified in Python csv.
- **Print / Save as PDF** (real `window.print()` → PDF in downloads): EN (work preset, Q1 2027) and KO (same preset) — each exactly **1 page at 595 × 841.9 pt (A4 portrait)**; rendered previews inspected (`okr-print-en-q1-work-p1.png`, `okr-print-ko-q1-work-p1.png`). Accent bar sits above the heading; matrix prints with the Gantt spans and ✓ check-ins.
- **Layout checks:** no horizontal page overflow at 1920 (scrollWidth 1905 = clientWidth 1905); 12-week matrix scrolls horizontally only on phones (desktop scrollWidth 548 = clientWidth 548 after the min-width fix); mobile captures at 390 px via a temporary same-origin wrapper (deleted → 404) — `okr-mobile-top-ko.png`, `okr-mobile-builder-ko.png`.
- **Link audit (DOM, final build):** 52 links (47 external https, 0 non-HTTPS); every external link except the YouTube channel carries `utm_source=webtool5&utm_medium=organic` (46 occurrences; 0 missing); 28 `LAUNCH50`; Gumroad 12 links incl. the free Monday Reset lead magnet ×2; Amazon live 2 (`B0HX4DQXVJ`, `B0HX4LBDPH`); Etsy 10 links — host `naengsustudio.etsy.com` only, no `www.` Etsy links; hub 8 links; free tools 01–04 linked; **paid Korean Notion product page id fragment appears 0 times** (also enforced by the publish script); 2 scripts (inline JSON-LD + `app.js?v=1`), 0 third-party requests; ad slots `#ad-slot-top`, `#ad-slot-side`, `#ad-slot-inline` empty and `display:none`.
- **SEO files:** `<meta name="robots" content="index,follow,max-image-preview:large">`, canonical `https://aniag8043-debug.github.io/okr-roadmap/`, `sitemap.xml` (200) and `robots.txt` (200) shipped in the first publish; JSON-LD `WebApplication`; OG / Twitter cards with `assets/og-image-1200x630.jpg` (rebuilt and inspected; Korean glyph fix applied).
- **Screenshots (`screenshots/`, local only):**
  - Desktop (1920×945): `okr-desktop-top-ko.png` · `okr-desktop-builder-ko.png` · `okr-desktop-sheet-ko.png` · `okr-desktop-resources-ko.png` · `okr-desktop-footer-ko.png`
  - Mobile (390×945): `okr-mobile-top-ko.png` · `okr-mobile-builder-ko.png`
  - Print: `okr-print-en-q1-work.pdf` + `-p1.png` · `okr-print-ko-q1-work.pdf` + `-p1.png`

## Deploy

Served by GitHub Pages from the `main` branch (root) of `aniag8043-debug/okr-roadmap`.

```bash
cd projects/zero-base-income/webtool-okr-roadmap
python3 publish_okr_roadmap.py        # reads $GITHUB_NAENGSUSTUDIO_PAT from the vault
```

The script creates the repo if missing, pushes changed blobs through the Git Data API, enables Pages, sets topics, waits for `built`, and verifies HTTP 200 on the live URL, its assets, sitemap.xml and robots.txt. It refuses to publish if the paid Korean Notion product page id fragment or a `www.` Etsy link appears in any file.

## AI disclosure

This tool's code, copy and design were drafted and edited with the help of an AI assistant (Pickle AI assistant), and directed and reviewed by the publisher. The footer of the page states this as well.

## License

Site copy, code and artwork © 2026 Naengsu Studio. Bundled fonts are licensed under the SIL Open Font License.
