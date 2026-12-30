'use strict';

/* Amara: a scroll-driven version of an Outreachly video.
   The words, pictures and page markup come from content.js and build.mjs; this file only makes them move.
   If motion is reduced or GSAP can't load, the scenes simply stack down the page instead. */

const GITHUB = 'https://github.com/urex014', WHATSAPP = 'https://wa.me/2349014442677', EMAIL = 'amarachukwuonuohabars007@gmail.com';

/* ================= Helpers ================= */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const G = window.gsap, ST = window.ScrollTrigger;
const root = document.documentElement;
const PHONE = '(max-width: 860px) and (max-aspect-ratio: 11/10)';   // a phone held upright; sideways uses the wide layout
const small = () => matchMedia(PHONE).matches;
const lagosTime = () => new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Africa/Lagos' }).format(new Date());
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
let toastTimer;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.hidden = true; }, 2600); }
async function copyEmail() { try { await navigator.clipboard.writeText(EMAIL); toast('Email copied'); } catch (e) { toast(EMAIL); } }

/* ================= Markup ================= */
/* End card: pick one, and the WhatsApp message is already started. */
const askBox = $('#asks');
askBox.innerHTML = asks.map(([t], i) => `<button class="pill" aria-pressed="false" data-ask="${i}">${t}</button>`).join('');
askBox.addEventListener('click', e => {
  const b = e.target.closest('[data-ask]'); if (!b) return;
  $$('button', askBox).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  $('#wa').href = `${WHATSAPP}?text=${encodeURIComponent(`Hi Amara! I'd like to talk about ${asks[b.dataset.ask][1]}.`)}`;
  if (G && !calm()) G.fromTo(b, { scale: .88 }, { scale: 1, duration: .45, ease: 'back.out(3)' });
});

/* Plate artwork, drawn on a 260 x 520 plate. */
const slab = (fill, extra = '') => `<rect x="1" y="1" width="258" height="518" rx="34" fill="${fill}" stroke="#0B0B0F" stroke-width="2" ${extra}/>`;
const art = [
  slab('rgba(255,255,255,.24)') + '<path d="M40 470 210 40M80 480 236 88" stroke="#fff" stroke-width="3" opacity=".55"/><rect x="98" y="18" width="64" height="16" rx="8" fill="#0B0B0F"/>',
  slab('#FFFFFF') + '<g fill="#0B0B0F"><rect x="24" y="52" width="130" height="24"/><rect x="24" y="88" width="190" height="10" opacity=".45"/></g><rect x="24" y="118" width="212" height="112" fill="#D6D6D6"/><g fill="#fff" stroke="#0B0B0F" stroke-width="2"><rect x="24" y="248" width="212" height="44"/><rect x="24" y="302" width="212" height="44"/><rect x="24" y="356" width="212" height="44"/></g><g fill="#B7FF4A"><rect x="172" y="260" width="52" height="20"/><rect x="172" y="314" width="52" height="20"/><rect x="172" y="368" width="52" height="20"/></g><rect x="118" y="436" width="118" height="44" fill="#0B0B0F"/>',
  slab(COAL) + '<g fill="none" stroke="#B7FF4A" stroke-width="4"><path d="M130 120V60H40V30M150 120V76H222V30M90 180H30V300M170 200H232V330M130 240V330H70V400M150 240V360H200V490M110 240V290H50"/></g><rect x="84" y="118" width="92" height="124" fill="#0B0B0F"/><rect x="104" y="144" width="52" height="72" fill="#B7FF4A"/><g fill="#fff" stroke="#0B0B0F" stroke-width="2"><rect x="150" y="390" width="80" height="46"/><rect x="24" y="300" width="34" height="50"/><rect x="190" y="290" width="46" height="60"/></g>',
  slab(LIME) + '<g stroke="#0B0B0F" stroke-width="2" fill="#fff">' + [0,1,2,3,4,5,6].map(i => `<rect x="24" y="${40 + i * 62}" width="212" height="46"/>`).join('') + '</g><g fill="#0B0B0F">' + [0,2,3,5].map(i => `<rect x="36" y="${52 + i * 62}" width="${60 + (i * 37) % 70}" height="22"/>`).join('') + '</g><g fill="#8A8A8A">' + [1,4,6].map(i => `<rect x="36" y="${52 + i * 62}" width="${70 + (i * 29) % 80}" height="22"/>`).join('') + '</g>',
  slab(FOG) + '<rect x="16" y="16" width="228" height="488" rx="24" fill="#BDBDBD" stroke="#0B0B0F" stroke-width="2"/><rect x="150" y="34" width="76" height="116" rx="20" fill="#0B0B0F" stroke="#0B0B0F" stroke-width="2"/><circle cx="188" cy="66" r="20" fill="#D6D6D6"/><circle cx="188" cy="116" r="20" fill="#D6D6D6"/><g fill="#0B0B0F"><circle cx="34" cy="60" r="6"/><circle cx="34" cy="486" r="6"/><circle cx="226" cy="486" r="6"/></g>'
];
const iso = $('#iso');
const plates = layers.map((l, i) => {
  const el = document.createElement('div'); el.className = 'plate';
  el.innerHTML = `<svg class="edge" viewBox="0 0 260 520">${slab(['rgba(255,255,255,.2)', FOG, '#444', DEEP, GREY][i])}</svg><svg viewBox="0 0 260 520">${art[i]}</svg><img src="${src(l.who)}" alt="" loading="lazy">`;
  return el;
});
[...plates].reverse().forEach(p => iso.appendChild(p));
$('#axes').innerHTML = '<line/><line/><line/>';

