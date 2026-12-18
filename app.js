'use strict';

/* ================= Content ================= */
const projects = [
  {
    id: 'outreachly', name: 'Outreachly', mark: 'o.', color: '#e6dcf2', ink: '#4f2f66', cat: 'web',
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
    id: 'gideon', name: 'Gideon', mark: 'g.', color: '#22301f', ink: '#cfe6ad', cat: 'ai',
    category: 'Desktop app / AI assistant',
    subtitle: 'A little help. Right where you work.',
    summary: 'A desktop AI assistant built around a small, expandable overlay, with conversation and connected tools close at hand.',
    tags: ['Tauri 2', 'Rust', 'React', 'TypeScript', 'Python', 'SQLite'],
    problem: 'Useful information and actions are spread across apps. I wanted an assistant that felt like part of the desktop and could stay out of the way until needed.',
    approach: 'I built a lightweight overlay using Tauri and React, backed by a Python AI service and SQLite. The interface expands from a small notch, with ongoing work on reminders, calendar integration, and financial tools. Browser automation remains a work in progress.',
    role: 'Desktop architecture, interface development, assistant orchestration, and integrations.'
  },
  {
    id: 'nationos', name: 'NationOS', mark: 'N', color: '#d6e2ee', ink: '#2f527a', cat: 'ai',
    category: 'Hackathon prototype / Decision support',
    subtitle: 'A clearer picture. A better next step.',
    summary: 'A decision-support and future-planning prototype for Nigerian public institutions, connecting evidence, options, and decision history.',
    tags: ['Next.js', 'React', 'TypeScript', 'AI integration', 'Data visualization'],
    problem: 'Public decisions affect connected systems, but the data and reasoning behind them can be fragmented. Changes in leadership can also make earlier decisions difficult to understand or continue.',
    approach: 'Our hackathon prototype brings regional comparisons, evidence, and scenario exploration into a shared decision workspace. I worked on the AI side of the project, helping connect questions with context and supporting evidence. It is a prototype for decision support, with illustrative scenarios rather than forecasts to rely on.',
    role: 'AI integration and collaboration on the hackathon prototype.'
  },
  {
    id: 'plugpage', name: 'PlugPage', mark: 'p.', color: '#ecdcc2', ink: '#6b4f30', cat: 'web',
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
    id: 'opiniated', name: 'Opiniated', mark: 'op', color: '#2a1f3d', ink: '#e2d2fb', cat: 'web',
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
    id: 'nvas', name: 'NVAS', mark: 'n_', color: '#d9e6d6', ink: '#33563a', cat: 'security',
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
const stack = ['Next.js', 'TypeScript', 'React', 'Node.js', 'MongoDB', 'Python', 'Rust', 'Tauri', 'SQLite', 'Docker', 'Linux'];
const swaps = ['useful web products.', 'AI that stays out of the way.', 'systems that hold up.', 'small ideas into real things.'];

/* ================= Helpers ================= */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const lerp = (a, b, t) => a + (b - a) * t;

function lagosTime() {
  return new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Africa/Lagos' }).format(new Date());
}
function lagosHour() { return Number(lagosTime().slice(0, 2)); }

let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg; t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.hidden = true; }, 2400);
}
async function copyProfile() {
  try { await navigator.clipboard.writeText(GITHUB); toast('Profile link copied'); }
  catch (e) { toast(GITHUB); }
}

/* ================= Loader ================= */
(function loader() {
  const el = $('#loader');
  let seen = false;
  try { seen = sessionStorage.getItem('amara-loaded') === '1'; } catch (e) {}
  if (reduced || seen) { document.documentElement.classList.add('no-loader'); startHero(); return; }
  $('#loader-time').textContent = lagosTime();
  const count = $('#loader-count');
  const start = performance.now(), dur = 1100;
  (function tick(now) {
    const p = Math.min(1, (now - start) / dur);
    count.textContent = String(Math.round((1 - Math.pow(1 - p, 3)) * 100)).padStart(2, '0');
    if (p < 1) requestAnimationFrame(tick);
    else {
      el.classList.add('done');
      try { sessionStorage.setItem('amara-loaded', '1'); } catch (e) {}
      setTimeout(startHero, 250);
      setTimeout(() => el.remove(), 1200);
    }
  })(start);
})();

