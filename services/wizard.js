/* Victor Ndunda — Project Scope Wizard
   - Multi-step flow (6 steps)
   - Intelligent package recommendation engine (rules-based scoring)
   - Price estimation with timeline multiplier
   - Saves brief to localStorage (vn_client_briefs)
   - Generates draft contract link + payment plan
   - No backend — fully client-side
*/
(function () {
  'use strict';

  // ── State ─────────────────────────────────────────────────────────
  var state = {
    step: 1,
    goal: null,           // automate | insights | product | research | train
    types: new Set(),     // chatbots | rag | predictive | computer-vision | automation | multilingual | agriculture | multi-agent
    scale: null,          // solo | smb | midmarket | enterprise
    budget: null,         // under-3k | 3k-10k | 10k-30k | 30k-plus | equity | unsure
    timeline: null,       // asap | month | quarter | flexible
    details: { name: '', email: '', company: '', phone: '', industry: '', description: '', consent: false }
  };

  var TOTAL_STEPS = 6;
  var STORAGE_KEY = 'vn_client_briefs';

  // ── Service data (mirrors services/data.json — 3 services, v16) ──
  var PACKAGES = {
    audit: {
      id: 'audit', name: 'Needs Assessment', icon: '🔍', color: '#64748b',
      priceUsd: 2500, priceKes: 200000, monthlyUsd: 0, monthlyKes: 0,
      timeline: '1–2 weeks',
      features: ['Current-state assessment','Opportunity map (5–10 ranked use cases with ROI)','Quick-win pilot plan','Make-vs-buy recommendation','Reliability mode for shipped systems','Risk + compliance review','Executive readout + 12-month roadmap']
    },
    starter: {
      id: 'starter', name: 'Starter Build', icon: '🚀', color: '#10b981',
      priceUsd: 12000, priceKes: 960000, monthlyUsd: 1400, monthlyKes: 112000,
      timeline: '2–3 weeks',
      features: ['WhatsApp or web FAQ chatbot','1 automation workflow','Knowledge base (50 docs)','Basic analytics dashboard','Multilingual (EN + SW)','2 revisions + 30 days support']
    },
    growth: {
      id: 'growth', name: 'Big Projects', icon: '🏗️', color: '#00d4ff',
      priceUsd: 35000, priceKes: 2800000, monthlyUsd: 5000, monthlyKes: 400000,
      timeline: '6–24 weeks',
      features: ['RAG knowledge platform over company documents','2–3+ integrations (CRM, ERP, WhatsApp, email, or APIs)','Predictive analytics (forecasting, churn, demand, anomalies)','Custom AI agents or multi-agent orchestration (50+ agent DAGs)','Computer vision pipelines (defect detection, crop disease, OCR)','LLM fine-tuning on your domain','On-prem or private-cloud deployment options','Security & compliance review (SOC2, ISO 27001, GDPR, Kenya DPA)','Dedicated Slack/Teams channel + named engineer','99.5% uptime SLA + 1-hour critical response (top SLA tier)']
    }
  };

  // ── Service price add-ons (per-service fromPrice) ─────────────────
  var SERVICE_PRICES = {
    chatbots: { usd: 3000, kes: 240000 },
    rag: { usd: 8000, kes: 640000 },
    predictive: { usd: 10000, kes: 800000 },
    'computer-vision': { usd: 16000, kes: 1300000 },
    automation: { usd: 5000, kes: 400000 },
    multilingual: { usd: 7000, kes: 560000 },
    agriculture: { usd: 16000, kes: 1300000 },
    'multi-agent': { usd: 50000, kes: 4000000 }
  };

  var TIMELINE_MULT = { asap: 1.5, month: 1.0, quarter: 0.92, flexible: 0.85 };

  // ── DOM helpers ───────────────────────────────────────────────────
  function $(s) { return document.querySelector(s); }
  function $$(s) { return Array.from(document.querySelectorAll(s)); }

  // ── Recommendation engine ─────────────────────────────────────────
  // Scores each service 0–100 based on state. Returns { packageId, score, why }
  function recommend() {
    var scores = { audit: 0, starter: 0, growth: 0 };
    var reasons = { audit: [], starter: [], growth: [] };

    // Goal scoring
    if (state.goal === 'research') { scores.audit += 50; reasons.audit.push('You want to explore AI before building — a Needs Assessment is the right start.'); }
    if (state.goal === 'automate') { scores.starter += 30; reasons.starter.push('Automation fits the Starter Build perfectly.'); }
    if (state.goal === 'insights') { scores.growth += 30; reasons.growth.push('Data insights typically need a Big Project with real statistical models.'); }
    if (state.goal === 'product') { scores.growth += 40; reasons.growth.push('Building a customer-facing AI product fits the Big Projects tier.'); }
    if (state.goal === 'train') { scores.audit += 20; scores.starter += 15; reasons.audit.push('Training pairs well with a Needs Assessment to identify the highest-ROI topics.'); }

    // Scale scoring
    if (state.scale === 'solo') { scores.starter += 35; reasons.starter.push('Solo/micro-business — the Starter Build is sized for you.'); }
    if (state.scale === 'smb') { scores.starter += 20; scores.growth += 25; reasons.growth.push('Small business with real data — a Big Project gives you production AI.'); }
    if (state.scale === 'midmarket') { scores.growth += 50; reasons.growth.push('Mid-market — Big Projects are the sweet spot for integrated production AI.'); }
    if (state.scale === 'enterprise') { scores.growth += 60; reasons.growth.push('Enterprise scale — Big Projects handle your SLA and security needs.'); }

    // Type scoring
    if (state.types.has('multi-agent')) { scores.growth += 50; reasons.growth.push('Multi-agent systems are big-project-grade by nature.'); }
    if (state.types.has('computer-vision')) { scores.growth += 25; }
    if (state.types.has('predictive')) { scores.growth += 15; }
    if (state.types.has('agriculture')) { scores.growth += 15; }
    if (state.types.has('chatbots') && state.types.size === 1) { scores.starter += 20; }
    if (state.types.has('rag') && state.types.size === 1) { scores.starter += 10; scores.growth += 10; }
    if (state.types.size >= 4) { scores.growth += 30; reasons.growth.push('You need ' + state.types.size + ' AI capabilities — that\'s a big-project scope.'); }

    // Budget scoring
    if (state.budget === 'under-3k') { scores.audit += 40; scores.starter += 10; reasons.audit.push('The $2,500 Needs Assessment fits a tight budget — and half of it is credited toward a later build.'); }
    if (state.budget === '3k-10k') { scores.starter += 35; scores.growth += 10; reasons.starter.push('The Starter Build is $12,000 total, payable upfront or in 3 equal instalments of $4,000 — a real first AI tool.'); }
    if (state.budget === '10k-30k') { scores.growth += 35; scores.starter += 10; reasons.growth.push('Your budget range aligns with Big Projects (from $35,000).'); }
    if (state.budget === '30k-plus') { scores.growth += 45; reasons.growth.push('Your budget supports a Big Project engagement.'); }
    if (state.budget === 'equity') { scores.audit += 15; scores.starter += 20; reasons.starter.push('Equity-for-services is available for the Starter and Assessment tiers.'); }
    if (state.budget === 'unsure') { scores.audit += 10; }

    // Timeline scoring
    if (state.timeline === 'asap') {
      scores.audit += 10; scores.starter += 15;
      reasons.starter.push('Rush timeline — Starter and Assessment ship fastest (1–3 weeks).');
    }
    if (state.timeline === 'quarter' || state.timeline === 'flexible') {
      scores.growth += 20;
      reasons.growth.push('Flexible timeline unlocks Big Projects (and up to a 15% discount).');
    }

    // Cap scores at 100
    Object.keys(scores).forEach(function (k) { scores[k] = Math.min(100, scores[k]); });

    // Pick the winner
    var winner = 'growth';
    var maxScore = -1;
    Object.keys(scores).forEach(function (k) {
      if (scores[k] > maxScore) { maxScore = scores[k]; winner = k; }
    });

    return {
      packageId: winner,
      score: scores[winner],
      scores: scores,
      why: reasons[winner].slice(0, 2).join(' ')
    };
  }

  // ── Price estimation ──────────────────────────────────────────────
  function estimate() {
    var pkg = PACKAGES[state._recommended || recommend().packageId];
    var mult = TIMELINE_MULT[state.timeline] || 1.0;
    var baseUsd = pkg.priceUsd;
    var baseKes = pkg.priceKes;

    // Add service add-ons (capped at 60% of base)
    var addonUsd = 0, addonKes = 0;
    state.types.forEach(function (t) {
      if (SERVICE_PRICES[t]) {
        addonUsd += SERVICE_PRICES[t].usd;
        addonKes += SERVICE_PRICES[t].kes;
      }
    });
    addonUsd = Math.min(addonUsd, baseUsd * 0.6);
    addonKes = Math.min(addonKes, baseKes * 0.6);

    var totalUsd = Math.round((baseUsd + addonUsd) * mult);
    var totalKes = Math.round((baseKes + addonKes) * mult / 1000) * 1000;
    var monthlyUsd = pkg.monthlyUsd;
    var monthlyKes = pkg.monthlyKes;

    return {
      package: pkg,
      baseUsd: baseUsd, baseKes: baseKes,
      addonUsd: addonUsd, addonKes: addonKes,
      totalUsd: totalUsd, totalKes: totalKes,
      monthlyUsd: monthlyUsd, monthlyKes: monthlyKes,
      timeline: pkg.timeline,
      timelineMult: mult,
      timelineLabel: { asap: 'Rush (+50%)', month: 'Standard', quarter: 'This quarter (−8%)', flexible: 'Flexible (−15%)' }[state.timeline] || 'Standard'
    };
  }

  // ── Save brief to localStorage ────────────────────────────────────
  function saveBrief(recom, est) {
    var brief = {
      id: 'brief-' + Date.now(),
      createdAt: new Date().toISOString(),
      state: {
        goal: state.goal,
        types: Array.from(state.types),
        scale: state.scale,
        budget: state.budget,
        timeline: state.timeline
      },
      details: state.details,
      recommendation: { packageId: recom.packageId, score: recom.score, why: recom.why },
      estimate: {
        packageId: est.package.id,
        packageName: est.package.name,
        totalUsd: est.totalUsd, totalKes: est.totalKes,
        monthlyUsd: est.monthlyUsd, monthlyKes: est.monthlyKes,
        timeline: est.timeline
      }
    };
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      var arr = raw ? JSON.parse(raw) : [];
      arr.push(brief);
      if (arr.length > 20) arr = arr.slice(-20);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(arr));
    } catch (e) { /* ignore */ }

    // v13: live-sync into the encrypted Client Portal when signed in
    try {
      if (window.VNPortalCore && window.VNPortalCore.isAuthed()) {
        window.VNPortalCore.addProject(brief);
        if (window.vnToast) window.vnToast('Brief added to your encrypted Client Portal', 3200);
      }
    } catch (e) { /* portal optional */ }
    return brief;
  }

  // ── Render result modal ───────────────────────────────────────────
  function showResult() {
    var recom = recommend();
    state._recommended = recom.packageId;
    var est = estimate();
    var pkg = est.package;

    var featureHtml = pkg.features.map(function (f) { return '<li>' + f + '</li>'; }).join('');

    var html =
      '<div class="wiz-result-eyebrow"><span class="pulse-dot"></span> Recommendation ready · ' + recom.score + '% match</div>' +
      '<h2 class="wiz-result-title">Your recommended package: ' + pkg.name + '</h2>' +
      '<p class="wiz-result-sub">' + (recom.why || 'Based on your answers, this is the best fit for your goals, scale, and budget.') + '</p>' +

      '<div class="wiz-recommendation" style="border-left-color:' + pkg.color + '">' +
        '<div class="wiz-recom-label">Recommended package</div>' +
        '<div class="wiz-recom-name">' + pkg.icon + ' ' + pkg.name + '</div>' +
        '<div class="wiz-recom-why">One-time build + optional monthly support. The estimate below is indicative — final quote confirmed in your discovery call.</div>' +
        '<div class="wiz-recom-price">$' + est.totalUsd.toLocaleString() + ' · KES ' + est.totalKes.toLocaleString() + (est.monthlyUsd ? ' + $' + est.monthlyUsd.toLocaleString() + '/mo' : '') + '</div>' +
      '</div>' +

      '<div class="wiz-estimate-grid">' +
        '<div class="wiz-estimate-cell"><div class="wiz-estimate-label">Timeline</div><div class="wiz-estimate-value">' + est.timeline + '</div></div>' +
        '<div class="wiz-estimate-cell"><div class="wiz-estimate-label">Timeline mode</div><div class="wiz-estimate-value">' + est.timelineLabel + '</div></div>' +
        '<div class="wiz-estimate-cell"><div class="wiz-estimate-label">AI capabilities</div><div class="wiz-estimate-value">' + state.types.size + ' selected</div></div>' +
        '<div class="wiz-estimate-cell"><div class="wiz-estimate-label">Match score</div><div class="wiz-estimate-value">' + recom.score + '%</div></div>' +
      '</div>' +

      '<div class="wiz-features">' +
        '<div class="wiz-features-title">What\'s included</div>' +
        '<ul>' + featureHtml + '</ul>' +
      '</div>' +

      '<div class="wiz-features">' +
        '<div class="wiz-features-title">Alternative packages</div>' +
        '<div style="display:flex;gap:0.6rem;flex-wrap:wrap">' +
          Object.keys(PACKAGES).filter(function (k) { return k !== pkg.id; }).map(function (k) {
            var p = PACKAGES[k];
            var s = recom.scores[k];
            return '<a href="/services/#packages-section" style="flex:1;min-width:120px;padding:0.875rem;background:var(--bg-card);border:1px solid var(--border);border-radius:10px;text-decoration:none;color:inherit;transition:all 0.2s" onmouseover="this.style.borderColor=\'' + p.color + '\'" onmouseout="this.style.borderColor=\'var(--border)\'">' +
                   '<div style="font-size:1.25rem">' + p.icon + '</div>' +
                   '<div style="font-weight:700;font-size:0.875rem;margin-top:0.25rem">' + p.name + '</div>' +
                   '<div style="font-size:0.75rem;color:var(--text-muted);margin-top:0.15rem">' + s + '% match</div>' +
                   '</a>';
          }).join('') +
        '</div>' +
      '</div>' +

      '<div class="wiz-result-actions">' +
        '<a href="/services/contract.html?brief=' + (state._briefId || '') + '" class="btn btn-primary" id="resultContract">' +
          '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>' +
          'Generate Contract' +
        '</a>' +
        '<a href="/services/proposal.html?brief=' + (state._briefId || '') + '" class="btn btn-ghost" id="resultProposal">' +
          '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z"/></svg>' +
          'Draft Proposal' +
        '</a>' +
        '<a href="/services/client-dashboard.html" class="btn btn-primary" id="resultDashboard">' +
          '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>' +
          'Open in Client Portal →' +
        '</a>' +
        '<a href="/services/payment.html?brief=' + (state._briefId || '') + '" class="btn btn-ghost" id="resultPay">' +
          '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>' +
          'See Payment Plan' +
        '</a>' +
      '</div>' +

      '<p class="wiz-save-note">Your brief is saved in your browser — and synced into your encrypted Client Portal if you\'re signed in. No data leaves your device until you proceed.</p>' +

      '<div class="wiz-email-row">' +
        '<input type="email" id="wizEmailInput" placeholder="you@company.com — email me this estimate" aria-label="Your email to receive the estimate" />' +
        '<button type="button" class="btn btn-ghost" id="wizEmailBtn">✉ Email me this estimate</button>' +
        '<span class="wiz-email-status" id="wizEmailStatus" role="status"></span>' +
      '</div>';

    $('#resultContent').innerHTML = html;
    $('#resultOverlay').hidden = false;
    document.body.style.overflow = 'hidden';

    // Save brief now (with the generated ID)
    var brief = saveBrief(recom, est);
    state._briefId = brief.id;
    // Update the action links with the brief ID
    var c = $('#resultContract'); if (c) c.href = '/services/contract.html?brief=' + brief.id;
    var pr = $('#resultProposal'); if (pr) pr.href = '/services/proposal.html?brief=' + brief.id;
    var p = $('#resultPay'); if (p) p.href = '/services/payment.html?brief=' + brief.id;

    // ── v18: email-me-this-estimate (Web3Forms, same pattern as the assessment page) ──
    var trackLocal = function (name, data) {
      try {
        (window.__vnEvents = window.__vnEvents || []).push({ name: name, data: data, t: Date.now() });
        if (typeof window.__vnTrack === 'function') window.__vnTrack({ name: name, data: data });
      } catch (e) { /* tracking must never break the page */ }
    };
    var eb = $('#wizEmailBtn');
    if (eb) eb.addEventListener('click', function () {
      var emailInput = $('#wizEmailInput');
      var status = $('#wizEmailStatus');
      var email = (emailInput.value || '').trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        status.textContent = 'Enter a valid email first';
        status.className = 'wiz-email-status err';
        emailInput.focus();
        return;
      }
      eb.disabled = true; eb.textContent = 'Sending…'; status.textContent = '';
      var key = (typeof window.VN_W3F_KEY === 'string' && window.VN_W3F_KEY) ? window.VN_W3F_KEY : '';
      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          access_key: key,
          subject: 'Wizard lead — ' + recom.packageId + ' · $' + est.totalUsd.toLocaleString() + ' · ' + email,
          from_name: 'victorndunda.com scope wizard',
          name: 'Project Scope Wizard',
          email: email,
          message:
            'SCOPE WIZARD LEAD (victorndunda.com)\n' +
            'Recommended: ' + pkg.name + ' (' + recom.score + '% match)\n' +
            'Estimate: $' + est.totalUsd.toLocaleString() + ' · KES ' + est.totalKes.toLocaleString() +
            (est.monthlyUsd ? ' + $' + est.monthlyUsd.toLocaleString() + '/mo care' : '') + '\n' +
            'Timeline: ' + est.timeline + ' (' + est.timelineLabel + ')\n' +
            'Goal: ' + (state.goal || '—') + ' · Scale: ' + (state.scale || '—') + ' · Budget: ' + (state.budget || '—') + '\n' +
            'Capabilities: ' + Array.from(state.types).join(', ') + '\n' +
            'Details: ' + (state.details.name || '—') + ' / ' + (state.details.email || email) + ' / ' + (state.details.company || '—') + '\n' +
            'Brief ID: ' + brief.id + '\n' +
            'Time: ' + new Date().toLocaleString() + '\n\n' +
            'The visitor asked to receive this estimate by email — reply with the estimate + a booking link.'
        })
      }).then(function (r) { return r.json(); })
        .then(function (j) {
          trackLocal('wizard_lead', { sent: !!(j && j.success), pkg: recom.packageId });
          if (j && j.success) {
            eb.textContent = 'Estimate sent ✓';
            status.textContent = 'Sent to ' + email + ' — Victor follows up with the same numbers.';
            status.className = 'wiz-email-status ok';
          } else {
            eb.disabled = false; eb.textContent = '✉ Email me this estimate';
            status.textContent = 'The send failed' + (j && j.message ? ' (' + j.message + ')' : '') + ' — you can still book a call with this brief attached.';
            status.className = 'wiz-email-status err';
          }
        })
        .catch(function () {
          trackLocal('wizard_lead', { sent: false, pkg: recom.packageId });
          eb.disabled = false; eb.textContent = '✉ Email me this estimate';
          status.textContent = 'Network hiccup — try again, or book the call directly.';
          status.className = 'wiz-email-status err';
        });
    });
  }

  function closeResult() {
    $('#resultOverlay').hidden = true;
    document.body.style.overflow = '';
  }

  // ── Step navigation ───────────────────────────────────────────────
  function goToStep(n) {
    if (n < 1 || n > TOTAL_STEPS) return;
    // Validate current step before going forward
    if (n > state.step) {
      if (!validateStep(state.step)) return;
    }
    state.step = n;
    $$('.wiz-step-panel').forEach(function (p) {
      p.classList.toggle('active', parseInt(p.dataset.step) === n);
      p.hidden = parseInt(p.dataset.step) !== n;
    });
    updateProgress();
    updateNav();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function validateStep(step) {
    if (step === 1 && !state.goal) {
      flashError('Please pick a goal to continue.');
      return false;
    }
    if (step === 2 && state.types.size === 0) {
      flashError('Pick at least one AI capability.');
      return false;
    }
    if (step === 3 && !state.scale) {
      flashError('Pick your organization\'s scale.');
      return false;
    }
    if (step === 4 && !state.budget) {
      flashError('Pick a budget range.');
      return false;
    }
    if (step === 5 && !state.timeline) {
      flashError('Pick a timeline.');
      return false;
    }
    if (step === 6) {
      var d = state.details;
      if (!d.name || !d.email || !d.consent) {
        flashError('Please fill in your name, email, and consent.');
        return false;
      }
    }
    return true;
  }

  function flashError(msg) {
    var existing = document.querySelector('.wiz-flash');
    if (existing) existing.remove();
    var f = document.createElement('div');
    f.className = 'wiz-flash';
    f.style.cssText = 'position:fixed;top:5rem;left:50%;transform:translateX(-50%);background:var(--bg-elev);border:1px solid #ef4444;color:#fca5a5;padding:0.75rem 1.25rem;border-radius:10px;font-size:0.875rem;z-index:1100;box-shadow:0 8px 24px rgba(0,0,0,0.4);animation:wizFadeIn 0.3s var(--ease)';
    f.textContent = msg;
    document.body.appendChild(f);
    setTimeout(function () {
      f.style.opacity = '0';
      f.style.transition = 'opacity 0.3s';
      setTimeout(function () { f.remove(); }, 300);
    }, 2500);
  }

  function updateProgress() {
    var pct = (state.step / TOTAL_STEPS) * 100;
    $('#progressFill').style.width = pct + '%';
    $('#progressSteps').setAttribute('aria-valuenow', state.step);
    $$('#progressSteps .wiz-step').forEach(function (s) {
      var n = parseInt(s.dataset.step);
      s.classList.toggle('active', n === state.step);
      s.classList.toggle('done', n < state.step);
    });
  }

  function updateNav() {
    $('#wizPrev').disabled = state.step === 1;
    $('#wizNavInfo').textContent = 'Step ' + state.step + ' of ' + TOTAL_STEPS;
    $('#wizNext').textContent = state.step === TOTAL_STEPS ? 'Get my recommendation →' : 'Continue →';
  }

  // ── Wire up events ────────────────────────────────────────────────
  function wireOptions() {
    // Single-select options (steps 1, 3, 4, 5)
    $$('.wiz-step-panel').forEach(function (panel) {
      var step = parseInt(panel.dataset.step);
      if (step === 2) return; // multi-select handled below
      panel.querySelectorAll('.wiz-option').forEach(function (btn) {
        btn.addEventListener('click', function () {
          panel.querySelectorAll('.wiz-option').forEach(function (b) { b.classList.remove('selected'); });
          btn.classList.add('selected');
          var key = ['goal', null, 'scale', 'budget', 'timeline', null][step - 1];
          if (key) state[key] = btn.dataset[key];
          // Auto-advance after a short delay
          setTimeout(function () {
            if (state.step < TOTAL_STEPS) goToStep(state.step + 1);
          }, 350);
        });
      });
    });

    // Multi-select (step 2 — types)
    var step2 = $('#step2');
    if (step2) {
      step2.querySelectorAll('.wiz-option').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var t = btn.dataset.type;
          if (state.types.has(t)) {
            state.types.delete(t);
            btn.classList.remove('selected');
          } else {
            state.types.add(t);
            btn.classList.add('selected');
          }
        });
      });
    }
  }

  function wireForm() {
    var fields = ['name', 'email', 'company', 'phone', 'industry'];
    fields.forEach(function (f) {
      var el = document.getElementById('wf-' + f);
      if (el) {
        el.addEventListener('input', function () {
          state.details[f] = el.value;
        });
      }
    });
    var desc = $('#wf-desc');
    if (desc) {
      desc.addEventListener('input', function () { state.details.description = desc.value; });
    }
    var consent = $('#wf-consent');
    if (consent) {
      consent.addEventListener('change', function () { state.details.consent = consent.checked; });
    }
  }

  function wireNav() {
    $('#wizNext').addEventListener('click', function () {
      if (state.step === TOTAL_STEPS) {
        if (validateStep(state.step)) {
          showResult();
        }
      } else {
        goToStep(state.step + 1);
      }
    });
    $('#wizPrev').addEventListener('click', function () {
      goToStep(state.step - 1);
    });
    $('#resultClose').addEventListener('click', closeResult);
    $('#resultOverlay').addEventListener('click', function (e) {
      if (e.target === this) closeResult();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !$('#resultOverlay').hidden) closeResult();
    });
  }

  // ── Theme + nav (inline bootstrap, mirrors services/index.html) ──
  function bootstrapTheme() {
    var stored = localStorage.getItem('theme');
    var theme = stored || (document.documentElement.classList.contains('dark') ? 'dark' : 'light');
    document.documentElement.classList.remove('dark', 'light');
    document.documentElement.classList.add(theme);
    var tt = $('#themeToggle');
    if (tt) tt.addEventListener('click', function () {
      var cur = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
      var nxt = cur === 'dark' ? 'light' : 'dark';
      document.documentElement.classList.remove(cur);
      document.documentElement.classList.add(nxt);
      localStorage.setItem('theme', nxt);
    });
    var mt = $('#mobileToggle');
    var nl = $('#navLinks');
    if (mt && nl) mt.addEventListener('click', function () {
      nl.classList.toggle('open');
      mt.setAttribute('aria-expanded', nl.classList.contains('open') ? 'true' : 'false');
    });
  }

  // ── Init ──────────────────────────────────────────────────────────
  function init() {
    bootstrapTheme();
    wireOptions();
    wireForm();
    wireNav();
    updateProgress();
    updateNav();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