/* ================= Geometry ================= */
function phoneGeo() {
  const w = innerWidth, h = $('#phone-stage').clientHeight, m = small(), gap = 118;
  const k = m ? Math.min(w * .94 / 560, h * .5 / 800) : Math.min(w * .5 / 700, (h - 90) / 800);
  $('.phone-wrap').style.setProperty('--k', k.toFixed(3));
  return { gap, k };
}
const zAt = (i, gap) => (2 - i) * gap;
const drop = z => -z * Math.sin(Math.PI / 3);                                    // where a height lands on screen
function drawAxes(open, gap) {
  const top = drop(2 * gap * open), bot = -top, pts = [[-262, -46], [92, 131], [262, 46]];
  $$('#axes line').forEach((l, i) => { l.setAttribute('x1', pts[i][0]); l.setAttribute('x2', pts[i][0]); l.setAttribute('y1', pts[i][1] + top); l.setAttribute('y2', pts[i][1] + bot); });
}
/* Where the four projects land once they burst out from behind Reachy. */
const corners = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
function burstTo() {
  const a = $('.act-burst'), w = a.clientWidth, h = a.clientHeight, m = small();
  return { x: i => corners[i][0] * Math.min(w * (m ? .33 : .34), 470), y: i => corners[i][1] * h * (m ? .36 : .27) + (m ? 0 : -h * .03) };
}

/* ================= Still version ================= */
function still() {
  root.classList.add('still');
  const put = () => {
    const to = burstTo(); $$('.bit').forEach((b, i) => { b.style.transform = `translate(${to.x(i)}px, ${to.y(i)}px)`; });
    const { gap } = phoneGeo();
    plates.forEach((p, i) => { p.style.transform = `translateZ(${zAt(i, gap)}px)`; });
    $$('#layer-tags span').forEach((t, i) => { t.style.top = drop(zAt(i, gap)) + 46 + 'px'; });
    drawAxes(1, gap);
  };
  put(); addEventListener('resize', put);
  return () => { root.classList.remove('still'); removeEventListener('resize', put); $$('.bit').forEach(b => { b.style.transform = ''; }); };
}

/* ================= Live version ================= */
/* The hop from the videos: squash, stretch, land, settle. It plays on the drawing itself, twice at most. */
function hop(img, times = 1) {
  const shade = img.parentElement.querySelector('.shade');
  G.killTweensOf([img, shade]);
  const t = G.timeline({ repeat: times - 1, defaults: { transformOrigin: '50% 100%' } });
  t.to(img, { scaleY: .88, scaleX: 1.08, duration: .12, ease: 'power2.out' })
    .to(img, { yPercent: -13, scaleY: 1.06, scaleX: .96, duration: .22, ease: 'power2.out' })
    .to(shade, { scale: .7, duration: .22, ease: 'power2.out' }, '<')
    .to(img, { yPercent: 0, duration: .2, ease: 'power2.in' })
    .to(shade, { scale: 1, duration: .2, ease: 'power2.in' }, '<')
    .to(img, { scaleY: .92, scaleX: 1.05, duration: .08 })
    .to(img, { scaleY: 1, scaleX: 1, duration: .3, ease: 'back.out(3)' });
  return t;
}
const pop = { opacity: 0, scale: .6, y: 26 };                      // how each caption word arrives

