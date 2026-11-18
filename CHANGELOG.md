# Changelog

All notable changes to victorndunda.com are documented here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Cycle 21: EVIDENCE-LED PORTFOLIO OVERHAUL (2026-11-18)

**Scope:** end-to-end review of the homepage, all 16 project pages and archive,
services and pricing, booking assistant, résumé, blog articles, search/social metadata,
structured data, mobile layouts, accessibility, print exports, and cache/versioning.

**Changes:**
- Replaced the homepage's synthetic cross-project pipeline animation with a static,
  accessible evidence board that names each project's status and source.
- Qualified client-reported platform metrics, offline/synthetic evaluations, prototypes,
  public trials, open-source work, and unreported outcomes across project pages, cards,
  assistant responses, résumé, articles, and metadata. Removed stale counts and
  unsupported compliance, geographic-reach, and production-status phrasing.
- Aligned the Starter Build plan to the owner-confirmed three equal $4,000 payments
  ($12,000 total / KES 320,000 each / KES 960,000 total); clarified that USD and KES
  schedules are independent and that editable calculator rates are not live FX quotes.
- Added a purpose-designed two-page application résumé and retained the seven-page
  full CV as a separate download; refreshed two shareable essay PDFs, print contrast,
  pagination, article dates, and reading metadata.
- Advanced the service-worker cache to vnd-v36.0.0 and updated the homepage release
  stamp. Added regression checks for evidence attribution and pricing/currency rules.
**Verification:** `npm test` passed (12 site validation checks; all 40 first-party
JavaScript files parse; inventory, 68-URL service-worker precache, 16-card smoke,
XSS fixtures, and trust-boundary tests all pass). `node scripts/test_a11y.js` passed on
8 desktop and 8 mobile routes, including the résumé page, with zero serious/critical
violations. `git diff --check` is clean.

### Cycle 20: OWNER SUITE RESTORED + homepage de-duplicated + sitewide freshness (2026-11-11)

**The brief:** the owner reported his dashboard/admin side missing, homepage wording and
repetition problems, the Swahili "book a call" bug (already fixed by cycle 18 but stuck
behind the failed deploy — now live), missing homepage projects (cycle 19, ditto), and
stale info across pages. Full audit + fix cycle, all 8 QA gates green.

**Owner suite restored to the public deploy** (per owner request): /dashboard/ (the
13-section owner console), /admin/ and /jobs/ (redirect stubs) and /guide/ (owner
manual) are published again — all noindex, client-side gated by auth.js (Google OAuth
ID-token verification + PBKDF2 fallback + TOTP), and now explicitly listed in the
service worker's NEVER_CACHE (guide/ added) so no stale offline copies exist. The
deploy workflow's leak-check now asserts the suite IS present, and repo-internal paths
(scripts/, marketing/, node_modules/, *.md, package files) stay excluded.

**Homepage copy de-duplicated (owner feedback: "a lot of repetition"):**
- Numbers no longer appear 3x per case card — outcome lines say what the system IS;
  the metric chips carry the numbers once; bodies describe the build.
- CTA language varied: hero "Book a scoping call" · band "Book a 30-Minute Scoping
  Call" (free-ness stated once, in the eyebrow) · nav/FAB "Book a Free Call".
- Overlapping section copy rewritten: services cards = what you buy; engagement steps
  = how a project runs (workflow-definition wording de-overlapped).
- "13 articles" now stated once (Writing section) instead of three times.

**Staleness fixed:** homepage footer stamp was two majors behind (said ui v13 /
sw vnd-v30; truth was v14 / v32 — now v33). Guide page: 9→13 articles, project
archive added to its site map (was missing entirely), hero CTA descriptions updated,
i18n.js described as the 8-language system it is, v1.0→v1.1. services/index.html
meta and services/roi.html both said "scoping call call" — fixed.

**New regression guards in validate_site.py (now 10 checks):** [9] homepage must link
all 16 project case-study pages (4 flagship + 12 archive rows); [10] the footer
version stamp must match sw.js CACHE_VERSION and the styles.css major — the stale
stamp class of bug can no longer ship.

**Verified along the way:** all 61 deployed routes render with zero console errors,
correct nav and clean visible text (new sweep script); EN i18n dictionary contains no
foreign-language values; the dashboard auth gate renders its honest demo disclaimer;
13-article and 16-project claims match reality; historical dates are legitimate.

### Cycle 19b: CI RESILIENCE — retry the Playwright browser install (2026-11-11)

**What happened:** cycles 18+19 were pushed together (307b665..dc1b810). The Pages
deploy was blocked: in Quality Gates run 12, the "Install Playwright browser" step
stalled for ~10 minutes and failed on GitHub's runner — a transient Chromium-download
flake, not a code defect. All 8 quality gates were skipped as a consequence. The same
8 gates were re-verified green locally from a clean `git archive` of dc1b810 with a
fresh `npm ci` (validate 8/8 · syntax 39 · inventory · sw-precache 68/68 · smoke 16/16
zero console errors · xss · trust · a11y 0 violations), proving the site code is
deploy-ready.

**Fix:** the install step now retries up to 3 times (20s pause between attempts) before
failing, so one bad download no longer blocks a deploy. No site code, content or
versions changed — workflow-only.

### Cycle 19: GITHUB AUDIT — the 3 best missing repos become case studies (2026-11-11)

**The brief:** check all projects on GitHub and include the best ones. All 22 public repos
audited against what the portfolio already carries. 13 of them were already on the site;
the strongest 3 missing ones are now full citizens of the archive (16 projects total):

- **KIP College System** — website + management platform for Kitui Institute of
  Professionals: admissions with reference numbers, student portal (fees, results,
  timetable, materials), lecturer workspace (rosters, marks draft→publish), admin console
  (finance, results moderation, CMS) and an AI study assistant. Next.js 16, TypeScript
  strict, Prisma, PostgreSQL/SQLite. Live public demo (verified 200, 11 Nov 2026) on a
  labelled demo dataset (3 campuses · 28 courses · 12 students — stated as demo data,
  never as production metrics). Unit tests for money math/grading/rate-limiting + 24
  integration smoke checks, per the repo README.
- **Kingston Printing & Branding** — full-stack e-commerce for a Nairobi print shop: live
  product customizer, M-Pesa STK Push/Till checkout, guest ordering, shareable 5-stage
  order tracking, admin dashboard. Next.js 16, Prisma, NextAuth, Netlify Blobs.
  **Honesty check caught:** the README's live URL (kingstonbranding.netlify.app) returns
  404 — status is "delivered; live URL currently offline (checked 11 Nov 2026)", not
  "live". The README also publishes live admin credentials — NOT reproduced on the site;
  owner action queued: rotate/remove them.
- **Defence Africa** — digital presence + lead-gen for a strategic-intelligence
  consultancy on China-Africa security dynamics. React 19, Tailwind 4, shadcn/ui, Vite.
  Live on GitHub Pages (verified 200, 11 Nov 2026).

**Deliberately excluded:** pulsefit (university coursework for a module — solid, 150
tests, but below the production-systems bar of the archive), ai-job-hunter (personal
automation notebook), keja-assets (covered by the Keja AI case study), gadda00 profile
README, two forks (poly-sdk, adk-python), 2023 UML coursework and a 2018 test repo.

**Mechanics:** projects.json 13→16 (priorities renumbered); 3 static bento cards +
noscript entries (KIP + Kingston placed in the client-work cluster after Tapi Learn);
3 case-study pages on the standard template (hero, stats band, meta rail, numbered
narrative, ring prev/next); ring re-linked on 4 existing pages; homepage readout
"15 SYSTEMS LIVE OR SHIPPED · 16 BUILT" + hero stat 12→15 + archive wording + 3 new
strip rows; resume gains 2 client bullets; sitemap +3 URLs; sw vnd-v32.0.0 (68 precache
URLs). Counts reconciled everywhere the old 13/12 appeared (meta description included).

**Bugs caught & fixed in QA:** (1) my card insertion split AgentReplay's opening HTML
tag — cards were crossed; repaired and verified 16/16 in order. (2) Defence card landed
outside #bentoGrid — moved inside. (3) A pre-existing corrupted selector in
smoke_test.js (`:not(idden])` — shipped broken in cycle 17) fixed to `:not([hidden])`.
(4) validate_site.py noscript check couldn't match HTML-escaped names (`&amp;`) — now
unescapes before comparing.

**QA (all run, all passing):** validate 8/8 (1187 links, 16 cards, noscript 16) · smoke
(16/16 visible cards, filters announce "Showing 4 of 16", zero console errors) · a11y 0
violations on projects index, all 3 new case pages + homepage · syntax 39 · sw-precache
68/68 · Client-Work filter shows the 6 client projects · VLM-verified screenshots of new
cards, KIP case page and mobile grid.

### Cycle 18: 8-LANGUAGE UI — global reach, honest partial coverage (2026-11-11)

**The brief:** more missed improvements + more languages. Audit first: three real defects
found in the old 2-language system — (1) `/projects/` carried EN/SW buttons with no
`i18n.js` include, i.e. dead controls; (2) the *English* dictionary's `nav.book` value was
Swahili ("Weka Nafasi ya Ongea"), so EN users got a Swahili nav CTA; (3) the language
switcher existed on only 2 of ~47 public pages.

**8 languages.** English · Kiswahili · Français · Español · Português · Deutsch ·
中文（简体） · العربية — chosen for a Nairobi engineer with a global client base
(Francophone + Lusophone Africa, Europe, LatAm, China, MENA/Gulf). Arabic switches the
document to full RTL (`dir="rtl"`, logical CSS properties, `unicode-bidi: plaintext` for
English paragraphs so punctuation lands correctly; `pre`/`code`/`kbd` stay LTR).

**One self-injecting component, no per-page markup.** `i18n.js` v8 injects a globe-button
language menu into every page's `.nav-actions` (the palette.js pattern), translates the
main nav by href match + any `[data-i18n-key]` element, persists the choice in
`localStorage('vn_lang')`, and on first visit only follows the browser language when it
matches a supported one. Rolled out to all 47 deployed pages with a nav (46 newly added +
home). Command palette gained a "Change language" action.

**Honest coverage, stated up front.** Non-English languages cover navigation and key
interface only; articles, case studies and service copy remain in English. Every
non-English row in the menu carries a translated "partial" tag and the menu footnote says
what stays in English — in the active language. No hreflang/og:locale claims (single-URL
client-side i18n would make them false signals).

**A11y:** role=menu/menuitemradio, arrow + Home/End keys, Esc closes and restores focus,
click-outside close, aria-live switch announcement, coarse-pointer touch targets,
viewport-clamped popover (fixes a mobile clipping bug caught in QA — popover ran 36px off
the left edge at 390px; now clamped to 8px margins). Dead CSS for the old tile toggle
removed from `styles.css`/`home.css`; dead markup removed from home + projects.

**QA (all run, all passing):** validate_site 8/8 (1106 links) · smoke 22/22 incl. raw-HTML
assertions · a11y 0 violations on 14 page/viewport combos **plus** new checks on the
interactive states (open popover, AR RTL full page, ZH mobile popover, FR services) ·
syntax 39 files · sw-precache 65 URLs · FR-stored console-error sweep across 15 pages:
zero errors, menu present and applied everywhere. VLM-verified screenshots: EN menu, FR
applied, AR RTL, mobile menu. Service worker bumped to `vnd-v31.0.0`; palette.js
cache-busted to v12.1.0 sitewide.

### Cycle 16: CASE STUDY RING — every project gets its case-study page (2026-11-11)

**The brief:** the live portfolio on victorndunda.com stays where it is (GitHub Pages — no
Vercel migration), and gets better in place: latest projects on every page including the
resume, a proper projects presence, the good patterns from the v2 Vercel deployment ported
back, a world-class case-study presentation, and better arrangement of all elements.

**Every project now has a case-study page.** Eleven new pages generated under `/projects/`
(FirstLight, Busara AI, AgentReplay, Fraud Detection System, KilimoPRO, Verxlite,
IntelliFlow, Eco Africa Awards, Financial Forecasting Suite, Customer Segmentation Engine,
Hazina Assist) using the research-backed template proven on v2: hero with eyebrow, meta
chips and CTAs → metrics band → **sticky meta rail** (client, domain, year, status, stack,
links) beside a numbered narrative — *01 The mandate → 02 What I built → 03 stage-flow
diagram → 04 outcomes grid with provenance notes* — then CTA and **prev/next ring
navigation** through all 13 systems. Keja AI and Tapi Learn keep their hand-written
flagship case studies, now linked into the ring. All copy is sourced from the v2 data
layer and already-published site content — no invented facts, no invented quotes.

**Verified demo URLs wired in.** The eight project mini-sites deployed during the v2 work
(agentreplay, verxlite, fraud-detection-vn, kilimopro-ai, intelliflow, forecasting-suite,
segmentation-engine, firstlight — all `*.vercel.app`) are curl-verified 200 and linked
from the projects grid, home work cards, and case-study pages.

**Honesty fix:** ecoafricaawards.com no longer resolves (NXDOMAIN via Google and
Cloudflare DoH, checked 2026-11-11). Every "Live at ecoafricaawards.com" claim across
projects.json, the home page, the projects page and the resume now points to the public
GitHub source instead, with the description updated to "shipped to ACLA; source public."

**Home:** the two **approved client quotes** (CHACADOM INVESTMENTS on Keja AI, ACLA on
Tapi Learn) now headline the case-studies section as a testimonials band; every work card
gained "Read the case study →" links and demo URLs; the FirstLight copy was corrected to
the 72-hour decision window; and a real arrangement defect was fixed — the rotated
"IN PRODUCTION" stamp overlapped the category tags on the Keja/Tapi cards (tags now wrap
clear of the stamp zone).

**Resume:** Eco Africa Awards and Hazina Assist added to Selected Projects; "Last
updated November 2026"; the ATS 2-page PDF regenerated from its ReportLab builder with
the same additions (still 2 pages — spacing tightened a notch).

**Plumbing:** projects.json carries case-study links and demo URLs for all 13 systems;
the no-JS fallback lists every case study; sw.js precaches all 13 case-study URLs
(vnd-v29.0.0); sitemap.xml gains the 11 new pages; case-study.css v2.0.0 adds the
layout/rail/flow/outcomes components (responsive down to 390px, reduced-motion safe).

**QA:** validate_site 8/8 PASSED (1044 internal links, zero broken); sw-precache 57/57;
a11y 0 violations desktop+mobile; smoke test 13/13 cards, zero console errors;
Playwright screenshots of every new page + VLM defect inspection (one real defect found
and fixed: the stamp/tag overlap; two false alarms traced to a local service-worker race
and ruled out on clean re-runs).

### Cycle 15: v2 — full TypeScript rebuild on Vercel (2026-11-03)

**The brief:** GitHub Pages had capped the ceiling — "pretty basic ui/ux". The call: rebuild
the whole portfolio in TypeScript, research and apply a world-class way to present projects
and case studies, host on Vercel, stand up live sites for every project that had none, and
update every project description.

**The platform move:** the site is now a **Next.js 16 (App Router) + TypeScript 5 + Tailwind
CSS 4** application, statically generating all 35 routes and deployed to Vercel at
**victorndunda.vercel.app** (branch: `v2`; `main` keeps serving the legacy static site until
the DNS switch — apex A `76.76.21.21`, www CNAME `cname.vercel-dns.com`, both domains
already attached and verified on the Vercel project). This lands the 2026-11-01 review's
hosting recommendation: a header-capable platform with a public-only surface — no
client-side "authentication" theater ships with v2 by design.

