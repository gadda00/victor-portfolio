#!/usr/bin/env python3
"""Site quality gate for victor-portfolio (stdlib only — runs in CI and locally).

Checks:
  1. projects.json is valid JSON with required fields and unique project ids
  2. No duplicated aria-current (or other duplicated) attributes in HTML
  3. No duplicate element ids in static HTML markup
  4. The <noscript> fallback on the projects page lists every project (by name)
     -> keeps the no-JS/crawler fallback in sync with projects.json
  5. Internal links resolve to files that exist in the repo
  6. The projects page fetch path is relative (no absolute /projects/... URL)
  7. Homepage project-count wording matches projects.json (count-sync guard)
  8. Main pages have <title> and meta description
  9. Homepage links to every project (4 flagship cards + 12 archive rows)
 10. Footer version stamp matches the real sw.js CACHE_VERSION + styles.css version
     (cycle 20 guard: a stale stamp shipped in cycle 19 — "vnd-v30" while sw was v32)
  11. Hero evidence links to separately named projects and contains no synthetic
     portfolio-wide pipeline or failure-rate animation.
  12. Client metrics, project-evaluation limitations, and current Starter Build pricing
     remain consistently attributed and mathematically aligned.

Exit code 1 with a report on any failure. Intended to gate GitHub Pages deploys.
"""
import json
import os
import re
import sys
import html as html_mod

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
failures = []
warnings = []


def fail(msg):
    failures.append(msg)


def ok(msg):
    print("  ok  -", msg)


def html_files():
    out = []
    for dirpath, dirnames, filenames in os.walk(ROOT):
        dirnames[:] = [d for d in dirnames if d not in (".git", "node_modules", "brand-assets")]
        for fn in filenames:
            if fn.endswith(".html"):
                out.append(os.path.join(dirpath, fn))
    return out


# ---------- 1. projects.json ----------
print("[1/12] projects.json")
try:
    with open(os.path.join(ROOT, "projects", "projects.json"), encoding="utf-8") as f:
        data = json.load(f)
except Exception as e:  # noqa: BLE001
    print("  FAIL - projects.json is not valid JSON:", e)
    sys.exit(1)

projects = data.get("projects", [])
required = {"id", "name", "tagline", "description", "category", "status", "featured", "priority"}
ids = [p.get("id") for p in projects]
if len(ids) != len(set(ids)):
    fail("projects.json: duplicate project ids")
for p in projects:
    missing = required - set(p.keys())
    if missing:
        fail("projects.json: project '%s' missing fields: %s" % (p.get("id"), sorted(missing)))
valid_status = {"production", "active", "trial", "demo", "shipped", "dev"}
for p in projects:
    if p.get("status") not in valid_status:
        fail("projects.json: project '%s' has unknown status '%s'" % (p.get("id"), p.get("status")))
ok("%d projects, ids unique, required fields present, statuses valid" % len(projects))

# ---------- 2/3. duplicated attributes & ids ----------
print("[2/12] duplicated aria-current attributes")
dup_count = 0
for path in html_files():
    src = open(path, encoding="utf-8", errors="replace").read()
    for m in re.finditer(r"<a\s[^>]*>", src):
        if m.group(0).count("aria-current") > 1:
            fail("%s: duplicated aria-current in nav: %s" % (os.path.relpath(path, ROOT), m.group(0)[:70]))
            dup_count += 1
if dup_count == 0:
    ok("none found in any HTML page")

print("[3/12] duplicate element ids")
for path in html_files():
    src = open(path, encoding="utf-8", errors="replace").read()
    # strip JS template strings before counting (they produce false positives)
    src = re.sub(r"<script>.*?</script>", "", src, flags=re.S)
    ids = re.findall(r'(?<![-\w])id="([^"]+)"', src)
    seen, dups = set(), set()
    for i in ids:
        if i in seen:
            dups.add(i)
        seen.add(i)
    for i in sorted(dups):
        fail("%s: duplicate id '%s'" % (os.path.relpath(path, ROOT), i))
if not any("duplicate id" in f for f in failures):
    ok("none found")

# ---------- 4. static-first project cards ----------
print("[4/12] projects index ships all cards in static HTML (no-JS/crawler safe)")
projects_page = open(os.path.join(ROOT, "projects", "index.html"), encoding="utf-8").read()
static_cards = projects_page.count('class="bento-card')
if static_cards != len(projects):
    fail("projects/index.html has %d static .bento-card elements, projects.json has %d" % (static_cards, len(projects)))