function live() {
  root.classList.add('live');
  $('#phone-stage').appendChild($('#phone-panels'));
  const stage = $('#crew-stage'), els = $$('.scene', stage), words = el => $$('.cap b', el);

  /* Opening shot plays by itself, then scrolling takes over. */
  const first = els[0];
  // Centring in percent, set outright: read from CSS before a drawing has loaded, it would be recorded as zero.
  G.set($$('.act .who, .act .thing', stage), { xPercent: -50, x: 0 });
  G.timeline()
    .from(words(first), { ...pop, duration: .5, ease: 'back.out(2)', stagger: .11 }, .1)
    .from($('.who', first), { yPercent: 60, opacity: 0, duration: .5, ease: 'back.out(1.6)' }, .15)
    .add(() => hop($('.who img', first), 2), .7)
    .from($('.say', first), { scale: 0, rotation: 20, transformOrigin: '20% 100%', duration: .4, ease: 'back.out(2.4)' }, .9)
    .from($$('.line, .go', first), { opacity: 0, y: 20, duration: .4, stagger: .1 }, .9);

  /* Everything after it is one timeline tied to the scroll. Each scene opens with a circle wipe. */
  let on = 'hero';
  const tl = G.timeline({
    defaults: { ease: 'back.out(1.7)', duration: .4 },
    scrollTrigger: { trigger: stage, start: 'top top', end: () => '+=' + innerHeight * (small() ? 7.4 : 8), pin: true, scrub: .4, invalidateOnRefresh: true, refreshPriority: 2 },
    onUpdate() {
      const now = tl.time() < .35 ? 'hero' : tl.currentLabel();
      if (now && now !== on) { on = now; const img = $(`[data-scene="${now}"] .who img`); if (img) hop(img); }
    }
  });
  // The wipe's edge is a lime ring, like the lens of the Q. Both grow from the same point to the same size.
  const ring = $('#ring circle'), reach = () => Math.hypot(stage.clientWidth / 2, stage.clientHeight * .62) + 20;
  els.slice(1).forEach((el, n) => {
    const s = scenes[n + 1], at = n ? '>' : .3;
    G.set(el, { visibility: 'hidden' });
    tl.addLabel(s.id, at)
      .set(el, { visibility: 'visible' }, s.id)
      .fromTo(el, { clipPath: 'circle(0px at 50% 62%)' }, { clipPath: () => `circle(${reach()}px at 50% 62%)`, duration: .7, ease: 'power2.inOut' }, s.id)
      .fromTo(ring, { attr: { r: 0 } }, { attr: { r: reach }, duration: .7, ease: 'power2.inOut', immediateRender: false }, s.id)
      .set(els[n], { visibility: 'hidden' }, s.id + '+=.72')
      .from(words(el), { ...pop, stagger: .07 }, s.id + '+=.35')
      .from($('.who', el), { yPercent: 40, opacity: 0, scale: .6, transformOrigin: '50% 100%' }, s.id + '+=.3');
    if (s.burst) {
      const to = burstTo; // read again on every refresh
      tl.fromTo($$('.bit', el), { x: 0, y: 0, scale: .2, rotation: i => corners[i][0] * -60 }, { x: i => to().x(i), y: i => to().y(i), scale: 1, rotation: i => [-7, 6, 5, -6][i], duration: .9, stagger: .05, ease: 'back.out(1.4)' }, s.id + '+=.55')
        .from($$('.bit figcaption', el), { opacity: 0, scale: .4, stagger: .05, duration: .3 }, s.id + '+=1.1');
    } else {
      tl.from($('.thing', el), { scale: 0, rotation: -14, transformOrigin: '50% 100%' }, s.id + '+=.4')
        .from($('.note', el), { y: 120, opacity: 0, ease: 'back.out(1.3)' }, s.id + '+=.55');
      if ($('.bits', el)) tl.from($$('.bits i', el), { x: i => (17 - i) * 14, y: 260, scale: 0, opacity: 0, stagger: .008, duration: .6, ease: 'power3.out' }, s.id + '+=.45');
    }
    if (s.say) tl.from($('.say', el), { scale: 0, rotation: 24, transformOrigin: '20% 100%', ease: 'back.out(2.4)' }, s.id + '+=.75');
    tl.to({}, { duration: .85 });
  });

  /* --- Phone: closed, opened along its axis, then each plate in turn. --- */
  let pg = phoneGeo();
  const open = { v: 0 }, tags = $$('#layer-tags span'), lp = $$('#phone-panels .panel');
  const arts = plates.map(p => $$('svg', p)), folk = plates.map(p => $('img', p));
  const spread = () => {
    plates.forEach((p, i) => { p.style.transform = `translateZ(${(zAt(i, pg.gap) * open.v + (2 - i) * 10 * (1 - open.v)).toFixed(2)}px)`; });
    tags.forEach((t, i) => { t.style.top = (drop(zAt(i, pg.gap) * open.v) + 46).toFixed(1) + 'px'; });
    drawAxes(open.v, pg.gap);
  };
  spread();
  const pt = G.timeline({
    defaults: { ease: 'power2.inOut', duration: 1 },
    scrollTrigger: { trigger: '#phone-stage', start: 'top top', end: () => '+=' + innerHeight * 4.6, pin: true, scrub: .5, invalidateOnRefresh: true, refreshPriority: 1, onRefresh: () => { pg = phoneGeo(); spread(); } }
  });
  G.set(folk, { opacity: 0 });
  pt.to(open, { v: 1, duration: 1.2, onUpdate: spread }, .15)
    .to(folk[0], { opacity: 1, duration: .3 }, .9)
    .to(tags, { opacity: 1, duration: .3, stagger: .05 }, 1)
    .fromTo('#inside-title', { autoAlpha: 1, x: 0, y: 0, yPercent: small() ? 0 : -50 }, { autoAlpha: 0, y: -40, duration: .4, ease: 'power1.in' }, 1.5);
  layers.forEach((l, i) => {
    const at = 'layer' + i, rest = plates.map((_, j) => j).filter(j => j !== i);
    pt.addLabel(at)
      .to(rest.flatMap(j => [...arts[j], tags[j]]), { opacity: .22, duration: .4 }, at)
      .to(rest.map(j => folk[j]), { opacity: 0, duration: .25 }, at)
      .to([...arts[i], folk[i], tags[i]], { opacity: 1, duration: .4 }, at)
      .fromTo(lp[i], { autoAlpha: 0, yPercent: small() ? 0 : -50, y: 40 }, { autoAlpha: 1, y: 0, duration: .4, ease: 'power2.out' }, at + '+=.1')
      .to({}, { duration: .55 });
    if (i < layers.length - 1) pt.to(lp[i], { autoAlpha: 0, y: -30, duration: .25, ease: 'power1.in' });
  });
  pt.to(arts.flat().concat(tags), { opacity: 1, duration: .4 });

  /* --- The rest of the page: captions pop the same way, once, as they arrive. --- */
  $$('.beat').forEach(sec => {
    const t = G.timeline({ scrollTrigger: { trigger: sec, start: 'top 62%', once: true } });
    t.from($$('.cap b', sec), { ...pop, duration: .5, ease: 'back.out(2)', stagger: .08 });
    const pieces = $$('.drop', sec); if (pieces.length) t.from(pieces, { opacity: 0, y: 60, duration: .5, ease: 'back.out(1.4)', stagger: .09 }, .25);
    const say = $('.say', sec); if (say) t.from(say, { scale: 0, rotation: 24, transformOrigin: '20% 100%', duration: .4, ease: 'back.out(2.4)' }, .7);
    const img = $('.who img', sec); if (img) t.add(() => hop(img, 2), .6);
  });
  const crewImgs = $$('.everyone img');
  G.timeline({ scrollTrigger: { trigger: '#town', start: 'top 55%', once: true } })
    .from($$('.everyone span'), { yPercent: 130, duration: .6, ease: 'back.out(1.5)', stagger: .09 })
    .add(() => crewImgs.forEach((im, i) => G.delayedCall(i * .12, hop, [im, 2])), '>-.1');

  return () => {
    root.classList.remove('live');
    $('.inside').appendChild($('#phone-panels'));
  };
}