**The presentation research, applied:** the winning patterns from award-portfolio and
case-study research — outcome before process, narrative over timeline, real impact with
labeled provenance — are baked into a bespoke case-study template: **mandate → what I
built → stage-flow diagram → outcomes grid → client quote**, with a sticky meta rail
(client, domain, year, status, stack) and next-system navigation. All 13 project
descriptions were rewritten outcome-first.

**The design system:** dark equatorial editorial — near-black ink with a green cast,
acid-chartreuse accent, film grain, dotted survey grid; Bricolage Grotesque display
against Inter body and JetBrains Mono labels; numbered sections with hairline rules;
outlined giant type and index numerals; custom cursor, magnetic CTAs, scroll progress,
underline sweeps, count-up stats and a living "agent field" canvas in the hero (particles
that connect and wake around the cursor; static under reduced-motion). EN · FR · SW
trilingual UI carries over.

**Every project now has a live URL.** Eight systems that had no site — AgentReplay,
Verxlite, Fraud Detection System, KilimoPRO, IntelliFlow, Financial Forecasting Suite,
Customer Segmentation Engine, FirstLight — each got a matching mini-site deployed as its
own Vercel project (agentreplay, verxlite, fraud-detection-vn, kilimopro-ai, intelliflow,
forecasting-suite, segmentation-engine, firstlight — all `*.vercel.app`, live and linked
from the portfolio).

**Content:** all 13 field notes migrated verbatim (with URL remapping) into the new
article template with JSON-LD `BlogPosting`; approved CHACADOM and ACLA client quotes
headline the home page; about/contact/404 rebuilt editorially; sitemap and robots
generated from the data layer.

**QA:** `tsc --noEmit` clean; 34 local routes verified 200/404 as expected with zero
console errors; 10 Playwright screenshots + VLM defect inspection (one real bug found and
fixed: a missing space in the Kiswahili headline split); Vercel production build passed
(35/35 static pages); all 9 live URLs curl-verified 200.

### Cycle 14: v12 "FIELD DRAFT" — bespoke art direction (2026-11-02)

