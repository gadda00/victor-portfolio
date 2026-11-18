'use strict';

const { chromium } = require('playwright');
const path = require('path');

const output = path.resolve(__dirname, '../resume/Victor-Ndunda-Resume.pdf');
const html = String.raw`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Victor Ndunda — AI Systems Engineer</title>
<style>
  @page { size: A4; margin: 13mm 15mm 13mm; }
  * { box-sizing: border-box; }
  html { color: #172033; background: #fff; }
  body { margin: 0; font: 10.1pt/1.42 Arial, Helvetica, sans-serif; color: #263246; }
  header { border-bottom: 2px solid #0f766e; padding-bottom: 4mm; margin-bottom: 4mm; }
  h1 { font-size: 27pt; line-height: 1.05; letter-spacing: -.04em; margin: 0 0 1.5mm; color: #101828; }
  .role { color: #0f766e; font-size: 12pt; font-weight: 700; margin-bottom: 2mm; }
  .contact { font-size: 8.6pt; line-height: 1.55; color: #475569; }
  a { color: #0f766e; text-decoration: none; }
  .profile { margin: 0 0 3.3mm; font-size: 10.2pt; }
  h2 { font-size: 10.2pt; line-height: 1.2; text-transform: uppercase; letter-spacing: .11em; color: #0f766e; margin: 3.2mm 0 1.5mm; padding-bottom: 1mm; border-bottom: 1px solid #cbd5e1; }
  .skills { font-size: 9pt; line-height: 1.48; margin: 0 0 1mm; }
  .skills b { color: #172033; }
  .entry { margin: 0 0 2.4mm; break-inside: avoid; page-break-inside: avoid; }
  .entry-head { display: flex; justify-content: space-between; align-items: baseline; gap: 4mm; margin-bottom: .5mm; }
  .entry-title { font-size: 10pt; color: #111827; font-weight: 700; }
  .entry-org { font-weight: 400; color: #475569; }
  .date { flex: 0 0 auto; color: #64748b; font-size: 8.4pt; font-weight: 600; }
  p { margin: .5mm 0 1mm; }
  ul { margin: .5mm 0 0; padding-left: 4mm; }
  li { margin: 0 0 .7mm; padding-left: .4mm; }
  .note { color: #596579; font-size: 7.8pt; }
  .page-break { break-before: page; page-break-before: always; }
  .compact-list { margin-top: .4mm; }
  .footer { margin-top: 3mm; padding-top: 1.5mm; border-top: 1px solid #cbd5e1; color: #64748b; font-size: 7.5pt; }
  @media print { body { -webkit-print-color-adjust: exact; print-color-adjust: exact; } }
</style>
</head>
<body>
<header>
  <h1>Victor Ndunda</h1>
  <div class="role">AI Systems Engineer · Applied AI, Data Products &amp; Analytics</div>
  <div class="contact">Nairobi, Kenya · <a href="mailto:mututandunda@gmail.com">mututandunda@gmail.com</a> · <a href="tel:+254724346971">+254 724 346 971</a><br>
  <a href="https://github.com/gadda00">github.com/gadda00</a> · <a href="https://www.linkedin.com/in/victor-ndunda">LinkedIn / Victor Ndunda</a></div>
</header>

<p class="profile">AI systems engineer with 5+ years across applied AI, analytics and software engineering. Builds agent workflows, retrieval-augmented systems and data products for multilingual, low-bandwidth and other real-world constraints. Based in Nairobi and available for remote engagements.</p>

<h2>Core capabilities</h2>
<p class="skills"><b>Languages:</b> Python, Go, TypeScript/JavaScript, Dart, SQL · <b>Applied AI:</b> LangGraph, LangChain, RAG, multi-agent orchestration, model/API integrations, evaluation · <b>Data:</b> pandas, scikit-learn, statsmodels, forecasting, classification, ETL · <b>Systems:</b> Next.js, React, FastAPI, PostgreSQL, Redis, Docker, Kubernetes, CI/CD, Prometheus, OpenTelemetry.</p>

<h2>Recent experience</h2>
<div class="entry">
  <div class="entry-head"><div class="entry-title">AI Systems Engineer &amp; Consultant <span class="entry-org">· Independent</span></div><div class="date">2022–Present</div></div>
  <ul>
    <li>Deliver end-to-end software and AI engagements spanning scoping, architecture, implementation, evaluation and handoff.</li>
    <li><b>Client work:</b> built the multilingual AI feature layer for ACLA’s Tapi Learn platform; developed the assistant, scoring and title/document-verification tools for CHACADOM’s seven-stage Keja AI platform (public trial); and delivered education and commerce platforms for KIP College and Kingston Printing &amp; Branding.</li>
    <li>ACLA’s reported learner reach and rating are platform-wide client figures, not attributed to the AI features; Keja’s public-trial status is not a user-volume or transaction-outcome measure.</li>
  </ul>
</div>
<div class="entry">
  <div class="entry-head"><div class="entry-title">Creator &amp; Maintainer <span class="entry-org">· AgentReplay, MIT-licensed open source</span></div><div class="date">2026–Present</div></div>
  <p>Built a deterministic replay and counterfactual-debugging tool for agent workflows. Pure replay serves recorded interactions without new model calls; hybrid branches may call live services. Project materials report byte-identical replay on 12 synthetic tasks and 0.67% recording overhead; the case study does not publish the execution conditions or measurement method. These are not generalized performance claims.</p>
</div>
<div class="entry">
  <div class="entry-head"><div class="entry-title">Creator &amp; Lead AI Engineer <span class="entry-org">· Busara AI, owned product</span></div><div class="date">2023–Present</div></div>
  <p>Built a publicly accessible data-intelligence product with a six-stage DAG workflow, statistical methods, citation-grounded retrieval and streaming responses. User scale and measured business outcomes are not reported.</p>
</div>

<div class="page-break"></div>
<h2>Additional experience</h2>
<div class="entry">
  <div class="entry-head"><div class="entry-title">Creator &amp; Lead Engineer <span class="entry-org">· KilimoPRO, open-source prototype</span></div><div class="date">2022–Present</div></div>
  <p>Explores agricultural AI, Flutter/TensorFlow Lite and low-connectivity workflows. Project scope includes data integrations and mobile/USSD concepts; farmer adoption and field validation are not claimed.</p>
</div>
<div class="entry">
  <div class="entry-head"><div class="entry-title">Data Scientist &amp; Analytics Engineer <span class="entry-org">· Independent</span></div><div class="date">2019–2022</div></div>
  <p>Built financial forecasting, Go-based fraud-scoring and customer-segmentation projects, plus data pipelines and dashboards. Reported model results are scoped to offline/project evaluations; the portfolio does not present them as verified live-campaign or financial-institution outcomes.</p>
</div>
<div class="entry">
  <div class="entry-head"><div class="entry-title">Research Intern <span class="entry-org">· Retirement Benefits Authority, Nairobi</span></div><div class="date">Apr–May 2024</div></div>
  <p>Researched retirement-sector trends and regulation, analyzed datasets for policy work, and contributed to a publication on AI/ML in the retirement industry.</p>
</div>
<div class="entry">
  <div class="entry-head"><div class="entry-title">Data Analyst Intern <span class="entry-org">· Enwealth Financial Services, Nairobi</span></div><div class="date">Feb–Jun 2022</div></div>
  <p>Prepared pension-product datasets through ETL, built dashboards and BI reports, and analyzed trends for advisors and management.</p>
</div>
<div class="entry">
  <div class="entry-head"><div class="entry-title">Administration Intern <span class="entry-org">· National Social Security Fund, Nairobi</span></div><div class="date">Oct 2020–Jun 2021</div></div>
  <p>Processed benefits applications, analyzed workflow data and handled member information in a regulated pension environment.</p>
</div>

<h2>Selected engineering work</h2>
<ul class="compact-list">
  <li><b>Fraud Detection System (Go, open source):</b> seven explainable detectors, weighted ensemble, case management and observability. Project-reported metrics use a 1,000-transaction labelled evaluation set; measurement details and deployment/compliance limitations are documented in the case study.</li>
  <li><b>Financial Forecasting Suite:</b> Holt-Winters, ARIMA/SARIMA and ensemble methods; published score is project-reported with dataset and protocol limitations.</li>
  <li><b>IntelliFlow:</b> open-source multi-agent research platform with trajectory-feedback prompt updates; measured task-performance gains are not reported.</li>
</ul>

<h2>Education &amp; languages</h2>
<p><b>B.Sc. Computer Science</b> · University of Embu, Kenya · 2018–2024 · Top-quartile standing in the School of Computing.</p>
<p><b>Languages:</b> Kiswahili (native), English (professional), French (basic), German (basic).</p>
<p class="note">Selected publication: “The Transformative Role of AI and Machine Learning in Modernizing the Retirement Industry,” based on research conducted at the Retirement Benefits Authority.</p>
<div class="footer">Portfolio and project evidence: <a href="https://victorndunda.com">victorndunda.com</a> · Detailed project notes and limitations are linked from the portfolio.</div>
</body>
</html>`;

(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1100, height: 1500 } });
    await page.setContent(html, { waitUntil: 'load' });
    await page.emulateMedia({ media: 'print' });
    await page.pdf({ path: output, format: 'A4', printBackground: true, preferCSSPageSize: true });
    const details = await page.evaluate(() => ({ title: document.title, words: document.body.innerText.trim().split(/\s+/).length }));
    console.log(`Wrote ${output} (${details.words} words)`);
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exit(1); });
