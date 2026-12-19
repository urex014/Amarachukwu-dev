'use strict';

/* =====================================================================
   Amara — page logic and GSAP choreography.
   The WebGL scene lives in scene.js; this file talks to it with events:
     amara:shape   { shape, layout }   -> which model the particles should become
     amara:wave                         -> ask the robot to wave
   and listens for:
     amara:progress { ratio }  /  amara:ready
   ===================================================================== */

/* ================= Content ================= */
const projects = [
  {
    id: 'outreachly', name: 'Outreachly', cat: 'web', model: 'lantern', modelLabel: 'Lantern', modelWhy: 'finding what is out there',
    category: 'Web product / Lead discovery',
    subtitle: 'Find businesses. Start better conversations.',
    summary: 'A B2B lead discovery and outreach platform that brings business search, saved prospects, and follow-ups into one workflow.',
    tags: ['Next.js', 'TypeScript', 'MongoDB', 'Prisma', 'Google Places', 'Twilio'],
    problem: 'Finding the right businesses to reach often means jumping between searches, spreadsheets, and contact tools. The useful details get scattered before outreach even starts.',
    approach: 'I built a discovery workflow around Google Places, with an OpenStreetMap fallback, deduplication, saved leads, and CSV exports. The platform also brings together contact validation, follow-up notifications, calling, and AI-assisted search intent.',
    role: 'Full-stack development, API integration, product interface, and AI integration.',
    link: 'https://outreachly.name.ng', linkLabel: 'Visit Outreachly'
  },
  {
    id: 'gideon', name: 'Gideon', cat: 'ai', model: 'robot', modelLabel: 'Robot', modelWhy: 'an assistant with a body',
    category: 'Desktop app / AI assistant',
    subtitle: 'A little help. Right where you work.',
    summary: 'A desktop AI assistant built around a small, expandable overlay, with conversation and connected tools close at hand.',
    tags: ['Tauri 2', 'Rust', 'React', 'TypeScript', 'Python', 'SQLite'],
    problem: 'Useful information and actions are spread across apps. I wanted an assistant that felt like part of the desktop and could stay out of the way until needed.',
    approach: 'I built a lightweight overlay using Tauri and React, backed by a Python AI service and SQLite. The interface expands from a small notch, with ongoing work on reminders, calendar integration, and financial tools. Browser automation remains a work in progress.',
    role: 'Desktop architecture, interface development, assistant orchestration, and integrations.'
  },
  {
    id: 'nationos', name: 'NationOS', cat: 'ai', model: 'watch', modelLabel: 'Chronograph', modelWhy: 'seeing what comes next',
    category: 'Hackathon prototype / Decision support',
    subtitle: 'A clearer picture. A better next step.',
    summary: 'A decision-support and future-planning prototype for Nigerian public institutions, connecting evidence, options, and decision history.',
    tags: ['Next.js', 'React', 'TypeScript', 'AI integration', 'Data visualization'],
    problem: 'Public decisions affect connected systems, but the data and reasoning behind them can be fragmented. Changes in leadership can also make earlier decisions difficult to understand or continue.',
    approach: 'Our hackathon prototype brings regional comparisons, evidence, and scenario exploration into a shared decision workspace. I worked on the AI side of the project, helping connect questions with context and supporting evidence. It is a prototype for decision support, with illustrative scenarios rather than forecasts to rely on.',
    role: 'AI integration and collaboration on the hackathon prototype.'
  },
  {
    id: 'plugpage', name: 'PlugPage', cat: 'web', model: 'flower', modelLabel: 'Flower', modelWhy: 'small businesses, in bloom',
    category: 'Web service / Small businesses',
    subtitle: 'A proper website for your next big step.',
    summary: 'A website service for small businesses that need a clear, credible home beyond social media.',
    tags: ['Web design', 'Responsive development', 'Landing pages', 'WhatsApp enquiries'],
    problem: 'Many small businesses run entirely from Instagram and WhatsApp. Potential customers need a simple way to understand the business, see its work, and get in touch.',
    approach: 'I shaped PlugPage around focused landing pages for service businesses, with clear offers, strong project or service visuals, and direct WhatsApp enquiries. The goal is a practical online home that small business owners can actually use.',
    role: 'Service design, website development, and business outreach.',
    link: 'https://plugpage.pages.dev', linkLabel: 'Visit PlugPage'
  },
  {
    id: 'opiniated', name: 'Opiniated', cat: 'web', model: 'camera', modelLabel: 'Camera', modelWhy: 'capturing what people think',
    category: 'Web product / Survey rewards',
    subtitle: 'Surveys, rewards, and the systems behind them.',
    summary: 'A survey rewards platform connecting survey completion with points, referral accounting, and admin-managed payouts.',
    tags: ['Next.js', 'TypeScript', 'MongoDB', 'Prisma', 'CPX Research', 'Paystack'],
    problem: 'A rewards product needs more than a survey wall. Completion events, balances, referrals, and payouts need a reliable flow, with controls against duplicate and fraudulent activity.',
    approach: 'I built authenticated accounts, email verification, survey provider callbacks, signature checks, and points accounting. The platform includes referral logic, verified Nigerian bank account connections, and admin-triggered batch payouts through Paystack.',
    role: 'Full-stack development, survey provider integration, authentication, and payout workflows.',
    link: 'https://opiniated.vercel.app', linkLabel: 'Visit Opiniated'
  },
  {
    id: 'nvas', name: 'NVAS', cat: 'security', model: 'helmet', modelLabel: 'Helmet', modelWhy: 'protection first',
    category: 'Cybersecurity / Learning project',
    subtitle: 'Make network exposure easier to understand.',
    summary: 'A Network Vulnerability Assessment System developed as a cybersecurity training project during my SIWES placement.',
    tags: ['Next.js', 'Nmap', 'Wireshark', 'Docker', 'Linux', 'Network security'],
    problem: 'Raw scan output can be hard to interpret. Understanding exposed ports, services, and possible weaknesses is a useful first step toward improving an authorized network.',
    approach: 'I worked with network scanning and a web interface to make assessment results easier to inspect. The project grew alongside practical training in Nmap, Wireshark, Linux, and Docker-based labs at Cloud Space Technologies. It was built for authorized testing and learning.',
    role: 'Assessment workflow, scanner interface, network security practice, and reporting.'
  }
];