/* gsap.matchMedia rebuilds everything when the layout or the motion setting changes. */
if (G && ST) {
  G.registerPlugin(ST);
  ST.config({ ignoreMobileResize: true });
  const mm = G.matchMedia();
  mm.add('(prefers-reduced-motion: reduce)', still);
  mm.add('(prefers-reduced-motion: no-preference) and (min-width: 860.02px), (prefers-reduced-motion: no-preference) and (min-aspect-ratio: 1101/1000)', live);
  mm.add('(prefers-reduced-motion: no-preference) and ' + PHONE, live);
  document.fonts?.ready.then(() => ST.refresh());
  // Current section in the menu.
  ['inside', 'work', 'about', 'contact'].forEach(id => ST.create({ trigger: '#' + id, start: 'top 50%', endTrigger: id === 'inside' ? '#work' : '#' + id, end: id === 'inside' ? 'top 50%' : 'bottom 50%', onToggle: s => { const a = $(`[data-nav="${id}"]`); s.isActive ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); } }));
} else still();

/* Reachy hops when you tap him. */
document.addEventListener('click', e => { const i = e.target.closest('.who img, .everyone img'); if (i && G && !calm()) hop(i); });

/* Links into the page: the drawings add scroll distance after load, so jump again once it's known. */
const jump = (id, smooth) => { const el = document.getElementById(id); if (el) scrollTo({ top: id === 'top' ? 0 : el.getBoundingClientRect().top + scrollY, behavior: smooth && !calm() && Math.abs(el.getBoundingClientRect().top) < innerHeight * 3 ? 'smooth' : 'auto' }); };
function route() {
  const id = decodeURIComponent(location.hash.slice(1));
  if (projects.some(p => p.id === id)) openCase(id); else if (id) jump(id);
}
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (a) { e.preventDefault(); const id = a.getAttribute('href').slice(1); history.replaceState(null, '', id === 'top' ? location.pathname + location.search : '#' + id); jump(id, true); if (a.matches('.skip-link')) $('#work .row').focus({ preventScroll: true }); return; }
  // Project links are real pages. A plain click opens the same case study in place; new-tab clicks go to the page.
  const p = e.target.closest('[data-project]');
  if (p && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) { e.preventDefault(); openCase(p.dataset.project, p); }
});
addEventListener('hashchange', route);
addEventListener('load', () => { if (location.hash) { ST?.refresh(); route(); } });