elif "Loading projects" in projects_page:
    fail("projects/index.html still contains a 'Loading projects' placeholder")
else:
    ok("all %d project cards are baked into the initial HTML" % len(projects))
# noscript belt-and-suspenders: every project still listed
noscript_m = re.search(r"<noscript>(.*?)</noscript>", projects_page, re.S)
if not noscript_m:
    warnings.append("projects/index.html: no <noscript> plain-links fallback (optional now that cards are static)")
else:
    block = html_mod.unescape(noscript_m.group(1))
    missing = [p["name"] for p in projects if p["name"].split(" (")[0] not in block]
    if missing:
        warnings.append("noscript plain-links fallback missing: %s" % ", ".join(missing))
    else:
        ok("noscript plain-links fallback lists all %d projects" % len(projects))

# ---------- 5. internal links ----------
print("[5/12] internal link targets exist")
link_re = re.compile(r'(?:href|src)="(/[^"#?]*)"')
checked, broken = 0, 0
for path in html_files():
    src = open(path, encoding="utf-8", errors="replace").read()
    for m in link_re.finditer(src):
        target = m.group(1)
        if target.startswith("//"):
            continue
        local = target.lstrip("/") or "index.html"
        if local.endswith("/"):
            local += "index.html"
        if not os.path.exists(os.path.join(ROOT, local)):
            fail("%s: broken internal link '%s'" % (os.path.relpath(path, ROOT), target))
            broken += 1
        checked += 1
if broken == 0:
    ok("%d internal links checked, none broken" % checked)

# ---------- 6. no runtime data fetching on the projects index ----------
print("[6/12] projects index requires no runtime fetch (static-first)")
if "fetch(" in projects_page:
    fail("projects/index.html still calls fetch() — the index must be self-contained")
elif "api.github.com" in projects_page:
    fail("projects/index.html still references the GitHub API (403 spray source)")
else:
    ok("no fetch(), no third-party API — filters enhance the static DOM")

# ---------- 7. homepage count sync ----------
print("[7/12] homepage project-count wording matches projects.json")
home = open(os.path.join(ROOT, "index.html"), encoding="utf-8").read()
m = re.search(r"(?:archive — (\d+) projects|(\d+)-project archive)", home)
if m:
    m = m.group(1) or m.group(2)
if not m:
    warnings.append("index.html: archive-count sentence not found — update the validator if wording changed")
else:
    stated = int(m)
    if stated != len(projects):
        fail("index.html says '%d projects' but projects.json has %d — update the wording" % (stated, len(projects)))
    else:
        ok("homepage says %d, projects.json has %d" % (stated, len(projects)))

# ---------- 8. page metadata ----------
print("[8/12] title + meta description on main pages")
main_pages = ["index.html", "projects/index.html", "services/index.html",
              "resume/index.html", "blog/index.html", "book/index.html", "404.html"]
for pg in main_pages:
    fp = os.path.join(ROOT, pg)
    if not os.path.exists(fp):
        warnings.append("expected main page missing: %s" % pg)
        continue
    src = open(fp, encoding="utf-8", errors="replace").read()
    if not re.search(r"<title>[^<]{3,}</title>", src):
        fail("%s: missing or empty <title>" % pg)
    if not re.search(r'<meta\s+name="description"\s+content="[^"]{20,}"', src):
        fail("%s: missing or too-short meta description" % pg)
checked_meta = [p for p in main_pages if os.path.exists(os.path.join(ROOT, p))]
if not any(": missing" in f for f in failures):
    ok("%d main pages have title + meta description" % len(checked_meta))

# ---------- 9. homepage links to every project (cycle 20) ----------
print("[9/12] homepage carries all projects (flagship cards + archive rows)")
home_proj_links = set(re.findall(r'href="(/projects/[^"/]+/)"', home))
json_slugs = set("/projects/%s/" % p["id"] for p in projects)
missing_on_home = json_slugs - home_proj_links
extra_on_home = home_proj_links - json_slugs
if missing_on_home:
    fail("index.html does not link to project page(s): %s" % ", ".join(sorted(missing_on_home)))
else:
    ok("homepage links all %d project case-study pages" % len(json_slugs))
