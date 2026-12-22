# Naengsu Studio · Micro Web Tool 05 — 90-Day Goal & OKR Roadmap (2027 Quarterly OKR Builder · A4 PDF)

**Live:** https://aniag8043-debug.github.io/okr-roadmap/ (GitHub Pages)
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

## QA record

_Pending — filled after the live verification pass (2026-12-22 KST)._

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