/* ================= Case study ================= */
const caseDlg = $('#case'); let caseTrigger = null;
function openCase(id, trigger) {
  const p = projects.find(q => q.id === id);
  if (trigger) caseTrigger = trigger;
  $('#case-inner').innerHTML = '<button class="case-close pill" data-close>Close</button>' + caseHTML(p);
  if (!caseDlg.open) { caseDlg.showModal(); root.style.overflow = 'hidden'; }
  caseDlg.scrollTop = 0; $('.case-close').focus({ preventScroll: true });
  history.replaceState(null, '', `/projects/${id}/`);   // so the address can be copied, shared or reloaded
  if (G && !calm()) G.timeline().from('.case-top h2, .case-top p', { x: -60, opacity: 0, duration: .5, stagger: .06, ease: 'power3.out' }).from('.case-art img', { yPercent: 60, opacity: 0, duration: .6, stagger: .08, ease: 'back.out(1.5)' }, .08);
}
caseDlg.addEventListener('click', e => { if (e.target.closest('[data-close]')) caseDlg.close(); });
caseDlg.addEventListener('close', () => { root.style.overflow = ''; history.replaceState(null, '', '/' + location.search); caseTrigger?.focus({ preventScroll: true }); });

/* ================= Small things ================= */
$('#copy-email').addEventListener('click', copyEmail);
const tick = () => { $('#clock').textContent = lagosTime(); }; tick(); setInterval(tick, 15000);

