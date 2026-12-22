/* Naengsu Studio · Micro web tool 05
 * 90-Day Goal & OKR Roadmap — 2027 Quarterly OKR Builder (A4)
 * 100% client-side: no network requests, no cookies, no tracking.
 */
(function () {
  'use strict';

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  var LS_KEY = 'naengsu-okr-05-roadmap-v1';
  var MAX_OBJ = 3, KRS_PER_OBJ = 3, WEEKS = 12, DAYS = 90;
  var YEARS = [2026, 2027, 2028];
  var PRESETS = ['work', 'creator', 'growth'];
  var QUARTERS = ['Q1', 'Q2', 'Q3', 'Q4'];
  var Q_START_MONTH = { Q1: 0, Q2: 3, Q3: 6, Q4: 9 };
  var OBJ_MAX = 90, KR_MAX = 120, OWNER_MAX = 40, MS_MAX = 50;
  var MONTHS_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  /* ============================================================
   *  Small helpers
   * ============================================================ */
  function pad2(n) { return n < 10 ? '0' + n : '' + n; }
  function toISO(d) { return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
  function parseISO(s) { var p = String(s).split('-').map(Number); return new Date(p[0], (p[1] || 1) - 1, p[2] || 1); }
  function isISO(s) { return typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s); }
  function addDays(d, n) { var x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() + n); return x; }
  function trimStr(v) { return (v == null ? '' : String(v)).trim(); }
  function deepCopy(o) { return JSON.parse(JSON.stringify(o)); }
  function clamp(n, lo, hi) { return Math.max(lo, Math.min(hi, n)); }
  function fill(tpl, map) {
    return String(tpl == null ? '' : tpl).replace(/\{(\w+)\}/g, function (m, k) {
      return Object.prototype.hasOwnProperty.call(map, k) ? String(map[k]) : m;
    });
  }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  /* checkpoint shorthands (function declarations are hoisted for the DICT literal) */
  function cp(n) { var a = []; for (var i = 0; i < WEEKS; i++) a.push(i < n); return a; }
  function cpAt(list) { var a = []; for (var i = 0; i < WEEKS; i++) a.push(list.indexOf(i) >= 0); return a; }

  function quarterOfDate(d) { var m = d.getMonth(); return m < 3 ? 'Q1' : m < 6 ? 'Q2' : m < 9 ? 'Q3' : 'Q4'; }
  function startOfQuarter(year, q) { return new Date(year, Q_START_MONTH[q], 1); }
  function quarterTag(year, q, lang) { return lang === 'ko' ? year + '년 ' + q : q + ' ' + year; }
  function fmtRange(startDate, lang) {
    var s = parseISO(startDate), e = addDays(s, DAYS - 1);
    if (lang === 'ko') {
      if (s.getFullYear() === e.getFullYear()) return s.getFullYear() + '년 ' + (s.getMonth() + 1) + '월 ' + s.getDate() + '일 – ' + (e.getMonth() + 1) + '월 ' + e.getDate() + '일';
      return s.getFullYear() + '년 ' + (s.getMonth() + 1) + '월 ' + s.getDate() + '일 – ' + e.getFullYear() + '년 ' + (e.getMonth() + 1) + '월 ' + e.getDate() + '일';
    }
    if (s.getFullYear() === e.getFullYear()) return MONTHS_EN[s.getMonth()] + ' ' + s.getDate() + ' – ' + MONTHS_EN[e.getMonth()] + ' ' + e.getDate() + ', ' + e.getFullYear();
    return MONTHS_EN[s.getMonth()] + ' ' + s.getDate() + ', ' + s.getFullYear() + ' – ' + MONTHS_EN[e.getMonth()] + ' ' + e.getDate() + ', ' + e.getFullYear();
  }
  function fmtDM(d, lang) {
    if (lang === 'ko') return (d.getMonth() + 1) + '월 ' + d.getDate() + '일';
    return MONTHS_EN[d.getMonth()] + ' ' + d.getDate();
  }
  function fmtMD(d) { return (d.getMonth() + 1) + '/' + d.getDate(); }
  function weekStartDate(startDate, wi) { return addDays(parseISO(startDate), wi * 7); }
  function wkLabel(wi) { return 'W' + (wi + 1); }

  /* ============================================================
   *  i18n dictionary — ui + presets
   * ============================================================ */
  var DICT = {
    /* ---------------------------------------------------------- EN */
    en: {
      ui: {
        'meta.title': '90-Day Goal & OKR Roadmap — 2027 Quarterly OKR Builder (A4 PDF) — Naengsu Studio',
        'meta.desc': 'Free in-browser 90-day OKR roadmap builder: pick Q1–Q4 or any start date, set up to three Objectives and three Key Results each with progress sliders, owners, milestones and 12-week check-ins. One-click presets, one-page A4 print / PDF, JSON & CSV export. Korean & English. No sign-up.',

        'band.text': 'Launch Special — 50% Off Naengsu Studio Guides',
        'band.codePrefix': 'Code',
        'band.auto': 'auto-applied',

        'nav.builder': 'Builder',
        'nav.resources': 'Resources',
        'nav.hub': 'Hub ↗',
        'nav.langAria': 'Language',

        'hero.eyebrow': 'Naengsu Studio · Free micro tool 05',
        'hero.title': 'A 90-day OKR roadmap <em>on one A4 page.</em>',
        'hero.lede': 'Pick a 90-day quarter or any start date, then write up to three Objectives and three Key Results each. Move the progress sliders, add an owner and a milestone, and tick the twelve weekly checkpoints in the Gantt matrix. Print the whole quarter on one clean A4 page or export JSON and CSV. Everything stays in your browser.',
        'hero.pill1': '3 objectives · 9 key results',
        'hero.pill2': 'Q1–Q4 90-day window',
        'hero.pill3': '12-week Gantt & check-ins',
        'hero.pill4': 'EN / 한 live toggle',
        'hero.pill5': 'A4 print · JSON · CSV',
        'hero.cta1': 'Open the builder',

        'ed.kicker': '01 — Builder',
        'ed.title': 'Pick a quarter. <em>Make it measurable.</em>',
        'ed.sub': 'A calm, one-page OKR roadmap for the next 90 days. Set the quarter, load a ready-made example or write your own Objectives and Key Results, then drag the progress sliders and tick the weekly check-ins. The sheet on the right updates live and prints on a single A4 page.',

        'step.quarter': '1 · 90-day window',
        'q.year': 'Year',
        'q.startLabel': 'Start date',
        'q.rangeQ1': 'Jan–Mar',
        'q.rangeQ2': 'Apr–Jun',
        'q.rangeQ3': 'Jul–Sep',
        'q.rangeQ4': 'Oct–Dec',
        'q.rangeNote': '{days} days · 12 weekly columns',
        'f.preparedLabel': 'Prepared by',
        'f.optional': 'optional',
        'f.preparedPh': 'e.g., Minsoo Kim',

        'step.presets': '2 · Example presets',
        'ed.presetHint': 'One click fills a complete example roadmap — edit anything after.',

        'step.objectives': '3 · Objectives & key results',
        'ed.addObj': '+ Add objective',
        'ed.objHint': 'Up to 3 objectives, 3 key results each. Weekly check-ins are ticked in the 12-week matrix on the sheet.',
        'ed.reset': 'Reset',
        'ed.saved': 'Saved automatically',
        'ed.savedAt': 'Saved · {time}',
        'ed.resetAsk': 'Clear every objective, key result and check-in and go back to a blank 3 × 3 sheet? Your quarter dates stay.',
        'ed.resetToast': 'Cleared.',

        'toast.preset': 'Example loaded — {name}.',
        'toast.exportJson': 'JSON file downloaded.',
        'toast.exportCsv': 'CSV file downloaded.',

        'obj.aria': 'Objective {n}',
        'obj.ph': 'Objective {n} — e.g., Ship the Q1 priority project on time',
        'obj.removeAria': 'Remove objective {n}',
        'obj.removeTitle': 'Remove objective',
        'obj.removeAsk': 'Remove this objective and its three key results?',

        'kr.aria': 'Objective {o} key result {n}',
        'kr.ph': 'Key result {n} — e.g., Launch the new onboarding flow to 100% of users',
        'kr.ownerLabel': 'Owner',
        'kr.ownerPh': 'e.g., Me + Dev',
        'kr.ownerAria': 'Objective {o} key result {n} owner',
        'kr.msLabel': 'Milestone',
        'kr.msPh': 'e.g., W6 · Beta live',
        'kr.msAria': 'Objective {o} key result {n} milestone',
        'kr.fromLabel': 'From',
        'kr.toLabel': 'To',
        'kr.fromAria': 'Objective {o} key result {n} start week',
        'kr.toAria': 'Objective {o} key result {n} end week',
        'kr.progLabel': 'Progress',
        'kr.progAria': 'Objective {o} key result {n} progress',

        'prev.kicker': 'Live preview',
        'prev.exportJson': 'Export JSON',
        'prev.exportCsv': 'Export CSV',
        'prev.print': '🖨️ Print / Save as PDF',

        'sheet.kicker': '90-Day OKR Roadmap',
        'sheet.preparedBy': 'Prepared by',
        'sheet.preparedByPh': 'Add your name on the left',
        'sheet.overall': 'Overall progress',
        'sheet.meta': '{o} objectives · {kr} key results · {done} / {total} weekly check-ins',
        'sheet.objPh': 'Objective {n} — write your objective',
        'sheet.krPh': 'Key result {n} — add a measurable result',
        'sheet.owner': 'Owner',
        'sheet.milestone': 'Milestone',
        'sheet.none': '—',
        'sheet.matrixTitle': '12-week Gantt & weekly checkpoints',
        'sheet.legendSpan': 'Gantt',
        'sheet.legendCheck': 'Check-in',
        'sheet.krCol': 'KR',
        'sheet.week': '{wk} · week of {date}',
        'sheet.rowTitle': 'O{o} KR{k} — {text}',
        'sheet.cellAria': '{code} · {wk} weekly check-in',
        'sheet.foot': '90-Day OKR Roadmap',

        'stats.title': 'This quarter',
        'stats.overall': 'Overall',
        'stats.checkins': 'Check-ins',
        'stats.krs': 'Key results',
        'stats.note': 'Counted from your key results and weekly check-ins. Saved only in this browser.',

        'how.title': 'How to use it',
        'how.step1': 'Pick Q1–Q4 or type any start date — the 90-day window and the 12 weekly columns update automatically.',
        'how.step2': 'Load an example preset or write up to three Objectives, each with three Key Results, an owner, a milestone, a week range and a progress slider.',
        'how.step3': 'Click the cells in the 12-week matrix to mark weekly check-ins, then print the one-page A4 sheet or export JSON / CSV.',
        'how.tip': 'Print tip: turn off “Headers and footers” in your browser’s print dialogue for the cleanest page. Everything you type is saved only in this browser.',

        'done.title': 'Quarter set. Now make it a weekly habit.',
        'done.sub': 'Our free habit tracker and 2027 planners pair with this 90-day roadmap. Every Gumroad guide is 50% off with LAUNCH50.',
        'done.cta1': 'Free Habit Tracker →',
        'done.cta2': 'Gumroad · 50% off →',

        'res.kicker': '02 — Keep going',
        'res.title': 'Free to start. <em>Calm upgrades</em> if you want more.',
        'res.sub': 'Everything below is a real, live Naengsu Studio item: free Notion and Gumroad starters, our other free browser tools, 50%-off Gumroad guides with LAUNCH50 (auto-applied in these links), two live books on Amazon, and the NaengsuStudio Etsy shop through our Share & Save link.',
        'res.freeTitle': 'Free starters',
        'free1.badge': 'Notion · Free',
        'free1.title': '2027 Weekly OS — Korean Lite',
        'free1.desc': 'A one-page weekly OS plus 3 AI prompts — the Korean taster, ready to duplicate in Notion.',
        'free1.cta': 'Duplicate on Notion',
        'free2.badge': 'Gumroad · $0+',
        'free2.title': 'Free Starter Kit · 10 pages',
        'free2.desc': 'A sampler of the planner and prompt packs — pay $0+ and keep it.',
        'free2.cta': 'Get the free kit',
        'free3.badge': 'Gumroad · $0+ · New',
        'free3.title': '2027 Monday Reset & 3-Line Meeting Summary Pack',
        'free3.desc': 'A 12-page A4 printable: a 20-minute Monday reset, weekly timeblock, 3-line meeting summary and 5 AI prompts.',
        'free3.cta': 'Get the free pack',
        'free4.badge': 'Free tool 01 · EN / 한',
        'free4.title': '2027 AI Prompt Builder & Weekly Checklist',
        'free4.desc': 'Our first free browser tool: build work prompts and print a one-page weekly focus sheet.',
        'free4.cta': 'Open the free tool',
        'free5.badge': 'Free tool 02 · EN / 한',
        'free5.title': '2027 Habit & Goal Tracker — A4 PDF',
        'free5.desc': 'Weekly, monthly and 12-week habit sheets with a live A4 preview and JSON / CSV export.',
        'free5.cta': 'Open the free tool',
        'free6.badge': 'Free tool 03 · EN / 한',
        'free6.title': '2027 Weekly Timeblock & Meeting 3-Line Summary',
        'free6.desc': 'Block the week 08:00–20:00 and wrap any meeting in three lines — one-page A4 PDF.',
        'free6.cta': 'Open the free tool',
        'free7.badge': 'Free tool 04 · EN / 한',
        'free7.title': 'Work Email & Polite Decline Generator',
        'free7.desc': 'Six work situations and four tones — a ready-to-send subject and body in 10 seconds, printed as a clean A4 letter.',
        'free7.cta': 'Open the free tool',
        'free8.badge': 'Hub · All in one',
        'free8.title': 'Naengsu Studio 2027 Hub',
        'free8.desc': 'Every free tool, guide, planner and store link on one calm page.',
        'free8.cta': 'Open the hub',
        'res.paidTitle': 'Digital guides & packs',
        'res.paidPill': '50% off',
        'paid.bundleBadge': 'Best value · All 6 products',
        'paid.bundleSub': '$63 value → $19.50 with LAUNCH50',
        'paid.bundleDesc': 'The Minimalist Planner, 30 AI Prompts, Second Brain & Life OS, Executive AI Prompt Bible and both kawaii planner packs — one ZIP, instant download.',
        'paid.bundleCta': 'Get the bundle',
        'paid.autoShort': 'applied automatically at checkout',
        'paid.get': 'Get it',
        'paid.allCta': 'See everything on the hub →',
        'paid.planSub': '30-page A4 & iPad PDF · printable',
        'paid.planDesc': 'A gentle 2027 structure: monthly spreads, weekly and daily time-blocks and habit trackers — the full-year companion to this sheet.',
        'paid.promptsSub': '38-page PDF + copy-paste Markdown',
        'paid.promptsDesc': 'Thirty copy-paste prompts for email, meetings, reports, analysis, planning and content.',
        'paid.sbSub': '46-page linked PDF + 12 databases + 12 templates · English',
        'paid.sbDesc': 'A calm Notion-style life OS: goals, projects, reviews and 9 trackers — the full-year companion to this sheet.',
        'paid.execSub': '60-page PDF + Markdown + CSV · English',
        'paid.execDesc': '50 executive-grade prompts for reports, proposals, strategy and meetings.',
        'paid.springSub': '30-page A4 colour planner + 18 transparent PNG stickers',
        'paid.springDesc': 'A seasonal 2027 planner for GoodNotes or print — January to June spreads plus 18 watercolour stickers.',
        'paid.bgSub': '50 JPG backgrounds · 30 ultrawide 16:9 + 20 square',
        'paid.bgDesc': 'Clean 4K backgrounds for slides, Notion covers and video calls — five themes with no text or watermark.',
        'paid.auditSub': '16-page A4 PDF + 3 CSV templates · English',
        'paid.auditDesc': 'A 16-page A4 money system: annual dashboard, monthly budget, a subscription audit with Keep · Downgrade · Cancel verdicts, a side-hustle log and 3 CSV templates.',
        'paid.mosSub': '16-page A4 PDF + 3 CSV templates + 5 AI prompts · English',
        'paid.mosDesc': 'A 16-page A4 meeting system: a 30-day meeting audit, meeting cost calculator, timeboxed agendas, a decision log, 3-line summaries and 3 CSV templates.',
        'res.booksTitle': 'Books & printable planners',
        'res.amazonHead': 'Live · 2',
        'res.amazonSub': 'Kindle eBook · Paperback',
        'book.am1meta': '50 prompts for reports, proposals, strategy & meetings',
        'book.am2meta': '134 pages · US Letter 8.5 × 11 · ASIN B0HX4LBDPH',
        'res.viewAmazon': 'View on Amazon',
        'res.etsyHead': 'Live · 7',
        'res.etsySub': 'printable PDF planners & digital packs — Share & Save link',
        'book.et1meta': '30 pages · A4 · print at home or on an iPad',
        'book.et2meta': '30× 16:9 + 20× 1:1 JPG · commercial use',
        'book.et3meta': 'transparent stickers · 1024 px',
        'book.et4meta': '14 pages · A4 · PDF + 3 CSV templates',
        'res.viewEtsy': 'View on Etsy',
        'res.etsyNote': 'More planner and sticker packs are in the same shop.',
        'res.viewEtsyShop': 'Visit the Etsy shop',
        'band2.title': 'Everything above is free. The guides keep the lights on.',
        'band2.sub': 'One-time purchases, instant download — 50% off with LAUNCH50, applied automatically through these links.',
        'band2.cta': 'See all products on the hub →',

        'quiet.title': 'A quiet corner — more from Naengsu Studio',
        'quiet.hub': 'Free web tool hub · aniag8043-debug.github.io',
        'quiet.etsy': 'Etsy shop · naengsustudio.etsy.com',
        'quiet.amazon1': 'Amazon · Executive AI Prompt Bible',
        'quiet.amazon2': 'Amazon · 2027 Minimalist Daily & Weekly Planner',
        'quiet.gumroad': 'Gumroad · Monday Reset Pack (free, $0+)',

        'csv.title': 'Naengsu Studio · 90-Day OKR Roadmap',
        'csv.quarter': 'Quarter',
        'csv.preparedBy': 'Prepared by',
        'csv.exported': 'Exported',
        'csv.overall': 'Overall progress',
        'csv.objNo': 'Objective #',
        'csv.objective': 'Objective',
        'csv.objProgress': 'Objective progress',
        'csv.krNo': 'KR #',
        'csv.keyResult': 'Key result',
        'csv.owner': 'Owner',
        'csv.milestone': 'Milestone',
        'csv.startWeek': 'Start week',
        'csv.endWeek': 'End week',
        'csv.progress': 'Progress',
        'csv.checkins': 'Check-ins',
        'csv.checkedWeeks': 'Checked weeks',

        'footer.tagline': 'Calm 2027 systems & practical AI workflows — made in South Korea. Free micro tools, Notion templates and calm planners from one shelf.',
        'footer.ai': '<strong>AI disclosure.</strong> Naengsu Studio tools, templates, articles and this page were drafted and edited with the help of an AI assistant (Pickle AI assistant), and directed and reviewed by the publisher.',
        'footer.privacy': 'Private by design: your roadmap stays in this browser\'s local storage. No account, no server, no tracking.',
        'footer.made': 'Made with care — and a little AI.'
      },

      presets: {
        work: {
          name: 'Employee · work results',
          blurb: 'Quarter project · work habits · growth',
          preparedBy: 'Minsoo Kim',
          objectives: [
            {
              title: 'Ship the Q1 priority project on time',
              krs: [
                { text: 'Launch the new onboarding flow to 100% of users', owner: 'Me + Dev', milestone: 'W6 · Beta live', startWeek: 1, endWeek: 8, progress: 60, checkpoints: cp(5) },
                { text: 'Cut first-response time from 24h to 8h', owner: 'Me + Support', milestone: 'W8 · New queue live', startWeek: 2, endWeek: 10, progress: 35, checkpoints: cp(3) },
                { text: 'Close the quarter with zero critical bugs open', owner: 'Dev team', milestone: 'W12 · Release audit', startWeek: 4, endWeek: 12, progress: 20, checkpoints: cp(2) }
              ]
            },
            {
              title: 'Make my weekly work visible and predictable',
              krs: [
                { text: 'Send the 3-line weekly report every Friday (10 of 10)', owner: 'Me', milestone: 'W10 · 10 reports', startWeek: 1, endWeek: 10, progress: 70, checkpoints: cp(7) },
                { text: 'Keep meeting hours under 6 h per week', owner: 'Me', milestone: 'W4 · Calendar audit', startWeek: 1, endWeek: 12, progress: 50, checkpoints: cp(6) },
                { text: 'Document 3 recurring processes in the team wiki', owner: 'Me', milestone: 'W9 · 3 pages done', startWeek: 3, endWeek: 9, progress: 35, checkpoints: cp(3) }
              ]
            },
            {
              title: 'Grow one step toward the next role',
              krs: [
                { text: 'Finish the leadership course (8 of 8 modules)', owner: 'Me', milestone: 'W8 · Certificate', startWeek: 1, endWeek: 8, progress: 50, checkpoints: cp(4) },
                { text: 'Run 2 feedback talks with my manager', owner: 'Me + Manager', milestone: 'W5 · Mid-review', startWeek: 3, endWeek: 11, progress: 25, checkpoints: cp(3) },
                { text: 'Lead one project demo for the wider team', owner: 'Me', milestone: 'W12 · Demo day', startWeek: 6, endWeek: 12, progress: 0, checkpoints: cp(0) }
              ]
            }
          ]
        },
        creator: {
          name: 'Creator · side hustle',
          blurb: 'Content · one new product · calm 6-hour week',
          preparedBy: 'Minsoo Kim',
          objectives: [
            {
              title: 'Grow a small, steady audience for my shop',
              krs: [
                { text: 'Publish 12 weekly posts (1 per week)', owner: 'Me', milestone: 'W12 · 12 posts', startWeek: 1, endWeek: 12, progress: 60, checkpoints: cp(7) },
                { text: 'Reach 500 email subscribers', owner: 'Me', milestone: 'W6 · 250 subs', startWeek: 1, endWeek: 12, progress: 40, checkpoints: cp(5) },
                { text: 'Collect 10 customer reviews or testimonials', owner: 'Me', milestone: 'W10 · 10 reviews', startWeek: 2, endWeek: 10, progress: 20, checkpoints: cp(2) }
              ]
            },
            {
              title: 'Launch one new digital product',
              krs: [
                { text: 'Validate the idea with 15 short interviews', owner: 'Me', milestone: 'W3 · 15 calls', startWeek: 1, endWeek: 3, progress: 80, checkpoints: cp(2) },
                { text: 'Build and publish the product page', owner: 'Me', milestone: 'W6 · Page live', startWeek: 2, endWeek: 6, progress: 45, checkpoints: cp(3) },
                { text: 'Make the first 20 sales', owner: 'Me', milestone: 'W10 · 20 sales', startWeek: 5, endWeek: 10, progress: 10, checkpoints: cp(1) }
              ]
            },
            {
              title: 'Run the business on a calm 6-hour week',
              krs: [
                { text: 'Batch content in one 2-hour block each week', owner: 'Me', milestone: 'W2 · Batch system', startWeek: 1, endWeek: 12, progress: 65, checkpoints: cp(8) },
                { text: 'Track income and costs every Sunday', owner: 'Me', milestone: 'W12 · 12 reviews', startWeek: 1, endWeek: 12, progress: 50, checkpoints: cp(6) },
                { text: 'Automate 2 repeated tasks (invoice + welcome mail)', owner: 'Me', milestone: 'W8 · 2 automations', startWeek: 2, endWeek: 8, progress: 30, checkpoints: cp(2) }
              ]
            }
          ]
        },
        growth: {
          name: 'Growth · health',
          blurb: 'Movement · reading · money & people',
          preparedBy: 'Minsoo Kim',
          objectives: [
            {
              title: 'Build a body that keeps up with my week',
              krs: [
                { text: 'Walk 8,000 steps on 60 days', owner: 'Me', milestone: 'W4 · first 15 days', startWeek: 1, endWeek: 12, progress: 50, checkpoints: cp(6) },
                { text: 'Strength train twice a week (24 sessions)', owner: 'Me', milestone: 'W6 · 12 sessions', startWeek: 1, endWeek: 12, progress: 45, checkpoints: cp(5) },
                { text: 'Sleep 7+ hours on 5 nights a week', owner: 'Me', milestone: 'W8 · sleep streak', startWeek: 1, endWeek: 12, progress: 40, checkpoints: cp(4) }
              ]
            },
            {
              title: 'Read and learn with a weekly rhythm',
              krs: [
                { text: 'Finish 3 books (1 per month)', owner: 'Me', milestone: 'W4 · Book 1', startWeek: 1, endWeek: 12, progress: 35, checkpoints: cp(4) },
                { text: 'Write one short weekly review (12 of 12)', owner: 'Me', milestone: 'W12 · 12 reviews', startWeek: 1, endWeek: 12, progress: 50, checkpoints: cp(6) },
                { text: 'Finish an online course (6 of 6 modules)', owner: 'Me', milestone: 'W9 · Certificate', startWeek: 3, endWeek: 9, progress: 25, checkpoints: cp(2) }
              ]
            },
            {
              title: 'Make time for people and money calm',
              krs: [
                { text: 'Plan the monthly budget on the 1st (3 of 3)', owner: 'Me', milestone: 'W1 · W5 · W9', startWeek: 1, endWeek: 12, progress: 65, checkpoints: cpAt([0, 4, 8]) },
                { text: 'See family or close friends every week', owner: 'Me', milestone: 'W12 · 12 meetups', startWeek: 1, endWeek: 12, progress: 60, checkpoints: cp(7) },
                { text: 'Save a fixed amount every payday (3 of 3)', owner: 'Me', milestone: 'Each payday', startWeek: 1, endWeek: 12, progress: 65, checkpoints: cpAt([0, 4, 8]) }
              ]
            }
          ]
        }
      }
    },

    /* ---------------------------------------------------------- KO */
    ko: {
      ui: {
        'meta.title': '90일 목표·OKR 로드맵 빌더 — 2027 분기 OKR 플래너 (A4 PDF) — 냉수 스튜디오',
        'meta.desc': '무료 브라우저 도구: 분기 Q1~Q4 또는 시작일을 고르고, 목표 3개와 각 핵심 결과 3개에 진행률 슬라이더·담당·마일스톤·12주 체크포인트를 채우세요. 예시 프리셋 3종, 한 장 A4 인쇄·PDF, JSON·CSV 내보내기. 한/영 토글. 회원가입 없음.',

        'band.text': '런칭 특가 — 냉수 스튜디오 가이드 50% 할인',
        'band.codePrefix': '코드',
        'band.auto': '자동 적용',

        'nav.builder': '로드맵 작성',
        'nav.resources': '자료',
        'nav.hub': '허브 ↗',
        'nav.langAria': '언어',

        'hero.eyebrow': '냉수 스튜디오 · 무료 마이크로 툴 05',
        'hero.title': '한 장의 A4로 끝내는 <em>90일 OKR 로드맵.</em>',
        'hero.lede': '90일 분기를 고르거나 시작일을 정한 뒤, 목표 3개와 각 핵심 결과 3개를 적으세요. 진행률 슬라이더를 움직이고, 담당과 마일스톤을 넣고, 12주 간트 매트릭스에서 주간 체크포인트를 표시하면 끝. 한 장의 깔끔한 A4로 인쇄하거나 JSON·CSV로 내보낼 수 있어요. 모든 내용은 이 브라우저에만 남습니다.',
        'hero.pill1': '목표 3개 · 핵심 결과 9개',
        'hero.pill2': 'Q1~Q4 90일 분기',
        'hero.pill3': '12주 간트 · 주간 체크인',
        'hero.pill4': '한/영 실시간 토글',
        'hero.pill5': 'A4 인쇄 · JSON · CSV',
        'hero.cta1': '로드맵 작성하기',

        'ed.kicker': '01 — 로드맵 작성',
        'ed.title': '분기를 고르고, <em>측정 가능하게.</em>',
        'ed.sub': '앞으로 90일을 위한 차분한 한 장 OKR 로드맵입니다. 분기를 정하고, 예시를 불러오거나 직접 목표와 핵심 결과를 적은 뒤, 진행률 슬라이더를 움직이고 주간 체크인을 표시하세요. 오른쪽 시트가 실시간으로 바뀌고 A4 한 장으로 인쇄됩니다.',

        'step.quarter': '1 · 90일 기간',
        'q.year': '연도',
        'q.startLabel': '시작일',
        'q.rangeQ1': '1–3월',
        'q.rangeQ2': '4–6월',
        'q.rangeQ3': '7–9월',
        'q.rangeQ4': '10–12월',
        'q.rangeNote': '{days}일 · 12주 열',
        'f.preparedLabel': '작성자',
        'f.optional': '선택',
        'f.preparedPh': '예: 김민수',

        'step.presets': '2 · 예시 프리셋',
        'ed.presetHint': '한 번 누르면 완성된 예시 로드맵이 들어갑니다. 이후 자유롭게 고치세요.',

        'step.objectives': '3 · 목표 & 핵심 결과',
        'ed.addObj': '+ 목표 추가',
        'ed.objHint': '목표는 최대 3개, 목표마다 핵심 결과 3개입니다. 주간 체크인은 시트의 12주 매트릭스에서 표시합니다.',
        'ed.reset': '초기화',
        'ed.saved': '자동 저장됨',
        'ed.savedAt': '저장됨 · {time}',
        'ed.resetAsk': '모든 목표·핵심 결과·체크인을 지우고 빈 3 × 3 시트로 되돌릴까요? 분기 날짜는 그대로 남습니다.',
        'ed.resetToast': '지웠습니다.',

        'toast.preset': '예시를 불러왔습니다 — {name}.',
        'toast.exportJson': 'JSON 파일로 내보냈습니다.',
        'toast.exportCsv': 'CSV 파일로 내보냈습니다.',

        'obj.aria': '목표 {n}',
        'obj.ph': '목표 {n} — 예: 분기 핵심 프로젝트를 일정대로 출시한다',
        'obj.removeAria': '목표 {n} 삭제',
        'obj.removeTitle': '목표 삭제',
        'obj.removeAsk': '이 목표와 핵심 결과 3개를 삭제할까요?',

        'kr.aria': '목표 {o} 핵심 결과 {n}',
        'kr.ph': '핵심 결과 {n} — 예: 새 온보딩 플로우를 전 사용자에게 출시',
        'kr.ownerLabel': '담당',
        'kr.ownerPh': '예: 나 + 개발팀',
        'kr.ownerAria': '목표 {o} 핵심 결과 {n} 담당',
        'kr.msLabel': '마일스톤',
        'kr.msPh': '예: W6 · 베타 오픈',
        'kr.msAria': '목표 {o} 핵심 결과 {n} 마일스톤',
        'kr.fromLabel': '시작 주',
        'kr.toLabel': '종료 주',
        'kr.fromAria': '목표 {o} 핵심 결과 {n} 시작 주',
        'kr.toAria': '목표 {o} 핵심 결과 {n} 종료 주',
        'kr.progLabel': '진행률',
        'kr.progAria': '목표 {o} 핵심 결과 {n} 진행률',

        'prev.kicker': '실시간 미리보기',
        'prev.exportJson': 'JSON 내보내기',
        'prev.exportCsv': 'CSV 내보내기',
        'prev.print': '🖨️ 인쇄 / PDF로 저장',

        'sheet.kicker': '90일 OKR 로드맵',
        'sheet.preparedBy': '작성자',
        'sheet.preparedByPh': '왼쪽에서 이름을 적어 주세요',
        'sheet.overall': '전체 달성률',
        'sheet.meta': '목표 {o}개 · 핵심 결과 {kr}개 · 주간 체크인 {done} / {total}',
        'sheet.objPh': '목표 {n} — 목표를 적어 주세요',
        'sheet.krPh': '핵심 결과 {n} — 측정 가능한 결과를 적어 주세요',
        'sheet.owner': '담당',
        'sheet.milestone': '마일스톤',
        'sheet.none': '—',
        'sheet.matrixTitle': '12주 간트 & 주간 체크포인트',
        'sheet.legendSpan': '간트',
        'sheet.legendCheck': '체크인',
        'sheet.krCol': 'KR',
        'sheet.week': '{wk} · {date} 시작 주',
        'sheet.rowTitle': 'O{o} KR{k} — {text}',
        'sheet.cellAria': '{code} · {wk} 주간 체크인',
        'sheet.foot': '90일 OKR 로드맵',

        'stats.title': '이번 분기',
        'stats.overall': '전체',
        'stats.checkins': '체크인',
        'stats.krs': '핵심 결과',
        'stats.note': '핵심 결과와 주간 체크인 기준입니다. 이 브라우저에만 저장됩니다.',

        'how.title': '이렇게 쓰세요',
        'how.step1': 'Q1~Q4를 고르거나 시작일을 입력하세요 — 90일 기간과 12주 열이 자동으로 맞춰집니다.',
        'how.step2': '예시 프리셋을 불러오거나 목표 3개·핵심 결과 3개를 직접 적고, 담당·마일스톤·주간 범위·진행률을 채우세요.',
        'how.step3': '12주 매트릭스의 칸을 눌러 주간 체크인을 표시한 뒤, A4 한 장으로 인쇄하거나 JSON·CSV로 내보내세요.',
        'how.tip': '인쇄 팁: 브라우저 인쇄 대화상자에서 “머리말/바닥글”을 끄면 가장 깔끔합니다. 입력한 내용은 이 브라우저에만 저장됩니다.',

        'done.title': '분기를 정했다면, 이제 매주 이어가세요.',
        'done.sub': '무료 습관 트래커와 2027 플래너가 이 90일 로드맵과 잘 어울립니다. Gumroad 가이드는 LAUNCH50으로 50% 할인됩니다.',
        'done.cta1': '무료 습관 트래커 →',
        'done.cta2': 'Gumroad · 50% 할인 →',

        'res.kicker': '02 — 이어서',
        'res.title': '무료로 시작하고, <em>필요하면 차분하게</em> 더하세요.',
        'res.sub': '아래 항목은 모두 지금 실제로 열려 있는 냉수 스튜디오 상품입니다: 무료 노션·Gumroad 스타터, 다른 무료 브라우저 도구, LAUNCH50 50% 할인 Gumroad 가이드(링크에 자동 적용), Amazon 판매 중인 책 2종, 그리고 Share & Save 링크로 연결된 NaengsuStudio Etsy 숍.',
        'res.freeTitle': '무료 스타터',
        'free1.badge': '노션 · 무료',
        'free1.title': '2027 주간 OS — 한국어 Lite',
        'free1.desc': '한 페이지 주간 OS와 AI 프롬프트 3종 — 노션에 바로 복제하는 한국어 맛보기.',
        'free1.cta': '노션에 복제하기',
        'free2.badge': 'Gumroad · $0+',
        'free2.title': '무료 스타터 킷 · 10쪽',
        'free2.desc': '플래너와 프롬프트 팩 맛보기 — $0+로 받아 두세요.',
        'free2.cta': '무료로 받기',
        'free3.badge': 'Gumroad · $0+ · 신규',
        'free3.title': '2027 월요일 리셋 & 3줄 회의 요약 팩',
        'free3.desc': '12쪽 A4 인쇄용: 20분 월요일 리셋, 주간 타임블록, 3줄 회의 요약, AI 프롬프트 5종.',
        'free3.cta': '무료 팩 받기',
        'free4.badge': '무료 툴 01 · EN / 한',
        'free4.title': '2027 AI 프롬프트 빌더 & 주간 체크리스트',
        'free4.desc': '첫 번째 무료 브라우저 도구: 업무 프롬프트를 조립하고 주간 집중 시트를 인쇄합니다.',
        'free4.cta': '무료 도구 열기',
        'free5.badge': '무료 툴 02 · EN / 한',
        'free5.title': '2027 습관·목표 트래커 — A4 PDF',
        'free5.desc': '주간·월간·12주 습관 시트, 실시간 A4 미리보기와 JSON·CSV 내보내기.',
        'free5.cta': '무료 도구 열기',
        'free6.badge': '무료 툴 03 · EN / 한',
        'free6.title': '2027 주간 타임블록 & 회의 3줄 요약',
        'free6.desc': '08:00~20:00 주간 타임블록과 회의 3줄 요약 — 한 장 A4 PDF.',
        'free6.cta': '무료 도구 열기',
        'free7.badge': '무료 툴 04 · EN / 한',
        'free7.title': '업무 메일 & 정중한 거절문 생성기',
        'free7.desc': '상황 6종·톤 4종 — 10초 만에 보낼 수 있는 제목과 본문, 깔끔한 A4 편지로 인쇄.',
        'free7.cta': '무료 도구 열기',
        'free8.badge': '허브 · 한곳에',
        'free8.title': '냉수 스튜디오 2027 허브',
        'free8.desc': '무료 도구, 가이드, 플래너, 스토어 링크를 한 페이지에.',
        'free8.cta': '허브 열기',
        'res.paidTitle': '디지털 가이드 & 팩',
        'res.paidPill': '50% 할인',
        'paid.bundleBadge': '최고 가성비 · 6종 전체',
        'paid.bundleSub': '$63 상당 → LAUNCH50으로 $19.50',
        'paid.bundleDesc': 'Minimalist Planner, 30 AI Prompts, Second Brain & Life OS, Executive AI Prompt Bible, 그리고 카와이 플래너 팩 2종 — ZIP 하나로 즉시 다운로드.',
        'paid.bundleCta': '번들 받기',
        'paid.autoShort': '결제 시 자동 적용',
        'paid.get': '받기',
        'paid.allCta': '허브에서 전체 보기 →',
        'paid.planSub': '30쪽 A4 & 아이패드 PDF · 인쇄용',
        'paid.planDesc': '월간 스프레드, 주간·일간 타임블록, 습관 트래커 — 이 시트와 어울리는 1년짜리 동반자.',
        'paid.promptsSub': '38쪽 PDF + 복사용 Markdown',
        'paid.promptsDesc': '이메일·회의·보고·분석·기획·콘텐츠를 위한 복사용 프롬프트 30종.',
        'paid.sbSub': '46쪽 링크형 PDF + 데이터베이스 12종 + 템플릿 12종 · 영문',
        'paid.sbDesc': '목표·프로젝트·회고·트래커 9종을 담은 노션 스타일 라이프 OS.',
        'paid.execSub': '60쪽 PDF + Markdown + CSV · 영문',
        'paid.execDesc': '보고·제안·전략·회의를 위한 임원급 프롬프트 50종.',
        'paid.springSub': '30쪽 A4 플래너 + 투명 PNG 스티커 18종',
        'paid.springDesc': 'GoodNotes·인쇄용 2027 시즌 플래너 — 1~6월 스프레드와 수채화 스티커 18종.',
        'paid.bgSub': 'JPG 배경 50종 · 16:9 울트라와이드 30 + 정사각 20',
        'paid.bgDesc': '슬라이드·노션 커버·화상 통화용 4K 배경 — 글자 없는 5가지 테마.',
        'paid.auditSub': '16쪽 A4 PDF + CSV 템플릿 3종 · 영문',
        'paid.auditDesc': '16쪽 A4 가계 시스템: 연간 대시보드, 월 예산, 유지·다운그레이드·해지 판정을 내리는 구독 감사, 부업 수입 기록, CSV 템플릿 3종.',
        'paid.mosSub': '16쪽 A4 PDF + CSV 템플릿 3종 + AI 프롬프트 5종 · 영문',
        'paid.mosDesc': '16쪽 A4 회의 시스템: 30일 미팅 감사, 회의 비용 계산기, 타임박스 안건, 결정 로그, 3줄 요약, CSV 템플릿 3종.',
        'res.booksTitle': '책 & 인쇄용 플래너',
        'res.amazonHead': '판매 중 · 2',
        'res.amazonSub': 'Kindle 전자책 · 페이퍼백',
        'book.am1meta': '보고·제안·전략·회의를 위한 프롬프트 50종',
        'book.am2meta': '134쪽 · US Letter 8.5 × 11 · ASIN B0HX4LBDPH',
        'res.viewAmazon': 'Amazon에서 보기',
        'res.etsyHead': '판매 중 · 7',
        'res.etsySub': '인쇄용 PDF 플래너 & 디지털 팩 — Share & Save 링크',
        'book.et1meta': '30쪽 · A4 · 집에서 인쇄하거나 아이패드에',
        'book.et2meta': '16:9 30장 + 1:1 20장 JPG · 상업적 이용 가능',
        'book.et3meta': '투명 스티커 · 1024 px',
        'book.et4meta': '14쪽 · A4 · PDF + CSV 템플릿 3종',
        'res.viewEtsy': 'Etsy에서 보기',
        'res.etsyNote': '같은 숍에 더 많은 플래너와 스티커 팩이 있습니다.',
        'res.viewEtsyShop': 'Etsy 숍 방문하기',
        'band2.title': '위의 모든 것은 무료입니다. 가이드가 운영을 돕습니다.',
        'band2.sub': '1회 구매, 즉시 다운로드 — LAUNCH50으로 50% 할인(이 링크에서 자동 적용).',
        'band2.cta': '허브에서 전체 상품 보기 →',

        'quiet.title': '조용한 한켠 — 냉수 스튜디오의 다른 것들',
        'quiet.hub': '무료 웹툴 허브 · aniag8043-debug.github.io',
        'quiet.etsy': 'Etsy 숍 · naengsustudio.etsy.com',
        'quiet.amazon1': 'Amazon · Executive AI Prompt Bible',
        'quiet.amazon2': 'Amazon · 2027 Minimalist Daily & Weekly Planner',
        'quiet.gumroad': 'Gumroad · 월요일 리셋 팩 (무료, $0+)',

        'csv.title': '냉수 스튜디오 · 90일 OKR 로드맵',
        'csv.quarter': '분기',
        'csv.preparedBy': '작성자',
        'csv.exported': '내보낸 시각',
        'csv.overall': '전체 달성률',
        'csv.objNo': '목표 번호',
        'csv.objective': '목표',
        'csv.objProgress': '목표 진행률',
        'csv.krNo': 'KR 번호',
        'csv.keyResult': '핵심 결과',
        'csv.owner': '담당',
        'csv.milestone': '마일스톤',
        'csv.startWeek': '시작 주',
        'csv.endWeek': '종료 주',
        'csv.progress': '진행률',
        'csv.checkins': '체크인',
        'csv.checkedWeeks': '체크한 주',

        'footer.tagline': '차분한 2027 시스템과 실용적인 AI 워크플로 — 한국에서 만듭니다. 무료 마이크로 툴, 노션 템플릿, 차분한 플래너를 한 곳에.',
        'footer.ai': '<strong>AI 제작 고지.</strong> 냉수 스튜디오의 도구·템플릿·글과 이 페이지는 AI 비서(Pickle AI assistant)의 도움으로 초안을 잡고 다듬었으며, 제작자가 방향을 정하고 검토했습니다.',
        'footer.privacy': '기본이 비공개입니다: 작성한 로드맵은 이 브라우저의 로컬 저장소에만 남습니다. 계정도, 서버도, 추적도 없습니다.',
        'footer.made': '정성과 약간의 AI로 만들었습니다.'
      },

      presets: {
        work: {
          name: '직장인 업무 성과',
          blurb: '분기 핵심 프로젝트 · 업무 습관 · 성장',
          preparedBy: '김민수',
          objectives: [
            {
              title: '분기 핵심 프로젝트를 일정대로 출시한다',
              krs: [
                { text: '새 온보딩 플로우를 전 사용자에게 출시', owner: '나 + 개발팀', milestone: 'W6 · 베타 오픈', startWeek: 1, endWeek: 8, progress: 60, checkpoints: cp(5) },
                { text: '첫 응답 시간을 24시간에서 8시간으로 단축', owner: '나 + 고객지원', milestone: 'W8 · 새 대기열 적용', startWeek: 2, endWeek: 10, progress: 35, checkpoints: cp(3) },
                { text: '분기 종료 시 치명적 버그 0건 유지', owner: '개발팀', milestone: 'W12 · 릴리스 점검', startWeek: 4, endWeek: 12, progress: 20, checkpoints: cp(2) }
              ]
            },
            {
              title: '매주 하는 일이 보이고 예측 가능하게 만든다',
              krs: [
                { text: '매주 금요일 3줄 주간 보고 발송 (10회 중 10회)', owner: '나', milestone: 'W10 · 10회 보고', startWeek: 1, endWeek: 10, progress: 70, checkpoints: cp(7) },
                { text: '주간 회의 시간 6시간 이하 유지', owner: '나', milestone: 'W4 · 캘린더 점검', startWeek: 1, endWeek: 12, progress: 50, checkpoints: cp(6) },
                { text: '반복 업무 3가지를 팀 위키에 문서화', owner: '나', milestone: 'W9 · 3개 문서', startWeek: 3, endWeek: 9, progress: 35, checkpoints: cp(3) }
              ]
            },
            {
              title: '다음 역할을 향해 한 걸음 성장한다',
              krs: [
                { text: '리더십 과정 수료 (8개 모듈 중 8개)', owner: '나', milestone: 'W8 · 수료증', startWeek: 1, endWeek: 8, progress: 50, checkpoints: cp(4) },
                { text: '상사와 피드백 면담 2회 진행', owner: '나 + 상사', milestone: 'W5 · 중간 점검', startWeek: 3, endWeek: 11, progress: 25, checkpoints: cp(3) },
                { text: '팀 전체 대상 프로젝트 데모 1회 발표', owner: '나', milestone: 'W12 · 데모 데이', startWeek: 6, endWeek: 12, progress: 0, checkpoints: cp(0) }
              ]
            }
          ]
        },
        creator: {
          name: '1인 크리에이터·부업',
          blurb: '콘텐츠 · 신규 상품 1종 · 주 6시간 운영',
          preparedBy: '김민수',
          objectives: [
            {
              title: '작지만 꾸준한 팬층을 만든다',
              krs: [
                { text: '매주 글 1편, 12주간 12편 발행', owner: '나', milestone: 'W12 · 12편', startWeek: 1, endWeek: 12, progress: 60, checkpoints: cp(7) },
                { text: '이메일 구독자 500명 달성', owner: '나', milestone: 'W6 · 250명', startWeek: 1, endWeek: 12, progress: 40, checkpoints: cp(5) },
                { text: '고객 후기 10개 모으기', owner: '나', milestone: 'W10 · 후기 10개', startWeek: 2, endWeek: 10, progress: 20, checkpoints: cp(2) }
              ]
            },
            {
              title: '새 디지털 상품 1종을 출시한다',
              krs: [
                { text: '짧은 인터뷰 15건으로 아이디어 검증', owner: '나', milestone: 'W3 · 인터뷰 15건', startWeek: 1, endWeek: 3, progress: 80, checkpoints: cp(2) },
                { text: '상품 페이지 제작·공개', owner: '나', milestone: 'W6 · 페이지 오픈', startWeek: 2, endWeek: 6, progress: 45, checkpoints: cp(3) },
                { text: '첫 판매 20건 달성', owner: '나', milestone: 'W10 · 20건', startWeek: 5, endWeek: 10, progress: 10, checkpoints: cp(1) }
              ]
            },
            {
              title: '주 6시간의 차분한 운영 체계를 만든다',
              krs: [
                { text: '매주 2시간 콘텐츠 몰아서 제작', owner: '나', milestone: 'W2 · 제작 시스템', startWeek: 1, endWeek: 12, progress: 65, checkpoints: cp(8) },
                { text: '매주 일요일 수입·지출 기록', owner: '나', milestone: 'W12 · 12회 점검', startWeek: 1, endWeek: 12, progress: 50, checkpoints: cp(6) },
                { text: '반복 작업 2가지 자동화 (인보이스·환영 메일)', owner: '나', milestone: 'W8 · 자동화 2개', startWeek: 2, endWeek: 8, progress: 30, checkpoints: cp(2) }
              ]
            }
          ]
        },
        growth: {
          name: '자기계발·건강',
          blurb: '운동 · 독서 · 돈과 사람의 리듬',
          preparedBy: '김민수',
          objectives: [
            {
              title: '한 주를 버틸 수 있는 몸을 만든다',
              krs: [
                { text: '8,000보 걷기 60일 달성', owner: '나', milestone: 'W4 · 첫 15일', startWeek: 1, endWeek: 12, progress: 50, checkpoints: cp(6) },
                { text: '주 2회 근력 운동 (총 24회)', owner: '나', milestone: 'W6 · 12회', startWeek: 1, endWeek: 12, progress: 45, checkpoints: cp(5) },
                { text: '주 5일 7시간 이상 수면', owner: '나', milestone: 'W8 · 수면 연속 달성', startWeek: 1, endWeek: 12, progress: 40, checkpoints: cp(4) }
              ]
            },
            {
              title: '매주 읽고 배우는 리듬을 만든다',
              krs: [
                { text: '한 달에 1권, 책 3권 완독', owner: '나', milestone: 'W4 · 1권 완독', startWeek: 1, endWeek: 12, progress: 35, checkpoints: cp(4) },
                { text: '매주 짧은 회고 1편 (12주 중 12편)', owner: '나', milestone: 'W12 · 12편', startWeek: 1, endWeek: 12, progress: 50, checkpoints: cp(6) },
                { text: '온라인 강의 수료 (6개 모듈 중 6개)', owner: '나', milestone: 'W9 · 수료증', startWeek: 3, endWeek: 9, progress: 25, checkpoints: cp(2) }
              ]
            },
            {
              title: '사람과 돈의 리듬을 정돈한다',
              krs: [
                { text: '매달 1일 가계부 계획 세우기 (3회 중 3회)', owner: '나', milestone: 'W1 · W5 · W9', startWeek: 1, endWeek: 12, progress: 65, checkpoints: cpAt([0, 4, 8]) },
                { text: '매주 가족·가까운 친구 만나기', owner: '나', milestone: 'W12 · 12회 약속', startWeek: 1, endWeek: 12, progress: 60, checkpoints: cp(7) },
                { text: '월급날마다 정해진 금액 저축 (3회 중 3회)', owner: '나', milestone: '월급날', startWeek: 1, endWeek: 12, progress: 65, checkpoints: cpAt([0, 4, 8]) }
              ]
            }
          ]
        }
      }
    }
  };

  /* ============================================================
   *  State
   * ============================================================ */
  var state = null;
  var saveTimer = null;
  var toastTimer = null;

  function blankKr() {
    return { text: '', owner: '', milestone: '', startWeek: 1, endWeek: 12, progress: 0, checkpoints: cp(0) };
  }
  function blankObj() { return { title: '', krs: [blankKr(), blankKr(), blankKr()] }; }
  function blankState(lang) {
    return {
      lang: lang, year: 2027, quarter: 'Q1', startDate: '2027-01-01', preparedBy: '',
      objectives: [blankObj(), blankObj(), blankObj()], samplePreset: null
    };
  }

  function detectLang() {
    try {
      var q = (location.search.match(/[?&]lang=(ko|en)\b/i) || [])[1];
      if (q) return q.toLowerCase();
    } catch (e) { /* ignore */ }
    var nav = (navigator.language || navigator.userLanguage || 'en').toLowerCase();
    return nav.indexOf('ko') === 0 ? 'ko' : 'en';
  }

  function normalizePresetObjectives(objs) {
    return objs.map(function (o) {
      return {
        title: o.title,
        krs: o.krs.map(function (kr) {
          return {
            text: kr.text, owner: kr.owner, milestone: kr.milestone,
            startWeek: kr.startWeek, endWeek: kr.endWeek, progress: kr.progress,
            checkpoints: kr.checkpoints.map(function (c) { return !!c; })
          };
        })
      };
    });
  }

  function loadState() {
    var lang = detectLang();
    var s = blankState(lang);
    var raw = null;
    try { raw = localStorage.getItem(LS_KEY); } catch (e) { raw = null; }
    if (raw) {
      try {
        var o = JSON.parse(raw);
        if (o && typeof o === 'object') {
          if (o.lang === 'ko' || o.lang === 'en') s.lang = o.lang;
          if (isISO(o.startDate)) {
            var d = parseISO(o.startDate);
            if (!isNaN(d.getTime())) { s.startDate = toISO(d); s.year = d.getFullYear(); s.quarter = quarterOfDate(d); }
          }
          if (typeof o.preparedBy === 'string') s.preparedBy = o.preparedBy.slice(0, OWNER_MAX);
          if (PRESETS.indexOf(o.samplePreset) >= 0) s.samplePreset = o.samplePreset;
          if (Array.isArray(o.objectives) && o.objectives.length) {
            var objs = [];
            for (var i = 0; i < Math.min(o.objectives.length, MAX_OBJ); i++) {
              var oo = o.objectives[i] || {};
              var obj = blankObj();
              obj.title = typeof oo.title === 'string' ? oo.title.slice(0, OBJ_MAX) : '';
              if (Array.isArray(oo.krs)) {
                for (var k = 0; k < KRS_PER_OBJ; k++) {
                  var kk = oo.krs[k] || {};
                  var kr = obj.krs[k];
                  kr.text = typeof kk.text === 'string' ? kk.text.slice(0, KR_MAX) : '';
                  kr.owner = typeof kk.owner === 'string' ? kk.owner.slice(0, OWNER_MAX) : '';
                  kr.milestone = typeof kk.milestone === 'string' ? kk.milestone.slice(0, MS_MAX) : '';
                  var sw = parseInt(kk.startWeek, 10); if (sw >= 1 && sw <= WEEKS) kr.startWeek = sw;
                  var ew = parseInt(kk.endWeek, 10); if (ew >= 1 && ew <= WEEKS) kr.endWeek = ew;
                  if (kr.startWeek > kr.endWeek) { var t = kr.startWeek; kr.startWeek = kr.endWeek; kr.endWeek = t; }
                  var pr = Number(kk.progress);
                  if (isFinite(pr)) kr.progress = clamp(Math.round(pr / 5) * 5, 0, 100);
                  if (Array.isArray(kk.checkpoints)) {
                    for (var w = 0; w < WEEKS; w++) kr.checkpoints[w] = !!kk.checkpoints[w];
                  }
                }
              }
              objs.push(obj);
            }
            if (objs.length) s.objectives = objs;
          }
          return s;
        }
      } catch (e) { /* fall through to the first-visit example */ }
    }
    // First visit: pre-fill the Employee · work results example so the sheet is never empty.
    var p = DICT[s.lang].presets.work;
    s.preparedBy = p.preparedBy;
    s.objectives = normalizePresetObjectives(p.objectives);
    s.samplePreset = 'work';
    return s;
  }

  function saveState() {
    try {
      var copy = {
        lang: state.lang, year: state.year, quarter: state.quarter, startDate: state.startDate,
        preparedBy: state.preparedBy, samplePreset: state.samplePreset, objectives: state.objectives
      };
      localStorage.setItem(LS_KEY, JSON.stringify(copy));
    } catch (e) { /* storage may be blocked */ }
    markSaved();
  }
  function scheduleSave() {
    if (saveTimer) clearTimeout(saveTimer);
    saveTimer = setTimeout(function () { saveTimer = null; saveState(); }, 250);
  }
  function markSaved() {
    var now = new Date();
    var hh = pad2(now.getHours()), mm = pad2(now.getMinutes());
    var ui = DICT[state.lang].ui;
    var el = $('#saveText');
    if (el) el.textContent = fill(ui['ed.savedAt'], { time: hh + ':' + mm });
  }

  /* ============================================================
   *  Derived numbers
   * ============================================================ */
  function allKrs() {
    var out = [];
    state.objectives.forEach(function (o, oi) {
      o.krs.forEach(function (kr, ki) { out.push({ o: oi, k: ki, kr: kr }); });
    });
    return out;
  }
  function overallProgress() {
    var all = allKrs();
    if (!all.length) return 0;
    var sum = 0;
    all.forEach(function (x) { sum += x.kr.progress; });
    return Math.round(sum / all.length);
  }
  function objProgress(o) {
    var sum = 0;
    o.krs.forEach(function (kr) { sum += kr.progress; });
    return Math.round(sum / o.krs.length);
  }
  function countCheckins() {
    var done = 0, total = 0;
    allKrs().forEach(function (x) {
      total += WEEKS;
      x.kr.checkpoints.forEach(function (c) { if (c) done++; });
    });
    return { done: done, total: total };
  }
  function metaText(objCount, krCount, done, total) {
    var ui = DICT[state.lang].ui;
    return fill(ui['sheet.meta'], { o: objCount, kr: krCount, done: done, total: total });
  }

  /* ============================================================
   *  i18n application (static page text)
   * ============================================================ */
  function applyLang() {
    var lang = state.lang;
    var ui = DICT[lang].ui;
    document.documentElement.lang = lang;
    document.title = ui['meta.title'];
    var md = $('#metaDesc');
    if (md) md.setAttribute('content', ui['meta.desc']);

    $$('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (ui[k] != null) el.textContent = ui[k];
    });
    $$('[data-i18n-html]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-html');
      if (ui[k] != null) el.innerHTML = ui[k];
    });
    $$('[data-i18n-ph]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-ph');
      if (ui[k] != null) el.setAttribute('placeholder', ui[k]);
    });
    $$('[data-i18n-aria]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-aria');
      if (ui[k] != null) el.setAttribute('aria-label', ui[k]);
    });
    $$('.lang-toggle button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-lang') === lang ? 'true' : 'false');
    });
    $$('[data-preset]').forEach(function (b) {
      var p = b.getAttribute('data-preset');
      var pd = DICT[lang].presets[p];
      if (!pd) return;
      var n = b.querySelector('.p-name'); if (n) n.textContent = pd.name;
      var bl = b.querySelector('.p-blurb'); if (bl) bl.textContent = pd.blurb;
      b.setAttribute('aria-label', pd.name + ' — ' + pd.blurb);
    });
    var st = $('#saveText');
    if (st) st.textContent = ui['ed.saved'];
  }

  /* ============================================================
   *  Controls (dynamic objective + KR inputs)
   * ============================================================ */
  function weekOptions(selected) {
    var html = '';
    for (var i = 1; i <= WEEKS; i++) {
      html += '<option value="' + i + '"' + (i === selected ? ' selected' : '') + '>W' + i + '</option>';
    }
    return html;
  }

  function syncPresetButtons() {
    $$('[data-preset]').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-preset') === state.samplePreset ? 'true' : 'false');
    });
  }

  function rebuildControls() {
    var ui = DICT[state.lang].ui;
    var html = '';
    state.objectives.forEach(function (o, oi) {
      html += '<div class="obj-card" data-obj="' + oi + '">';
      html += '<div class="obj-head">'
        + '<span class="obj-badge">O' + (oi + 1) + '</span>'
        + '<input class="text-input obj-title" type="text" maxlength="' + OBJ_MAX + '" autocomplete="off" aria-label="' + esc(fill(ui['obj.aria'], { n: oi + 1 })) + '" placeholder="' + esc(fill(ui['obj.ph'], { n: oi + 1 })) + '" value="' + esc(o.title) + '">'
        + (state.objectives.length > 1 ? '<button class="icon-btn obj-remove" type="button" data-act="remove-obj" aria-label="' + esc(fill(ui['obj.removeAria'], { n: oi + 1 })) + '" title="' + esc(ui['obj.removeTitle']) + '">×</button>' : '')
        + '</div>';
      o.krs.forEach(function (kr, ki) {
        html += '<div class="kr-card" data-kr="' + ki + '">';
        html += '<div class="kr-head">'
          + '<span class="kr-badge">KR' + (ki + 1) + '</span>'
          + '<input class="text-input kr-text" type="text" maxlength="' + KR_MAX + '" autocomplete="off" aria-label="' + esc(fill(ui['kr.aria'], { o: oi + 1, n: ki + 1 })) + '" placeholder="' + esc(fill(ui['kr.ph'], { n: ki + 1 })) + '" value="' + esc(kr.text) + '">'
          + '</div>';
        html += '<div class="kr-grid2">'
          + '<div><span class="field-label">' + esc(ui['kr.ownerLabel']) + '</span><input class="text-input kr-owner" type="text" maxlength="' + OWNER_MAX + '" autocomplete="off" aria-label="' + esc(fill(ui['kr.ownerAria'], { o: oi + 1, n: ki + 1 })) + '" placeholder="' + esc(ui['kr.ownerPh']) + '" value="' + esc(kr.owner) + '"></div>'
          + '<div><span class="field-label">' + esc(ui['kr.msLabel']) + '</span><input class="text-input kr-ms" type="text" maxlength="' + MS_MAX + '" autocomplete="off" aria-label="' + esc(fill(ui['kr.msAria'], { o: oi + 1, n: ki + 1 })) + '" placeholder="' + esc(ui['kr.msPh']) + '" value="' + esc(kr.milestone) + '"></div>'
          + '</div>';
        html += '<div class="kr-grid3">'
          + '<div><span class="field-label">' + esc(ui['kr.fromLabel']) + '</span><select class="select-input kr-start" aria-label="' + esc(fill(ui['kr.fromAria'], { o: oi + 1, n: ki + 1 })) + '">' + weekOptions(kr.startWeek) + '</select></div>'
          + '<div><span class="field-label">' + esc(ui['kr.toLabel']) + '</span><select class="select-input kr-end" aria-label="' + esc(fill(ui['kr.toAria'], { o: oi + 1, n: ki + 1 })) + '">' + weekOptions(kr.endWeek) + '</select></div>'
          + '<div class="prog-pick"><span class="field-label">' + esc(ui['kr.progLabel']) + ' <output class="prog-out">' + kr.progress + '%</output></span>'
          + '<input class="kr-range" type="range" min="0" max="100" step="5" value="' + kr.progress + '" aria-label="' + esc(fill(ui['kr.progAria'], { o: oi + 1, n: ki + 1 })) + '"></div>'
          + '</div>';
        html += '</div>';
      });
      html += '</div>';
    });
    var list = $('#objList');
    if (list) list.innerHTML = html;
    var cnt = $('#objCount');
    if (cnt) cnt.textContent = state.objectives.length + ' / ' + MAX_OBJ;
    var addBtn = $('#addObjBtn');
    if (addBtn) addBtn.disabled = state.objectives.length >= MAX_OBJ;
    syncPresetButtons();
  }

  function syncQuarterUI() {
    var ui = DICT[state.lang].ui;
    var ySel = $('#yearSelect');
    if (ySel) {
      var years = YEARS.slice();
      if (years.indexOf(state.year) < 0) years.push(state.year);
      years.sort(function (a, b) { return a - b; });
      ySel.innerHTML = years.map(function (y) {
        return '<option value="' + y + '"' + (y === state.year ? ' selected' : '') + '>' + y + '</option>';
      }).join('');
      ySel.value = String(state.year);
    }
    $$('#quarterGrid .quarter-btn').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-quarter') === state.quarter ? 'true' : 'false');
    });
    var si = $('#startInput');
    if (si) si.value = state.startDate;
    var rn = $('#rangeNote');
    if (rn) rn.textContent = fmtRange(state.startDate, state.lang) + ' · ' + fill(ui['q.rangeNote'], { days: DAYS });
  }

  /* ============================================================
   *  The sheet (live preview + A4 print page)
   * ============================================================ */
  function renderSheet() {
    var lang = state.lang;
    var ui = DICT[lang].ui;
    var overall = overallProgress();
    var counts = countCheckins();
    var objCount = state.objectives.length;
    var krCount = objCount * KRS_PER_OBJ;
    var preparedBy = trimStr(state.preparedBy);
    var h = '';

    h += '<header class="sheet-top">'
      + '<div class="sheet-brand"><span class="sheet-kicker">' + esc(ui['sheet.kicker']) + '</span><span class="sheet-tool">TOOL 05</span></div>'
      + '<div class="sheet-tags"><span class="sheet-tag">' + esc(quarterTag(state.year, state.quarter, lang)) + '</span>'
      + '<span class="sheet-tag gold">' + esc(fmtRange(state.startDate, lang)) + '</span></div>'
      + '</header>';

    h += '<div class="sheet-by"><span class="k">' + esc(ui['sheet.preparedBy']) + '</span>'
      + (preparedBy
        ? '<span class="v">' + esc(preparedBy) + '</span>'
        : '<span class="v is-empty">' + esc(ui['sheet.preparedByPh']) + '</span>')
      + '</div>';

    h += '<div class="sheet-summary">'
      + '<div class="sum-num"><span class="sum-pct">' + overall + '%</span><span class="sum-label">' + esc(ui['sheet.overall']) + '</span></div>'
      + '<div class="sum-main"><div class="sum-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + overall + '" aria-label="' + esc(ui['sheet.overall']) + '"><span style="width:' + overall + '%"></span></div>'
      + '<p class="sum-meta">' + esc(metaText(objCount, krCount, counts.done, counts.total)) + '</p></div>'
      + '</div>';

    h += '<div class="sheet-objs">';
    state.objectives.forEach(function (o, oi) {
      var op = objProgress(o);
      var title = trimStr(o.title);
      h += '<section class="sheet-obj">'
        + '<div class="so-head"><span class="o-badge">O' + (oi + 1) + '</span>'
        + '<h3 class="so-title' + (title ? '' : ' is-placeholder') + '">' + esc(title || fill(ui['sheet.objPh'], { n: oi + 1 })) + '</h3>'
        + '<span class="so-pct">' + op + '%</span></div>'
        + '<ol class="kr-list">';
      o.krs.forEach(function (kr, ki) {
        var t = trimStr(kr.text);
        var owner = trimStr(kr.owner), ms = trimStr(kr.milestone);
        h += '<li class="kr-line">'
          + '<span class="kr-code">KR' + (ki + 1) + '</span>'
          + '<div class="kr-main">'
          + '<p class="kr-title' + (t ? '' : ' is-placeholder') + '">' + esc(t || fill(ui['sheet.krPh'], { n: ki + 1 })) + '</p>'
          + '<p class="kr-meta"><span><span class="km-k">' + esc(ui['sheet.owner']) + '</span> · ' + esc(owner || ui['sheet.none']) + '</span>'
          + '<span><span class="km-k">' + esc(ui['sheet.milestone']) + '</span> · ' + esc(ms || ui['sheet.none']) + '</span></p>'
          + '</div>'
          + '<div class="kr-prog"><span class="kr-pct">' + kr.progress + '%</span><span class="kr-bar"><i style="width:' + kr.progress + '%"></i></span></div>'
          + '</li>';
      });
      h += '</ol></section>';
    });
    h += '</div>';

    /* 12-week Gantt + checkpoint matrix */
    h += '<section class="mx">'
      + '<div class="mx-head"><h3 class="mx-title">' + esc(ui['sheet.matrixTitle']) + '</h3>'
      + '<span class="mx-legend"><span class="lg lg-bar"></span>' + esc(ui['sheet.legendSpan']) + ' <span class="lg lg-on">✓</span>' + esc(ui['sheet.legendCheck']) + '</span></div>'
      + '<div class="mx-scroll"><table class="mx-table"><colgroup><col style="width:52px">';
    for (var c = 0; c < WEEKS; c++) h += '<col>';
    h += '</colgroup><thead><tr><th class="mx-label" scope="col">' + esc(ui['sheet.krCol']) + '</th>';
    for (var w = 0; w < WEEKS; w++) {
      var wd = weekStartDate(state.startDate, w);
      var wkFull = fill(ui['sheet.week'], { wk: wkLabel(w), date: fmtDM(wd, lang) });
      h += '<th scope="col" title="' + esc(wkFull) + '"><span class="wk">' + wkLabel(w) + '</span><span class="wd">' + esc(fmtMD(wd)) + '</span></th>';
    }
    h += '</tr></thead><tbody>';
    state.objectives.forEach(function (o, oi) {
      o.krs.forEach(function (kr, ki) {
        var code = 'O' + (oi + 1) + ' KR' + (ki + 1);
        var rowTitle = fill(ui['sheet.rowTitle'], { o: oi + 1, k: ki + 1, text: trimStr(kr.text) || ui['sheet.none'] });
        h += '<tr><th class="mx-rowlabel" scope="row" title="' + esc(rowTitle) + '">O' + (oi + 1) + '·KR' + (ki + 1) + '</th>';
        for (var w2 = 0; w2 < WEEKS; w2++) {
          var wkNo = w2 + 1;
          var inSpan = wkNo >= kr.startWeek && wkNo <= kr.endWeek;
          var cls = 'mx-cell ' + (inSpan ? 'in-span' : 'out-span')
            + (inSpan && wkNo === kr.startWeek ? ' span-start' : '')
            + (inSpan && wkNo === kr.endWeek ? ' span-end' : '')
            + (kr.checkpoints[w2] ? ' is-on' : '');
          var aria = fill(ui['sheet.cellAria'], { code: code, wk: wkLabel(w2) });
          h += '<td class="mx-cellwrap"><button type="button" class="' + cls + '" data-o="' + oi + '" data-k="' + ki + '" data-w="' + w2 + '"'
            + ' aria-pressed="' + (kr.checkpoints[w2] ? 'true' : 'false') + '" aria-label="' + esc(aria) + '" title="' + esc(aria) + '">'
            + '<span class="mk" aria-hidden="true">✓</span></button></td>';
        }
        h += '</tr>';
      });
    });
    h += '</tbody></table></div></section>';

    h += '<footer class="sheet-foot"><span>Naengsu Studio · ' + esc(ui['sheet.foot']) + '</span><span>aniag8043-debug.github.io/okr-roadmap</span></footer>';

    var inner = $('#sheetInner');
    if (inner) inner.innerHTML = h;
  }

  function updateStats() {
    var counts = countCheckins();
    var so = $('#statOverall'); if (so) so.textContent = overallProgress() + '%';
    var sc = $('#statCheckins'); if (sc) sc.textContent = String(counts.done);
    var sk = $('#statKrs'); if (sk) sk.textContent = String(state.objectives.length * KRS_PER_OBJ);
  }

  function updatePreviewMeta() {
    var el = $('#previewMeta');
    if (!el) return;
    var counts = countCheckins();
    var krCount = state.objectives.length * KRS_PER_OBJ;
    el.innerHTML = '<strong>' + esc(quarterTag(state.year, state.quarter, state.lang)) + '</strong> · '
      + '<span id="previewMetaText">' + esc(metaText(state.objectives.length, krCount, counts.done, counts.total)) + '</span>';
  }

  function renderAll() {
    renderSheet();
    updateStats();
    updatePreviewMeta();
  }

  /* ============================================================
   *  Actions
   * ============================================================ */
  function toast(msg) {
    var el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2400);
  }

  function clearSample() {
    if (state.samplePreset) {
      state.samplePreset = null;
      syncPresetButtons();
    }
  }

  function applyPreset(id) {
    var p = DICT[state.lang].presets[id];
    if (!p) return;
    state.objectives = normalizePresetObjectives(p.objectives);
    state.preparedBy = p.preparedBy;
    state.samplePreset = id;
    var pi = $('#preparedInput'); if (pi) pi.value = state.preparedBy;
    rebuildControls();
    renderAll();
    saveState();
    toast(fill(DICT[state.lang].ui['toast.preset'], { name: p.name }));
  }

  function addObjective() {
    if (state.objectives.length >= MAX_OBJ) return;
    state.objectives.push(blankObj());
    clearSample();
    rebuildControls();
    renderAll();
    saveState();
    var cards = $$('#objList .obj-card');
    var last = cards[cards.length - 1];
    if (last) { var inp = last.querySelector('.obj-title'); if (inp) inp.focus(); }
  }

  function removeObjective(oi) {
    if (state.objectives.length <= 1) return;
    var o = state.objectives[oi];
    if (!o) return;
    var hasContent = !!trimStr(o.title) || o.krs.some(function (kr) {
      return !!trimStr(kr.text) || !!trimStr(kr.owner) || !!trimStr(kr.milestone) || kr.progress > 0 || kr.checkpoints.some(function (c) { return !!c; });
    });
    if (hasContent && !window.confirm(DICT[state.lang].ui['obj.removeAsk'])) return;
    state.objectives.splice(oi, 1);
    clearSample();
    rebuildControls();
    renderAll();
    saveState();
  }

  function resetAll() {
    var ui = DICT[state.lang].ui;
    if (!window.confirm(ui['ed.resetAsk'])) return;
    state.objectives = [blankObj(), blankObj(), blankObj()];
    state.preparedBy = '';
    state.samplePreset = null;
    var pi = $('#preparedInput'); if (pi) pi.value = '';
    rebuildControls();
    renderAll();
    saveState();
    toast(ui['ed.resetToast']);
  }

  function setQuarter(q) {
    if (QUARTERS.indexOf(q) < 0) return;
    state.quarter = q;
    state.startDate = toISO(startOfQuarter(state.year, q));
    syncQuarterUI();
    renderAll();
    saveState();
  }

  function setYear(y) {
    y = parseInt(y, 10);
    if (!isFinite(y)) return;
    state.year = y;
    state.startDate = toISO(startOfQuarter(state.year, state.quarter));
    syncQuarterUI();
    renderAll();
    saveState();
  }

  function setStartDate(v) {
    if (!isISO(v)) return;
    var d = parseISO(v);
    if (isNaN(d.getTime())) return;
    state.startDate = toISO(d);
    state.year = d.getFullYear();
    state.quarter = quarterOfDate(d);
    syncQuarterUI();
    renderAll();
    saveState();
  }

  function setLang(l) {
    if (l !== 'en' && l !== 'ko') return;
    if (state.lang === l) return;
    state.lang = l;
    applyLang();
    if (state.samplePreset) {
      var p = DICT[l].presets[state.samplePreset];
      if (p) {
        state.preparedBy = p.preparedBy;
        state.objectives = normalizePresetObjectives(p.objectives);
      }
    }
    var pi = $('#preparedInput'); if (pi) pi.value = state.preparedBy;
    rebuildControls();
    syncQuarterUI();
    renderAll();
    saveState();
  }

  /* ============================================================
   *  Export (JSON / CSV) — pure browser Blob download
   * ============================================================ */
  function download(name, text, mime) {
    try {
      var blob = new Blob([text], { type: mime });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url; a.download = name; a.rel = 'noopener';
      document.body.appendChild(a);
      a.click();
      setTimeout(function () {
        if (a.parentNode) a.parentNode.removeChild(a);
        URL.revokeObjectURL(url);
      }, 600);
    } catch (e) { /* ignore */ }
  }

  function exportBaseName() {
    var dt = new Date();
    return 'okr-roadmap-' + state.year + '-' + state.quarter.toLowerCase() + '-' + dt.getFullYear() + '-' + pad2(dt.getMonth() + 1) + '-' + pad2(dt.getDate());
  }

  function exportJson() {
    var counts = countCheckins();
    var payload = {
      tool: 'Naengsu Studio · 90-Day OKR Roadmap',
      version: 1,
      exportedAt: new Date().toISOString(),
      language: state.lang,
      quarter: {
        year: state.year, quarter: state.quarter, startDate: state.startDate,
        endDate: toISO(addDays(parseISO(state.startDate), DAYS - 1)), days: DAYS, weeks: WEEKS
      },
      preparedBy: state.preparedBy,
      samplePreset: state.samplePreset,
      overallProgress: overallProgress(),
      checkins: counts,
      objectives: state.objectives.map(function (o, oi) {
        return {
          index: oi + 1,
          title: o.title,
          progress: objProgress(o),
          keyResults: o.krs.map(function (kr, ki) {
            return {
              index: ki + 1,
              text: kr.text,
              owner: kr.owner,
              milestone: kr.milestone,
              startWeek: kr.startWeek,
              endWeek: kr.endWeek,
              progress: kr.progress,
              checkpoints: kr.checkpoints.slice(0, WEEKS).map(function (c) { return !!c; }),
              checkinsDone: kr.checkpoints.filter(function (c) { return !!c; }).length
            };
          })
        };
      })
    };
    download(exportBaseName() + '.json', JSON.stringify(payload, null, 2), 'application/json;charset=utf-8');
    toast(DICT[state.lang].ui['toast.exportJson']);
  }

  function csvCell(v) {
    var s = v == null ? '' : String(v);
    if (/[",\r\n]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
    return s;
  }

  function buildCsv() {
    var ui = DICT[state.lang].ui;
    var rows = [];
    rows.push([ui['csv.title']]);
    rows.push([ui['csv.quarter'], quarterTag(state.year, state.quarter, state.lang) + ' · ' + fmtRange(state.startDate, state.lang)]);
    rows.push([ui['csv.preparedBy'], state.preparedBy]);
    rows.push([ui['csv.exported'], new Date().toISOString()]);
    rows.push([ui['csv.overall'], overallProgress() + '%']);
    rows.push([]);
    rows.push([
      ui['csv.objNo'], ui['csv.objective'], ui['csv.objProgress'],
      ui['csv.krNo'], ui['csv.keyResult'], ui['csv.owner'], ui['csv.milestone'],
      ui['csv.startWeek'], ui['csv.endWeek'], ui['csv.progress'], ui['csv.checkins'], ui['csv.checkedWeeks']
    ]);
    state.objectives.forEach(function (o, oi) {
      var op = objProgress(o);
      o.krs.forEach(function (kr, ki) {
        var weeks = [];
        kr.checkpoints.forEach(function (c, w) { if (c) weeks.push('W' + (w + 1)); });
        var done = kr.checkpoints.filter(function (c) { return !!c; }).length;
        rows.push([
          String(oi + 1), o.title, op + '%',
          String(ki + 1), kr.text, kr.owner, kr.milestone,
          'W' + kr.startWeek, 'W' + kr.endWeek, kr.progress + '%',
          done + ' / ' + WEEKS, weeks.join(' ')
        ]);
      });
    });
    return '\uFEFF' + rows.map(function (r) { return r.map(csvCell).join(','); }).join('\r\n') + '\r\n';
  }

  function exportCsv() {
    download(exportBaseName() + '.csv', buildCsv(), 'text/csv;charset=utf-8');
    toast(DICT[state.lang].ui['toast.exportCsv']);
  }

  /* ============================================================
   *  Events
   * ============================================================ */
  function onObjListInput(e) {
    var t = e.target;
    if (!t || !t.classList) return;
    var card = t.closest ? t.closest('.obj-card') : null;
    if (!card) return;
    var oi = parseInt(card.getAttribute('data-obj'), 10);
    var obj = state.objectives[oi];
    if (!obj) return;
    var edited = false;

    if (t.classList.contains('obj-title')) {
      obj.title = t.value.slice(0, OBJ_MAX);
      edited = true;
    } else {
      var krCard = t.closest('.kr-card');
      if (!krCard) return;
      var ki = parseInt(krCard.getAttribute('data-kr'), 10);
      var kr = obj.krs[ki];
      if (!kr) return;
      if (t.classList.contains('kr-text')) { kr.text = t.value.slice(0, KR_MAX); edited = true; }
      else if (t.classList.contains('kr-owner')) { kr.owner = t.value.slice(0, OWNER_MAX); edited = true; }
      else if (t.classList.contains('kr-ms')) { kr.milestone = t.value.slice(0, MS_MAX); edited = true; }
      else if (t.classList.contains('kr-range')) {
        kr.progress = clamp(Math.round(Number(t.value) / 5) * 5, 0, 100);
        var out = krCard.querySelector('.prog-out');
        if (out) out.textContent = kr.progress + '%';
        edited = true;
      }
    }
    if (!edited) return;
    clearSample();
    renderSheet();
    updateStats();
    updatePreviewMeta();
    scheduleSave();
  }

  function onObjListChange(e) {
    var t = e.target;
    if (!t || !t.classList || !t.classList.contains('select-input')) return;
    var card = t.closest ? t.closest('.obj-card') : null;
    var krCard = t.closest ? t.closest('.kr-card') : null;
    if (!card || !krCard) return;
    var oi = parseInt(card.getAttribute('data-obj'), 10);
    var ki = parseInt(krCard.getAttribute('data-kr'), 10);
    var obj = state.objectives[oi];
    if (!obj) return;
    var kr = obj.krs[ki];
    if (!kr) return;
    var v = parseInt(t.value, 10);
    if (!(v >= 1 && v <= WEEKS)) return;

    if (t.classList.contains('kr-start')) {
      kr.startWeek = v;
      if (kr.endWeek < v) {
        kr.endWeek = v;
        var eSel = krCard.querySelector('.kr-end');
        if (eSel) eSel.value = String(v);
      }
    } else if (t.classList.contains('kr-end')) {
      kr.endWeek = v;
      if (kr.startWeek > v) {
        kr.startWeek = v;
        var sSel = krCard.querySelector('.kr-start');
        if (sSel) sSel.value = String(v);
      }
    } else {
      return;
    }
    clearSample();
    renderSheet();
    scheduleSave();
  }

  function onObjListClick(e) {
    var btn = e.target && e.target.closest ? e.target.closest('[data-act="remove-obj"]') : null;
    if (!btn) return;
    var card = btn.closest('.obj-card');
    if (!card) return;
    var oi = parseInt(card.getAttribute('data-obj'), 10);
    removeObjective(oi);
  }

  function onSheetClick(e) {
    var btn = e.target && e.target.closest ? e.target.closest('.mx-cell') : null;
    if (!btn) return;
    var oi = parseInt(btn.getAttribute('data-o'), 10);
    var ki = parseInt(btn.getAttribute('data-k'), 10);
    var w = parseInt(btn.getAttribute('data-w'), 10);
    var obj = state.objectives[oi];
    if (!obj) return;
    var kr = obj.krs[ki];
    if (!kr) return;
    kr.checkpoints[w] = !kr.checkpoints[w];
    clearSample();
    renderSheet();
    updateStats();
    updatePreviewMeta();
    scheduleSave();
    var again = $('#sheetInner').querySelector('.mx-cell[data-o="' + oi + '"][data-k="' + ki + '"][data-w="' + w + '"]');
    if (again) again.focus();
  }

  function init() {
    state = loadState();

    applyLang();
    rebuildControls();
    syncQuarterUI();
    var pi = $('#preparedInput');
    if (pi) pi.value = state.preparedBy;
    renderAll();

    // language toggle
    $$('.lang-toggle button').forEach(function (b) {
      b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); });
    });

    // quarter controls
    var ySel = $('#yearSelect');
    if (ySel) ySel.addEventListener('change', function () { setYear(ySel.value); });
    var si = $('#startInput');
    if (si) si.addEventListener('change', function () { setStartDate(si.value); });
    $$('#quarterGrid .quarter-btn').forEach(function (b) {
      b.addEventListener('click', function () { setQuarter(b.getAttribute('data-quarter')); });
    });
    if (pi) pi.addEventListener('input', function () {
      state.preparedBy = pi.value.slice(0, OWNER_MAX);
      clearSample();
      renderSheet();
      scheduleSave();
    });

    // presets
    $$('#presetGrid [data-preset]').forEach(function (b) {
      b.addEventListener('click', function () { applyPreset(b.getAttribute('data-preset')); });
    });

    // objectives list
    var list = $('#objList');
    if (list) {
      list.addEventListener('input', onObjListInput);
      list.addEventListener('change', onObjListChange);
      list.addEventListener('click', onObjListClick);
    }
    var addBtn = $('#addObjBtn');
    if (addBtn) addBtn.addEventListener('click', addObjective);
    var resetBtn = $('#resetBtn');
    if (resetBtn) resetBtn.addEventListener('click', resetAll);

    // the sheet — weekly checkpoint cells
    var sheet = $('#sheet');
    if (sheet) sheet.addEventListener('click', onSheetClick);

    // export + print
    var ej = $('#exportJsonBtn'); if (ej) ej.addEventListener('click', exportJson);
    var ec = $('#exportCsvBtn'); if (ec) ec.addEventListener('click', exportCsv);
    var pb = $('#printBtn'); if (pb) pb.addEventListener('click', function () { window.print(); });
    var hpb = $('#heroPrintBtn'); if (hpb) hpb.addEventListener('click', function () { window.print(); });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