const GITHUB = 'https://github.com/urex014';
const stack = ['Next.js', 'TypeScript', 'React', 'Node.js', 'MongoDB', 'Python', 'Rust', 'Tauri', 'SQLite', 'Docker', 'Linux', 'WebGL'];
const swaps = ['useful web products.', 'AI that stays out of the way.', 'systems that hold up.', 'small ideas into real things.'];

/* ================= Helpers ================= */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const G = window.gsap;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
const compact = matchMedia('(max-width: 860px), (pointer: coarse)').matches;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const lerp = (a, b, t) => a + (b - a) * t;
const emit = (name, detail) => document.dispatchEvent(new CustomEvent(name, { detail }));

if (G) {
  const plugins = ['ScrollTrigger', 'ScrollSmoother', 'SplitText', 'DrawSVGPlugin', 'Flip', 'CustomEase'].map(n => window[n]).filter(Boolean);
  G.registerPlugin(...plugins);
  if (window.CustomEase) CustomEase.create('amara', '0.625, 0.05, 0, 1');
} else {
  document.documentElement.classList.add('no-gsap');
}
const EASE = window.CustomEase ? 'amara' : 'expo.inOut';

function lagosTime() {
  return new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Africa/Lagos' }).format(new Date());
}
function lagosHour() { return Number(lagosTime().slice(0, 2)); }

let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg; t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.hidden = true; }, 2600);
}
async function copyProfile() {
  try { await navigator.clipboard.writeText(GITHUB); toast('Profile link copied'); }
  catch (e) { toast(GITHUB); }
}

/* ================= Smooth scroll (ScrollSmoother) ================= */
let smoother = null;
if (G && window.ScrollSmoother && !reduced) {
  smoother = ScrollSmoother.create({ wrapper: '#smooth-wrapper', content: '#smooth-content', smooth: 1.15, effects: true, smoothTouch: 0.1, normalizeScroll: false });
}
function scrollToTarget(sel) {
  const el = typeof sel === 'string' ? $(sel) : sel;
  if (!el) return;
  if (smoother) smoother.scrollTo(el, true, 'top top');
  else el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
}
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (!a || a.closest('dialog')) return;
  const id = a.getAttribute('href');
  e.preventDefault();
  scrollToTarget(id === '#top' || id === '#' ? '#top' : id);
});

/* ================= Loader: the logo draws itself (DrawSVG) ================= */
let heroStarted = false;
const loader = $('#loader');
const loaderTl = (() => {
  let seen = false;
  try { seen = sessionStorage.getItem('amara-loaded') === '1'; } catch (e) {}
  if (!G || reduced || seen) { document.documentElement.classList.add('no-loader'); return null; }
  $('#loader-time').textContent = lagosTime();
  const tl = G.timeline();
  if (window.DrawSVGPlugin) {
    tl.from('.lm-leg', { drawSVG: 0, duration: 1.1, ease: 'power2.inOut', stagger: 0.15 })
      .from('.lm-orbit', { drawSVG: '50% 50%', duration: 0.9, ease: 'power3.out' }, '-=0.5')
      .to('.lm-fill', { opacity: 1, duration: 0.5 }, '-=0.2')
      .to('.lm-lines', { opacity: 0, duration: 0.4 }, '<');
  } else {
    tl.to('.lm-fill', { opacity: 1, duration: 0.6 });
  }
  return tl;
})();