/* ================= Hero name: weight follows the cursor ================= */
function startHero() {
  const letters = $$('.hn-row > span:not(.hn-spark)');
  letters.forEach((l, i) => { l.style.setProperty('--i', i); if (!reduced) l.classList.add('in'); });
  if (reduced) { letters.forEach(l => l.style.setProperty('--w', 500)); return; }

  const cur = letters.map(() => 400);
  let px = -9999, py = -9999, active = false, t0 = performance.now();
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { px = e.clientX; py = e.clientY; active = true; } }, { passive: true });
  document.addEventListener('pointerleave', () => { active = false; });

  (function loop(now) {
    const heroVisible = scrollY < innerHeight * 1.1;
    if (heroVisible) {
      letters.forEach((l, i) => {
        let target;
        if (active) {
          const r = l.getBoundingClientRect();
          const d = Math.hypot(px - (r.left + r.width / 2), py - (r.top + r.height / 2));
          target = 140 + 760 * Math.max(0, 1 - d / (innerWidth * 0.32));
        } else {
          // Idle "breathing" wave for touch screens and when the mouse is away.
          target = 420 + 300 * Math.sin((now - t0) / 900 - i * 0.7);
        }
        cur[i] = lerp(cur[i], target, 0.12);
        l.style.setProperty('--w', cur[i].toFixed(0));
      });
    }
    requestAnimationFrame(loop);
  })(t0);
}

/* ================= Live status, clock, theme ================= */
function statusText() {
  const h = lagosHour(), t = lagosTime();
  const mood = h < 5 ? 'probably still debugging' : h < 9 ? 'morning, coffee first' : h < 13 ? 'deep in focus' : h < 18 ? 'building in the afternoon' : h < 22 ? 'evening build session' : 'night owl mode';
  return `Lagos ${t} — ${mood}`;
}
function tickClock() {
  $('#status-line').textContent = statusText();
  $('#clock').textContent = lagosTime();
}
tickClock(); setInterval(tickClock, 15000);
$('#year').textContent = new Date().getFullYear();

function setTheme(next, announce) {
  document.documentElement.dataset.theme = next;
  $('meta[name="theme-color"]').content = next === 'night' ? '#0f0e0c' : '#f2ede3';
  try { localStorage.setItem('amara-theme', next); } catch (e) {}
  if (announce) toast(next === 'night' ? 'Lights off' : 'Lights on');
}
function toggleTheme() { setTheme(document.documentElement.dataset.theme === 'night' ? 'day' : 'night', true); }
$('#theme-toggle').addEventListener('click', toggleTheme);

/* ================= Rotating word ================= */
(function swapper() {
  const box = $('#swap'); let i = 0;
  if (reduced) return;
  setInterval(() => {
    const old = $('.swap-word', box);
    i = (i + 1) % swaps.length;
    const nw = document.createElement('span');
    nw.className = 'swap-word in'; nw.textContent = swaps[i];
    old.classList.add('out');
    box.appendChild(nw);
    setTimeout(() => old.remove(), 600);
  }, 2800);
})();

/* ================= Marquee ================= */
(function marquee() {
  const once = stack.map(s => `<span>${s}</span><i>✳</i>`).join('');
  $('.marquee-track').innerHTML = once + once;
})();

/* ================= Project index ================= */
const index = $('#project-index');
index.innerHTML = projects.map((p, i) => `
  <li data-cat="${p.cat}" class="reveal">
    <button class="row" data-project="${p.id}" data-cursor="View" aria-label="Open case study: ${esc(p.name)}">
      <span class="row-num">${String(i + 1).padStart(2, '0')}</span>
      <span class="row-name"><span class="row-swatch" style="background:${p.color}" aria-hidden="true"></span>${esc(p.name)}</span>
      <span class="row-meta"><b>${esc(p.category)}</b><span>${esc(p.subtitle)}</span></span>
      <span class="row-arrow" aria-hidden="true">↗</span>
    </button>
  </li>`).join('');

$$('.filters button').forEach(btn => btn.addEventListener('click', () => {
  $$('.filters button').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
  const f = btn.dataset.filter;
  $$('#project-index li').forEach(li => li.classList.toggle('is-hidden', f !== 'all' && li.dataset.cat !== f));
}));

index.addEventListener('click', e => {
  const row = e.target.closest('[data-project]');
  if (row) openCase(row.dataset.project, row);
});