**The brief:** the client judged the UI/UX "below 4/10" — the terminal-console hero and
glassmorphic pricing grid read as a Vercel/SaaS template ("the definitive 2023-24 AI-engineer
cliché" per the design audit). The mandate: make it unique, memorable, 10/10, and ship it.

**The direction — a Nairobi engineer's drafting room:** warm-ink charcoal / cream-paper
palette with solar amber (the Nairobi sun), terracotta and sage; Fraunces expressive serif
for display against Space Grotesk body and JetBrains Mono data labels; everything framed
as engineering documentation — sheet numbers, hairline rules, registration marks, a DWG
title block, and coordinates in the footer.

**The signature piece — the production line:** the terminal console is gone. In its place
a live engineering schematic of an actual production AI pipeline: LISTINGS / DOCS / TXNS
sources feed INGEST → EMBED → RETRIEVE → GENERATE → EVAL → USERS. Amber packets stream
the line; ~18% fail the EVAL gate, turn terracotta and ride the dashed eval loop back
through RETRIEVE — failures caught before users ever see them. Hover / focus / tap any
stage and the readout bar shows its real evidence (87+ listings · 12 counties; 11K+
learners · 38 countries; 84% recall · 1.37% FPR; 281 defects caught in public review).
Click for a traffic burst. Inline SVG with a fully readable no-JS baseline;
reduced-motion, keyboard and screen-reader safe.

**De-templating the rest:** services pricing grid → numbered editorial rows with
dotted-leader spec sheets; case cards → case files with drafting tags and rotated
"IN PRODUCTION" stamps on the live client platforms; every emoji badge/icon → mono
drafting tags and 2-letter codes; section labels → `├ 01 ──` sheet rules; nav CTA →
outlined amber so the hero button owns the solid fill; footer drafting strip with
1.2921° S · 36.8219° E.

**Under the hood:** --v6-*/--v7-*/root token layers all re-mapped to the warm palette
(one namespace each, zero renaming — every surface across every page follows);
app.js particle canvas retired without killing theme/nav/menu/toast (guarded init);
~480 lines of dead v7 console/hero CSS removed, including the load-order rule that had
been pinning hero children to grid column 1; v7 light-token block un-nested from a
missing-brace bug; services.css guide chips re-skinned off the old cyan/purple;
sw vnd-v28 precaches /schematic.js.

**QA (all green before push):** syntax 39/39 · validate_site 8/8 · sw-precache 46/46 ·
smoke zero console errors · verify_order 53/53 · overflow sweep 80/80 clean · axe a11y
every page 0 serious · VLM design audit: hero 9→9.5/10 "bespoke, memorable, senior",
light 9.5/10, mobile 8.5/10, services 9/10 — no template patterns remaining.
Live-verified on victorndunda.com (commit d8096ff, SW vnd-v28 serving).


### Cycle 13: v21 "TRUTH & CONTAINMENT" — security/honesty hardening (2026-11-01)

**The brief:** the 2026-11-01 deep technical re-review found the public portfolio strong (validator/smoke/structure all passing) but the private tooling overstated its protections: a browser-only dashboard described as authenticated/private, an AES vault key persisted in remember-me storage, unsigned forgeable share codes feeding a client-set `paid` state, unescaped innerHTML surfaces, an unreproducible test command, and compliance claims (OWASP/GDPR/WCAG) without evidence. This cycle implements the review's Phase 0–2 core: label the truth, enforce the truth in code, make every gate reproducible.

**P0 — trust boundaries made explicit and honest:**

- **`TRUST_BOUNDARIES.md` + public `/trust-boundaries.html`:** the capability matrix (live / demo / browser-local / manual / client-reported / provider-confirmed / not implemented), the two-mode model (demo default; production designed, not deployed), per-page truth table, and the production upgrade path. Every overstated claim in SECURITY.md, README, IMPROVEMENTS.md, the privacy policy and the dashboard Security section was rewritten to match implementation.
- **`trust-mode.js` (new):** the mode boundary. Demo is the default; production mode requires `VN_TRUST_CONFIG` (backendUrl, ownerApiToken, sessionVerifyEndpoint) and **fails closed** with a blocking configuration error listing exactly what's missing. Ships the reusable visible banner injected on all 7 private/funnel pages (dashboard/portal/payment/invoice/contract/proposal/wizard) — fixed-top over the dashboard's auth overlay, fixed-bottom on site pages (the global nav is fixed, so a body-first bar slid under it; found and fixed during visual QA).
- **Vault key never persisted (`portal-core.js` v3):** the AES-GCM key lives in memory only. Remember-me remembers email + expiry, nothing else; reloading always asks for the password once (login re-derives from the stored salt). A visibilitychange idle check (>30 min hidden) wipes the key and drops the portal to its auth gate without a reload. Legacy v2 records that stored the key are stripped automatically on boot. Funnel pages that sync into the vault show a "workspace locked — unlock to sync" hint instead of silently skipping.
- **Payment state machine:** `due → sent → reported → submitted → verified | rejected → refunded`. A client can only ever `reportPayment` (the old `markPaymentPaid` is now an alias); verified/rejected/refunded are confirm-guarded owner actions in the dashboard with an immutable event ledger per payment (actor, source, from/to, currency, integer minor units, provider ref, idempotency key, note). `totals()` counts **only verified** as paid — reported amounts display separately as awaiting verification. The invoice tool labels its payments `owner-recorded`. M-Pesa stays labelled manual; Flutterwave/Stripe are labelled not-connected placeholders in both UI and copy.
- **Snapshot codes v2 (`VN2.…`):** versioned schema with issuedAt/expiresAt (7 days), nonce, SHA-256 checksum over a canonical payload, and a 256 KB size cap. Import validates everything, flags duplicate nonces (replay), and **always stores the snapshot unverified with every payment downgraded to `reported`** — the client's claim is preserved as `claimedStatus` for the audit trail. Legacy VN1 codes still import, with a louder warning.

**P1 — correctness under hostile input, and gates that reproduce:**

- **DOM-XSS elimination:** one audited escape function for the dashboard; the invoice table, leads list, social composer and the entire payment page were rewritten with DOM APIs/textContent (package name, client name, timeline, brief ids, imported-snapshot fields never touch string HTML); GitHub links and mailto/WhatsApp hrefs sanitize user data. Proven by `test_xss_fixtures.js` — the review's full payload set (img-onerror, script-close, javascript:, quote/backslash/newline, 10k strings, invalid Unicode) across six surfaces.
- **`data-inventory.json` + `test_data_inventory.js`:** every storage key (32) and outbound endpoint registered with purpose/PII/retention/encryption/deletion; CI fails on unregistered additions (it caught two missed keys in development). The privacy policy was rewritten from this inventory — the old "theme preference only" storage claim is gone.
- **Reproducible quality suite:** `package.json` + lockfile (playwright 1.57.0, axe-core 4.10.2) and a shared self-hosting static server — `npm ci && npm test` runs validator → syntax → inventory → SW → smoke → XSS → trust from a clean checkout. `.github/workflows/quality.yml` runs the same chain in CI and **deploy.yml is gated on it** (previously only the static validator ran before deploy).

**P2 — service worker, accessibility, deployment hygiene:**

- **SW vnd-v27.0.0:** install now fails on missing precache assets (the swallow-and-warn catch is gone); the never-cache list covers the entire private funnel; `test_sw_precache.js` validates all 45 URLs + private-route exclusion in CI.
- **Accessibility gate + real fixes:** new axe-core audit at desktop and mobile widths (measuring the final rendered state — animations frozen, reveals forced). Fixed: muted-text contrast below 4.5:1 on tinted panels (`--text-dim`/`--v6-text-dim` bumped in both themes), the booking day picker's `role="grid"`-without-rows (critical), underlined accent links in text blocks. 14/14 page-viewport combinations now pass with zero serious/critical violations; VLM panel confirms the muted-text redesign still reads as intentional design (9/10 both themes).
- **`.env.example`** documenting the production-mode configuration surface; **`IMPLEMENTATION_NOTES.md`** (architecture decisions, migrations, rollback, known limitations); **`QA_REPORT.md`** (gate evidence + acceptance-criteria mapping).

**Numbers:** 8/8 gates green · 761 internal links validated · 38 JS files parse · 32 storage keys inventoried · 45 SW precache URLs verified · 13/13 XSS fixtures clean · 20/20 trust-boundary proofs · 14/14 a11y combos clean · 7 pages banner-labelled · sw vnd-v26 → **vnd-v27**.

### Cycle 12: UI v9 "LIVING SHELL" — the typeable hero (2026-10-31)

**The brief:** "choose and make a more unique and better hero… also make other discoverable improvements you discover." The v8 console was scored 10/10 for execution but the design audit's #1 unmet recommendation was personality: "the terminal must feel like a living shell… the terminal should accept typed input." A static terminal is now a common dev-portfolio trope; the particle-web background was outright template cliché.

**The fix — the console becomes a REAL shell, and the canvas becomes a system map:**

- **Typeable production shell (`v7.js` §4 rewritten):** a boot sequence streams in, then a genuine prompt accepts commands — `help`, `whoami`, `projects`/`ls`, `stack`, `metrics`, `contact`, `book` (opens the scheduler), `theme` (toggles light/dark), `history`, `neofetch` (ASCII constellation art + key/value system card — the dev-culture easter egg), `sudo hire-me` ("permission granted ✓ → /book/"), `clear`. Unknown commands get terminal-authentic `command not found` feedback. Full command history with ArrowUp/Down, log pruned at 60 lines, Escape blurs.
- **Tap-friendly:** suggestion chips (help · projects · neofetch · book) under the body — mobile users run the shell without typing a character; console click focuses the input (never steals text selections); input is 16px on mobile so iOS doesn't zoom on focus.
- **a11y:** console drops `aria-hidden`; log is `role=log` with `aria-live=polite` attached only AFTER boot (no screen-reader spam during typing); labelled input; reduced-motion users get the boot instantly and keep a fully working shell — user-typed input is the user's own motion.
- **Routing constellation canvas (`app.js` §1 rewritten):** the drifting particle web (particles.js cliché) is replaced by a stable nearest-neighbour topology of glowing brand-colored nodes mirroring the logo mark, with bright packets that ROUTE node-to-node along edges and pulse each node on arrival — data flowing through production systems. Same public API as the old system, so the offscreen-pause observer, resize debounce and mouse hooks kept working; reduced-motion draws the static topology once.
- **Proof chip cycles (`proof-chip.js` v19):** instead of one static "Currently live" project, it now crossfades through every live project every 5.2s (paused when the tab is hidden; static under reduced motion).
- **Mobile fold optimization (measured):** at 390×844 the CTA bottom sat at 895px — 51px below the fold. Trimmed hero vertical overhead → primary CTA now visible without scrolling on all mobile widths (813px @390, 762px @414).
- **Polish:** console `:focus-within` glow (the whole terminal wakes when you type), neofetch grid styling, dim output class, print + reduced-motion safety for every new surface.
- **QA:** validate 8/8, smoke 18/18 zero console errors, order 53/53, viewport sweep 80/80; NEW `scripts/shell_test.js` — 18/18 functional checks (boot, every command class, chips, history recall, book navigation, theme toggle, log pruning, canvas painting, zero JS errors). VLM jury: **hero 10/10 ("flawless execution across all viewports and themes"), concept uniqueness 10/10 ("best-in-class for AI/engineer portfolios… moves beyond the VS Code-screenshot cliché into experiential design").**
- `sw.js` vnd-v25 → **vnd-v26.0.0**.

### Cycle 11: UI v8 "TEN-POLISH" — The 8.5-to-10 Pass (2026-10-31)

**The brief:** "make it better more and more.. take it from 8.5 to 10." After Cycle 10 the site sat at 8.5/10 (VLM jury). Three fresh VLM design audits (home, subpages, mobile+light) located the ceiling: homepage hero 9.2 with "safe, sidebar-sized" signature console, subpages regressing to ~7.8 vs the homepage, mobile tile/grid bugs, light-mode contrast at the AA floor.

**The fix — a v8 layer appended to `v7.css`/`v7.js` (~420 CSS / ~230 JS lines, no new requests, no page rewiring):**

- **Hero signature supersized** — console grows to a 600px co-equal stage (grid rebalanced 1.04/.96) with ambient cyan/violet glow pool, softer traffic lights, richer command sequence (`--status` output + language sparkbars `EN ████████ SW █████ FR ██████`, a second `victor --audit --risk` command with amber flags) and a **system readout foot** (`shell: production · stack: RAG/agents/forecasting/fraud · status: shipping`). Headline gets three-weight contrast: bold "I build AI systems" / light "that" / gradient "run in production."
- **CTA hierarchy** — exactly ONE solid button per view: hero CTA keeps the fill, nav "Book an Assessment" demotes to a quiet ghost chip, hero secondary becomes a readable glass button. Magnetic hover on hero CTAs, nav CTA and FAB.
- **Motion system** — cross-document **View Transitions** (`@view-transition`, reduced-motion aware), 2.4deg card tilt on bento/blog/case/work cards, lerped cursor signal ring (desktop/fine-pointer only), nav-link underline that grows from the left.
- **Subpage elevation (the 7.8 → 9.0 fix)** — blog index: first card spans two columns with gradient rule + larger editorial type; category-coded tags (cyan AI / amber engineering / violet research / emerald agri) with left accent borders; per-card generative dot-field texture with mask fade; byline pattern with arrow slide affordance; excerpts line-clamped. Projects bento: 3-tier type scale (1.45rem/700 titles, 500 taglines, dim clamped descriptions), glowing active filter pill, status-dot pulse on hover, soft gradient in visual voids. Case studies and articles keep the unified card system.
- **Editorial reading layer** — article pages get a gradient drop cap on the opening paragraph, pull-quote treatment for blockquotes (gradient wash + larger type), 740px measure, breathing paragraph rhythm.
- **Light mode to AA+** — terminal floats on a real shadow with slate border and 7:1-class text, LIVE pill and dots darkened, nav ghost CTA legible (white chip, dark text), active nav pills clearly tinted, cards get real elevation, kicker/badge contrast floors.
- **Mobile fixes (measured, not guessed)** — the EN·FR·SW stat tile blew its grid track (349px min-content in a 286px wrap): text-valued nums now clamp to 1.12-1.32rem and tiles wrap 2+1 cleanly; "Currently live" proof chip wraps to two lines instead of ellipsizing the project name; console gets a deliberate compact treatment (not a shrunk desktop); 40px nav tap targets; FAB clearance via body padding.
- **Global polish** — cyan `:focus-visible` rings with 3px offset everywhere, unified 12px button radius, 18px nav icons, print/reduced-motion/old-browser safety for every new effect.
- **QA** — validate 8/8 (744 links), smoke 18/18 zero console errors, order 53/53, viewport sweep 80/80 clean (17 pages × 360/390/768/1280/1440). VLM defect loop: 3 rounds (mobile tile blowout, light CTA legibility, chip truncation — all measured with Playwright geometry and fixed). **Final VLM panel: 9.8/10 overall — desktop hero 10/10, article 9.5, mobile 9.5, light mode 10/10 ("production-grade, visually striking… flawless responsive behavior").**
- `sw.js` vnd-v24 → **vnd-v25.0.0**.

### Cycle 10: UI v7 "SIGNAL" — Site-Wide Design System Upgrade (2026-10-31)

**The problem:** the homepage carried a premium v6 layer while every subpage ran on the flat base stylesheet — users clicked from an atmospheric homepage into pages that felt like a different, older site. VLM design audit (before screenshots) scored the site 6.5/10: "well-executed template clone," flat cards "floating in a void," dated animated gradient text, low-contrast contact section, zero visual AI-engineer personality.

**The fix — one unified design layer on every page (`v7.css` + `v7.js`, ~1,000 lines CSS / ~200 lines JS):**
- **Atmosphere everywhere** — the aurora field (cyan/violet/emerald + a warm amber source), engineering grid and edge-faded mask now render on all 44 pages, not just the homepage.
- **Homepage hero redesigned** — asymmetric two-column stage (copy left, signature piece right): a **live production console** (`victor --status --production`) with typing animation, CRT scanlines, LIVE pill and blinking caret, streaming only facts already on the page (keja.app 87+ listings · 12 counties; tapi 11K+ learners · 38 countries; EN·FR·SW; 13 systems). Calmer accent-phrase gradient (single 9s drift replaces the 4s rainbow loop).
- **Unified elevated card system** — one recipe for all 14 card types (work/case/offer/blog/bento/contact/about/svc/pkg/resume/jobs/guide/newsletter/booking): two-tone surface, inner top highlight, layered shadow, cursor-tracked spotlight glow (delegated pointer listener — works on async-rendered bento + blog cards), lift + hairline on hover.
- **Typography** — Space Grotesk display headers site-wide (font link upgraded on every page), tighter/larger H1 scale, JetBrains Mono for kickers/metadata/labels, gradient-ruled article H2s.
- **Navigation** — deeper frost + saturate, gradient hairline (brighter after VLM pass), active-page squircle pill, glowing logo mark, frosted mobile panel.
- **Buttons** — brighter primary with inner highlights + crisp two-layer shadow; ghost buttons gain an animated gradient border on hover and now read as buttons at rest on cards.
- **Motion system** — staggered `v7-reveal` entrances (gated on `html.v7js` so no-JS/crawlers always see content), self-drawing section rules, cascade-in bento cards, all `prefers-reduced-motion`-safe with a never-stuck safety net.
- **Legibility fixes from the VLM audit** — contact values/labels lifted from "looks disabled" grey to readable, metric labels enlarged, hero subhead brightened, booking-CTA contrast raised, "Most popular" badge re-anchored inside its card.
- **Contact grid rebuilt** — deliberate 2+3 hierarchy (email + WhatsApp get roomy cards, socials form an equal compact row), email renders on one line at every viewport (was breaking mid-word on live).
- **Pre-existing mobile overflow bugs fixed** — resume cert grid (inline `1fr 1fr` couldn't shrink below min-content, 498px > 390px on live) collapses to one column ≤640px; `html, body { overflow-x: clip }` (no scroll container — sticky TOCs unaffected) ends the liquid-bg bleed on `/book/`.
- **Footer** — gradient top hairline, mono column headers, version stamp (`ui v7 "signal" · sw vnd-v24`).

**Scope of wiring:** `v7.css` + `v7.js` injected into 46 HTML pages (all user-facing pages; redirect stubs excluded, admin/dashboard intentionally untouched), Space Grotesk added to every Google Fonts URL, **`sw.js` vnd-v23.0.0 → vnd-v24.0.0** with `/v7.css` + `/v7.js` pre-cached.

**QA:** `validate_site.py` 8/8 (744 links); `smoke_test.js` PASS, zero console errors; `verify_order.js` 53/53 (metric-chip accent border, DAG stages, hex visual, ordering all intact); **overflow + JS-error sweep 80 combos (17 pages × 5 viewports 360–1440px) CLEAN**; mobile (390px) + light mode VLM-reviewed PASS; final VLM before/after verdict: **6.5 → 8.5/10, "bespoke product, not a template"** — defects found and fixed along the way: hero grid-area overlap (P0), email mid-word break (P0), orphan contact card, faint card strokes, weak nav hairline.

### Cycle 9: The October 2026 AI Briefing — 3 Researched Essays + Shareable Branded PDFs (2026-10-30)

**Three new long-form essays, written as a branded series ("The October 2026 AI Briefing"), grounded in dated primary sources:**
- **`/blog/articles/state-of-ai-october-2026`** — "The State of AI, October 2026: Capability Stopped Being the Bottleneck." The three-lab frontier race (2.7% top-model margin), the jagged capability frontier (IMO gold vs 50.1% analog-clock reading; OSWorld agents 12%→66%, still failing 1-in-3), 88% org adoption vs rare profit, the ~$700B/5-company compute buildout with its physical limits, and the EU/US regulatory calendar (AI Act enforcement powers from 2 Aug 2026; Annex III high-risk moved to 2 Dec 2027 by the Digital Omnibus).
- **`/blog/articles/agents-in-production-2026`** — "Agents in Production: Notes from the 2026 Hype Cycle." A builder field report: the demo-to-production gap, the stack beneath the chat as practiced on Keja AI (Trust Score pipeline, 70 listings ≥80 in public trial) and Tapi Learn (24/7 Career Coach, 11,000+ learners, 38 countries, 4.8/5 client-reported), context engineering (52.5%→65.5% with tools/context alone), non-developer agent adoption, and the year's surviving playbook.
- **`/blog/articles/africa-ai-view-from-nairobi`** — "The View from Nairobi: Africa Is Not Waiting for AI." Kenya's National AI Strategy 2025–2030, the Talent Nation million-engineer story (63,000+ applications), language as moat (EN·SW·FR products with local trust infrastructure), the honest infrastructure constraints, and M-Pesa-style leapfrog logic into the agent era.
- All external facts are sourced and dated — Stanford HAI 2026 AI Index, the State of AI Report 2026 (8 Oct 2026), The Verge late-October reporting, the EU AI Act application timeline, Reuters/Bloomberg bubble reporting, Tech In Africa — each page closes with a sources block; client metrics keep their public-trial/client-reported qualifiers everywhere.

**Social-share PDFs (the requested X/LinkedIn share format):**
- **`blog/articles/<slug>.pdf`** ×3 — dark-editorial brand design (720×1020, vector text via Playwright + Paged.js): gradient-title cover, flowing chapters with stat bands and pull-quotes, and a back cover carrying the series index, sources + method note, author card and share CTA. ~438–528 KB each; every article page carries a "Download shareable PDF" chip; copies delivered in `download/` with HTML sources in `download/article-pdf-sources/`.

**Per-essay OG cards + wiring:**
- **`og-<slug>.png`** ×3 (2400×1260 @2x, site brand) — links shared to any essay unfurl an essay-specific card; `og:image`/`twitter:image`/Article JSON-LD `image` aligned 1:1 on all three pages.
- `posts.json` 10 → **13 posts** (new essays first); blog `<noscript>` list extended; `sitemap.xml` +3 URLs (0.7); **`sw.js` vnd-v23.0.0** with `/blog/`, `posts.json` and all three articles pre-cached.
- **Blog index 360px fix** (pre-existing, surfaced by the new overflow pass): `.blog-grid` columns use `minmax(min(350px, 100%), 1fr)` — cards no longer overflow the 360px viewport.

**Launch pack archive:** `marketing/oct2026-ai-briefing/READY-TO-PASTE-POSTS.md` — per essay: X single + 4-post thread (all 15 X posts pre-validated ≤280 chars, links=23/newlines=2) + LinkedIn document-post caption + posting mechanics.

**QA:** `validate_site.py` 8/8 (744 links, +57); `smoke_test.js` PASS, zero console errors; `verify_order.js` 53/53; horizontal overflow 360/390/768/1280px = zero on all three articles + blog index (after fix); PDF pipeline: `poster_validate` PASS ×3, `pdf_qa` no content/fill/metadata failures (line-wrap punctuation warnings only), programmatic content+pixel checks PASS (key strings, per-page word counts, no blank pages, cover lit-fraction, clipping sentinel), VLM review PASS on covers, body pages, source blocks and back covers.

### Cycle 8: Social-Launch Support — Approved Client Quotes On-Site, Per-Case OG Cards (2026-10-29)

**Approved client testimonials on the money pages:**
- **`/projects/keja-ai/` + `/projects/tapi-learn/`** each gained a "What the client says" quote card between the results pull-quote and the transfer section — client-approved wording (confirmed October 2026), org-level attribution (**CHACADOM INVESTMENTS**, **ACLA**), grounded strictly in the same dated metrics the pages already cite (70 listings certified above 80 in public trial; 11,000+ learners · 38 countries · 4.8/5 client-reported). No named-person attribution anywhere on-site — only what the orgs signed off.
- New shared component **`.cs-quote`** in `projects/case-study.css` (v1.0.0 → **v1.1.0**, cache-busted on both pages): glass card, accent-2 left rule, uppercase label, italic quote, org-highlight attribution — inherits existing design tokens, print- and reduced-motion-safe.

**Per-case OG cards (the social-launch support layer):**
- **`og-keja-ai.png`** and **`og-tapi-learn.png`** — 1200×630 rendered at 2× (2400×1260) Playwright cards in the site brand: logo mark, client/trial chip, gradient product title, one-line sub, three-stat band (87+ · 12 · 70 / 11,000+ · 38 · 4.8/5), mono footer with the case URL. Every case-study link shared from the LinkedIn/X launch posts now unfurls a case-specific card instead of the site-wide generic.
- Both case pages' **`og:image` + `twitter:image`** point at their dedicated cards; added `og:site_name`, `og:locale`, `og:image:width/height/alt`, and the previously missing `twitter:title`/`twitter:description`; **Article JSON-LD `image`** updated to match (all three signals now agree).

**Launch copy archive:**
- **`marketing/oct2026-launch-pack/READY-TO-PASTE-POSTS.md`** — the full launch pack (Keja AI + Tapi Learn case-study posts, FirstLight launch posts, both approved quotes + short variants, posting playbook) in ready-to-paste markdown, generated 1:1 from the same source as the delivered DOCX; all 14 X posts pre-validated ≤ 280 characters (links counted as 23, blank lines counted conservatively), LinkedIn posts ≤ 3,000 characters, client-reported labels preserved everywhere.

**Wiring:** `sw.js` `CACHE_VERSION` → **vnd-v22.0.0** (both precached case pages + case-study.css must refresh for returning visitors).

**QA:** `validate_site.py` 8/8 (687 links); `smoke_test.js` 18/18, zero console errors; `verify_order.js` 53/53; programmatic overflow check on both case pages at **360/390/768/1280px — zero overflow** (added 1280 desktop pass); quote-card + OG-image pixel-content checks; OG card dimensions verified 2400×1260.

### Cycle 7: Money Surfaces — Long-Form Case Studies, Risk-Reversal Strip, Search Structured Data (2026-10-29)

**Two flagship client engagements now have full written case studies — the highest-leverage conversion assets on the site:**
- **`/projects/keja-ai/`** — "Real-estate intelligence & trust infrastructure — a 7-stage platform now in public trial." Problem framing, the five constraints that shaped the build, the 7-stage lifecycle rail (Discover→Verify→Analyse→Finance→Invest→Transact→Manage), what was built (Ask Keja AI assistant, per-listing investment scoring, title & document verification, market data & trust infrastructure), a results table with dated trial metrics (87+ listings, 12 counties, 70 at Trust ≥ 80, EN·SW·FR), a pull-quote, and a "What this means for your business" transfer section that sells the *pattern* to marketplace/data-rich/regulated buyers. Closes with a Book-the-assessment CTA and a next-case link to Tapi Learn.
- **`/projects/tapi-learn/`** — "Multilingual AI learning that reached 11,000+ learners in 38 countries." Same narrative architecture, EdTech angle: 24/7 AI Career Coach, EN·FR·SW NLP pipeline, personalized recommendations, opportunities board — with client-reported qualifiers preserved on every metric and a transfer section aimed at learning/community/multilingual products.
- New shared design system **`projects/case-study.css`** (v1.0.0): article typography, stat bands, build grids, lifecycle rails, verdict tables, takeaway callouts, CTA band, print styles, reduced-motion guard — ready for future case studies.
- **Wiring:** `projects.json` gained a `caseStudy` field (keja-ai, tapi-learn); the bento renderer turns it into a first-class "Read the full case study →" chip (same-tab, styled distinct from external links); noscript fallback lists the case-study links; both pages added to `sitemap.xml` at priority 0.9; **sw.js precaches both pages + the CSS** (offline-readable conversion assets) with `CACHE_VERSION` → **vnd-v21.0.0**.

**Homepage conversion upgrades:**
- **Keja AI joins the Case Studies section** as the lead card (4 flagships now: Keja, Tapi, Verxlite, FirstLight); both client-platform cards' primary CTAs flip from "Live Product ↗" to **"Read the full case study →"** — internal depth beats external bounce for warm leads. The Work section's Keja and Tapi cards also gained case-study links.
- **Risk-reversal / guarantee strip** added under How It Works — the four objections that stop consults from signing: *Fixed scope, fixed price · You own everything · Milestone delivery (30/40/30) · No lock-in.* Terms verified 1:1 against rate-card, contract, and FAQ copy.
- **Hero stat corrected & upgraded:** "6 production AI systems shipped" → **"13 AI systems designed, built & shipped"**, matching the 13-project archive the site has shown since Cycle 3.
- **Section numbering bug fixed:** About (04) and The Work (05) were numbered out of DOM order — now sequential 01–09.
- `home.css` cache-busted **v12 → v13** (guarantee strip styles).

**Search-engine money (structured data):**
- **`ProfessionalService` JSON-LD on the homepage** — provider, areaServed, priceRange, and an OfferCatalog of the three engagement models ($2,500 Assessment · $12,000 Starter · $35,000+ Big Projects) with honest descriptions.
- **`FAQPage` JSON-LD on `/services/faq.html`** — all 18 rendered Q&As (12 from `data.json` + 6 v18 extras), verified to match the visible accordion 1:1 (Google requires markup parity with on-page content); the deep-link and search-filter behavior is untouched.

**QA:** `validate_site.py` 8/8 (**687** internal links, up from 638 — validator homepage-count regex widened for the new wording); `smoke_test.js` 18/18; `verify_order.js` extended to **53 checks** — new assertions cover the 4-card case section, guarantee strip, hero stat, section numbering, ProfessionalService + FAQPage schemas, both case-study pages' content and cross-links, and the bento case-study chips (two href-in-textContent method bugs fixed with selector-based checks) — **53/53 PASS**; programmatic horizontal-overflow check at 360/390/768px across home/case-studies/projects: zero overflow; VLM visual review of both case studies (desktop + mobile) and homepage sections: PASS after re-verifying two false alarms at native scale.

### Cycle 6: Resume Claims Trim & Summary Rewrite (2026-10-28)

**Owner-requested removals (resume page + PDF):**
- **"Africa AI Future Awards nominee (2026)" removed from the resume entirely** — from the professional summary, the Keja AI engagement bullet, the Selected Projects entry, and the Certifications & Recognition list. Rationale: a *nomination* for a ceremony that hasn't happened yet (27 Nov 2026) reads as a weak, unverifiable claim on a formal document; the homepage and case-studies directory keep the badge where it works as marketing. Resume meta description and `og:description` de-award-nominated to match ("Keja AI (7-stage real-estate platform, public trial)").
- **"Author of 10 long-form technical articles (22,000+ words)" removed** — the word/quantity count is the kind of self-graded metric a resume is stronger without; the blog link, the 8 SMB guides line, and the Research & Publications section still cover writing credibility.

**Professional summary rewritten:**
- The old summary was a ~250-word single-paragraph project dump that re-listed every build with full metrics, burying the positioning. New summary (~130 words) leads with what Victor *does* — "designs and ships production AI — multi-agent platforms, RAG systems, and applied machine learning — with a bias for systems that survive real-world constraints: low bandwidth, low-end devices, and multilingual users" — then carries only the strongest proof points (Tapi Learn 11K+/38 countries, Keja AI public trial, Busara/KilimoPRO/AgentReplay one-line each, RBA/NSSF/Enwealth foundation) and closes with availability.

**PDF regenerated** (`Victor-Ndunda-Resume.pdf`, still exactly 2 pages, 46 KB, ATS single-column FreeSerif): same removals applied, summary harmonized 1:1 with the page, the orphaned "CERTIFICATIONS & RECOGNITION" header renamed **"CERTIFICATIONS & LANGUAGES"** to honestly describe its contents. Download links cache-busted **v12 → v13** (nav, hero CTA, references note).

**QA:** `validate_site.py` 8/8 (638 links), `smoke_test.js` 18/18, `verify_order.js` 29/29 — including two new negative assertions (resume must not mention the award nomination or the article-count claim) so the removals are enforced on every future pass. `pdf_qa.py` clean (the single "cover not full-bleed" warning is the known resume false-positive), VLM layout review of both pages PASS.

### Cycle 5: Studio Pass — OG Image Refresh, Homepage Completeness, Mobile Case-Studies UX, Print Guard (2026-10-28)

**Social-sharing image brought in line with the current positioning:**
- `og-image.png` still introduced Victor as **"AI Engineer & Founder"** with Busara AI / KilimoPRO pills — the exact framing the identity pass retired. Every WhatsApp, LinkedIn, X and iMessage preview of every page carried the outdated card. Regenerated at 1200×630 in the site's design language (dark gradient, cyan→purple accent, glass pills): **"Victor Ndunda — AI Systems Engineer"**, tagline "Production AI — multi-agent platforms, RAG, fraud detection — designed, built, evaluated & maintained end-to-end", status chip "AI that works beyond the demo", and pills reflecting the 2026 portfolio: **Keja AI (award-nominated) · Tapi Learn (11K+ learners) · AgentReplay (open-source) · Busara AI**, plus victorndunda.com and "Nairobi, Kenya". Rendered via headless-browser capture from an HTML/CSS source (text stays crisp, no AI-image drift), palette-quantized **105 KB → 29 KB** with a clean VLM quality pass (no banding, no artifacts). Same filename — all ~40 pages' `og:image` references and the SW precache pick it up via the cache bump.

**Homepage Work section now honors its own promise:**
- The section copy says *"Live client platforms lead"* — but only Keja AI was featured; **Tapi Learn**, the other live client platform (11,000+ learners, 38 countries, 4.8/5 — client-reported), appeared only in the Case Studies strip. Added a **Tapi Learn featured card** directly after the Keja flagship (emerald `.work-badge.tapi` styling, metrics row 11K+ / 38 / 4.8★ with client-reported qualifiers, AI Career Coach + EN·FR·SW NLP copy, "Live Product" + "Discuss a similar build" CTAs), data reconciled 1:1 with its `projects.json` entry — no invented stack or numbers.
- Bento spans rebalanced for the 8-card deck: flagship (full-width) → Tapi + FirstLight → AgentReplay + Fraud → Verxlite + Busara pairs → KilimoPRO closes full-width (was: three consecutive full-width cards at the tail). Mobile (≤1080px) unaffected — all featured cards stack full-width.

**Case-studies page mobile UX (review findings):**
- The 8 filter pills wrapped into a cramped 4–5-row cluster at phone widths. On ≤700px they now form a **single horizontal scroll rail**: `nowrap` + `overflow-x` + scroll-snap points, hidden scrollbar, and a right-edge mask fade — the native app chip-bar pattern.
- **Evidence chips compacted on phones** (`.metric-chip`, `.card-tags`): same data, tighter font/padding rhythm, reducing the wall-of-tags effect the review flagged on dense cards (Fraud, Keja).

**Print/reliability guard (site-wide):**
- `content-visibility: auto` (the `.cv-auto` scroll optimization) can render as **empty placeholders in paged media** — printing or PDF-saving a page could lose entire sections, and full-page captures by crawlers/preview bots showed voids. The `@media print` block now forces `content-visibility: visible` for `.cv-auto`, and cards (`work-card`, `case-card`, `offer-card`, `resume-card`, `bento-card`, `about-card`) get `break-inside: avoid` so project cards never split across pages.

**Cache hygiene:**
- `home.css` content changed in Cycle 4 but still shipped as `?v=11.0.0` — returning visitors would miss the Keja/FirstLight badge styles. Bumped to **v12.0.0**; `styles.css` print block → **v14.0.0** across all 39 pages (verified: no stray version params); `sw.js` → **vnd-v20.0.0** so the precached shell (both CSS files + `og-image.png`) refreshes on first visit.

**Repo metadata:** GitHub description updated to the AI Systems Engineer positioning with the 2026 client platforms (Keja AI, Tapi Learn) + descriptive topics.

### Cycle 4: Identity Harmonization, Resume Overhaul & Latest-First Portfolio (2026-10-28)

- **Site-wide identity harmonization:** "AI Engineer & Founder" → **"AI Systems Engineer"** across 10 blog articles, `posts.json`, 8 service guides, `services.js` JSON-LD, the proposal signature block, the PWA manifest and the vCard TITLE; i18n hero rotation word Founder → Builder (Swahili Mwanzilishi → Mjenzi); `app.js` typewriter taglines moved to creator/builder phrasing; README + social-strategy bios de-founder-ified.
- **Resume page full overhaul:** repositioned to AI Systems Engineer & Consultant (umbrella role, 2022–Present) with the 2026 client wins (Tapi Learn/ACLA, Keja AI/CHACADOM award nominee, FirstLight) leading; formal experience from the original CV merged in (Research Intern — Retirement Benefits Authority 2024; Data Analyst Intern — Enwealth Financial Services 2022; Administration Intern — NSSF 2020–21); new **Research & Publications** section; Data & Analytics skills row; German added to languages; education corrected to 2018–2024. Busara AI & KilimoPRO retitled **"Creator & lead engineer"** — not Founder. Regenerated `Victor-Ndunda-Resume.pdf` (2 pages, ATS-friendly FreeSerif, 47 KB — was 300 KB); dead kilimo.pro link swapped for GitHub.
- **Projects directory, latest first:** `projects.json` reordered so 2026 work leads (Keja AI, FirstLight, Tapi Learn, AgentReplay, Verxlite, Fraud Detection), Busara AI / KilimoPRO follow the client work; priorities renumbered 0–12; Keja's Africa AI Future Awards nomination surfaced (gold badge + metric); **FirstLight card redesigned** with a dedicated geo-hex H3 visual (was reusing Busara's DAG pipeline art — the source of the "looks bad" card); metric chips gained an accent left border; roles retitled 'Creator & lead engineer'; noscript fallback synced to the new order.
- **Homepage:** Keja AI promoted to **flagship** with the 7-stage transaction-lifecycle visualization and award-nomination copy; Work section retitled "Shipped systems, latest first."; FirstLight promoted from More Projects; Hazina Assist added to More Projects; About "currently building" refreshed; JSON-LD jobTitle → 'AI Systems Engineer' and `worksFor` de-founder-ified.
- `sw.js` → vnd-v19.0.0 (this cycle's shell).

### Cycle 3: Portfolio Review Implementation — New Projects, Accessibility, Evidence & Quality Gates (2026-10-28)

**New projects (11 → 13):**
- **FirstLight** — Geo-AI decision layer for disaster response: damage & flood detection, Uber H3 need-score zoning, Dijkstra routing on post-event road graphs, human-in-the-loop review queue, hash-verified sitreps. Verified details from github.com/gadda00/firstlight (created 2026-10-28); live demo at gadda00.github.io/firstlight. Featured (priority 1) with "New · Public Demo" badge and demo-vs-operational honesty ("simulated, provenance-labeled data").
- **Hazina Assist** — added as an explicitly-labeled "In Development" placeholder (new `dev` status with pulsing slate dot + legend entry); repo/demo links intentionally omitted until the public milestone. No invented metrics.
- Homepage "More Projects" grid gains a FirstLight spot-card (live demo + GitHub).

**Evidence-led case studies (review rec #2):**
- Project cards now render a **metrics chip row** — measurement context included, not bare numbers: Tapi Learn ("11,000+ learners *(client-reported, Oct 2026)*", 38 countries, 4.8/5 client-reported, EN·FR·SW) and Keja AI (7-stage lifecycle, 8 workspaces, 87+ listings *(public trial, Oct 2026)*, 70 listings Trust ≥ 80, 12 counties) plus every other project's existing metrics (41 chips total).

**Consistency & counts (review rec #1):**
- Homepage archive copy reconciled: "Three of the six shipped production systems… The full archive — 13 projects spanning client builds, platforms, data-science work, and open-source tools…" (was "All six live here" while the projects page listed 11).
- `scripts/validate_site.py` now **fails the deploy** if the homepage count drifts from projects.json.

**Accessibility (review rec #4):**
- Removed **duplicated `aria-current="page"`** from 15 pages (home, services, resume, blog, 12 articles, projects — the v18 propagation wrote it twice; invalid HTML).
- Project **filter buttons** now expose `aria-pressed` state and toggle it on click; `type="button"` added.
- Filter/search results **announced to screen readers** via a polite live region ("Showing 4 of 13 projects").

**Robustness & hardening (review rec #5):**
- `<noscript>` fallback extended with FirstLight + Hazina — the no-JS/crawler path lists all 13 projects; a CI check now fails if it drifts from projects.json.
- Project data fetch switched to a **relative path** (`projects.json`) so alternate base paths / GitHub Pages sub-deploys can't break it.
- Card rendering **escapes all data fields** and **validates link protocols** before they reach href (defense-in-depth for future data edits); load failures now offer a **Retry** button instead of a dead end.

**Quality gates (review: deployment quality gate):**
- `scripts/validate_site.py` (stdlib-only): JSON validity + required fields + statuses, duplicate attributes/ids, noscript sync, internal-link resolution (635 links), fetch-path check, count sync, title/meta on main pages — wired into **deploy.yml as a `validate` job that gates Pages deployment**.
- `scripts/smoke_test.js` (Playwright): 18 browser checks — 13 cards render, filter/search behavior + announcements, FirstLight/Hazina content, metrics chips, homepage wording, zero console errors, well-formed GitHub API URLs.

### Cycle 2: Optimized Pricing Ladder, 4 New Pages, E-Signature, Instalments & Demo Portal (v18, 2026-10-15)

**Pricing optimization (owner-delegated, research-based):**
- **Starter Build: $10,000 → $12,000 / KES 800K → KES 960K** (+20% margin; sits mid-band of the 2026 custom-build market $5K–$30K). Conversion protected with a NEW **3-instalment plan — $4,200 × 3 (KES 336K), no fees** — offered in the wizard, proposal generator, payment page, portal payment plans, FAQ, homepage and rate card. Care stays $1,400/mo.
- **Big Projects: from $28,000 → from $35,000 / KES 2.2M → KES 2.8M** (floor raised to signal program class — the 2026 agent-program band is $15K–$60K; $28K under-sold it) while **care drops $6,000 → from $5,000/mo (KES 400K)** (friendlier recurring commitment). Net first-year at entry tiers is ~revenue-neutral; the ladder reads stronger. Quarterly care billing now takes 10% off.
- **Needs Assessment: $2,500 unchanged** (validated mid-market) + NEW **Express option, +$1,000 for 1-week delivery** — surfaced in data.json, services page, rate card and FAQ.
- Budget bands realigned everywhere (Under $3K · $3–12K · $12–40K · $40K+). Propagated through **22 files**: data.json v1.5.0, services.js (+JSON-LD minPrice), services/index.html, homepage offers, wizard (PACKAGES + scoring + budget labels), proposal generator (PACKAGES, select labels, placeholders, custom-range text), contract.js, assessment.js, booking assistant, payment plans, portal-core, four guides, README — with a stale-price scan coming back clean (remaining matches are service-catalog add-on rates, not package prices).

**Four new pages (all share the site shell, OG/Twitter cards, JSON-LD, noscript fallbacks):**
- **/services/roi.html — ROI Calculator.** Team size × hours on routine work × hourly cost × automatable-share → hours recoverable, monthly/yearly value, per-service payback and 12-month net. Sliders + presets (Kenya admin $1.2/hr … EU/US $25/hr), USD/KES, URL-param shareable (`?team=8&hours=6&rate=25`), localStorage persistence, "no payback at these inputs" honesty mode. WebApplication JSON-LD.
- **/services/rate-card.html — Rate Card.** Every published rate on one page — the 3 services, care plans, workshops, cohort, equity — plus the honest comparison table (big agency $50–150K · in-house $70–150K/yr loaded · marketplace lottery vs. independent engineer) and payment terms at a glance. **Print stylesheet inverts to paper-light** for Print/Save-PDF (nav/footer/chrome hidden). Product+Offer JSON-LD.
- **/services/care.html — Care Plans.** Why shipped AI drifts, what $1,400/mo (Starter) and from $5,000/mo (Big Project, SLA-backed) actually buy — itemized — and the plain-language rules: cancel anytime, pause not cancel, price-locked to build date, escalation path, and what care is *not*. Service JSON-LD.
- **/services/faq.html — Searchable FAQ.** data.json's 12 FAQs + 6 new v18 pricing FAQs (instalments, express, why the care price moved, ROI assumptions, cancel terms, quarterly discount) = 18 answers with instant search, deep-link queries (`?q=swahili`), FAQPage JSON-LD for rich results.

**New capabilities in existing tools:**
- **Proposal e-signature.** Client acceptance is now one click: type the client's name → the document prints "✍ {name} — signed electronically {date} · {PRP-number}", the status flips to accepted, and the signature persists with the saved proposal (verified: reload + load round-trip). Kenya Business Laws (Amendment) Act 2020 §6 cited in the page note. The interactive form is print-hidden so the PDF stays clean.
- **Instalments everywhere.** proposal.js schedule (3 × 33% + "No instalment fees" line), the #pr-plan select, payment.js plan cards (badge: No fees), and portal-core buildPaymentPlan (new 'instalments' type).
- **Wizard: "Email me this estimate."** The result modal gained an email row → Web3Forms lead to the owner (same key family, route-tested without hitting the live endpoint), with validation, sending states and failure fallback to booking.
- **Client Portal demo mode.** "Try the demo workspace" (or `?demo=1`) creates a REAL encrypted account (demo-*@demo.victorndunda.com) seeded with a sample Starter Build project — 2 stages done, instalment plan, first payment marked, a message thread. notifyOwner() is hard-silenced for demo emails in portal-core, so demos can never email the owner. One-click "Exit & wipe".
- **404 smart suggestions.** "Did you mean…?" — fuzzy-matches the broken URL against 31 real routes (word-overlap + last-segment bonus), injected client-side; typo redirects preserved.
- **Homepage proof chip.** "Currently live: {newest live project}" pulls from projects.json (priority-sorted), silent-hidden on failure.
- **Blog newsletter capture.** Web3Forms subscribe box in the Insights footer (CSP extended for api.web3forms.com), with subscribe states.
- **Booking: Add to Google Calendar.** One-tap gcal template link alongside the existing .ics download on the confirmation step.

**Enhancements:**
- **"★ Most popular" badge** on the Starter Build on the services page (data.json `popular` flag → services.js) and the homepage offer card, with accent glow.
- **Side-by-side comparison matrix** on the services page (9 rows: price → payment structure), rendered from data.json + services.js so prices can never drift from the source; re-renders on the USD/KES toggle; "Most popular" column highlighted.
- **Pricing tools hub** on the services page linking the 4 new pages (icon chips).
- **Command palette** indexes the 4 new pages (ROI, Rate Card, Care, FAQ).
- **aria-current="page"** on active nav links across 23 pages (WCAG 2.4.8 current-page identification).
- Verified (not rebuilt — already shipped in earlier waves): currency toggle, project filter chips (11 cards → 2 on AI Platforms), related-articles blocks, sitemap workflow. Lazy-image audit: the site renders almost entirely via CSS/SVG — the single `<img>` (dashboard) now carries `loading="lazy" decoding="async"`.
- **sitemap.xml**: 4 new content URLs (ROI, rate card, care, FAQ) — the transactional tools (wizard/proposal/invoice/payment) stay intentionally unlisted.
- **sw.js → vnd-v18.0.0**, precache extended with the new pages/assets; `styles.css` gained the newsletter styles.

### QA Sweep: Sign-In CSP Repair, Proposal Crash Guard & Social Unfurling (v17, 2026-10-15)

- **Google Sign-In stylesheet was CSP-blocked on the client dashboard.** `dashboard/index.html` ships a meta-tag CSP whose `style-src` allow-list omitted `https://accounts.google.com` — the GSI button's stylesheet was rejected on every dashboard visit, so the "Continue with Google" button rendered unstyled/broken for every client. `style-src` now allows the GSI origin; the button renders as designed. (Found by headless-browser console sweep; the GSI *origin* error visible on localhost is expected — the client ID is bound to victorndunda.com.)
- **Proposal generator crash guard.** The package-select `change` handler did `PACKAGES[this.value]` with no fallback — an unknown or legacy package id (e.g. a pre-v16 draft with `enterprise`) would throw `Cannot read properties of undefined (reading 'approach')` and kill the whole tool. The handler now falls back to `PACKAGES.custom`, matching the guards every other lookup in the file already had.
- **Social unfurling for 12 client-facing pages.** WhatsApp/LinkedIn/iMessage link previews showed raw URLs for the proposal, contract, invoice, payment, wizard, assessment, client-dashboard, privacy, terms, 404, articles-index and owner-guide pages — they carried title/description/canonical but no Open-Graph/Twitter tags. These pages are *shared to clients by link* (the proposal and invoice tools have WhatsApp/email share buttons), so the preview card is the client's first impression. All 12 now ship og:type/site_name/title/description/url/image + twitter:card/title/description/image, using the existing 1200×630 `og-image.png`; `articles/index.html` also gained the meta description it was missing.
- **Pricing ladder re-verified against 2026 market data** (senior-team review): assessments/discovery $500–15K vs **$2,500 with 50% build credit** (entry-friendly, mid-range); SMB custom builds $3K–30K, automation $10K–45K vs **Starter $10,000 + $1,400/mo** (mid-market sweet spot); AI-agent programs $15K–60K, enterprise $75K–250K, retainers $2.5K–15K/mo vs **Big Projects from $28,000 + from $6,000/mo** (credible floor anchor). No price changes required — the v16 ladder holds.
- **QA evidence.** 41 HTML pages crawled headlessly: zero broken in-page anchors, zero missing href targets, zero duplicate ids, zero untagged images, all JS passes `node --check`, all JSON parses, sitemap 30/30 URLs resolve, robots/manifest/sw assets all exist; wizard walked end-to-end to a live recommendation (Starter Build, $19,500 = $10K base + $3K chatbot × 1.5 rush — estimate math verified), proposal generator survives all three package selections; VLM visual QA on home/services/wizard/mobile: CLEAN.
- **Versioning.** `sw.js` cache → `vnd-v17.0.0` so returning clients pick up the dashboard repair immediately.

### Three-Service Simplification, Research-Based Pricing & Error Fixes (v16, 2026-10-15)

- **Four packages consolidated into three services (owner-directed).** The old ladder — AI Audit $2,000 / AI Starter $10,000 / AI Growth $28,000 / AI Enterprise "from $20,000" — had a structural pricing error: the "Enterprise" entry point undercut the mid-tier Growth package. The v16 ladder merges Growth + Enterprise into **Big Projects** and folds the Reliability Audit into the assessment tier:
  - **Needs Assessment — $2,500 / KES 200K · 1–2 weeks.** Strategy work bills above implementation (2026 market research: scoped AI audits run $500–5,000); the $2,500 reprice sits mid-range while staying entry-friendly. 50% still credited toward any build. Two modes: pre-build opportunity mapping (the old AI Audit) and reliability diagnosis for shipped systems (the old Reliability Audit — failure taxonomy, evaluation plan, fix backlog).
  - **Starter Build — $10,000 / KES 800K + $1,400/mo care · 2–3 weeks.** Market-validated entry price for a first production AI build (productized builds start ~$10K; SMB automation setups $3–12K). Renamed from "AI Starter"; same deliverables.
  - **Big Projects — from $28,000 / KES 2.2M + from $6,000/mo care · 6–24 weeks.** Merged Growth + Enterprise deliverables (RAG platforms, multi-agent DAGs, vision, fine-tuning, private deployment, SOC2/ISO/GDPR/Kenya-DPA review, 99.5% SLA). Custom-scoped after a Needs Assessment, quoted in writing; equity-for-services still available. Research anchors: focused 90-day engagements $15–50K; retainers $2–15K/mo; enterprise programs $75–250K.
- **The 3-service model now propagates through every surface.** `services/data.json` v1.4.0 (single source of truth), the services page (hero, "Three Services" cards, calculator with 3 buttons and a "from" estimate for Big Projects, noscript block, FAQs), homepage offer cards, Scope Wizard scoring engine (4-way → 3-way with the enterprise signals merged into Big Projects), readiness assessment recommendations, proposal/contract generators, payment plans, client-portal icons, booking page + assistant fallback data, i18n (EN + SW), and all five service guides.
- **Homepage console error killed.** `<meta http-equiv="X-Frame-Options">` is not a valid meta header — every homepage visit logged an error for it. Removed (GitHub Pages cannot set HTTP response headers; the CSP in meta already covers the meaningful policy).
- **Nav layout bug fixed.** "Case Studies" wrapped to two lines at every viewport width (61px vs 38px siblings) because nav links lacked nowrap — the whole bar looked misaligned. `.nav-link` now carries `white-space: nowrap`; all links measure 38px.
- **Projects page GitHub API hardening.** Was: 16 parallel unauthenticated api.github.com calls per visitor with no `r.ok` check — a shared rate limit produced a 403 spray in the console and silent data loss. Now: stars/forks/language-donuts render instantly from static `ghStats` seeds in `projects.json` (captured 2026-10-15), and the API is a sequential background refresh with 6h per-repo localStorage caching plus a 1h circuit-breaker after any failure. Worst-case console noise dropped 16× → ≤2 lines, and first paint no longer depends on GitHub at all.
- **404 skip-link repaired.** The skip link targeted `#main`, which didn't exist — now the error-hero section carries `id="main"`.
- **Versioning bump.** `sw.js` cache → `vnd-v16.0.0` (returning visitors get the new packages immediately); `services.js`/`wizard.js`/`assessment.js`/`assistant.js` cache-bust params and `styles.css?v=13.0.0` across all 35 pages.
- **Owner-decision flags carried forward from v15** (unchanged): VAT wording, Starter cancel-notice wording, training KES conversion convention, KilimoPRO stack listing.

### Truth, Proof & Clarity Pass (v15, 2026-10-02)

- **Package data reconciled to the source of truth.** The Scope Wizard and readiness assessment had drifted from `services/data.json`: Growth timeline 4–8 → 6–10 weeks, Enterprise 8–16 → 12–24 weeks, Enterprise monthly $10,000/mo → Custom (as published), and invented deliverables ("unlimited revisions", "3 revisions + 90 days", "team training") replaced with the published lists.
- **Rendering bugs fixed.** Enterprise retainer on the payment page displayed "$10,000,000+/mo" (×1000 error); the 1-Day Corporate Workshop card showed "From undefined/team" hiding its $9,000 price; the half-day's $5,000 corporate flat rate was invisible. Training cards now render every real price point; the workshop card shows early-bird + standard.
- **Evidence honesty on the projects directory.** Every project now carries an explicit role line (client engagement / founder / builder) and an honest engagement badge — the fraud system is "Open-Source · Regulated-Grade Fintech", not "Enterprise"; forecasting/segmentation are labelled "Client Work" per the resume. Metric qualifiers ported from the homepage (1,000 labelled transactions, synthetic validation set, SLA *target*, deployment-specific compliance, client-reported learner counts). KilimoPRO's "Serves 300M+ people" corrected to "a 300M+ person market". Eco Africa Awards added as the 11th project (was homepage-only). Stats bar counts *live products*, not "in production" repos without deployments.
- **Reading times told the truth.** 9 of 10 articles claimed 5–8× their actual length ("18 min read" on ~500-word articles). Recomputed from real body text across posts.json, bylines, JSON-LD, and the feed. The one genuinely substantial article (AgentReplay, ~3,500 words) stays at 18 min.
- **Retitled to match content.** "Real Math, Not Vibes" promised "actual TypeScript implementations" it never showed — now "The Statistical Engines Behind Honest Forecasting". The "22 Data Sources" article itemizes 20 — retitled "20 Data Sources" (URL unchanged). `dateModified` synced for the three genuinely edited articles; the other seven keep their true publication dates.
- **Primary sources linked.** KilimoSTAT, FAOSTAT, KALRO, Earth Engine, CHIRPS, PlantVillage, and METR are now hyperlinked in the articles that cite them.
- **Accessibility.** Reduced-motion users no longer see invisible hero content for up to 1.1s (animation-delay now zeroed); the typewriter no longer rotates copy under reduced motion; visible focus restored to the command palette, client-portal, and dashboard form controls; light-theme accent contrast fixed (3.52:1 → 5.12:1); dim text on tinted surfaces fixed (3.84:1 → 4.89:1); the language toggle is reachable on phones; skip links are the first tab stop everywhere; the FAB steps aside when the real booking CTA is on screen.
- **Sitemap content-truth.** Blog-article `lastmod` now comes from posts.json `dateModified` (recorded content changes), not git history that counted structural-only commits; the malformed two-`<loc>` block was split into valid entries; sitemap/posts.json/HTML/JSON-LD/feed all agree.
- **Social auto-post can no longer fire from a push.** A maintenance commit re-announcing a retitled article proved the push trigger was a liability — it's removed (manual `workflow_dispatch` only).
- **CSP fix.** `connect-src https://api.github.com` added on the projects page so the live stars/forks/language-donut feature actually works.
- **Services clarity.** A "You provide / Included / Not included" block (sourced from the standard contract §5–§6) sits under the packages; the Reliability Audit states KES 160K and that credit terms are confirmed on the scoping call; the Enterprise card's broad $20K–$200K+ range moved into a contextualized FAQ; the KES local-market schedule (~80/USD vs ~130 spot) is explained publicly; workshop ↔ private-training cross-referenced both ways.
- **Owner-decision flags (NOT changed, awaiting Victor):** VAT wording contradicts between the public page ("KES prices include 16% VAT") and proposal generator ("figures exclude taxes"); Starter's "cancel anytime" vs contract's "30 days notice"; training KES prices imply ~40/USD vs the documented ~80 convention; Reliability Audit credit terms; KilimoPRO stack (Next.js vs Flutter in resume).

### Consistency & Truth Pass (2026-10-02)

- **Sitemap `lastmod` is now evidence-based.** The weekly workflow rewrote *every* lastmod to the run date (all 30 URLs showed the same day — meaningless to crawlers). Each URL's lastmod now comes from the last commit that touched that page's source file (`update-sitemap.yml`, with `fetch-depth: 0`); the committed `sitemap.xml` was regenerated with the same logic.
- **Busara AI's DAG corrected from "7-stage" to 6-stage / 50 agents everywhere.** The owner's own write-up enumerates Stage 0–5 (Ingest, Engineer, Detect, Forecast, Infer, Report) with agent counts summing exactly to 50; the "7" was a conflation with the platform's v7.0 version number. Fixed across homepage, projects directory, resume, blog article + metadata, feed, social strategy doc, and services data. IntelliFlow's 7-stage pipeline and the 7-stage client-delivery pipeline are genuinely 7 and unchanged.
- **Stale docs neutralised.** `MARKETING-STRATEGY.md` and `IMPROVEMENTS.md` now open with historical-document banners that map each outdated figure ($5,000 Starter, Calendly, 19 sitemap URLs, $50K+ Enterprise) to the current source of truth. README gained the v13 Client Workspace bullet so it describes the present site.
- **Offer clarity.** The two audit entry points on `/services/` now state their audience explicitly: *Opportunity Assessment* for teams with little/no AI in production; *Reliability Audit* for teams whose shipped AI breaks or drifts. The published 50%-fee credit toward a subsequent build is surfaced on the Opportunity card. No prices or commercial terms were changed.
- **Honest Swahili labelling.** The SW toggle now carries a "partial translation (menus and key UI)" title/aria-label, so the site never implies full Kiswahili coverage.
- **Owner-guide corrections.** M-Pesa Paybill 4071186 marked done (was listed as a placeholder "action needed"); auth scope text updated for the v8+ world (admin/jobs are stubs; client portal auth is separate).

## [13.0.0] — 2026-10-01 — The Client Workspace: Encrypted Portal, Payments Engine, Retainer Lifecycle

**Client Portal, rebuilt as a real product (`/services/client-dashboard.html` + `portal-core.js` + `portal.js` + `portal.css`):**
- **Secure zero-knowledge auth** — PBKDF2-SHA256 (210,000 iterations) with split salts: one derives the stored login verifier, a second derives the AES-256-GCM vault key that is never persisted. Only the account email sits in the clear; name/company/projects/payments/messages are all ciphertext at rest. Sessions idle-timeout at 30 minutes; optional "keep me signed in" wraps the key for 7 days. Password change re-salts and re-encrypts the vault in place.
- **Project management** — every wizard brief becomes a project with a 7-stage pipeline (Discovery → Solution Design → Contract & Deposit → Build → Review & QA → Launch → Support & Growth), auto-derived stage completion from real client actions, progress scoring, and a full activity timeline.
- **Payments engine** — 50/50, milestone (30/40/30) and build+monthly plans generate installment schedules with due dates; "mark paid" captures the M-Pesa transaction code and method, auto-advances pipeline stages, and instantly notifies the owner by email with the reference for verification. Copy-to-clipboard M-Pesa paybill, overdue badges, per-project financial summaries (paid / outstanding / contract value).
- **Retainer lifecycle (after-sales)** — monthly retainers auto-start with the Build+Monthly plan: renewal countdown, requests-per-cycle logging with 4-business-hour SLA display, 30-day-notice cancellation flow with reason capture, and a benefits matrix (monitoring, enhancements, analytics, priority support, strategy, training).
- **Messaging** — per-project threads to the owner (Web3Forms-backed email delivery, stored encrypted), response-standard sidebar.
- **Share codes** — one-click "VN1.…" base64url project snapshots the client can WhatsApp/email to Victor; the owner dashboard imports them into its command center. The bidirectional bridge for a zero-backend site.
- **Settings & data control** — encrypted backup export, password rotation, account deletion, honest plain-language security explainer.

**Owner's end — dashboard rebuilt section (`dashboard.js` "Client Portal" tab):**
- Client Portal Command Center: portal-client count, tracked paid revenue, retainer MRR, share-code importer (full project + contact snapshots), device portal-event feed, and a routing table documenting exactly which client actions email the owner.
- Overview tab now leads with Portal Clients + Retainer MRR and links the portal directly.

**Pipeline integrations (portal-aware everywhere):**
- `wizard.js` — briefs saved while signed in sync straight into the encrypted vault; the wizard result CTA is now "Open in Client Portal →".
- `contract.js` — generating a contract records the document and completes the Contract stage in the vault.
- `payment.js` — choosing a plan on the classic payment page mirrors into the portal payment schedule.
- `invoice.js` — saved invoices are recorded as portal documents.
- `portal-core.js` self-boots on every page that includes it, silently restoring sessions so all of the above sync without re-login.

**Fixes surfaced by the rebuild:**
- CSP on the portal/wizard/contract/invoice/payment pages now allows `connect-src https://api.web3forms.com` — the previous policy silently blocked owner notifications from ever leaving the browser.
- Service worker bumped to `vnd-v13.0.0`; the portal and `portal-core.js` are never cached (auth UI must never be stale).
- Command palette: Client Portal added to pages and actions.
- `services/index.html`: Client Portal CTA in the hero and quick-nav.

**QA:** full agent-browser pass on a fresh profile — signup → wizard → brief auto-import → plan selection → M-Pesa payment with reference → pipeline auto-advance → share-code round-trip → logout/login vault decryption → messages → retainer countdown; 12 key pages swept with zero console or page errors; mobile viewport verified.
## [12.0.0] — 2026-09-21 — The Depth Layer: Site-wide Command Palette, Long-form Reading, Trust Signals

**Site-wide Command Palette (⌘K / `/` on every page — `palette.js`):**
- The old palette was homepage-only (`app.js` early-returns without `#bgCanvas`); it now ships on all 35 public pages as a self-injecting module — no per-page markup.
- Searches every page, 12 services, 4 packages, 8 guides, 10 articles and 8 FAQs (from `data.json` + `posts.json`, 12h localStorage cache, offline fallback).
- Recent-pages memory, context actions ("Resume your estimate", "Your readiness score: N/100"), WhatsApp with page context, copy-email / copy-link, theme toggle from any page.
- Full keyboard nav + ARIA dialog/listbox semantics, focus restore, reduced-motion aware. `?q=` deep links preserved. Homepage `app.js` palette section removed (~140 lines) — one implementation everywhere.

**Long-form reading layer (`article-enhance.js` on 10 articles + 8 guides):**
- Auto TOC with scroll-spy — sticky rail on wide screens, collapsible "On this page" on mobile.
- Per-heading anchor links (hover "#" copies the deep link).
- Share row: copy link / WhatsApp / X with the article title.
- Resume-where-you-left-off scroll memory per article (restores only 15–92% through, announced with a toast).
- Related reading: 3 tag-similar articles (or sibling guides) rendered at the end of every long page.

**Trust & conversion signals:**
- `/ai-policy.html` — "How I Use AI" transparency policy: where AI is used, the rules never broken (no client data into third-party models without written consent), DPA 2019/GDPR handling, four human-review gates, model-risk mitigations, disclosure commitments, tools inventory, and five questions to ask any AI consultant. Linked from the footer, palette, sitemap, JSON-LD.
- `victor-ndunda.vcf` — vCard "Save Contact" (home contact grid + resume page).
- `availability.js` — honest, config-driven "Now booking {Month} · N project slots" on home, `/book/` and `/services/` (owner edits two constants; no fake countdowns).

**Reliability:**
- `book/draft-guard.js` — both booking forms (scheduler + message) now autosave drafts to localStorage (debounced), restore after crashes/refreshes with a toast, and clear on submit; "start over" clears saved drafts.
- Speculation-Rules prefetch (`eagerness: moderate`) on 32 content pages — internal navigation feels instant in Chromium browsers.

**Housekeeping:** `sw.js` → `vnd-v12.0.0` (palette/article-enhance/availability/ai-policy/vcf added to the offline shell); `styles.css` dead `.cmd-*` modal rules removed; all pages bumped to `styles.css?v=12.0.0`; `app.js` → `v12.0.0`.


## [11.2.0] — 2026-09-21 — The Intelligence Layer: Assessment Funnel, Live Notifications, Professional Polish

**AI Readiness Assessment — new top-of-funnel lead tool (`/services/assessment.html`):**
- 12 questions across 4 dimensions (Data & Systems · Process Pain · Team Readiness · Goals & Momentum), fully client-side and private — no email required to see the result.
- Scores 0–100 with animated dial, per-dimension bars, a "weakest link" insight with targeted advice, and a tier verdict (Foundation First / Ready to Build / Built for Production).
- Recommendation maps to the live v11.1 price ladder (Audit $2,000 · Starter $10,000 · Growth $28,000 · Enterprise from $20,000), with an honest budget-reality cross-check: a high score with an under-$3K budget is bridged to the Audit (its fee credits 50% toward a build) instead of upselling.
- Built-in ROI calculator ("what is doing nothing costing you?"): hours/week × loaded hourly cost + error costs → status-quo annual cost, conservative 20–40% automation-capture band, and payback period against the recommended package. Prefilled from the visitor's own pain answers.
- Consent-gated email report: visitor opts in → Web3Forms sends the score, dimensions, and email to the owner as a pre-qualified lead ("Assessment lead — score 72/100 · AI Starter recommended").
- Shareable result URLs (`?r=&tier=&rec=` — shared view shows the score honestly and nudges the visitor to take their own), print-to-PDF report stylesheet, keyboard shortcuts (1–4), ARIA progress + focus management, prefers-reduced-motion respected.
- JSON-LD `WebApplication` schema; page added to sitemap.xml.

**Funnel continuity — the lead's thread survives page transitions (v11.2):**
- Assessment completion persists `vn_assessment_ctx`; the primary CTA books with `/book/?src=assessment&score=NN&rec=pkg`.
- `/book/` picks the context up and shows an "Assessment on file — 72/100 · AI Starter suggested" chip above the contact options.
- Scheduler request emails now carry "Readiness assessment: 72/100 (AI Starter suggested)" in the body and `[assessment 72]` in the subject line; every booking-assistant ping appends "Assessment on file: …" — the owner opens each request already knowing the lead's context.

**Web3Forms pipeline brought back to life (owner provided a fresh key):**
- New access key `4bf37d31-…b784` wired into all four rotation points (book/index.html hidden field + `VN_W3F_KEY`, assistant.js fallback, app.js newsletter). Message form, scheduler emails, assistant notifications, newsletter signups, and the new assessment lead capture all deliver again.
- Assessment page carries the second `VN_W3F_KEY` rotation line (twin of the one in book/index.html) — README updated accordingly.

**Professional polish:**
- `/.well-known/security.txt` (RFC 9116): a proper, quiet disclosure channel via email; expires 2027, canonical URL set.
- `/offline.html`: branded offline fallback (self-contained inline CSS, retry + home + services actions) now pre-cached in the SW shell and served by the fetch handler for uncached navigations — replaces the raw 503 text page.
- `sw.js` → `vnd-v11.2.0`; changed JS assets re-versioned (`app.js`, `book/assistant.js`, `book/scheduler.js`, new `assessment.js` all at `?v=11.2.0`).

**Discoverability of the assessment:**
- Services page: new "Readiness Score" quicknav chip, paths-section copy links it, and a full-width self-serve callout bar under the three entry points.
- Homepage booking band: "Not ready to talk? Score your AI readiness in 2 minutes — free, private, no email needed."

## [11.1.0] — 2026-09-21 — Owner-Directed Pricing (Audit $2,000 · Starter $10,000 · Enterprise from $20,000)

**AI Audit repositioned as a consulting gateway:**
- $9,000 → **$2,000 / KES 160K** (owner rationale: the audit is consulting — advising, not building). The 50%-credit toward subsequent builds is unchanged, making it the cheapest published entry point and the new site-wide price floor (JSON-LD `priceRange` now `$2,000 - $200,000+`).
- The AI Reliability Audit (homepage + services offer cards) aligned to the same $2,000 consulting class — was a $9,000 placeholder pending owner confirmation.

**AI Starter priced as a build, not consulting:**
- $5,000 → **$10,000 / KES 800K** one-time; monthly support $700 → **$1,400 / KES 112K**.

**AI Enterprise anchored to a real number:**
- "Custom" → **from $20,000 / KES 1.6M**, still scaling with scope ($20K–$200K+ build + $10K–$40K/mo). The wizard, contract generator, and proposal generator now carry the $20,000 base instead of custom-only text; the services-page JSON-LD Offer for Enterprise switches from `minPrice $50,000` to `price $20,000`.

**Consistency pass across every mirrored surface:**
- `services/data.json` v1.3.0: package prices + FAQ corrections (the Starter range was stale at "$3,000–$6,000"); Busara case-study duplicate "DAG stages: 7" stat fixed → "Specialized agents: 50+"; currency note now documents the ~80/USD local-market convention.
- Budget bands realigned to the new ladder — wizard: Under $3,000 / $3,000–$10,000 / $10,000–$30,000 / $30,000+; booking form values updated to match.
- Wizard recommendation scoring retuned for the new prices; wizard `SERVICE_PRICES` synced to the published catalogue rates (predictive, automation, multilingual, agriculture had drifted); enterprise estimates now include capped add-ons like every other package instead of showing "Custom".
- assistant.js fallback data + hardcoded copy, services.js calculator + structured data, contract.js enterprise fee clauses, proposal.js package defaults, homepage + services offer cards, 4 guides quoting own prices, README + marketing docs — all synced.
- `data.json` fetches cache-busted (`?v=1.3`) in services.js + assistant.js so returning visitors see fresh prices immediately; `sw.js` → `vnd-v11.1.0`; changed JS assets re-versioned to `?v=11.1.0`.

### Changed — v11.0 Pricing ×2, Proposal Generator, Premium Resume, Structured Data

**All service pricing doubled (owner directive):**
- `services/data.json` v1.2.0: 4 packages (AI Audit $9,000/KES 700K; Starter $5,000/KES 400K + $700/mo; Growth $28,000/KES 2.2M + $6,000/mo; Enterprise typical $50K–$200K+ + $10K–$40K/mo), 12 catalogue services ($3,000 SMB chatbots → $24,000 fine-tuning), 4 training tiers ($600/person → $36,000/team), paid RAG workshop ($400).
- Every mirrored surface updated: assistant.js fallback rates + hardcoded copy, wizard.js PACKAGES/SERVICE_PRICES, contract.js enterprise ranges + $200/hr revisions, services.js calculator, homepage/services offer cards, book + wizard budget bands, dashboard sample notification, 6 guides quoting own prices, README/marketing docs price lists (tool costs & revenue targets untouched).
- KES local-market convention (~80/USD rounded, editable per-invoice at FX 80) preserved; estimate multipliers (volume 1.0/1.35/1.9 · integrations 1.0/1.3/1.6 · languages 1.0/1.15 · cap 3.2 · range ×1.35) unchanged — same math the assistant publishes.

**Proposal generator — stage 4 of the 7-stage engagement pipeline (new):**
- `services/proposal.{html,js,css}`: branded proposal builder with live print-mirrored document — the project, what I heard, recommended approach, deliverables, timeline, investment (USD + KES at editable FX, payment schedule 50/50 or 30/40/30 or retainer), why-this-will-work proof points, next steps, signature blocks, 14-day validity.
- Imports the assistant estimate (`vn_last_estimate`) and wizard briefs (`?brief=ID`) so the client sees one consistent number from first chat to signature. PRP-YYYY-### numbering; draft → sent → accepted statuses in `vn_proposals`.
- Wizard result modal gains "Draft Proposal"; the invoicing pipeline visual links stage 4 → proposal and stage 5 → invoice.

**Premium resume PDF (replaces the basic one):**
- 5-page dark-brand document (Inter + Space Grotesk, cyan/purple accents, impact-stat strip, entry cards with tech chips) — same verified facts as the web resume. Downloadable at `/resume/Victor-Ndunda-Resume.pdf` (cache-busted v11).

**Structured data for search & AI audits (new):**
- services.js now injects `ProfessionalService` (with 16 Offer price specifications from data.json) and `FAQPage` JSON-LD on `/services/` — generated from the same data.json so schema stays in sync with prices automatically.

**Also:**
- `resume/` page: "Last updated September 2026"; PDF links cache-busted.
- Asset versions bumped to v11.0.0 across all pages; `sw.js` → `vnd-v11.0.0`.

### Changed — v10.0 Smoothness, Above-the-Fold & Premium Polish, Above-the-Fold & Premium Polish

**Above-the-fold hierarchy (the "key things hidden way below" fix):**
- `/book/` restructured: the booking tabs + first-party scheduler now sit directly under the hero (tabs at ~415px from top; previously buried below the assistant, three FAQ cards, and the agenda at ~1900px). The enquiry assistant follows the scheduler; FAQ cards and agenda close the page.
- Services page: the stats bar (`6 systems / 12 catalogue / 4 packages / 22+ sources / 91% CV / EN·FR·SW`) removed per owner request; a glass quick-anchor nav (`Packages · Estimate · Catalog · Case Studies · Training · FAQ`) added to the hero so every key section is one tap from the first screen. Anchored sections now clear the fixed nav (`scroll-margin-top`) instead of hiding their titles under it.
- Homepage hero compacted (title clamp 5.2rem→4.25rem, 16ch line budget, tightened margins) so the CTA row and the centered stats bar fit within the first screen on 1366×768 laptops (verified: stats bottom 748px < 768px).
- Section rhythm tightened site-wide (6.5rem→5.5rem desktop, 5rem→4.25rem mobile; services 4rem→3.5rem; hero top padding 8–9rem→7–7.5rem on home/services/blog/projects/legal/guides).

**Rendering performance ("feels smoother"):**
- `content-visibility: auto` (+ `contain-intrinsic-size`) on all below-the-fold sections of the homepage (11 sections), services page (9), book page, and projects — the browser skips layout/paint work for off-screen blocks on these long pages.
- Scroll progress bar rewritten from `width` animation (layout on every frame) to `transform: scaleX()` (compositor-only). The duplicate conflicting rule in home.css was unified with the new approach.
- 19 `transition: all` declarations replaced with explicit property lists (nav, buttons, cards, chips) — no more accidental layout-property transitions.
- Nav backdrop cost trimmed: `blur(20px) saturate(180%)` → `blur(14px) saturate(150%)`.
- Mobile glass is cheaper: `--lg-blur` 18px→12px and lighter card/aurora blur under 768px.
- jsPDF on `/services/contract.html` now loads `defer` (was render-blocking; it's only used on button click).
- Services page inline scroll listener made `{ passive: true }`.

**Typography & premium polish:**
- Font payload trimmed on all 34 pages: Inter drops unused 300/900 (7→5 weights), Space Grotesk drops unused 400 (4→3), JetBrains Mono gains 700 while keeping the same file count (4) — eliminating faux-bold synthesis on the 10+ rules that requested mono 700/800 (remaining 800s normalized to 700).
- `text-wrap: balance` on all headings (h1–h4 + section heads) for optically even line breaks; hero/section titles balance their last line.
- Button press physics site-wide: `.btn:active`, `.svc-cta-btn:active`, `.pkg-cta:active` press down (`translateY(1px) scale(.985)`); theme toggle spins 180° on hover and pops on press.
- Nav links got an animated gradient underline (scaleX from left) for hover/active states.
- Scrollbar: 6px thin with gradient thumb + Firefox `scrollbar-width: thin` + `scrollbar-color`.
- Services quick-nav chips: glass pills with lift-on-hover and press feedback.

### Fixed — v9.1 Site Reliability & Centering Pass

**Auto-Post to Social Media workflow (the recurring "failed workflow"):**
- Root cause: the multiline article list was interpolated directly into `for FILE in ${{ steps.detect.outputs.files }}` — whenever a push touched 2+ articles, bash hit a syntax error and the job failed before posting anything.
- Fixed with an env-var + `while IFS= read -r` loop (any file count now safe), and the 300-line inline Python moved to `scripts/social_post.py` with all inputs passed as environment variables (titles with quotes/unicode can no longer break the script).
- Diff detection now spans the full push range (`github.event.before → sha`) instead of just the last commit.
- Announcements now fire only for genuinely new articles or changed titles/descriptions — maintenance-only edits (like this release's own a11y fixes across all articles) no longer re-announce old posts.
- `permissions: contents: read` added; actions bumped (checkout v5, setup-python v6) to clear the Node 20 deprecation warnings.

**Hero stats bar centering (homepage):**
- `home.css` rendered `.hero-stats` as a 4-column grid while the v7 homepage has 3 stats — the empty 4th cell pushed everything left, and the bar itself had no auto margins. Now 3 columns + `margin-inline: auto`: the bar is pixel-centered (verified bar center = viewport center).
- Mobile: 3 stats in 2 columns → the third now spans the full second row for a symmetric layout.

**Services stats bar:** `auto-fit` grid wrapped 6 stats as 4+2 (ragged, left-heavy second row). Now a clean 3×2 grid on desktop and 2×3 on mobile, centered.

**Theme-toggle crash on 18 pages (blog listing, all 10 articles, 8 service guides):**
- `themeToggle.querySelector('span').textContent = ...` threw a null TypeError (the v7 nav replaced the emoji span with SVG icons) — and because it sat mid-script, it silently killed the mobile menu and nav-scroll handlers below it on every one of those pages. Dead statements removed; toggle icons are CSS-driven (`html.light`).

**Duplicate UI machinery consolidated (three JS generations were fighting):**
- Two scroll progress bars (enhancements.js + liquid.js) → one (enhancements.js).
- Two back-to-top buttons → one; the liquid one overlapped and covered the Book FAB at bottom-right (z-index 9000 vs 900). Dead `.lg-top`/`.lg-progress` CSS removed from liquid.css.
- enhancements.js back-to-top never actually appeared: two scroll listeners shared one `ticking` flag, so its toggle never ran. Merged into a single rAF listener — button now appears above the FAB as designed.
- Homepage hero numbers were animated twice (app.js + liquid.js writing the same textContent from two rAF loops) → liquid.js is now the single count-up provider.
- enhancements.js reveal list no longer targets sections deleted in v7 (`.now-card`, `.testimonial-card`, `.edu-card`).
- book/, /services/invoice.html, and 404 now load enhancements.js so the progress bar + back-to-top work there too (liquid.js no longer injects its own).

**Daily Job Digest workflow:** stale link to the removed public /jobs/ portal → /dashboard/ (where the jobs board lives since v8); description HTML stripped with a real regex (`re.sub`) instead of a no-op literal replace; `date: null` guard; action versions bumped.

### Added — v9.0 "Liquid Glass" Premium + First-Party Pipeline

**Liquid Glass design system (`liquid.css` + `liquid.js`, site-wide):**
- Liquid-glass surfaces (layered backdrop blur/saturate + specular top edge) on the booking panel and invoice cards.
- Liquid aurora background — three slowly-morphing gradient blobs behind the /book/ hero and invoice hero (blurred, screen-blended, reduced-motion safe).
- Specular shimmer sweep on primary buttons ("liquid catching light" on hover).
- Liquid chips with press-dip feedback; global glass toast system (`window.vnToast`); copy-to-clipboard helper (`window.vnCopy`) + delegated `data-copy` buttons.
- Scroll progress bar, back-to-top button, count-up stats (home + services), scroll reveals, spotlight cursor-glow, 3D tilt — all progressive enhancement with a reduced-motion kill-switch.

**First-party scheduler (replaces the Cal.com embed on /book/):**
- Own coded booking box: month grid → time slots (EAT working hours, 30-min, 12h lead, 45-day horizon) → details → confirm.
- Visitor timezone auto-detected and shown beside EAT; slot chips show both times.
- Submit → Web3Forms email to owner + `.ics` calendar-hold download (with 15-min alarm) + WhatsApp handoff carrying the booking context.
- Keyboard arrow navigation on the day grid; assistant-estimate context pre-fills the topic field.
- CSP tightened: all Cal.com script/frame/connect entries removed (embed, `window.Cal` stub, MutationObserver, and `dns-prefetch` all gone).

**Invoicing system (`/services/invoice.html` + invoice.js + invoice.css):**
- Full engagement-pipeline tool: draft → send → track payment, completing enquiry → estimate → call → proposal → invoice → payment → delivery.
- Line items, USD/KES dual currency with editable FX, optional 16% VAT, discounts, due dates, auto numbering (VN-YYYY-###).
- Statuses draft/sent/paid/overdue-by-date; partial payments with method + reference (M-Pesa code) + date; balance auto-calc.
- Live invoice document preview that mirrors the printable output; print stylesheet isolates the invoice for Print/Save-as-PDF.
- Share via WhatsApp deep link or email (mailto) with the full line-item breakdown; M-Pesa Paybill 4071186 with account = invoice number.
- Imports the assistant's last estimate (`vn_last_estimate`) or the wizard's last brief (`vn_client_briefs`) as a starting line item.
- JSON export/import backups; storage in localStorage `vn_invoices` (owner-device model, documented in-page).

**Dashboard Invoicing section:** revenue at a glance (paid/pending/overdue), invoice table with statuses and balances, pipeline explainer, payment-method reference — reads the same store the invoice tool writes.

**Assistant:** estimate completions now persist to `vn_last_estimate` (service, multipliers context, USD/KES range, domain) powering the scheduler pre-fill and invoice import; active domain flows through the estimate object.

### Fixed
- `pickSlot` bug in the new scheduler (used the deprecated global `event`) — bound via `ev.currentTarget`.
- Stale Cal.com references removed from privacy policy, terms of service, guide, README, booking meta descriptions.
- Guide's /jobs/ entry updated to reflect the v8 redirect reality.

### Changed
- sw.js → vnd-v9.0.0; liquid.css/liquid.js added to the pre-cached shell.
- Booking page loads liquid.js + scheduler.js after the inline bootstrap; assistant bumped to v9.1.0.
- "/" focuses the assistant input on /book/ (power-user shortcut, skips when typing in a field).

### Added — v3.0 Major Enhancement Release

**New Sections:**
- **"Now" section** (`#now`) — live snapshot of 4 active projects with progress bars, status badges, and ETAs. Shows what Victor is currently building (Busara AI v3, KilimoPRO v2, GARCH research, AI workshops).
- **Interactive Tech Stack** (`#techstack`) — 18 technologies across 5 categories (Languages, AI/ML, Web & Mobile, Data & Stats, Infra & DevOps) with click-to-filter functionality and proficiency bars.
- **GitHub Activity Widget** (`#github`) — live feed of 6 most recently updated repositories via GitHub API, with language colors, star counts, and relative timestamps.
- **Newsletter signup** — privacy-friendly email subscription form (localStorage-based, no backend needed yet).

**New Features:**
- **Animated count-up stats** — hero stats (50 agents, 2 platforms, 22+ sources, 5+ years) animate from 0 on scroll.
- **Live status indicator** — rotating "currently building" messages in hero (e.g., "Training crop disease models").
- **Toast notification system** — global `showToast()` function for success/error/info/copy feedback.
- **Copy-to-clipboard** — all contact cards now have copy buttons that appear on hover.
- **Reading progress bar** — all 9 blog articles now have a fixed top progress bar that fills as you read.
- **Command palette blog search** — Cmd+K now searches blog articles in addition to navigation commands.
- **Tilt/magnetic card effect** — work cards and about cards have subtle 3D tilt on mouse hover (desktop only).
- **Custom cursor** — animated dot + ring cursor on desktop (disabled on touch devices and reduced-motion).
- **Staggered reveal animations** — sections fade in with cascading delays as they enter viewport.
- **Premium gradient mesh** — hero section now has multi-layered radial gradient background.
- **Marquee edge fades** — skills marquee now fades at both edges.
- **Keyboard shortcuts** — `?` shows shortcut hint, `Shift+D` toggles theme.

**Bug Fixes:**
- **Theme toggle className overwrite** — was using `html.className = 'dark'` which clobbered all classes; now uses `classList.add/remove` to be safe.
- **Particle system O(n²) optimization** — replaced brute-force neighbor search with spatial grid hashing, reducing complexity from O(n²) to O(n) for connection lines. ~5x faster on 70 particles.
- **Particle canvas DPR handling** — now respects devicePixelRatio for crisp rendering on retina displays.
- **Particle canvas off-screen pause** — animation pauses when hero scrolls out of view (via IntersectionObserver).
- **Scroll listener throttling** — navbar scroll handler now uses requestAnimationFrame throttling (was running on every scroll event).
- **Typewriter reduced-motion** — now respects `prefers-reduced-motion` by showing static text with slow rotation instead of character-by-character animation.
- **Service worker navigation fallback** — was serving `/index.html` for ALL offline navigation requests (including blog articles); now only falls back to home for root path, returns proper offline message for other paths.
- **Service worker cache version** — bumped to `vnd-v3.0.0` to bust old caches.
- **System theme detection** — now respects `prefers-color-scheme: dark` if user hasn't explicitly chosen a theme.
- **Theme-color meta sync** — theme-color meta tag now updates when toggling themes.
- **Mobile menu aria-expanded** — hamburger button now properly updates `aria-expanded` state.

**Performance:**
- Particle animation pauses when off-screen
- Scroll handlers throttled with rAF
- Canvas uses devicePixelRatio for crisp rendering without unnecessary redraws
- Resize handler debounced (200ms)

**Verified:**
- 0 console errors across 11 pages tested (home, blog, articles, resume, services, wizard, dashboard, guide, 404, terms, privacy)
- All 9 blog articles have working reading progress bars
- Theme toggle works correctly (dark ↔ light)
- Command palette opens with Cmd+K
- GitHub widget loads 6 repos from live API
- Tech stack filtering works (All / Languages / AI / Web / Data / Infra)
- All new sections present in DOM

## [2.5.0] — 2026-07-04

### Added — Full-fledged Services Platform + Marketing Strategy

**Services Platform (full client journey):**
- **Project Scope Wizard** (`/services/wizard.html`) — intelligent 6-step multi-step wizard with a rules-based recommendation engine. Asks goal, AI type (multi-select), scale, budget, timeline, and details. Scores all 4 packages (0–100) and recommends the best fit. Saves briefs to localStorage. Includes instant price estimate with timeline multiplier and service add-ons. Auto-advances on selection. Validates each step. Result modal shows recommended package, match score, alternative packages, and CTAs to contract/payment/dashboard.
- **Client Portal** (`/services/client-dashboard.html`) — personal dashboard showing saved briefs with status badges (Draft/Contracted/In Progress/Delivered), KPI strip (briefs/contracts/payments/active), 6-step journey explainer, and data export/clear. All data local to the browser.
- **Contract Generator** (`/services/contract.html`) — auto-generates a 11-section AI Services Agreement from a brief (parties, scope, timeline, fees, client responsibilities, revisions, IP, confidentiality, warranties, termination, governing law). PDF download via jsPDF. Print-optimized CSS. Contract ID generation. Marks brief as "contracted" when viewed.
- **Payment Plan** (`/services/payment.html`) — 3 payment plans (50/50, milestone-based 30/40/30, monthly retainer) with live price breakdown. 3 payment methods (M-Pesa Paybill, Flutterwave, Stripe) with merchant details. Email/WhatsApp confirmation CTAs. Saves selected plan to brief.

**Homepage repositioning:**
- Removed "Job Portal →" CTA from hero (it was for Victor, not clients).
- Added "Start a Project" as the prominent secondary CTA (after Explore My Work).
- Added full-width "Services Journey Band" at the top of the services section — 6-step visual (Scope → Register → Contract → Pay → Track → Launch) with CTA to wizard.
- Services now has its own prominent line with the full client journey CTAs.

**Services landing page (`/services/`):**
- Hero CTA now leads with "Start the Project Wizard" (primary), then Explore packages, then Estimate your project.
- CTA banner at bottom now offers Wizard + Dashboard + Discovery call.

**Marketing Strategy doc (`MARKETING-STRATEGY.md`):**
- Comprehensive 90-day growth plan with positioning, 4 growth channels (inbound content, outbound direct, community, social media), funnel math, email marketing setup, analytics, week-by-week action plan, $176/mo budget, brand voice guide, risk mitigation, and success metrics. Targets 7 closed clients and $56K revenue in 90 days.

**Infrastructure:**
- Service worker bumped to `vnd-v2.7.0`; pre-caches all new service pages (wizard, client-dashboard, contract, payment + their CSS/JS).
- View Transitions meta tag added to all 17 blog articles and guides (was only on top-level pages).
- Service worker `NEVER_CACHE` list no longer excludes `/jobs/` (its shell is now cached).

### Verified
- 0 console errors across 11 pages tested (home, services, wizard, client-dashboard, contract, payment, resume, dashboard, blog, blog article, guide).
- Wizard end-to-end flow tested: 6 steps → result modal → correct recommendation (AI Growth for product/SMB/$3-10k/standard timeline).
- No broken internal links (32 HTML files, 46 targets).
- All images have alt text, all pages have lang/canonical/view-transition.

### Note
- Payment methods (M-Pesa Paybill 4071186, Flutterwave link, Stripe link) are placeholders. Victor must replace with his actual merchant details before going live with payments.

## [2.4.0] — 2026-07-04

### Added — Modern Web Platform + Error Fixes + Resume Enrichment

**Modern Web Platform (2025 baseline):**
- **View Transitions API** — smooth cross-page navigation with fade+scale transition (Chrome 115+, Safari 18+). Meta `view-transition` tag added to home, resume, dashboard. Reduced-motion respected.
- **Modern CSS features** — `text-wrap: balance` on headings, `text-wrap: pretty` on paragraphs, `color-mix()` for hover states, `:has()` selector for nav state, container queries for about-cards, scroll-driven animations for section reveals (all behind `@supports` — progressive enhancement).
- **PWA install prompt** — `beforeinstallprompt` handler with dismissible banner (7-day cooldown in localStorage). Skips admin/jobs pages.
- **Scroll progress indicator** — gradient bar at top of viewport showing reading position.
- **Back-to-top button** — appears after 600px scroll, smooth-scrolls to top.
- **Active section tracking** — IntersectionObserver highlights the nav link for the section currently in view.
- **RSS feed** (`/feed.xml`) — full RSS 2.0 + Atom self-link, 9 blog posts, auto-generated from posts.json.
- **Enhanced structured data** — added `ProfilePage` JSON-LD with `alumniOf` (University of Embu), `email`, `telephone`, `knowsLanguage`, expanded `knowsAbout`. WebSite schema now has `SearchAction` potential action.
- **Performance hints** — `dns-prefetch` for fonts.googleapis.com, fonts.gstatic.com, busaraai.com, kilimo.pro, github.com.
- **PWA manifest shortcuts** — added Resume, Dashboard Hub, Jobs Portal shortcuts with icons.

**Error Fixes:**
- **Resume PDF bullet bug** — bullets were rendering as `(cid:127)` due to font encoding issue with ListFlowable. Replaced with table-based bullet renderer using literal `●` glyph. Verified via PDF text extraction.
- **CSP in jobs/admin** — added `https://accounts.google.com` to `style-src` directive so Google Identity Services stylesheet loads without violation. Removed `frame-ancestors 'none'` from meta (ignored in meta anyway).
- **Missing canonical links** — added `<link rel="canonical">` to privacy-policy.html and terms-of-service.html.

**Resume Content Enrichment:**
- Added **Open Source & Writing** section to resume PDF and HTML — documents open-source projects, 9 technical blog articles, and 8 SMB AI guides.
- Added quantified achievements to experience bullets — "~40% latency reduction", "runs on $80 Android phones", "models in production for 12+ months".
- Mirrored all PDF content changes to the HTML resume page.

### Changed
- Service worker bumped to `vnd-v2.6.0`; pre-caches `/enhancements.js`, `/feed.xml`.
- `enhancements.js` loaded on home, resume, and dashboard pages.
- View Transitions meta tag on home, resume, dashboard.
- Homepage `<head>` now has 5 `dns-prefetch` hints + RSS alternate link.
- Blog page has RSS alternate link.

### Verified
- 0 console errors on home, resume, dashboard, blog, feed.xml.
- All internal links valid (28 HTML files, 33 unique targets checked).
- All images have alt text or aria-hidden.
- All pages have lang, title, meta description, canonical, viewport.
- RSS feed validates as well-formed XML.

## [2.3.0] — 2026-07-04

### Added — Portfolio Review Plan Implementation
- **Resume page** (`/resume/`) — full HTML resume with education, experience, skills matrix, selected projects, certifications, and languages. Print-optimized CSS produces a clean printed PDF.
- **Downloadable resume PDF** (`/resume/Victor-Ndunda-Resume.pdf`) — generated via ReportLab, embedded in hero CTA, FAB, jobs portal, and dashboard.
- **Education section** on homepage About — University of Embu (2014–2018) B.Sc. Computer Science, plus continuous-learning entry. Timeline UI with course tags.
- **Resume download button** in hero CTA (alongside Explore My Work) and as a floating action button site-wide.
- **Unified dashboard hub** (`/dashboard/`) — single entry point linking admin, jobs, services, research, analytics, and resume modules. Includes KPI strip (visits, resume downloads, job applications, last visit) powered by localStorage, plus a unified recent-activity feed.
- **Testimonials / social proof section** on homepage — three testimonial cards with avatar, quote, and author metadata.
- **Swahili / English language toggle** (`/i18n.js`) — persisted in localStorage, swaps `body[data-lang]`, translates elements with `data-i18n-key`. Toggle chip in nav.
- **Floating action buttons** (resume + contact) on homepage — mobile-friendly, always-visible quick actions.
- **Admin sidebar "Hub" section** — quick links to Dashboard Hub, Resume Page, and Jobs Portal from admin.
- **Jobs portal polish** — added Resume + Dashboard nav links, redesigned hero with gradient background and inline CTA buttons (Download resume, My Dashboard).

### Changed
- Refactored homepage services "Packages quick view" — extracted all inline `style=""` attributes into classed `.svc-quick-*` selectors in `styles.css`. Same visual, now maintainable.
- Refactored homepage services CTA button — replaced inline styles with `.services-cta-btn` class.
- Service worker bumped to `vnd-v2.5.0`; pre-caches `/resume/`, `/dashboard/`, `/i18n.js`, and the resume PDF. Removed `/jobs/` from `NEVER_CACHE` so the jobs portal shell is now offline-capable.
- Sitemap updated with `/resume/` and `/resume/Victor-Ndunda-Resume.pdf`.

### Fixed
- Resume download tracking now writes to `vn_resume_downloads` localStorage key, which the dashboard reads and surfaces in the activity feed.

## [2.2.0] — 2026-07-04

### Added — Job Portal Automation
- **Job-applied tracking** — applied jobs disappear from open list, move to Applied History
- **Tailored resume PDF** per job (jsPDF, keyword-matched bullets/skills, lazy-loaded)
- **Tailored cover letter PDF** per job (html2pdf, auto-populated template)
- **Gmail compose integration** — prefilled subject + body + attachments note
- **AI-powered job scoring** (0–100) — skills, tech, location, remote, experience, salary
- **Skill gap analysis** — green matched tags, red missing tags
- **Interview prep notes** modal per job (auto-saved to localStorage)
- **Application status pipeline** — saved → applied → interview → offer → rejected → ghosted
- **Smart filters** — search, remote/onsite/email, min score
- **Export/Import backup** as JSON
- `jobs/lib/` — 9 modular JS files (profile, storage, scoring, templates, resume, coverletter, gmail, tracking, app)
- `jobs/README.md` — comprehensive documentation

## [2.1.0] — 2026-07-03

### Added — Auth + Brand Assets
- **Password fallback auth** (PBKDF2, Web Crypto API) for when Google OAuth fails
- **Dual auth UI** — Google tab + Password tab on `/admin/` and `/jobs/`
- **Universal brand assets** — logo, favicon (SVG + PNG), apple-touch-icon, OG image, PWA manifest
- **Profile pictures** (400/800/1024px) and **banners** (LinkedIn/X/TikTok dimensions)
- **404 page** with branded design + smart redirect suggestions
- `LOGIN-FIX.md` — Google OAuth fix instructions + password fallback docs

### Fixed
- XSS vulnerability in jobs portal (replaced `innerHTML` with safe DOM API)
- `social-post.yml` workflow multiline `$GITHUB_OUTPUT` bug
- Color contrast — `--text-dim` #4a5568 → #64748b (now passes WCAG AA)
- Heading hierarchy — blog cards use `<h2>` instead of `<h3>`

### Changed
- All 9 blog articles now have full SEO (canonical, OG, Twitter Card, JSON-LD Article + BreadcrumbList)
- All 17 HTML files have new favicons + manifest + apple-touch-icon + PWA meta tags
- README.md rewritten from scratch (was significantly out of date)
- Skip-to-content link, `:focus-visible` outlines, `aria-label` on icon buttons
- `BLOG_POSTS` extracted to `blog/posts.json` (single source of truth)
- `app.js` deferred, preconnect for fonts.gstatic.com, preload critical resources

## [2.0.0] — 2026-07-03

### Added — Admin Dashboard + Articles
- **Private `/admin/` dashboard** with Google OAuth (account selection)
  - 8 sections: Overview, Content, Analytics, Social, SEO, Security, Jobs, Settings
  - 30-minute idle timeout, login attempt logging, activity feed
  - Strict CSP, `noindex/noarchive/nosnippet`
- **`/articles/`** clean URL path (mirrors `/blog/`)
- **TikTok domain verification** meta tag
- **Facebook abandoned** — removed from `social-post.yml` workflow

### Security
- Content-Security-Policy on all pages
- `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`
- `rel="noopener noreferrer"` on all `target="_blank"` links
- `noindex, nofollow, noarchive, nosnippet, noimageindex` on private pages
- `sessionStorage` (not localStorage) for auth
- 30-minute idle timeout on admin

## [1.0.0] — 2026-07-01

### Initial Release
- Multi-page static site (Home, Blog, Jobs, Terms, Privacy)
- Dark glassmorphism design with particle canvas
- Theme toggle (dark default)
- Command palette (Cmd+K)
- Google OAuth for private job portal
- 9 technical articles on multi-agent AI + agricultural intelligence
- GitHub Actions: auto-deploy + social auto-post (LinkedIn, X, Facebook)
- Custom domain: victorndunda.com

[Unreleased]: https://github.com/gadda00/victor-portfolio/compare/v2.2.0...HEAD
[2.2.0]: https://github.com/gadda00/victor-portfolio/compare/v2.1.0...v2.2.0
[2.1.0]: https://github.com/gadda00/victor-portfolio/compare/v2.0.0...v2.1.0
[2.0.0]: https://github.com/gadda00/victor-portfolio/compare/v1.0.0...v2.0.0
[1.0.0]: https://github.com/gadda00/victor-portfolio/releases/tag/v1.0.0

## [3.1.0] — 2026-07-09

### Major Restructure & Feature Additions

**Section Reorder & About Rewrite:**
- Moved Services ("What I can build for you") to right after About — better flow for visitors
- Rewrote About section to be warmer, more approachable, less intimidating
  - Old: "Turning data into intelligence" (technical, jargon-heavy)
  - New: "Hi, I'm Victor — nice to meet you" (conversational, human)
- Updated about-cards: Practical AI, Multi-Agent Systems, Impact-Driven, Always Learning

**Blog/Articles/Feed Consolidation:**
- `/articles/` now redirects to `/blog/` (was a near-duplicate with stale nav)
- `feed.xml` now auto-generated from `posts.json` (prevents drift)
- GitHub Action `update-sitemap.yml` now also regenerates `feed.xml` on every blog content push
- Removed duplicate "Articles" nav link, consolidated to single "Blog"

**Dashboard Overhaul (replaces /admin/):**
- New `/dashboard/` with Google OAuth 2.0 login + PBKDF2 password fallback
- Login overlay with Google Sign-In button + password form
- 9 sections: Overview, Content, Client Briefs, Analytics, Jobs, Social Composer, SEO, Security, Settings
- Transferred ALL admin features: activity logging, login attempt log, session timeout (30min idle), social composer, SEO checklist, security center
- Client Briefs section: view all briefs from services wizard, status tracking
- Jobs section: application pipeline tracking (saved/applied/interview/offer)
- `/admin/` now redirects to `/dashboard/`
- Shared `auth.js` module (eliminates duplicated OAuth code)

**Job Portal Expansion:**
- Added 5 new job sources (10 total): RemoteOK AI, Remotive Data, Remotive DevOps, Jobicy Engineering, RemoteInTech (GitHub community)
- Updated source filter dropdown with all 10 sources
- CSP updated to allow `raw.githubusercontent.com` for RemoteInTech
- Global remote jobs, not just German/European

**Booking System (`/book/`):**
- New dedicated booking page with 3 tabs:
  1. **Schedule a Call** — Cal.com embed (lazy-loaded, replaces Calendly)
  2. **Send a Message** — Web3Forms backend (no server needed)
  3. **Direct Contact** — WhatsApp, Email, Phone, LinkedIn cards
- "What you get" section: AI audit, roadmap, budget reality, pilot ideas, no pressure, follow-up
- Homepage hero CTA now "Book a Free Call" → /book/
- Nav bar "Book a Call" button (gradient highlight)
- Replaced Calendly embed on homepage with link to /book/

**Performance Optimizations:**
- GitHub Activity Widget now lazy-loads via IntersectionObserver (was fetching on page load)
- Command palette blog posts now lazy-load on first open (was fetching on page load)
- All scripts already deferred; service worker cache bumped to v3.1.0
- New pages added to service worker pre-cache (auth.js, /book/)

**Infrastructure:**
- `robots.txt` now disallows `/dashboard/`
- Service worker cache version bumped to `vnd-v3.1.0`
- GitHub Action auto-generates feed.xml from posts.json on every push

### Verified
- 0 console errors across home, book, dashboard, blog pages
- Articles redirect to blog successfully
- Dashboard login overlay displays correctly (Google button + password form)
- Book page 3 tabs work correctly
- All JS syntax validated
- All pages return HTTP 200

## Cycle 17 — PORTFOLIO OVERHAUL (2026-11-11)

**Direction:** radical improvement in place — audit → positioning → IA → visual/systems cleanup → QA → ship. Full evidence ledger and rationale in `Victor-Ndunda-Portfolio-Overhaul-Report.docx` (delivered separately).

### Home (curated)
- 12 sections → 7: hero (honest proof strip: 12 live-or-shipped of 13 built, learners labeled client-reported) · compact services teaser (no price tables on home — single source on /services/) · 4 flagship cases + approved quotes · how-I-work · about · 9-row more-systems index (replaces the 8-card #work duplication) · contact/book.
- Removed: tech marquee, 40-item techstack wall with skill bars, GitHub API widget, home newsletter.
- CTA renamed site-wide to "free 30-minute scoping call" (no longer collides with the paid $2,500 Needs Assessment).

### Static-first indices
- /projects/ and /blog/ now ship all 13 cards in initial HTML; filters/search enhance the DOM. No fetch, no GitHub API (kills the 403 console errors), no "Loading…" for crawlers/extractors.
- Status taxonomy: + `demo` (FirstLight — simulated data), Tapi Learn → `production`; legend updated.

### Claims reconciled (see ledger)
6→12 systems (meta desc) · 10→13 articles, word-count claim dropped (unverifiable) · resume $50,000+→$35,000+ · Busara ~40% labeled internal benchmark · AgentReplay fidelity labeled synthetic validation set · Segmentation 23% lift labeled evaluation dataset · "compliance-reviewed, SLA-backed" → "compliance-aware design, support SLA in writing". ATS resume PDF regenerated.

### Performance
All fonts self-hosted (`/fonts/` incl. Fraunces variable; render-blocking Google `@import` + stylesheet links removed; CSP tightened to first-party fonts). sw v30 precaches fonts.

### Deploy hygiene
`deploy-exclude.txt` + rsync assembly: internal docs, marketing packs, owner-dashboard suite (admin/dashboard/jobs/guide), dashboard-only scripts and repo metadata are no longer publicly served (verified 404 live after the tar→rsync exclusion-semantics fix). robots.txt + privacy policy updated to match.

### IA
"Insights" → "Writing" site-wide; rich standard footer on projects + blog; nav CTA = "Book a Free Call".

### QA (all run, all green)
validate 8/8 (1106 links) · smoke 22/22 incl. new raw-HTML static-first assertions · a11y 0 violations (1 real defect found+fixed: underlined RSS link) · syntax 39 files · sw-precache 65 URLs · xss/data-inventory/trust-boundaries · live: 12 public routes 200, 14 internal paths 404, zero console errors, reduced-motion honored.