let sceneReady = false;
// If the WebGL module can't load at all (offline CDN, old browser), show the static logo instead.
document.querySelector('script[type="module"][src$="scene.js"]')?.addEventListener('error', () => {
  document.documentElement.classList.add('no-gl');
  document.dispatchEvent(new CustomEvent('amara:ready'));
});
document.addEventListener('amara:progress', e => {
  const r = Math.max(0, Math.min(1, e.detail?.ratio || 0));
  const bar = $('#loader-bar'); if (bar) bar.style.width = (r * 100).toFixed(0) + '%';
});
document.addEventListener('amara:ready', () => { sceneReady = true; finishLoader(); });
setTimeout(() => finishLoader(true), 7000); // never hold the page hostage

function finishLoader(force) {
  if (heroStarted) return;
  if (!force && !sceneReady) return;
  const go = () => {
    if (heroStarted) return;
    heroStarted = true;
    try { sessionStorage.setItem('amara-loaded', '1'); } catch (e) {}
    if (loader && G && !document.documentElement.classList.contains('no-loader')) {
      G.to(loader, { clipPath: 'inset(0 0 100% 0)', duration: 1.1, ease: EASE, onComplete: () => loader.remove() });
    } else if (loader) loader.remove();
    heroIntro();
  };
  if (loaderTl && loaderTl.isActive()) loaderTl.eventCallback('onComplete', go); else go();
}
if (!loaderTl) { /* no loader: start as soon as the scene says it is ready, or shortly after */ setTimeout(() => finishLoader(true), 900); }

/* ================= Hero ================= */
const nameLetters = $$('.hero-name > span');
function heroIntro() {
  emit('amara:intro');
  if (!G || reduced) { startKinetic(); return; }
  const tl = G.timeline({ defaults: { ease: 'expo.out' } });
  tl.fromTo(nameLetters, { yPercent: 105 }, { yPercent: 0, duration: 1.2, stagger: 0.05 })
    .from('.hero-meta .mono, .hero-kicker', { y: 10, opacity: 0, duration: 0.9, stagger: 0.06 }, 0.15)
    .from('.hero-line, .hero-copy, .scroll-cue', { y: 18, opacity: 0, duration: 1, stagger: 0.07 }, 0.35)
    .add(startKinetic, 0.9)
    .add(() => {
      // Created only now, from known values, so the scrub never captures a mid-intro position.
      G.fromTo(nameLetters, { yPercent: 0, opacity: 1 }, {
        yPercent: i => -18 - i * 10, opacity: 0.2, ease: 'none', immediateRender: false,
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.6 }
      });
    });
}

/* Kinetic name: weight follows the cursor (Sora variable font). */
function startKinetic() {
  if (reduced || !finePointer) { nameLetters.forEach(l => l.style.setProperty('--w', 700)); return; }
  const cur = nameLetters.map(() => 700);
  let px = -9999, py = -9999, active = false;
  const t0 = performance.now();
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { px = e.clientX; py = e.clientY; active = true; } }, { passive: true });
  document.addEventListener('pointerleave', () => { active = false; });
  const tick = () => {
    if (scrollY < innerHeight * 1.2) {
      const now = performance.now();
      nameLetters.forEach((l, i) => {
        let target;
        if (active) {
          const r = l.getBoundingClientRect();
          const d = Math.hypot(px - (r.left + r.width / 2), py - (r.top + r.height / 2));
          target = 600 + 300 * Math.max(0, 1 - d / (innerWidth * 0.25));
        } else target = 700;
        cur[i] = lerp(cur[i], target, 0.08);
        l.style.setProperty('--w', cur[i].toFixed(0));
      });
    }
  };
  if (G) G.ticker.add(tick); else (function loop() { tick(); requestAnimationFrame(loop); })();
}

/* ================= Live status, clock ================= */
function statusText() {
  const h = lagosHour(), t = lagosTime();
  const mood = h < 5 ? 'probably still debugging' : h < 9 ? 'morning, coffee first' : h < 13 ? 'deep in focus' : h < 18 ? 'building in the afternoon' : h < 22 ? 'evening build session' : 'night owl mode';
  return `Lagos ${t} · ${mood.charAt(0).toUpperCase() + mood.slice(1)}`;
}
let lastStatus = '';
function tickClock() {
  const next = statusText(), el = $('#status-line');
  if (next !== lastStatus) {
    if (G && lastStatus && !reduced) G.timeline().to(el, { opacity: 0, duration: 0.25 }).add(() => { el.textContent = next; }).to(el, { opacity: 1, duration: 0.35 });
    else el.textContent = next;
    lastStatus = next;
  }
  $('#clock').textContent = lagosTime();
}
tickClock(); setInterval(tickClock, 15000);
$('#year').textContent = new Date().getFullYear();

