// ─── NAV ──────────────────────────────────────────────────────────────────────
const burger = document.querySelector('.nav__burger');
const navLinks = document.querySelector('.nav__links');
if (burger && navLinks) {
  burger.addEventListener('click', () => { burger.classList.toggle('open'); navLinks.classList.toggle('open'); });
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { burger.classList.remove('open'); navLinks.classList.remove('open'); }));
}

// ─── ACTIVE NAV LINK ──────────────────────────────────────────────────────────
(function setActiveNav() {
  const path = window.location.pathname;
  document.querySelectorAll('.nav__links a').forEach(a => {
    a.classList.remove('active');
    const href = a.getAttribute('href');
    if (href === 'index.html' && (path === '/' || path.endsWith('index.html') || path === '')) a.classList.add('active');
    else if (href === 'competition.html' && path.endsWith('competition.html')) a.classList.add('active');
  });
})();

// ─── ACCORDION ────────────────────────────────────────────────────────────────
document.querySelectorAll('.accordion-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const bodyEl = btn.nextElementSibling;
    const isOpen = btn.classList.contains('open');
    document.querySelectorAll('.accordion-btn').forEach(b => { b.classList.remove('open'); b.nextElementSibling.classList.remove('open'); });
    if (!isOpen) { btn.classList.add('open'); bodyEl.classList.add('open'); }
  });
});

// ─── DIVISION TOGGLE (Adults / Kids) ──────────────────────────────────────────
document.querySelectorAll('.division-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const group = btn.closest('[data-tab-group]');
    group.querySelectorAll('.division-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const target = btn.dataset.tab;
    document.querySelectorAll('[data-div-panel]').forEach(p => {
      p.style.display = p.getAttribute('data-div-panel') === target ? '' : 'none';
    });
  });
});

// ─── TIDE ANIMATION ───────────────────────────────────────────────────────────
const tideSvg = document.getElementById('tide-svg');
if (tideSvg) {
  const path = tideSvg.querySelector('path');
  let t = 0;
  function animTide() {
    t += 0.008;
    const w = 1440, h = 120, amp = 18, base = 80;
    let d = `M0,${base}`;
    for (let x = 0; x <= w; x += 6) {
      const y = base + Math.sin((x / w) * Math.PI * 4 + t) * amp + Math.sin((x / w) * Math.PI * 2.5 + t * 1.3) * (amp * 0.5);
      d += ` L${x},${y}`;
    }
    d += ` L${w},${h} L0,${h} Z`;
    path.setAttribute('d', d);
    requestAnimationFrame(animTide);
  }
  animTide();
}

// ─── CONTACT FORM (mailto fallback) ──────────────────────────────────────────
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    const name    = document.getElementById('cf-name').value;
    const email   = document.getElementById('cf-email').value;
    const subject = document.getElementById('cf-subject').value;
    const msg     = document.getElementById('cf-msg').value;
    window.location.href = `mailto:support@hookedon.com.au?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${msg}`)}`;
  });
}
