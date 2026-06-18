// ─── CONTENT LOADER ───────────────────────────────────────────────────────────
// Reads from _data/site.json and _data/competition.json — all editable via /admin

async function loadJSON(path) {
  try {
    const r = await fetch(path);
    if (!r.ok) throw new Error('Not found');
    return r.json();
  } catch(e) {
    console.warn('Content load failed:', path, e);
    return null;
  }
}

async function initContent() {
  const [site, comp] = await Promise.all([
    loadJSON('/_data/site.json'),
    loadJSON('/_data/competition.json')
  ]);

  if (site) {
    applySite(site);
    applyAbout(site);
    applySocials(site);
    applyStats(site);
  }
  if (comp) {
    applyBanner(comp);
    applyMonth(comp);
    applyMembership(comp);
    applyPastWinners(comp);
    applyLeaderboard(comp);
  }
}

// ── SITE-WIDE ─────────────────────────────────────────────────────────────────
function applySite(site) {
  const b = site.brand;
  document.querySelectorAll('[data-email]').forEach(el => { el.textContent = b.email; if (el.tagName==='A') el.href = `mailto:${b.email}`; });
  document.querySelectorAll('[data-location]').forEach(el => el.textContent = b.location);
  document.querySelectorAll('[data-response-time]').forEach(el => el.textContent = b.response_time);
  document.querySelectorAll('[data-tagline]').forEach(el => el.textContent = b.tagline);
  document.querySelectorAll('[data-abn]').forEach(el => el.textContent = b.abn);

  if (site.hero) {
    const el = document.getElementById('hero-subtitle');
    if (el) el.textContent = site.hero.subtitle;
    const eyebrow = document.getElementById('hero-eyebrow');
    if (eyebrow) eyebrow.textContent = site.hero.eyebrow;
  }
}

function applyAbout(site) {
  const a = site.about; if (!a) return;
  const heading = document.getElementById('about-heading');
  const body    = document.getElementById('about-body');
  const badge   = document.getElementById('about-badge');
  const img     = document.getElementById('about-image');
  if (heading) heading.textContent = a.heading;
  if (body)    body.textContent    = a.body;
  if (badge)   badge.textContent   = a.badge_text;
  if (img && a.hero_image) {
    img.src = a.hero_image; img.alt = a.hero_image_alt || ''; img.style.display = 'block';
    const ph = document.getElementById('about-placeholder');
    if (ph) ph.style.display = 'none';
  }
}

function applySocials(site) {
  const grid = document.getElementById('social-grid');
  if (!grid || !site.social) return;
  grid.innerHTML = site.social.map(s => `
    <a class="social-card" href="${s.url}" target="_blank" rel="noopener">
      <div class="social-card__icon">${s.icon}</div>
      <div class="social-card__platform">${s.platform}</div>
      <div class="social-card__handle">${s.handle}</div>
      <div class="social-card__desc">${s.description}</div>
    </a>`).join('');
}

function applyStats(site) {
  const bar = document.getElementById('stats-bar');
  if (!bar || !site.stats) return;
  bar.innerHTML = site.stats.map(s => `
    <div class="stat"><div class="stat__val">${s.value}</div><div class="stat__label">${s.label}</div></div>`).join('');
}

// ── SEASON / MONTH BANNER ─────────────────────────────────────────────────────
function applyBanner(comp) {
  const m = comp.current_month; if (!m) return;
  const label = document.getElementById('banner-label');
  const text  = document.getElementById('banner-text');
  if (label) label.textContent = m.status === 'live' ? '● Live Now' : m.status === 'upcoming' ? '● Opening Soon' : '● Month Closed';
  if (text)  text.textContent  = `${m.label} — This Month's 5 Species`;
}

// ── THIS MONTH — SPECIES CARDS ────────────────────────────────────────────────
function applyMonth(comp) {
  const m = comp.current_month;
  const heading = document.getElementById('month-heading');
  if (heading && m) heading.textContent = m.label;

  const diffClass = d => (d || '').toLowerCase() === 'hardest' ? 'hardest' : '';

  const adultGrid = document.getElementById('adult-species-grid');
  if (adultGrid && comp.adult_species) {
    adultGrid.innerHTML = comp.adult_species.map(s => `
      <div class="month-card ${diffClass(s.difficulty)}">
        <div class="month-card__diff">${s.difficulty}</div>
        <div class="month-card__species">${s.species}</div>
        <div class="month-card__value">${s.prize_value}</div>
        <div class="month-card__prize">${s.prize_name}</div>
        ${s.note ? `<div class="month-card__note">${s.note}</div>` : ''}
      </div>`).join('');
  }

  const kidsGrid = document.getElementById('kids-species-grid');
  if (kidsGrid && comp.kids_species) {
    kidsGrid.innerHTML = comp.kids_species.map(s => `
      <div class="month-card">
        <span class="kids-tag">Kids Division</span>
        <div class="month-card__species">${s.species}</div>
        <div class="month-card__value">${s.prize_value}</div>
        <div class="month-card__prize">${s.prize_name}</div>
      </div>`).join('');
  }

  const codeNote = document.getElementById('code-note-box');
  if (codeNote && m && m.code_note) codeNote.textContent = `🔑 ${m.code_note} — required in every entry photo.`;
}