/* ================= Rotating word ================= */
(function swapper() {
  const box = $('#swap'); let i = 0;
  if (reduced || !G) return;
  setInterval(() => {
    const old = $('.swap-word', box);
    i = (i + 1) % swaps.length;
    const nw = document.createElement('span');
    nw.className = 'swap-word'; nw.textContent = swaps[i];
    box.appendChild(nw);
    G.timeline()
      .to(old, { yPercent: -40, opacity: 0, filter: 'blur(4px)', duration: 0.45, ease: 'power2.in', onComplete: () => old.remove() })
      .fromTo(nw, { yPercent: 40, opacity: 0, filter: 'blur(4px)' }, { yPercent: 0, opacity: 1, filter: 'blur(0px)', duration: 0.7, ease: 'power3.out' }, 0.3);
  }, 3000);
})();

/* ================= Marquee: speed and direction follow scroll velocity ================= */
(function marquee() {
  const track = $('.marquee-track');
  const once = stack.map(s => `<span>${s}</span><i></i>`).join('');
  track.innerHTML = once + once;
  if (!G || reduced) return;
  track.style.animation = 'none';
  const loop = G.to(track, { xPercent: -50, duration: 32, ease: 'none', repeat: -1 });
  let boost = 0, dir = 1;
  ScrollTrigger.create({
    onUpdate: self => {
      dir = self.direction;
      boost = Math.min(6, Math.abs(self.getVelocity()) / 300);
    }
  });
  G.ticker.add(() => {
    boost *= 0.92;
    loop.timeScale(lerp(loop.timeScale(), dir * (1 + boost), 0.1));
  });
})();

/* ================= Project index ================= */
const index = $('#project-index');
index.innerHTML = projects.map((p, i) => `
  <li data-cat="${p.cat}" class="reveal">
    <button class="row" data-project="${p.id}" data-cursor="Open" aria-label="Open case study: ${esc(p.name)}">
      <span class="row-num">${String(i + 1).padStart(2, '0')}</span>
      <span class="row-name">${esc(p.name)}</span>
      <span class="row-meta"><b>${esc(p.category)}</b><span>${esc(p.subtitle)}</span></span>
      <span class="row-arrow" aria-hidden="true">↗</span>
    </button>
  </li>`).join('');

const shapeTag = $('#shape-tag');
function showShapeTag(p) {
  if (!p) { shapeTag.classList.remove('on'); return; }
  const text = `${p.modelLabel} · ${p.modelWhy.charAt(0).toUpperCase() + p.modelWhy.slice(1)}`;
  shapeTag.classList.add('on');
  if (G && !reduced && shapeTag.textContent) G.timeline().to(shapeTag, { opacity: 0, duration: 0.15 }).add(() => { shapeTag.textContent = text; }).to(shapeTag, { opacity: 1, duration: 0.3 });
  else shapeTag.textContent = text;
}

let activeRow = null;
let currentSection = 'hero';
function activateRow(row) {
  if (row === activeRow) return;
  if (activeRow) activeRow.classList.remove('is-active');
  activeRow = row;
  if (!row) return;
  row.classList.add('is-active');
  if (currentSection !== 'work' && !finePointer) return;   // touch scrolling past rows elsewhere must not change the scene
  const p = projects.find(q => q.id === row.dataset.project);
  emit('amara:shape', { shape: p.model, layout: 'work' });
  showShapeTag(p);
}
index.addEventListener('pointerover', e => { const r = e.target.closest('.row'); if (r) activateRow(r); });
index.addEventListener('focusin', e => { const r = e.target.closest('.row'); if (r) activateRow(r); });
index.addEventListener('click', e => { const r = e.target.closest('[data-project]'); if (r) openCase(r.dataset.project, r); });

// Touch screens: the row nearest the middle of the screen drives the scene.
if (!finePointer && G) {
  $$('.row', index).forEach(row => ScrollTrigger.create({ trigger: row, start: 'top 55%', end: 'bottom 45%', onToggle: s => s.isActive && activateRow(row) }));
}