if extra_on_home:
    warnings.append("index.html links to non-catalog project pages: %s" % ", ".join(sorted(extra_on_home)))

# ---------- 10. version-stamp sync (cycle 20) ----------
print("[10/12] footer stamp matches sw.js + styles.css versions")
sw_src = open(os.path.join(ROOT, "sw.js"), encoding="utf-8").read()
sw_ver = re.search(r"CACHE_VERSION = '([^']+)'", sw_src)
stamp_m = re.search(r'v7-foot-stamp">ui v(\d+) [^<]*sw (vnd-v[\d.]+)', home)
if not stamp_m:
    warnings.append("index.html: footer version stamp not found — update validator if removed")
else:
    stamp_ui, stamp_sw = stamp_m.group(1), stamp_m.group(2)
    css_m = re.search(r'styles\.css\?v=(\d+)\.0\.0', home)
    css_major = css_m.group(1) if css_m else None
    problems = []
    if sw_ver:
        # stamp may omit the patch part ("vnd-v33" == "vnd-v33.0.0")
        sw_short = re.sub(r"\.0\.0$", "", sw_ver.group(1))
        if stamp_sw not in (sw_ver.group(1), sw_short):
            problems.append("stamp says sw %s but sw.js is %s" % (stamp_sw, sw_ver.group(1)))
    if css_major and stamp_ui != css_major:
        problems.append("stamp says ui v%s but styles.css is v%s" % (stamp_ui, css_major))
    if problems:
        fail("index.html footer stamp out of sync: %s" % "; ".join(problems))
    else:
        ok("stamp ui v%s / sw %s matches styles.css v%s and sw.js %s" % (stamp_ui, stamp_sw, css_major, sw_ver.group(1) if sw_ver else "?"))

# ---------- 11. hero evidence integrity ----------
print("[11/12] hero evidence is project-specific and status-qualified")
hero_lanes = set(re.findall(r'class="proof-lane"[^>]*href="/projects/([^/]+)/"', home))
expected_lanes = {"keja-ai", "tapi-learn", "fraud-detection-system"}
if hero_lanes != expected_lanes:
    fail("index.html hero evidence links are %s; expected %s" % (sorted(hero_lanes), sorted(expected_lanes)))
else:
    ok("three evidence rows each link to their own project case study")
required_context = ["PUBLIC TRIAL", "client-reported", "EVALUATION SET", "separate project"]
missing_context = [text for text in required_context if text.lower() not in home.lower()]
if missing_context:
    fail("hero evidence is missing status/source context: %s" % ", ".join(missing_context))
else:
    ok("trial, client-reported and evaluation-set context is visible")
schematic = open(os.path.join(ROOT, "schematic.js"), encoding="utf-8").read()
synthetic_claims = [token for token in ("Math.random", "18%", "EVAL LOOP", "packets") if token in schematic]
if synthetic_claims:
    fail("schematic.js still contains synthetic pipeline behavior: %s" % ", ".join(synthetic_claims))
else:
    ok("no synthetic traffic, failure rate or cross-project pipeline in hero enhancement")

# ---------- 12. evidence provenance and owner-approved pricing ----------
print("[12/12] metric attribution, evaluation scope, and Starter Build pricing")
by_id = {p.get("id"): p for p in projects}
tapi = by_id.get("tapi-learn", {})
tapi_metrics = tapi.get("metrics", {})
if not all("not AI-attributed" in str(tapi_metrics.get(key, "")) for key in ("learners", "rating")):
    fail("Tapi Learn's canonical reach/rating metrics must be platform-level and explicitly not AI-attributed")
else:
    ok("Tapi Learn reach and rating identify platform scope, client provenance, and non-attribution")
fraud = by_id.get("fraud-detection-system", {})
fraud_desc = fraud.get("description", "")
if "benchmark environment" not in fraud_desc or "do not establish" not in fraud_desc or "~33 µs" in fraud_desc:
    fail("Fraud Detection must qualify its evaluation context and avoid unsupported latency/compliance claims")
else:
    ok("Fraud Detection summary scopes project-reported evaluation and rejects deployment/certification inference")
segmentation = by_id.get("customer-segmentation-engine", {})
seg_desc = segmentation.get("description", "")
if "offline evaluation results" not in seg_desc or "not verified client or live-campaign outcomes" not in seg_desc:
    fail("Customer Segmentation must label results as offline evaluation, not verified client outcomes")