// ── MEMBERSHIP LINKS ───────────────────────────────────────────────────────────
function applyMembership(comp) {
  const m = comp.current_month; if (!m) return;
  const monthlyLink = document.getElementById('stripe-monthly-link');
  const annualLink  = document.getElementById('stripe-annual-link');
  const formLink    = document.getElementById('submission-form-link');
  if (monthlyLink) monthlyLink.href = m.stripe_link_monthly;
  if (annualLink)  annualLink.href  = m.stripe_link_annual;
  if (formLink)    formLink.href    = m.submission_form_link;

  document.querySelectorAll('[data-reg-fee-monthly]').forEach(el => el.textContent = `$${m.membership_monthly}`);
  document.querySelectorAll('[data-reg-fee-annual]').forEach(el => el.textContent = `$${m.membership_annual}`);
}

// ── PAST WINNERS ───────────────────────────────────────────────────────────────
function applyPastWinners(comp) {
  const el = document.getElementById('past-winners-list');
  const winners = comp.past_winners || [];
  if (!el || !winners.length) return;

  el.innerHTML = winners.map(monthEntry => `
    <div style="border-bottom:1px solid var(--border)">
      <div style="background:var(--navy);padding:0.75rem 1.25rem;font-weight:700;font-size:0.85rem">${monthEntry.month}</div>
      ${monthEntry.results.map(r => `
        <div style="display:flex;justify-content:space-between;align-items:center;padding:0.85rem 1.25rem;border-bottom:1px solid var(--border);font-size:0.86rem;flex-wrap:wrap;gap:0.5rem">
          <span style="display:flex;align-items:center;gap:0.5rem">
            <span style="font-size:0.65rem;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:${r.division==='Kids'?'#9CA3AF':'var(--red)'};background:rgba(255,255,255,0.06);padding:0.15rem 0.4rem">${r.division}</span>
            <strong>${r.species}</strong>
          </span>
          <span style="color:var(--grey)">${r.name} — ${r.length}mm</span>
          <span style="color:var(--red);font-size:0.8rem">${r.prize}</span>
        </div>`).join('')}
    </div>`).join('');
}

// ── COUNTDOWN (uses current_month.closes_date) ───────────────────────────────
async function initCountdown() {
  const comp = await loadJSON('/_data/competition.json');
  const el = document.getElementById('season-countdown');
  if (!el || !comp || !comp.current_month) return;
  const target = new Date(comp.current_month.closes_date);
  function tick() {
    const diff = target - Date.now();
    if (diff <= 0) { el.textContent = 'Entries closed'; return; }
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    el.textContent = `${d}d ${h}h until entries close`;
    setTimeout(tick, 60000);
  }
  tick();
}

// ── LIVE LEADERBOARD (TOP 3 PER SPECIES, TABBED) ─────────────────────────────
function applyLeaderboard(comp) {
  const tabsEl  = document.getElementById('lb-tabs');
  const panelsEl = document.getElementById('lb-panels');
  const updatedEl = document.getElementById('lb-updated');
  if (!tabsEl || !panelsEl) return;

  const entries = comp.leaderboard || [];
  if (comp.current_month && comp.current_month.leaderboard_updated && updatedEl) {
    const d = new Date(comp.current_month.leaderboard_updated);
    updatedEl.textContent = `Standings last updated: ${d.toLocaleDateString('en-AU', { weekday:'long', day:'numeric', month:'short' })} — ${d.toLocaleTimeString('en-AU', { hour:'2-digit', minute:'2-digit', timeZoneName:'short' })}`;
  }

  const speciesOrder = (comp.adult_species || []).map(s => s.species);
  const present = speciesOrder.filter(sp => entries.some(e => e.species === sp));

  if (!present.length) {
    tabsEl.innerHTML = '';
    panelsEl.innerHTML = '<div class="lb-empty">Standings open once this month\'s first verified entries come in.</div>';
    return;
  }

  tabsEl.innerHTML = present.map((sp, i) => `
    <button class="lb-tab${i === 0 ? ' active' : ''}" data-lb-tab="${sp}">${sp}</button>
  `).join('');

  const medal = r => r === 1 ? '🥇' : r === 2 ? '🥈' : r === 3 ? '🥉' : '';
  panelsEl.innerHTML = present.map((sp, i) => {
    const rows = entries.filter(e => e.species === sp).sort((a,b) => a.rank - b.rank);
    const rowsHTML = rows.map(r => `
      <tr>
        <td><span class="lb-rank ${r.rank===1?'gold':r.rank===2?'silver':r.rank===3?'bronze':''}">${medal(r.rank)} ${r.rank}</span></td>
        <td class="lb-name">${r.name}</td>
        <td><span style="font-size:0.7rem;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:${r.division==='Kids'?'#9CA3AF':'var(--red)'}">${r.division}</span></td>
        <td class="lb-pts">${r.length.toLocaleString()}mm</td>
      </tr>`).join('');
    return `
      <div class="lb-panel" data-lb-panel="${sp}" style="${i === 0 ? '' : 'display:none'}">
        <table class="lb-table">
          <thead><tr><th>Rank</th><th>Angler</th><th>Division</th><th>Length</th></tr></thead>
          <tbody>${rowsHTML}</tbody>
        </table>
      </div>`;
  }).join('');

  tabsEl.querySelectorAll('.lb-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      tabsEl.querySelectorAll('.lb-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const target = btn.dataset.lbTab;
      panelsEl.querySelectorAll('[data-lb-panel]').forEach(p => {
        p.style.display = p.getAttribute('data-lb-panel') === target ? '' : 'none';
      });
    });
  });
}

document.addEventListener('DOMContentLoaded', () => { initContent(); initCountdown(); });