/* Filters: an iOS-style segmented control. The thumb springs to the chosen segment. */
const segThumb = $('.seg-thumb');
function moveThumb(instant) {
  const on = $('.filters button[aria-pressed="true"]');
  if (!on || !segThumb) return;
  const props = { x: on.offsetLeft - 3, width: on.offsetWidth };
  if (G && !instant && !reduced) G.to(segThumb, { ...props, duration: 0.55, ease: 'back.out(1.4)' });
  else if (G) G.set(segThumb, props); else { segThumb.style.transform = `translateX(${props.x}px)`; segThumb.style.width = props.width + 'px'; }
}
moveThumb(true);
addEventListener('resize', () => moveThumb(true));
document.fonts?.ready.then(() => moveThumb(true));
$$('.filters button').forEach(btn => btn.addEventListener('click', () => {
  $$('.filters button').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
  moveThumb();
  const f = btn.dataset.filter, items = $$('#project-index li');
  // Rows that hadn't scrolled into view yet are still faded out: show them before Flip records the layout.
  if (G) G.set(items.filter(li => (f === 'all' || li.dataset.cat === f) && +getComputedStyle(li).opacity < 1), { opacity: 1, y: 0 });
  const state = G && window.Flip ? Flip.getState(items) : null;
  items.forEach(li => li.classList.toggle('is-hidden', f !== 'all' && li.dataset.cat !== f));
  if (state) Flip.from(state, { duration: 0.7, ease: 'expo.inOut', absolute: true, onEnter: el => G.fromTo(el, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6 }), onLeave: el => G.to(el, { opacity: 0, duration: 0.3 }) });
  if (G) ScrollTrigger.refresh();
}));

/* ================= Section choreography (ScrollTrigger) ================= */
function sectionShape(name) {
  if (name === 'work') return activeRow ? projects.find(p => p.id === activeRow.dataset.project).model : 'robot';
  return { hero: 'robot', about: 'logo', contact: compact ? 'logo' : 'robot' }[name] || 'robot';
}
function enterSection(name) {
  if (currentSection === name) return;
  currentSection = name;
  setActiveNav(name);
  emit('amara:shape', { shape: sectionShape(name), layout: name });
  showShapeTag(name === 'work' && activeRow ? projects.find(p => p.id === activeRow.dataset.project) : null);
  if (name === 'contact' && !compact) emit('amara:wave');
}
if (G) {
  [['.hero', 'hero'], ['#work', 'work'], ['#about', 'about'], ['#contact', 'contact']].forEach(([sel, name]) => {
    ScrollTrigger.create({ trigger: sel, start: 'top 55%', end: 'bottom 55%', onToggle: s => s.isActive && enterSection(name) });
  });

  // Project models download only when Work comes within reach (saves data on phones).
  ScrollTrigger.create({ trigger: '#work', start: 'top bottom', once: true, onEnter: () => { window.__amaraPreload = true; emit('amara:preload'); } });

  // Headings: SplitText with masked lines, characters rise in.
  $$('.section-head h2, .contact-title').forEach(h => {
    SplitText.create(h, { type: 'lines,words', mask: 'lines', linesClass: 'split-line', wordsClass: 'split-word', autoSplit: true,
      onSplit: self => G.from(self.words, { yPercent: 110, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: 0.06, scrollTrigger: { trigger: h, start: 'top 85%' } })
    });
  });

  // About statement: words light up as you scroll (scrubbed).
  const statement = $('#statement');
  const hot = new Set(['useful', 'full-stack', 'AI', 'cybersecurity', 'whole', 'product']);
  SplitText.create(statement, { type: 'words', wordsClass: 'word', autoSplit: true, onSplit: self => {
    self.words.forEach(w => { if (hot.has(w.textContent.replace(/[^\w-]/g, ''))) w.classList.add('hot'); });
    return G.to(self.words, { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: statement, start: 'top 80%', end: 'bottom 45%', scrub: true } });
  } });

  // Everything else marked .reveal: batched fade-up.
  ScrollTrigger.batch('.reveal', {
    start: 'top 88%',
    onEnter: els => G.fromTo(els, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1, ease: 'expo.out', stagger: 0.08, overwrite: true })
  });
  addEventListener('load', () => ScrollTrigger.refresh());
}