/* ================= Ask ================= */
const pal = $('#palette'), input = $('#palette-input'), list = $('#palette-list'), answer = $('#palette-answer');
const go = id => () => jump(id, true);
const commands = [
  ...projects.map(p => ({ label: `Open ${p.name}`, keys: `${p.category} ${p.tags.join(' ')}`, run: () => openCase(p.id, $('#ask-open')) })),
  { label: 'Go to the phone', keys: 'inside stack layers app', run: go('inside') }, { label: 'Go to projects', keys: 'work portfolio', run: go('work') },
  { label: 'Go to about', keys: 'who bio', run: go('about') }, { label: 'Go to contact', keys: 'hire email reach', run: go('contact') },
  { label: 'Open GitHub', keys: 'code repos', run: () => open(GITHUB, '_blank', 'noopener') }, { label: 'Message on WhatsApp', keys: 'contact hire chat phone', run: () => open(WHATSAPP, '_blank', 'noopener') }, { label: 'Copy email address', keys: 'contact hire mail gmail', run: copyEmail }
];
const answers = [
  { re: /\b(crew|reachy|mascot|dinosaur|character)/i, a: 'Reachy is the green dinosaur from Outreachly, my lead discovery product. The rest of the crew is waiting in the footer.' },
  { re: /\b(gideon|assistant|ai)\b/i, a: 'Gideon is a desktop assistant that expands from a small notch. Tauri and React on top, a Python AI service and SQLite underneath.' },
  { re: /\b(security|nvas|network)\b/i, a: 'NVAS is a network vulnerability assessment system, built for authorized testing and learning during a SIWES placement.' },
  { re: /\b(stack|tech|tools|language)/i, a: 'Mostly Next.js, React and TypeScript on the front, Node.js, MongoDB and Python behind, and Tauri, Rust and SQLite for desktop work.' },
  { re: /\b(where|based|location|time)\b/i, a: () => `Nigeria. It's ${lagosTime()} in Lagos right now.` },
  { re: /\b(hire|contact|email|reach|available|whatsapp|phone|number)\b/i, a: `WhatsApp 0901 444 2677, or email ${EMAIL}.` },
  ...faqs
];
let shown = [], sel = 0;
function render() {
  const q = input.value.trim().toLowerCase(), hit = q.length > 1 && answers.find(x => x.re.test(q));
  answer.hidden = !hit; if (hit) answer.textContent = typeof hit.a === 'function' ? hit.a() : hit.a;
  const words = q.split(/\s+/).filter(w => w.length > 1);
  shown = !q ? commands : commands.filter(c => (c.label + ' ' + c.keys).toLowerCase().split(/[\s/,.&]+/).some(h => words.some(w => h.startsWith(w))));
  if (!shown.length && !hit) { answer.hidden = false; answer.textContent = 'Nothing matches that. Try a project name, or one of these.'; shown = commands.slice(-6); }
  sel = Math.min(sel, Math.max(0, shown.length - 1));
  list.innerHTML = shown.map((c, i) => `<li id="opt-${i}" role="option" aria-selected="${i === sel}" data-i="${i}">${esc(c.label)}</li>`).join('');
  input.setAttribute('aria-activedescendant', shown.length ? `opt-${sel}` : ''); $(`#opt-${sel}`)?.scrollIntoView({ block: 'nearest' });
}
const run = c => { pal.close(); c.run(); };
function openPalette() { if (caseDlg.open) caseDlg.close(); input.value = ''; sel = 0; pal.showModal(); render(); input.focus(); }
$('#ask-open').addEventListener('click', openPalette);
input.addEventListener('input', () => { sel = 0; render(); });
input.addEventListener('keydown', e => {
  const n = shown.length || 1;
  if (e.key === 'ArrowDown') { e.preventDefault(); sel = (sel + 1) % n; render(); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); sel = (sel - 1 + n) % n; render(); }
  else if (e.key === 'Enter' && shown[sel]) { e.preventDefault(); run(shown[sel]); }
});
list.addEventListener('click', e => { const li = e.target.closest('li'); if (li) run(shown[+li.dataset.i]); });
pal.addEventListener('click', e => { if (e.target === pal) pal.close(); });
addEventListener('keydown', e => {
  const typing = /INPUT|TEXTAREA/.test(document.activeElement.tagName);
  if ((e.key === '/' && !typing) || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) { e.preventDefault(); pal.open ? pal.close() : openPalette(); }
});