else:
    ok("Customer Segmentation labels reported metrics as offline evaluation rather than business impact")
try:
    with open(os.path.join(ROOT, "services", "data.json"), encoding="utf-8") as f:
        services_data = json.load(f)
    starter = next(pkg for pkg in services_data.get("packages", []) if pkg.get("id") == "starter")
    starter_price = starter.get("price", {})
    faq = next(item["a"] for item in services_data.get("faqs", []) if item.get("q") == "Do you work with small businesses or only big companies?")
    price_ok = (starter_price.get("usdOneTime") == 12000 and starter_price.get("kesOneTime") == 960000
                and 3 * 4000 == starter_price.get("usdOneTime")
                and 3 * 320000 == starter_price.get("kesOneTime")
                and "3 instalments of $4,000 / KES 320K each" in faq)
    if not price_ok:
        fail("Starter Build pricing must be $12,000 / KES 960,000 as three equal $4,000 / KES 320,000 instalments")
    else:
        ok("Starter Build USD/KES totals reconcile exactly to the three owner-approved equal payments")
    currency_note = services_data.get("meta", {}).get("currency", {}).get("note", "")
    if "independently published" not in currency_note or "not generated from a live exchange rate" not in currency_note:
        fail("services/data.json must identify USD/KES as separate schedules, not live FX conversions")
    else:
        ok("catalog clearly distinguishes local KES prices from live exchange conversions")
    services_js = open(os.path.join(ROOT, "services", "services.js"), encoding="utf-8").read()
    services_html = open(os.path.join(ROOT, "services", "index.html"), encoding="utf-8").read()
    if ("services/data.json?v=1.7.0" not in services_js
            or "/services/services.js?v=18.0.0" not in services_html):
        fail("services-page data/script cache keys do not match the v1.7.0 catalog")
    invoice_html = open(os.path.join(ROOT, "services", "invoice.html"), encoding="utf-8").read()
    invoice_js = open(os.path.join(ROOT, "services", "invoice.js"), encoding="utf-8").read()
    proposal_html = open(os.path.join(ROOT, "services", "proposal.html"), encoding="utf-8").read()
    proposal_js = open(os.path.join(ROOT, "services", "proposal.js"), encoding="utf-8").read()
    fx_ok = ("/services/invoice.js?v=14.0.0" in invoice_html
             and "/services/proposal.js?v=14.0.0" in proposal_html
             and "value=\"80\"" in invoice_html and "DEFAULT_FX = 80" in invoice_js
             and "not a live FX quote" in invoice_js
             and "value=\"80\"" in proposal_html and "fx: 80" in proposal_js
             and "not live exchange quotes" in proposal_js)
    if not fx_ok:
        fail("invoice/proposal FX defaults or non-live-rate disclosures are missing or inconsistent")
    else:
        ok("invoice and proposal show an editable, consistent, non-live KES estimate")
except Exception as e:  # noqa: BLE001
    fail("could not validate the Starter Build pricing source: %r" % e)
pricing_sources = [os.path.join(ROOT, "README.md"), os.path.join(ROOT, "index.html"),
                   os.path.join(ROOT, "projects", "index.html")]
pricing_sources.extend(os.path.join(dp, fn) for dp, _, fns in os.walk(os.path.join(ROOT, "services"))
                       for fn in fns if fn.endswith((".html", ".js", ".json")))
stale_prices = ("$4,200", "4,200", "KES 336,000", "336,000", "$12,600", "12,600", "KES 1,008,000", "1,008,000")
stale_hits = []
for fp in pricing_sources:
    with open(fp, encoding="utf-8", errors="replace") as f:
        text = f.read()
    if any(token in text for token in stale_prices):
        stale_hits.append(os.path.relpath(fp, ROOT))
if stale_hits:
    fail("superseded Starter Build installment amounts remain in current site copy: %s" % ", ".join(stale_hits))
else:
    ok("current pricing copy contains no superseded Starter Build payment amounts")

# ---------- report ----------
print()
for w in warnings:
    print("WARN -", w)
if failures:
    print("VALIDATION FAILED (%d error%s)" % (len(failures), "s" if len(failures) != 1 else ""))
    for f in failures:
        print("  FAIL -", f)
    sys.exit(1)
print("VALIDATION PASSED — site is safe to deploy")