/* ================= Case study ================= */
const caseDlg = $('#case');
let caseTrigger = null;
function openCase(id, trigger) {
  const i = projects.findIndex(p => p.id === id);
  if (i < 0) return;
  const p = projects[i], next = projects[(i + 1) % projects.length];
  if (trigger) caseTrigger = trigger;
  $('#case-inner').innerHTML = `
    <header class="case-hero">
      <div class="case-bar"><span class="mono">${esc(p.category)}</span><button class="case-close" data-close data-cursor="Close" aria-label="Close">×</button></div>
      <div class="case-heading">
        <p class="mono case-model">Project ${i + 1} of ${projects.length}</p>
        <h2 class="case-title" id="case-title">${esc(p.name)}</h2>
        <p class="case-sub">${esc(p.subtitle)}</p>
      </div>
    </header>
    <div class="case-body">
      <p class="case-summary">${esc(p.summary)}</p>
      <div class="case-cols">
        <div><h3>The problem</h3><p>${esc(p.problem)}</p></div>
        <div><h3>The approach</h3><p>${esc(p.approach)}</p></div>
        <div><h3>My role</h3><p>${esc(p.role)}</p></div>
      </div>
      <ul class="case-tags" aria-label="Technologies">${p.tags.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
      <div class="case-actions">
        ${p.link ? `<a class="btn" href="${p.link}" target="_blank" rel="noopener noreferrer" data-cursor="Visit">${esc(p.linkLabel)} <span aria-hidden="true">↗</span></a>` : `<span class="case-note">No public link yet. Ask me about it on GitHub.</span>`}
        <button class="next-btn" data-next="${next.id}" data-cursor="Next"><small>Next project</small><strong>${esc(next.name)} →</strong></button>
      </div>
    </div>`;
  const wasOpen = caseDlg.open;
  if (!wasOpen) {
    caseDlg.showModal();
    document.documentElement.classList.add('case-open');
    if (smoother) smoother.paused(true);
  }
  caseDlg.scrollTop = 0;
  emit('amara:shape', { shape: p.model, layout: 'case' });
  $('.case-close', caseDlg).focus({ preventScroll: true });
  if (location.hash !== '#' + id) history.replaceState(null, '', '#' + id);

  if (G && !reduced) {
    const title = $('.case-title', caseDlg);
    const split = SplitText.create(title, { type: 'words', mask: 'words', wordsClass: 'split-word' });
    G.timeline({ defaults: { ease: 'expo.out' } })
      .fromTo(caseDlg, { opacity: wasOpen ? 1 : 0 }, { opacity: 1, duration: 0.35, ease: 'power1.out' })
      .from(split.words, { yPercent: 105, duration: 1, stagger: 0.05 }, 0.08)
      .from('.case-model, .case-sub', { y: 14, opacity: 0, duration: 0.8, stagger: 0.07 }, 0.25)
      .from('.case-body', { y: () => innerHeight * 0.35, duration: 0.9, ease: 'expo.out', clearProps: 'transform,translate,rotate,scale' }, 0.12);
  }
}
function closeCase() {
  if (!caseDlg.open) return;
  const done = () => { caseDlg.close(); };
  if (G && !reduced) G.to(caseDlg, { opacity: 0, duration: 0.35, ease: 'power1.in', onComplete: done }); else done();
}
caseDlg.addEventListener('click', e => {
  if (e.target.closest('[data-close]')) closeCase();
  const n = e.target.closest('[data-next]');
  if (n) openCase(n.dataset.next);
});
caseDlg.addEventListener('cancel', e => { e.preventDefault(); closeCase(); });
caseDlg.addEventListener('close', () => {
  document.documentElement.classList.remove('case-open');
  if (smoother) smoother.paused(false);
  if (G) G.set(caseDlg, { clearProps: 'opacity' });
  history.replaceState(null, '', location.pathname + location.search);
  emit('amara:shape', { shape: sectionShape(currentSection), layout: currentSection });
  if (caseTrigger) caseTrigger.focus({ preventScroll: true });
});
if (projects.some(p => '#' + p.id === location.hash)) setTimeout(() => openCase(location.hash.slice(1)), 600);

/* ================= Cursor + magnetic button (gsap.quickTo) ================= */
(function cursor() {
  if (!finePointer) return;
  const c = $('#cursor'), label = $('#cursor-label');
  const xTo = G ? G.quickTo(c, 'x', { duration: 0.35, ease: 'power3' }) : v => (c.style.left = v + 'px');
  const yTo = G ? G.quickTo(c, 'y', { duration: 0.35, ease: 'power3' }) : v => (c.style.top = v + 'px');
  addEventListener('pointermove', e => { xTo(e.clientX); yTo(e.clientY); c.classList.add('is-on'); }, { passive: true });
  // Only appears as a labelled bubble over things you can act on; the system pointer does the rest.
  document.addEventListener('pointerleave', () => c.classList.remove('is-on'));
  document.addEventListener('pointerover', e => {
    const t = e.target.closest('[data-cursor]');
    if (t) { label.textContent = t.dataset.cursor; c.classList.add('is-big'); } else c.classList.remove('is-big');
  });
})();
(function magnet() {
  const m = $('#magnet');
  if (!finePointer || reduced || !G) return;
  const mx = G.quickTo(m, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.4)' }), my = G.quickTo(m, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
  const ix = G.quickTo(m.firstElementChild, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.4)' }), iy = G.quickTo(m.firstElementChild, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
  m.addEventListener('pointermove', e => {
    const r = m.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
    mx(dx * 0.4); my(dy * 0.4); ix(dx * 0.18); iy(dy * 0.18);
  });
  m.addEventListener('pointerleave', () => { mx(0); my(0); ix(0); iy(0); });
})();
$('#copy-link').addEventListener('click', copyProfile);