/* Floating preview that trails the cursor */
(function preview() {
  if (!finePointer) return;
  const wrap = $('#preview'), card = $('#preview-card');
  let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y, vx = 0, current = null;
  addEventListener('pointermove', e => { tx = e.clientX; ty = e.clientY; }, { passive: true });
  index.addEventListener('pointerover', e => {
    const row = e.target.closest('[data-project]');
    if (!row || row.dataset.project === current) return;
    current = row.dataset.project;
    const p = projects.find(q => q.id === current);
    card.style.setProperty('--pc', p.color);
    card.style.setProperty('--pi', p.ink);
    card.innerHTML = `
      <div class="pv-rings"><i style="width:120%;aspect-ratio:1;left:-10%;top:30%"></i><i style="width:80%;aspect-ratio:1;left:40%;top:-10%"></i></div>
      <div class="pv-top"><span>${esc(p.name)}</span><span>${String(projects.indexOf(p) + 1).padStart(2, '0')} / 06</span></div>
      <div class="pv-mark">${esc(p.mark)}</div>
      <p class="pv-sub">${esc(p.subtitle)}</p>`;
    wrap.classList.add('on');
  });
  index.addEventListener('pointerleave', () => { wrap.classList.remove('on'); current = null; });
  addEventListener('scroll', () => {
    const el = document.elementFromPoint(tx, ty);
    if (!el || !index.contains(el)) { wrap.classList.remove('on'); current = null; }
  }, { passive: true });
  (function loop() {
    const nx = lerp(x, tx, reduced ? 1 : 0.14), ny = lerp(y, ty, reduced ? 1 : 0.14);
    vx = nx - x; x = nx; y = ny;
    wrap.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    card.style.setProperty('--tilt', `${Math.max(-12, Math.min(12, vx * 0.6))}deg`);
    requestAnimationFrame(loop);
  })();
})();

/* ================= Case study ================= */
const caseDlg = $('#case');
let caseTrigger = null;
function openCase(id, trigger) {
  const i = projects.findIndex(p => p.id === id);
  if (i < 0) return;
  const p = projects[i], next = projects[(i + 1) % projects.length];
  if (trigger) caseTrigger = trigger;
  $('#case-inner').innerHTML = `
    <header class="case-hero" style="--pc:${p.color};--pi:${p.ink}">
      <div class="case-bar"><span class="mono">${String(i + 1).padStart(2, '0')} / ${esc(p.category)}</span><button class="case-close" data-close>Close ×</button></div>
      <span class="case-mark" aria-hidden="true">${esc(p.mark)}</span>
      <h2 class="case-title" id="case-title">${esc(p.name)}</h2>
      <p class="case-sub">${esc(p.subtitle)}</p>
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
        ${p.link ? `<a class="btn" href="${p.link}" target="_blank" rel="noopener noreferrer">${esc(p.linkLabel)} <span aria-hidden="true">↗</span></a>` : `<span class="case-note">No public link yet. Ask me about it on GitHub.</span>`}
        <button class="next-btn" data-next="${next.id}"><small>Next project</small><strong>${esc(next.name)} →</strong></button>
      </div>
    </div>`;
  if (!caseDlg.open) caseDlg.showModal();
  caseDlg.scrollTop = 0;
  $('.case-close', caseDlg).focus();
  if (location.hash !== '#' + id) history.replaceState(null, '', '#' + id);
}
caseDlg.addEventListener('click', e => {
  if (e.target.closest('[data-close]')) caseDlg.close();
  const n = e.target.closest('[data-next]');
  if (n) openCase(n.dataset.next);
});
caseDlg.addEventListener('close', () => {
  history.replaceState(null, '', location.pathname + location.search);
  if (caseTrigger) caseTrigger.focus({ preventScroll: true });
});
// Deep links like /#gideon open the case study directly.
if (projects.some(p => '#' + p.id === location.hash)) setTimeout(() => openCase(location.hash.slice(1)), 400);

/* ================= Scroll: reveals + lit statement ================= */
const io = new IntersectionObserver(entries => entries.forEach(en => {
  if (en.isIntersecting) { en.target.classList.add('seen'); io.unobserve(en.target); }
}), { rootMargin: '0px 0px -8% 0px' });
$$('.reveal').forEach(el => io.observe(el));

(function statement() {
  const el = $('#statement');
  const hot = new Set(['useful', 'full-stack', 'AI', 'cybersecurity,', 'whole', 'product:']);
  el.innerHTML = el.textContent.trim().split(/\s+/).map(w => `<span class="w${hot.has(w) ? ' hot' : ''}">${esc(w)}</span>`).join(' ');
  const words = $$('.w', el);
  if (reduced) { words.forEach(w => w.classList.add('lit')); return; }
  let ticking = false;
  function update() {
    ticking = false;
    const r = el.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.35)));
    const n = Math.round(p * words.length);
    words.forEach((w, i) => w.classList.toggle('lit', i < n));
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
})();

