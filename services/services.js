/* =============================================================
   Victor Ndunda — Services Page Logic
   Loads services/data.json, renders all sections, currency toggle,
   interactive quote calculator
   ============================================================= */

(function (global) {
  'use strict';

  let DATA = null;
  let currency = 'usd'; // 'usd' or 'kes'

  const $ = (s, p = document) => p.querySelector(s);
  const $$ = (s, p = document) => Array.from(p.querySelectorAll(s));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c =>
    ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));

  function fmtMoney(n, curr) {
    if (typeof n !== 'number') return n;
    if (curr === 'kes') return 'KES ' + n.toLocaleString();
    return '$' + n.toLocaleString();
  }

  // ─── Init ──────────────────────────────────────────────────
  async function init() {
    try {
      const resp = await fetch('/services/data.json?v=1.7.0');
      if (!resp.ok) throw new Error('Failed to load services data');
      DATA = await resp.json();
      renderAll();
      initCalculator();
      initCurrencyToggle();
      initFAQ();
      injectStructuredData();
    } catch (err) {
      console.error('[services] init failed:', err);
      $('#packages').innerHTML = '<div class="svc-calc-disclaimer">Failed to load services data. Please refresh.</div>';
    }
  }

  // ─── Structured data (JSON-LD from the same data.json — one source
  //     of truth: editing prices in the JSON updates the schema too) ──
  function injectStructuredData() {
    try {
      const base = 'https://victorndunda.com';
      const pkgOffers = (DATA.packages || []).map(p => {
        const o = {
          '@type': 'Offer',
          'name': p.name,
          'description': (p.tagline || '') + (p.timeline ? ' · ' + p.timeline : ''),
          'url': base + '/services/#packages-section'
        };
        if (typeof p.price.usdOneTime === 'number') {
          o.priceSpecification = { '@type': 'PriceSpecification', 'price': p.price.usdOneTime, 'priceCurrency': 'USD' };
        } else {
          o.priceSpecification = { '@type': 'PriceSpecification', 'minPrice': 35000, 'priceCurrency': 'USD' };
        }
        return o;
      });
      const svcOffers = (DATA.services || []).map(s => ({
        '@type': 'Offer',
        'name': s.name,
        'description': (s.description || '').slice(0, 160),
        'url': base + '/services/#catalog',
        'priceSpecification': { '@type': 'PriceSpecification', 'price': s.fromPrice.usd, 'priceCurrency': 'USD' }
      }));
      const business = {
        '@context': 'https://schema.org',
        '@type': 'ProfessionalService',
        'name': 'Victor Ndunda — AI Engineering Services',
        'description': 'Production AI systems for African and global businesses: chatbots, RAG knowledge systems, document AI, computer vision, predictive analytics, and multi-agent platforms. Remote-first from Nairobi.',
        'url': base + '/services/',
        'image': base + '/og-image.png',
        'priceRange': '$2,500 - $200,000+',
        'areaServed': ['Kenya', 'East Africa', 'Worldwide (remote)'],
        'availableLanguage': ['en', 'sw', 'fr'],
        'provider': {
          '@type': 'Person',
          'name': 'Victor Ndunda',
          'url': base + '/',
          'jobTitle': 'AI Systems Engineer',
          'address': { '@type': 'PostalAddress', 'addressLocality': 'Nairobi', 'addressCountry': 'KE' },
          'sameAs': ['https://github.com/gadda00', 'https://www.linkedin.com/in/victor-ndunda']
        },
        'makesOffer': pkgOffers.concat(svcOffers)
      };
      const faq = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        'mainEntity': (DATA.faqs || []).map(f => ({
          '@type': 'Question',
          'name': f.q,
          'acceptedAnswer': { '@type': 'Answer', 'text': f.a }
        }))
      };
      [business, faq].forEach(obj => {
        const s = document.createElement('script');
        s.type = 'application/ld+json';
        s.textContent = JSON.stringify(obj);
        document.head.appendChild(s);
      });
    } catch (e) { /* structured data must never break the page */ }
  }

  // ─── Render all sections ───────────────────────────────────
  function renderAll() {
    renderPackages();
    renderComparison();
    renderServices();
    renderCaseStudies();
    renderTraining();
    renderGuides();
    renderPricingModels();
    renderFAQs();
    applyCurrency();
  }

  // ─── Packages ──────────────────────────────────────────────
  function renderPackages() {
    const html = DATA.packages.map(p => {
      const oneTime = currency === 'kes' ? p.price.kesOneTime : p.price.usdOneTime;
      const monthly = currency === 'kes' ? p.price.kesMonthly : p.price.usdMonthly;
      const oneTimeStr = typeof oneTime === 'number' ? fmtMoney(oneTime, currency) : oneTime || 'Custom';
      const monthlyStr = monthly ? (typeof monthly === 'number' ? fmtMoney(monthly, currency) : monthly) : null;

      return `
        <div class="svc-package${p.popular ? ' pkg-popular' : ''}" id="pkg-${p.id}" style="--pkg-color:${p.color}">
          ${p.popular ? '<div class="pkg-badge" aria-label="Most popular">★ Most popular</div>' : ''}
          <div class="icon">${p.icon}</div>
          <div class="name">${esc(p.name)}</div>
          <div class="tagline">${esc(p.tagline)}</div>
          <div class="best-for"><strong>Best for:</strong> ${esc(p.bestFor)}</div>
          <div class="price-block" data-pkg="${p.id}">
            <div class="price-row">
              <span class="price-label">${p.tier === 'discovery' ? 'One-time' : 'Build'}</span>
              <span class="price-value usd">${oneTimeStr}</span>
            </div>
            ${monthlyStr ? `
              <div class="price-row">
                <span class="price-label">Monthly</span>
                <span class="price-value">${monthlyStr}</span>
              </div>
            ` : ''}
            ${p.price.note ? `<div class="price-note">${esc(p.price.note)}</div>` : ''}
          </div>
          <div class="timeline">⏱ ${esc(p.timeline)}</div>
          <ul class="deliverables">
            ${p.deliverables.map(d => `<li>${esc(d)}</li>`).join('')}
          </ul>
          <div class="outcome"><strong>Outcome:</strong> ${esc(p.outcome)}</div>
          <a href="/book/" class="pkg-cta" data-pkg-cta="${p.id}">Get started →</a>
        </div>
      `;
    }).join('');
    $('#packages').innerHTML = html;
  }

  // ─── Comparison matrix (renders from DATA so prices never drift) ──
  function renderComparison() {
    const el = $('#compare-matrix');
    if (!el || !DATA.packages.length) return;

    const money = (p) => {
      const oneTime = currency === 'kes' ? p.price.kesOneTime : p.price.usdOneTime;
      const s = typeof oneTime === 'number' ? fmtMoney(oneTime, currency) : (oneTime || 'Custom');
      const monthly = currency === 'kes' ? p.price.kesMonthly : p.price.usdMonthly;
      if (p.tier === 'discovery') return s + (p.id === 'audit' ? (currency === 'kes' ? ' · 50% credited' : ' · 50% credited') : '');
      return (p.id === 'growth' ? 'From ' + s : s) + (monthly ? ' + ' + fmtMoney(monthly, currency) + '/mo care' : '');
    };

    const FEATURES = {
      audit: {
        revision: '—', support: '30 days email Q&A on the roadmap',
        sla: '—', integrations: '— (inventory only)', compliance: 'Risk + compliance review included',
        handover: 'Board-ready readout + 12-month roadmap', payment: '100% on booking (50% credited to a build)'
      },
      starter: {
        revision: '2 revision rounds', support: '30 days post-launch support included',
        sla: 'Best-effort fixes in care plan', integrations: '1 workflow integration (WhatsApp, email, or CRM)',
        compliance: 'Kenya DPA data-handling review', handover: 'Docs + evaluation suite + observability baseline',
        payment: '50% deposit · 50% on delivery — or 3 instalments of $4,000 (same total)'
      },
      growth: {
        revision: '3 revision rounds', support: 'Care plan with named engineer',
        sla: '99.5% uptime SLA · 1-hour critical response', integrations: '2–3+ (CRM, ERP, WhatsApp Business, custom APIs)',
        compliance: 'SOC2 / ISO 27001 / GDPR / Kenya DPA review', handover: 'Full docs, evals, admin console, quarterly business reviews',
        payment: 'Milestone-based (30/40/30), scoped in writing'
      },
    };

    const rows = [
      ['Build investment', (p) => money(p)],
      ['Timeline', (p) => esc(p.timeline)],
      ['Revisions', (p) => FEATURES[p.id]?.revision || '—'],
      ['Post-launch support', (p) => FEATURES[p.id]?.support || '—'],
      ['SLA', (p) => FEATURES[p.id]?.sla || '—'],
      ['Integrations', (p) => FEATURES[p.id]?.integrations || '—'],
      ['Compliance review', (p) => FEATURES[p.id]?.compliance || '—'],
      ['Handover', (p) => FEATURES[p.id]?.handover || '—'],
      ['Payment structure', (p) => FEATURES[p.id]?.payment || '—'],
    ];

    const head = DATA.packages.map(p => `<th scope="col"${p.popular ? ' class="cmp-pop"' : ''}>${p.icon} ${esc(p.name)}${p.popular ? ' <span class="cmp-star">★</span>' : ''}</th>`).join('');
    const body = rows.map(([label, fn]) => `
      <tr>
        <th scope="row">${label}</th>
        ${DATA.packages.map(p => `<td${p.popular ? ' class="cmp-pop"' : ''}>${fn(p)}</td>`).join('')}
      </tr>`).join('');

    el.innerHTML = `
      <div class="cmp-wrap" role="region" aria-label="Service comparison table" tabindex="0">
        <table class="cmp-table">
          <thead><tr><th scope="col">Compare</th>${head}</tr></thead>
          <tbody>${body}</tbody>
        </table>
      </div>
      <p class="cmp-note">Starter instalments: 3 × $4,000 (KES 320K each; same $12,000 / KES 960K total) — no fees, first before kickoff. Care plans cancel anytime; Big Project care saves 10% billed quarterly.</p>
    `;
  }

  // ─── Services ──────────────────────────────────────────────
  function renderServices() {
    const html = DATA.services.map(s => `
      <a href="/#contact" class="svc-service" data-svc="${s.id}">
        <div class="icon">${s.icon}</div>
        <h3>${esc(s.name)}</h3>
        <p>${esc(s.description)}</p>
        <div class="examples">
          ${s.examples.map(e => `<span class="example-tag">${esc(e)}</span>`).join('')}
        </div>
        <div class="from-price" data-svc-price="${s.id}">
          From <span class="usd-val">${fmtMoney(s.fromPrice.usd, 'usd')}</span>
          <small>(${fmtMoney(s.fromPrice.kes, 'kes')} local)</small>
        </div>
      </a>
    `).join('');
    $('#services-list').innerHTML = html;
  }

  // ─── Case studies ──────────────────────────────────────────
  function renderCaseStudies() {
    const html = DATA.caseStudies.map(c => `
      <div class="svc-case">
        <div class="svc-case-header">
          <div class="svc-case-name">${esc(c.name)} <a href="${esc(c.url)}" target="_blank" rel="noopener noreferrer" title="Visit live site">↗</a></div>
          <div class="svc-case-tagline">${esc(c.tagline)}</div>
        </div>
        <div class="svc-case-stats">
          ${c.stats.map(s => `
            <div class="svc-case-stat">
              <div class="v">${esc(s.value)}</div>
              <div class="l">${esc(s.label)}</div>
            </div>
          `).join('')}
        </div>
        <div class="svc-case-body">
          <p>${esc(c.description)}</p>
          <div class="what-title">What I built</div>
          <ul>${c.whatIBuilt.map(w => `<li>${esc(w)}</li>`).join('')}</ul>
          <div class="svc-case-tech">
            ${c.tech.map(t => `<span class="tech-tag">${esc(t)}</span>`).join('')}
          </div>
          ${c.testimonial ? `
            <div style="margin-top:1.25rem;padding:1rem 1.125rem;border-radius:10px;background:var(--glass);border-left:3px solid var(--accent);">
              <div style="font-size:0.75rem;color:var(--text-dim);text-transform:uppercase;letter-spacing:0.08em;font-weight:700;margin-bottom:0.5rem">💬 Testimonial</div>
              <p style="font-style:italic;color:var(--text);font-size:0.8125rem;line-height:1.6;margin-bottom:0.5rem">"${esc(c.testimonial.quote)}"</p>
              <div style="font-size:0.75rem;color:var(--text-muted)">— <strong>${esc(c.testimonial.name)}</strong>, ${esc(c.testimonial.role)}, ${esc(c.testimonial.location)}</div>
              ${c.testimonial.note ? `<p style="font-size:0.7rem;color:var(--text-muted);line-height:1.5;margin:0.65rem 0 0">${esc(c.testimonial.note)}</p>` : ''}
            </div>
          ` : ''}
        </div>
      </div>
    `).join('');
    $('#cases').innerHTML = html;
  }

  // ─── Training ──────────────────────────────────────────────
  function trainPriceStr(t, cur) {
    const p = t.price;
    const parts = [];
    if (cur === 'kes') {
      if (p.kesPerPerson) parts.push(fmtMoney(p.kesPerPerson, 'kes') + '/person');
      if (p.kesCorporate) parts.push(fmtMoney(p.kesCorporate, 'kes') + ' flat/team');
      if (p.kesPerTeam) parts.push(fmtMoney(p.kesPerTeam, 'kes') + '/team');
      if (p.kesPerExtraPerson) parts.push('+' + fmtMoney(p.kesPerExtraPerson, 'kes') + '/extra person');
    } else {
      if (p.usdPerPerson) parts.push(fmtMoney(p.usdPerPerson, 'usd') + '/person');
      if (p.usdCorporate) parts.push(fmtMoney(p.usdCorporate, 'usd') + ' flat/team');
      if (p.usdPerTeam) parts.push(fmtMoney(p.usdPerTeam, 'usd') + '/team');
      if (p.usdPerExtraPerson) parts.push('+' + fmtMoney(p.usdPerExtraPerson, 'usd') + '/extra person');
    }
    return parts.join(' · ');
  }
  function renderTraining() {
    const html = DATA.training.map(t => {
      const priceFrom = trainPriceStr(t, currency);
      return `
        <div class="svc-train-card">
          <span class="duration">${esc(t.duration)}</span>
          <h3>${esc(t.name)}</h3>
          <div class="audience">${esc(t.audience)}</div>
          <ul>${t.topics.map(topic => `<li>${esc(topic)}</li>`).join('')}</ul>
          <div class="price-from" data-train="${t.id}">From ${priceFrom}</div>
          <div class="format">📍 ${esc(t.format)}</div>
        </div>
      `;
    }).join('');
    $('#training').innerHTML = html;
  }

  // ─── Guides ────────────────────────────────────────────────
  function renderGuides() {
    const html = DATA.guides.map(g => `
      <a href="${g.url || '/services/'}" class="svc-guide" data-guide="${g.id}">
        <div class="cat-row">
          <span class="cat ${esc(g.category)}">${esc(g.category)}</span>
          <span class="duration">${esc(g.duration)}</span>
        </div>
        <h3>${esc(g.title)}</h3>
        <p>${esc(g.summary)}</p>
        <div class="audience">👥 ${esc(g.audience)}</div>
        <div class="price-row">
          ${g.free
            ? '<span class="free">✓ Free</span>'
            : `<span class="paid" data-guide-price="${g.id}">${fmtMoney(g.price.usd, 'usd')}${g.price.label ? ' ' + g.price.label : ''} (${fmtMoney(g.price.kes, 'kes')})${g.price.usdStandard ? ' · ' + fmtMoney(g.price.usdStandard, 'usd') + ' standard' : ''}</span>`
          }
          <span style="font-size:0.75rem;color:var(--text-dim)">${g.free ? 'Read →' : 'Enroll →'}</span>
        </div>
      </a>
    `).join('');
    $('#guides').innerHTML = html;
  }

  // ─── Pricing models ────────────────────────────────────────
  function renderPricingModels() {
    const html = DATA.pricingModels.map(m => `
      <div class="svc-model">
        <h4>${esc(m.name)}</h4>
        <p>${esc(m.description)}</p>
        <div class="best-for"><strong>Best for:</strong> ${m.best.map(b => esc(b)).join(', ')}</div>
      </div>
    `).join('');
    $('#models').innerHTML = html;
  }

  // ─── FAQs ──────────────────────────────────────────────────
  function renderFAQs() {
    const html = DATA.faqs.map(f => `
      <details class="svc-faq">
        <summary>${esc(f.q)}</summary>
        <div class="svc-faq-body">${esc(f.a)}</div>
      </details>
    `).join('');
    $('#faqs').innerHTML = html;
  }

  // ─── Currency toggle ───────────────────────────────────────
  function initCurrencyToggle() {
    $$('.svc-currency-toggle button').forEach(btn => {
      btn.addEventListener('click', () => {
        currency = btn.dataset.curr;
        renderPackages();
        renderComparison();
        $$('.svc-currency-toggle button').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        applyCurrency();
      });
    });
  }

  function applyCurrency() {
    // Update packages
    DATA.packages.forEach(p => {
      const block = $(`.price-block[data-pkg="${p.id}"]`);
      if (!block) return;
      const rows = $$('.price-row', block);
      const oneTime = currency === 'kes' ? p.price.kesOneTime : p.price.usdOneTime;
      const monthly = currency === 'kes' ? p.price.kesMonthly : p.price.usdMonthly;
      if (rows[0]) {
        const v = $('.price-value', rows[0]);
        v.textContent = typeof oneTime === 'number' ? fmtMoney(oneTime, currency) : (oneTime || 'Custom');
      }
      if (rows[1] && monthly) {
        const v = $('.price-value', rows[1]);
        v.textContent = typeof monthly === 'number' ? fmtMoney(monthly, currency) : monthly;
      }
    });

    // Update services "from" prices
    DATA.services.forEach(s => {
      const el = $(`.from-price[data-svc-price="${s.id}"]`);
      if (!el) return;
      const val = currency === 'kes' ? s.fromPrice.kes : s.fromPrice.usd;
      const otherVal = currency === 'kes' ? s.fromPrice.usd : s.fromPrice.kes;
      const otherCurr = currency === 'kes' ? 'usd' : 'kes';
      el.innerHTML = `From <span class="usd-val">${fmtMoney(val, currency)}</span> <small>(${fmtMoney(otherVal, otherCurr)} ${otherCurr === 'kes' ? 'local' : 'global'})</small>`;
    });

    // Update training
    DATA.training.forEach(t => {
      const el = $(`.price-from[data-train="${t.id}"]`);
      if (!el) return;
      el.textContent = 'From ' + trainPriceStr(t, currency);
    });

    // Update guides (keep the USD/KES pair visible, like the service cards)
    DATA.guides.forEach(g => {
      if (g.free) return;
      const el = $(`[data-guide-price="${g.id}"]`);
      if (!el) return;
      const cur = currency;
      const other = cur === 'kes' ? 'usd' : 'kes';
      const val = cur === 'kes' ? g.price.kes : g.price.usd;
      const oval = cur === 'kes' ? g.price.usd : g.price.kes;
      const std = cur === 'kes' ? g.price.kesStandard : g.price.usdStandard;
      el.textContent = fmtMoney(val, cur) + (g.price.label ? ' ' + g.price.label : '') +
        ' (' + fmtMoney(oval, other) + (other === 'kes' ? ' local)' : ')') +
        (std ? ' · ' + fmtMoney(std, cur) + ' standard' : '');
    });

    // Update calculator result
    updateCalcResult();
  }

  // ─── FAQ accordion (close others on open) ──────────────────
  function initFAQ() {
    $$('.svc-faq').forEach(faq => {
      faq.addEventListener('toggle', () => {
        if (faq.open) {
          $$('.svc-faq').forEach(other => {
            if (other !== faq) other.open = false;
          });
        }
      });
    });
  }

  // ─── Interactive quote calculator ──────────────────────────
  const calc = {
    package: 'starter',
    services: new Set(['chatbots']),
    timeline: 'standard',
    support: 'monthly',
  };

  function initCalculator() {
    // Package buttons
    $$('[data-calc-pkg]').forEach(btn => {
      btn.addEventListener('click', () => {
        $$('[data-calc-pkg]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        calc.package = btn.dataset.calcPkg;
        updateCalcResult();
      });
    });

    // Service toggles
    $$('[data-calc-svc]').forEach(btn => {
      btn.addEventListener('click', () => {
        const svc = btn.dataset.calcSvc;
        if (calc.services.has(svc)) {
          calc.services.delete(svc);
          btn.classList.remove('active');
        } else {
          calc.services.add(svc);
          btn.classList.add('active');
        }
        updateCalcResult();
      });
    });

    // Timeline
    $$('[data-calc-timeline]').forEach(btn => {
      btn.addEventListener('click', () => {
        $$('[data-calc-timeline]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        calc.timeline = btn.dataset.calcTimeline;
        updateCalcResult();
      });
    });

    // Support
    $$('[data-calc-support]').forEach(btn => {
      btn.addEventListener('click', () => {
        $$('[data-calc-support]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        calc.support = btn.dataset.calcSupport;
        updateCalcResult();
      });
    });

    updateCalcResult();
  }

  function updateCalcResult() {
    const pkg = DATA.packages.find(p => p.id === calc.package);
    if (!pkg) return;

    // Base price from package
    let base = currency === 'kes' ? (pkg.price.kesOneTime || 0) : (pkg.price.usdOneTime || 0);
    if (typeof base !== 'number') base = 0; // Custom

    // Add services (fromPrice)
    let servicesTotal = 0;
    calc.services.forEach(svcId => {
      const svc = DATA.services.find(s => s.id === svcId);
      if (svc) servicesTotal += currency === 'kes' ? svc.fromPrice.kes : svc.fromPrice.usd;
    });

    // Timeline multiplier
    const timelineMult = { rush: 1.5, standard: 1.0, flexible: 0.85 }[calc.timeline] || 1.0;

    // Subtotal
    let subtotal = (base + servicesTotal) * timelineMult;

    // Support (monthly)
    let monthly = 0;
    if (calc.support === 'monthly' && pkg.price.usdMonthly) {
      monthly = currency === 'kes' ? (pkg.price.kesMonthly || 0) : (pkg.price.usdMonthly || 0);
      if (typeof monthly !== 'number') monthly = 0;
    }

    const el = $('#calcResult');
    if (!el) return;

    if (pkg.id === 'growth') {
      // Big Projects are custom-scoped: the computed number is a floor, not a quote
      const floor = Math.round(subtotal);
      el.innerHTML = `
        <div class="est-label">Estimated Range (from)</div>
        <div class="est-value">${fmtMoney(floor, currency)}+</div>
        <div class="est-detail">Big Projects are custom-scoped after a Needs Assessment — final quote in writing before any build
          ${monthly > 0 ? `<br/>${fmtMoney(monthly, currency)}/mo care plan (SLA-scoped)` : ''}
          <br/><small>Includes: ${pkg.name}${calc.services.size > 0 ? ' + ' + calc.services.size + ' service' + (calc.services.size > 1 ? 's' : '') : ''} · ${calc.timeline} timeline</small>
        </div>
        <a href="/#contact" class="est-cta">Get a detailed quote →</a>
      `;
    } else {
      const total = Math.round(subtotal);
      el.innerHTML = `
        <div class="est-label">Estimated One-Time Cost</div>
        <div class="est-value">${fmtMoney(total, currency)}</div>
        <div class="est-detail">
          ${monthly > 0 ? `+ ${fmtMoney(monthly, currency)}/mo managed support` : 'No monthly retainer'}
          <br/><small>Includes: ${pkg.name}${calc.services.size > 0 ? ' + ' + calc.services.size + ' service' + (calc.services.size > 1 ? 's' : '') : ''} · ${calc.timeline} timeline</small>
        </div>
        <a href="/#contact" class="est-cta">Get a detailed quote →</a>
      `;
    }
  }

  // ─── Boot ──────────────────────────────────────────────────
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  global.ServicesPage = { init, renderAll };
})(window);