/* ================= Navbar: section highlight, scroll states, shortcut hint ================= */
const topbar = $('#topbar'), lens = $('.nav-lens');
function setActiveNav(name, instant) {
  $$('.nav-links a, .menu-sheet a[data-section]').forEach(a => a.setAttribute('aria-current', String(a.dataset.section === name)));
  if (!lens) return;
  const link = $(`.nav-links a[data-section="${name}"]`);
  if (!link || !link.offsetWidth) { G ? G.to(lens, { opacity: 0, duration: 0.25 }) : (lens.style.opacity = 0); return; }
  const props = { x: link.offsetLeft, width: link.offsetWidth, opacity: 1 };
  if (G && !instant && !reduced) G.to(lens, { ...props, duration: 0.55, ease: 'back.out(1.3)' });
  else if (G) G.set(lens, props); else Object.assign(lens.style, { transform: `translateX(${props.x}px)`, width: props.width + 'px', opacity: 1 });
}
addEventListener('resize', () => setActiveNav(currentSection, true));
document.fonts?.ready.then(() => setActiveNav(currentSection, true));
// The bar firms up once you scroll, tightens while you read downwards and relaxes when you scroll back up.
(function navScroll() {
  if (!topbar) return;
  let lastY = scrollY, ticking = false;
  const update = () => {
    ticking = false;
    const y = scrollY;
    topbar.classList.toggle('is-scrolled', y > 24);
    if (Math.abs(y - lastY) > 6) { topbar.classList.toggle('is-compact', y > lastY && y > 200); lastY = y; }
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
})();
const kbd = $('#ask-kbd');
if (kbd) kbd.textContent = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent) ? '⌘K' : 'Ctrl K';

/* Mobile menu */
const menuBtn = $('#menu-btn'), menuSheet = $('#menu-sheet');
function setMenu(open) {
  if (!menuBtn) return;
  menuBtn.setAttribute('aria-expanded', String(open));
  if (open) {
    menuSheet.hidden = false;
    if (G && !reduced) G.fromTo(menuSheet, { opacity: 0, scale: 0.92, y: -6 }, { opacity: 1, scale: 1, y: 0, duration: 0.45, ease: 'back.out(1.6)' });
    $('a', menuSheet).focus({ preventScroll: true });
  } else if (!menuSheet.hidden) {
    if (G && !reduced) G.to(menuSheet, { opacity: 0, scale: 0.95, duration: 0.2, ease: 'power2.in', onComplete: () => { menuSheet.hidden = true; } });
    else menuSheet.hidden = true;
  }
}
menuBtn?.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
menuSheet?.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('pointerdown', e => { if (menuSheet && !menuSheet.hidden && !e.target.closest('#menu-sheet, #menu-btn')) setMenu(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && menuSheet && !menuSheet.hidden) { setMenu(false); menuBtn.focus(); } });

/* The robot: tap or click the stage to say hi (Enter / Space too). */
const stageEl = $('#hero-stage');
if (stageEl) {
  let downAt = null;
  stageEl.addEventListener('pointerdown', e => { downAt = { x: e.clientX, y: e.clientY }; });
  stageEl.addEventListener('pointerup', e => {
    if (downAt && Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y) < 12) emit('amara:poke');
    downAt = null;
  });
  stageEl.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); emit('amara:poke'); } });
}