/* ================= Cursor ================= */
(function cursor() {
  if (!finePointer) return;
  const c = $('#cursor'), label = $('#cursor-label');
  let x = -100, y = -100, tx = x, ty = y;
  addEventListener('pointermove', e => { tx = e.clientX; ty = e.clientY; c.classList.add('is-on'); }, { passive: true });
  document.addEventListener('pointerleave', () => c.classList.remove('is-on'));
  document.addEventListener('pointerover', e => {
    const t = e.target.closest('[data-cursor]');
    if (t) { label.textContent = t.dataset.cursor; c.classList.add('is-big'); }
    else c.classList.remove('is-big');
  });
  (function loop() {
    x = lerp(x, tx, reduced ? 1 : 0.22); y = lerp(y, ty, reduced ? 1 : 0.22);
    c.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    requestAnimationFrame(loop);
  })();
})();

/* ================= Magnetic button ================= */
(function magnet() {
  const m = $('#magnet');
  if (!finePointer || reduced) return;
  m.addEventListener('pointermove', e => {
    const r = m.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
    m.style.transform = `translate(${dx * 0.35}px, ${dy * 0.35}px)`;
    m.firstElementChild.style.transform = `translate(${dx * 0.15}px, ${dy * 0.15}px)`;
  });
  m.addEventListener('pointerleave', () => { m.style.transform = ''; m.firstElementChild.style.transform = ''; });
})();
$('#copy-link').addEventListener('click', copyProfile);

/* ================= Command palette ("Ask") ================= */
const pal = $('#palette'), input = $('#palette-input'), list = $('#palette-list'), answer = $('#palette-answer');
const go = sel => () => { pal.close(); document.querySelector(sel).scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' }); };
const commands = [
  ...projects.map(p => ({ label: `Open ${p.name}`, hint: 'Project', keys: `${p.name} ${p.category} ${p.tags.join(' ')}`, run: () => { pal.close(); openCase(p.id, $('#ask-open')); } })),
  { label: 'Jump to work', hint: 'Go', keys: 'projects portfolio', run: go('#work') },
  { label: 'Jump to about', hint: 'Go', keys: 'who bio story', run: go('#about') },
  { label: 'Jump to contact', hint: 'Go', keys: 'hire email reach talk', run: go('#contact') },
  { label: 'Open GitHub', hint: 'Link', keys: 'code repos profile', run: () => { pal.close(); open(GITHUB, '_blank', 'noopener'); } },
  { label: 'Copy GitHub profile link', hint: 'Action', keys: 'share', run: () => { pal.close(); copyProfile(); } },
  { label: 'Switch light / dark', hint: 'Action', keys: 'theme mode night day', run: () => { pal.close(); toggleTheme(); } }
];
const answers = [
  { re: /\b(who|about|amara|yourself)\b/i, a: "Amarachukwu Onuoha: a full-stack software engineer in Nigeria and a Software Engineering student at Augustine University. Web products, AI integration and cybersecurity." },
  { re: /\b(stack|tech|tools|language|use)\b/i, a: 'Mostly Next.js, React and TypeScript on the front, Node.js, MongoDB and Python behind, and Tauri, Rust and SQLite for desktop work.' },
  { re: /\b(where|based|location|time)\b/i, a: () => `Nigeria. It's ${lagosTime()} in Lagos right now.` },
  { re: /\b(hire|contact|email|reach|work with|available)\b/i, a: 'The best way to reach Amara is through GitHub: github.com/urex014.' },
  { re: /\b(now|current|working on|building)\b/i, a: 'Right now: building Gideon, a desktop AI assistant, and connecting product flows across the full stack.' },
  { re: /\b(ai|gideon|assistant)\b/i, a: 'Gideon is a desktop assistant that expands from a small notch. Tauri and React on top, a Python AI service and SQLite underneath.' },
  { re: /\b(security|nvas|network)\b/i, a: 'NVAS is a network vulnerability assessment system, built for authorized testing and learning during a SIWES placement.' }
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

/* ================= Keyboard shortcuts + easter egg ================= */
let typed = '';
addEventListener('keydown', e => {
  const inField = /INPUT|TEXTAREA/.test(document.activeElement.tagName);
  if ((e.key === '/' && !inField) || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) {
    e.preventDefault(); pal.open ? pal.close() : openPalette(); return;
  }
  if (inField || e.metaKey || e.ctrlKey || e.key.length !== 1) return;
  typed = (typed + e.key.toLowerCase()).slice(-6);
  if (typed.endsWith('gideon')) { toast('✳ Gideon says hi. Still in beta, like all of us.'); typed = ''; }
  if (typed.endsWith('lagos')) { toast(`It's ${lagosTime()} in Lagos. Probably hot.`); typed = ''; }
});