/* ================= Command palette ("Ask") ================= */
const pal = $('#palette'), input = $('#palette-input'), list = $('#palette-list'), answer = $('#palette-answer');
const go = sel => () => { pal.close(); scrollToTarget(sel); };
const commands = [
  ...projects.map(p => ({ label: `Open ${p.name}`, hint: 'Project', keys: `${p.name} ${p.category} ${p.tags.join(' ')}`, run: () => { pal.close(); openCase(p.id, $('#ask-open')); } })),
  { label: 'Jump to work', hint: 'Go', keys: 'projects portfolio', run: go('#work') },
  { label: 'Jump to about', hint: 'Go', keys: 'who bio story', run: go('#about') },
  { label: 'Jump to contact', hint: 'Go', keys: 'hire email reach talk', run: go('#contact') },
  { label: 'Open GitHub', hint: 'Link', keys: 'code repos profile', run: () => { pal.close(); open(GITHUB, '_blank', 'noopener'); } },
  { label: 'Copy GitHub profile link', hint: 'Action', keys: 'share', run: () => { pal.close(); copyProfile(); } },
  { label: 'Say hi to Gideon', hint: 'Fun', keys: 'robot wave hello gideon', run: () => { pal.close(); scrollToTarget('#top'); setTimeout(() => emit('amara:poke'), 900); } }
];
const answers = [
  { re: /\b(who|about|amara|yourself)\b/i, a: 'Amarachukwu Onuoha: a full-stack software engineer in Nigeria and a Software Engineering student at Augustine University. Web products, AI integration and cybersecurity.' },
  { re: /\b(stack|tech|tools|language)\b/i, a: 'Mostly Next.js, React and TypeScript on the front, Node.js, MongoDB and Python behind, and Tauri, Rust and SQLite for desktop work.' },
  { re: /\b(where|based|location|time)\b/i, a: () => `Nigeria. It's ${lagosTime()} in Lagos right now.` },
  { re: /\b(hire|contact|email|reach|work with|available)\b/i, a: 'The best way to reach Amara is through GitHub: github.com/urex014.' },
  { re: /\b(now|current|working on|building)\b/i, a: 'Right now: building Gideon, a desktop AI assistant, and connecting product flows across the full stack.' },
  { re: /\b(robot|3d|webgl|model|models|particles)\b/i, a: 'The scene is WebGL with custom shaders. The models are open-licensed glTF files (credited in the README), sampled into particles on the GPU.' },
  { re: /\b(ai|gideon|assistant)\b/i, a: 'Gideon is a desktop assistant that expands from a small notch. Tauri and React on top, a Python AI service and SQLite underneath.' },
  { re: /\b(security|nvas|network)\b/i, a: 'NVAS is a network vulnerability assessment system, built for authorized testing and learning during a SIWES placement.' },
  { re: /\b(logo|mark)\b/i, a: 'The mark is an A with an orbiting O: Amarachukwu Onuoha. The orbit passes behind the A at the top and in front of it at the bottom.' }
];
let shown = [], sel = 0;
function renderPalette() {
  const q = input.value.trim().toLowerCase();
  const hit = q.length > 2 && answers.find(x => x.re.test(q));
  if (hit) { answer.textContent = typeof hit.a === 'function' ? hit.a() : hit.a; answer.hidden = false; }
  else answer.hidden = true;
  const stop = new Set(['what', 'who', 'where', 'how', 'the', 'are', 'you', 'your', 'does', 'and', 'is', 'do', 'can', 'use', 'open', 'show', 'me']);
  const words = q.split(/\s+/).filter(w => w.length > 1 && !stop.has(w));
  shown = !q ? commands : commands.filter(c => { const hay = (c.label + ' ' + c.keys).toLowerCase().split(/[\s/,.&]+/); return words.some(w => hay.some(h => h.startsWith(w))); });
  if (!shown.length && !hit) shown = commands.slice(-4);
  sel = Math.min(sel, Math.max(0, shown.length - 1));
  list.innerHTML = shown.map((c, i) => `<li id="opt-${i}" role="option" aria-selected="${i === sel}" data-i="${i}"><span>${esc(c.label)}</span><span>${c.hint}</span></li>`).join('');
  input.setAttribute('aria-activedescendant', shown.length ? `opt-${sel}` : '');
}
function openPalette() {
  if (caseDlg.open) caseDlg.close();
  input.value = ''; sel = 0; renderPalette();
  pal.showModal(); input.focus();
}
$('#ask-open').addEventListener('click', openPalette);
input.addEventListener('input', () => { sel = 0; renderPalette(); });
input.addEventListener('keydown', e => {
  if (e.key === 'ArrowDown') { e.preventDefault(); sel = (sel + 1) % (shown.length || 1); renderPalette(); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); sel = (sel - 1 + shown.length) % (shown.length || 1); renderPalette(); }
  else if (e.key === 'Enter' && shown[sel]) { e.preventDefault(); shown[sel].run(); }
});
list.addEventListener('click', e => { const li = e.target.closest('li'); if (li) shown[+li.dataset.i].run(); });
pal.addEventListener('click', e => { if (e.target === pal) pal.close(); });

/* ================= Keyboard shortcuts + easter eggs ================= */
let typed = '';
addEventListener('keydown', e => {
  const inField = /INPUT|TEXTAREA/.test(document.activeElement.tagName);
  if ((e.key === '/' && !inField) || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) {
    e.preventDefault(); pal.open ? pal.close() : openPalette(); return;
  }
  if (inField || e.metaKey || e.ctrlKey || e.key.length !== 1) return;
  typed = (typed + e.key.toLowerCase()).slice(-6);
  if (typed.endsWith('gideon')) { emit('amara:poke'); toast('Gideon says hi. Still in beta, like all of us.'); typed = ''; }
  if (typed.endsWith('lagos')) { toast(`It's ${lagosTime()} in Lagos. Probably hot.`); typed = ''; }
});
