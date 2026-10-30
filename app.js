'use strict';

const icons = {
  github: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .8A11.3 11.3 0 0 0 8.43 22.8c.56.1.77-.24.77-.54v-2.1c-3.13.69-3.79-1.33-3.79-1.33-.51-1.3-1.26-1.64-1.26-1.64-1.03-.71.08-.7.08-.7 1.14.08 1.73 1.17 1.73 1.17 1.01 1.72 2.65 1.22 3.3.93.1-.73.4-1.23.72-1.51-2.5-.29-5.13-1.26-5.13-5.6 0-1.24.44-2.25 1.17-3.04-.12-.29-.51-1.44.11-3 0 0 .95-.3 3.1 1.16a10.9 10.9 0 0 1 5.64 0c2.15-1.46 3.09-1.16 3.09-1.16.62 1.56.23 2.71.11 3a4.37 4.37 0 0 1 1.16 3.04c0 4.35-2.63 5.3-5.14 5.58.4.35.76 1.04.76 2.1v3.1c0 .3.2.65.78.54A11.3 11.3 0 0 0 12 .8Z"/></svg>',
  layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/></svg>',
  link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" aria-hidden="true"><path d="m10 13 4-4m-6 1 2-2a4 4 0 0 1 6 6l-2 2m-6-6-2 2a4 4 0 0 0 6 6l2-2" transform="translate(-1 -1)"/></svg>',
  message: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3C5.5 3 2 7.1 2 11.5c0 2.4 1.1 4.3 3.1 5.9L4 21l4.3-2.1c1.2.4 2.4.6 3.7.6 6.5 0 10-3.6 10-8S18.5 3 12 3Z"/></svg>',
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></svg>',
  compass: '<svg viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="compass-blue" x2="0" y2="1"><stop stop-color="#78c4f0"/><stop offset="1" stop-color="#2b86d9"/></linearGradient></defs><circle cx="20" cy="20" r="17" fill="url(#compass-blue)"/><g stroke="#fff" stroke-width=".6" opacity=".9"><path d="M20 5v3m0 24v3M5 20h3m24 0h3M9.4 9.4l2 2m17.2 17.2 2 2M9.4 30.6l2-2m17.2-17.2 2-2M13.5 4.9l1.4 3.2m10.2 23.8 1.4 3.2M4.9 26.5l3.2-1.4m23.8-10.2 3.2-1.4M4.9 13.5l3.2 1.4m23.8 10.2 3.2 1.4M13.5 35.1l1.4-3.2M25.1 8.1l1.4-3.2"/></g><path d="m27.5 8.5-4.2 15.1-6.6-7.2Z" fill="#f26465"/><path d="m12.5 31.5 4.2-15.1 6.6 7.2Z" fill="#fff"/></svg>'
};
document.querySelectorAll('[data-icon]').forEach(el => { el.innerHTML = icons[el.dataset.icon] || ''; });

const projects = {
  outreachly: {
    name: 'Outreachly', mark: 'o.', color: '#e6dcf2', ink: '#65427c', category: 'WEB PRODUCT / LEAD DISCOVERY',
    subtitle: 'Find businesses. Start better conversations.',
    summary: 'A B2B lead discovery and outreach platform that brings business search, saved prospects, and follow-ups into one workflow.',
    tags: ['Next.js', 'TypeScript', 'MongoDB', 'Prisma', 'Google Places', 'Twilio'],
    problem: 'Finding the right businesses to reach often means jumping between searches, spreadsheets, and contact tools. The useful details get scattered before outreach even starts.',
    approach: 'I built a discovery workflow around Google Places, with an OpenStreetMap fallback, deduplication, saved leads, and CSV exports. The platform also brings together contact validation, follow-up notifications, calling, and AI-assisted search intent.',
    role: 'Full-stack development, API integration, product interface, and AI integration.',
    link: 'https://outreachly.name.ng', linkLabel: 'Visit Outreachly'
  },
  gideon: {
    name: 'Gideon', mark: 'g.', color: '#293629', ink: '#c7dea8', category: 'DESKTOP APP / AI ASSISTANT',
    subtitle: 'A little help. Right where you work.',
    summary: 'A desktop AI assistant built around a small, expandable overlay, with conversation and connected tools close at hand.',
    tags: ['Tauri 2', 'Rust', 'React', 'TypeScript', 'Python', 'SQLite'],
    problem: 'Useful information and actions are spread across apps. I wanted an assistant that felt like part of the desktop and could stay out of the way until needed.',
    approach: 'I built a lightweight overlay using Tauri and React, backed by a Python AI service and SQLite. The interface expands from a small notch, with ongoing work on reminders, calendar integration, and financial tools. Browser automation remains a work in progress.',
    role: 'Desktop architecture, interface development, assistant orchestration, and integrations.'
  },
  nationos: {
    name: 'NationOS', mark: 'N', color: '#dde5ed', ink: '#466990', category: 'HACKATHON PROTOTYPE / DECISION SUPPORT',
    subtitle: 'A clearer picture. A better next step.',
    summary: 'A decision-support and future-planning prototype for Nigerian public institutions, connecting evidence, options, and decision history.',
    tags: ['Next.js', 'React', 'TypeScript', 'AI integration', 'Data visualization'],
    problem: 'Public decisions affect connected systems, but the data and reasoning behind them can be fragmented. Changes in leadership can also make earlier decisions difficult to understand or continue.',
    approach: 'Our hackathon prototype brings regional comparisons, evidence, and scenario exploration into a shared decision workspace. I worked on the AI side of the project, helping connect questions with context and supporting evidence. It is a prototype for decision support, with illustrative scenarios rather than forecasts to rely on.',
    role: 'AI integration and collaboration on the hackathon prototype.'
  },
  plugpage: {
    name: 'PlugPage', mark: 'p.', color: '#ecdfc9', ink: '#806548', category: 'WEB SERVICE / SMALL BUSINESSES',
    subtitle: 'A proper website for your next big step.',
    summary: 'A website service for small businesses that need a clear, credible home beyond social media.',
    tags: ['Web design', 'Responsive development', 'Landing pages', 'WhatsApp enquiries'],
    problem: 'Many small businesses run entirely from Instagram and WhatsApp. Potential customers need a simple way to understand the business, see its work, and get in touch.',
    approach: 'I shaped PlugPage around focused landing pages for service businesses, with clear offers, strong project or service visuals, and direct WhatsApp enquiries. The goal is a practical online home that small business owners can actually use.',
    role: 'Service design, website development, and business outreach.',
    link: 'https://plugpage.pages.dev', linkLabel: 'Visit PlugPage'
  },
  opiniated: {
    name: 'Opiniated', mark: 'op', color: '#e5dcf2', ink: '#6c4b91', category: 'WEB PRODUCT / SURVEY REWARDS',
    subtitle: 'Surveys, rewards, and the systems behind them.',
    summary: 'A survey rewards platform connecting survey completion with points, referral accounting, and admin-managed payouts.',
    tags: ['Next.js', 'TypeScript', 'MongoDB', 'Prisma', 'CPX Research', 'Paystack'],
    problem: 'A rewards product needs more than a survey wall. Completion events, balances, referrals, and payouts need a reliable flow, with controls against duplicate and fraudulent activity.',
    approach: 'I built authenticated accounts, email verification, survey provider callbacks, signature checks, and points accounting. The platform includes referral logic, verified Nigerian bank account connections, and admin-triggered batch payouts through Paystack.',
    role: 'Full-stack development, survey provider integration, authentication, and payout workflows.',
    link: 'https://opiniated.vercel.app', linkLabel: 'Visit Opiniated'
  },
  nvas: {
    name: 'NVAS', mark: 'n_', color: '#dce7dc', ink: '#48634b', category: 'CYBERSECURITY / LEARNING PROJECT',
    subtitle: 'Make network exposure easier to understand.',
    summary: 'A Network Vulnerability Assessment System developed as a cybersecurity training project during my SIWES placement.',
    tags: ['Next.js', 'Nmap', 'Wireshark', 'Docker', 'Linux', 'Network security'],
    problem: 'Raw scan output can be hard to interpret. Understanding exposed ports, services, and possible weaknesses is a useful first step toward improving an authorized network.',
    approach: 'I worked with network scanning and a web interface to make assessment results easier to inspect. The project grew alongside practical training in Nmap, Wireshark, Linux, and Docker-based labs at Cloud Space Technologies. It was built for authorized testing and learning.',
    role: 'Assessment workflow, scanner interface, network security practice, and reporting.'
  }
};

const phone = document.querySelector('.phone-screen');
const phoneApp = document.getElementById('phone-app');
const phoneBody = document.getElementById('phone-app-body');
const appLabel = document.getElementById('phone-app-label');
const dialog = document.getElementById('project-dialog');
const dialogContent = document.getElementById('dialog-content');
let activeApp = null;
let phoneProject = null;
let phoneTrigger = null;
let dialogTrigger = null;

function noteList() {
  return `<div class="phone-note-list">${Object.entries(projects).map(([id,p]) => `<button data-phone-project="${id}"><strong>${p.name}</strong><small>${p.subtitle}</small><span class="note-arrow" aria-hidden="true">›</span></button>`).join('')}</div><p class="phone-note-count">6 projects. A lot of learning along the way.</p>`;
}

const screens = {
  notes: () => `<p class="app-eyebrow">MY PROJECT NOTEBOOK</p><h2>Notes</h2><p>A few ideas that made it out of my head and into the world.</p>${noteList()}`,
  projects: () => `<p class="app-eyebrow">FROM IDEA TO IMPLEMENTATION</p><h2>The work.</h2><p>Web products, AI tools, and the occasional deep dive into how systems work.</p>${noteList()}`,
  about: () => `<div class="phone-avatar" aria-hidden="true">a.</div><p class="app-eyebrow">THE PERSON BEHIND THE CODE</p><h2>Hey, I'm Amara.</h2><p>Full-stack software engineer. Curious by default.</p><p>I'm Amarachukwu Onuoha, based in Nigeria and studying Software Engineering at Augustine University.</p><p>I build web products, explore AI integration, and learn how to make systems more secure. I like owning the path from an idea to something you can actually use.</p><h3>Things I care about</h3><p>Clear interfaces. Useful features. Understanding what happens underneath.</p><a class="phone-action" href="https://github.com/urex014" target="_blank" rel="noopener noreferrer">Find me on GitHub <span aria-hidden="true">↗</span></a>`,
  stack: () => `<p class="app-eyebrow">THE TOOLS BEHIND THE WORK</p><h2>My stack.</h2><p>I choose tools around the product and keep learning as I go.</p><div class="phone-stack-group"><h3>Interfaces</h3><p>React · Next.js · TypeScript · Tailwind CSS · React Native</p></div><div class="phone-stack-group"><h3>Behind the scenes</h3><p>Node.js · Express · MongoDB · Python · API integration</p></div><div class="phone-stack-group"><h3>Desktop & systems</h3><p>Tauri · Rust · SQLite · Docker · Linux</p></div><div class="phone-stack-group"><h3>Exploring</h3><p>AI orchestration · Retrieval workflows · Network security</p></div>`,
  links: () => `<p class="app-eyebrow">AROUND THE INTERNET</p><h2>Elsewhere.</h2><p>The code and a few projects you can visit.</p><div class="phone-link-list"><a href="https://github.com/urex014" target="_blank" rel="noopener noreferrer">GitHub<span>github.com/urex014</span></a><a href="https://outreachly.name.ng" target="_blank" rel="noopener noreferrer">Outreachly<span>Business discovery & outreach</span></a><a href="https://plugpage.pages.dev" target="_blank" rel="noopener noreferrer">PlugPage<span>Websites for small businesses</span></a><a href="https://opiniated.vercel.app" target="_blank" rel="noopener noreferrer">Opiniated<span>Survey rewards platform</span></a></div>`,
  contact: () => `<p class="app-eyebrow">LET'S CONNECT</p><h2>A good place<br>to start.</h2><p>Have an interesting problem, an opportunity, or an idea you want to bring to life?</p><p>Find me on GitHub to explore my work and connect through my profile.</p><a class="phone-action" href="https://github.com/urex014" target="_blank" rel="noopener noreferrer">Open my GitHub profile <span aria-hidden="true">↗</span></a><button class="phone-action" id="copy-profile">Copy profile link <span aria-hidden="true">⧉</span></button><h3>Based in Nigeria.</h3><p>Open to interesting conversations from anywhere.</p>`,
  now: () => `<p class="app-eyebrow">A SNAPSHOT / OCTOBER 2026</p><h2>In progress.</h2><p>What I'm putting my curiosity into.</p><div class="phone-now-item"><h3>Building useful AI</h3><p>Developing Gideon and exploring how AI tools can fit into the apps people already use.</p></div><div class="phone-now-item"><h3>Making the full stack connect</h3><p>Working on product flows, APIs, integrations, and the details that make them feel like one thing.</p></div><div class="phone-now-item"><h3>Learning by doing</h3><p>Studying Software Engineering, shipping projects, and keeping cybersecurity in the picture.</p></div><p class="phone-note-count">A work in progress. Like every good project.</p>`
};

function openApp(name, trigger) {
  if (!screens[name]) return;
  activeApp = name;
  phoneProject = null;
  phoneTrigger = trigger || phoneTrigger;
  phoneBody.innerHTML = screens[name]();
  appLabel.textContent = {notes:'Notes',about:'About',stack:'Stack',links:'Links',contact:'Contact',now:'Now',projects:'Projects'}[name];
  phoneApp.hidden = false;
  phone.classList.add('app-open');
  document.getElementById('phone-home').inert = true;
  phoneBody.scrollTop = 0;
  phoneBody.focus({preventScroll:true});
}

function closeApp() {
  if (!activeApp) return;
  phoneApp.hidden = true;
  phone.classList.remove('app-open');
  document.getElementById('phone-home').inert = false;
  activeApp = null;
  phoneProject = null;
  phoneTrigger?.focus({preventScroll:true});
}

function showPhoneProject(id) {
  const p = projects[id];
  if (!p) return;
  phoneProject = id;
  phoneBody.innerHTML = `<button class="phone-project-back" data-note-back>‹ All projects</button><div class="phone-project-art" style="background:${p.color};color:${p.ink}" aria-hidden="true">${p.mark}</div><p class="app-eyebrow">${p.category}</p><h2>${p.name}</h2><p>${p.summary}</p><div class="phone-taglist">${p.tags.map(t => `<span>${t}</span>`).join('')}</div><h3>The idea</h3><p>${p.problem}</p><h3>What I worked on</h3><p>${p.approach}</p>${p.link ? `<a class="phone-action" href="${p.link}" target="_blank" rel="noopener noreferrer">${p.linkLabel} <span aria-hidden="true">↗</span></a>` : ''}<button class="phone-action" data-expand-project="${id}">Open full project <span aria-hidden="true">↗</span></button>`;
  phoneBody.scrollTop = 0;
  phoneBody.focus({preventScroll:true});
}

function projectArt(id) {
  const art = document.querySelector(`[data-project="${id}"] .project-art`);
  if (art) return art.outerHTML;
  const p = projects[id];
  return `<div class="project-art" style="background:${p.color};color:${p.ink};display:flex;align-items:center;justify-content:center"><span style="font-size:105px;letter-spacing:-8px;font-weight:600" aria-hidden="true">${p.mark}</span><span class="art-foot-label">${p.category}</span></div>`;
}

function showProject(id, trigger) {
  const p = projects[id];
  if (!p) return;
  if (!dialog.open) dialogTrigger = trigger || document.activeElement;
  dialogContent.innerHTML = `<article class="dialog-inner"><p class="eyebrow">${p.category}</p><h2 id="dialog-title">${p.name}</h2><p class="dialog-summary">${p.summary}</p><div class="dialog-tags">${p.tags.map(t => `<span>${t}</span>`).join('')}</div>${projectArt(id)}<div class="dialog-details"><section><h3>The problem</h3><p>${p.problem}</p></section><section><h3>The approach</h3><p>${p.approach}</p></section></div><p class="dialog-role"><strong>My contribution</strong>${p.role}</p><div class="dialog-actions">${p.link ? `<a class="button button-dark" href="${p.link}" target="_blank" rel="noopener noreferrer">${p.linkLabel} <span aria-hidden="true">↗</span></a>` : ''}<button class="text-link" data-all-work>Explore all projects <span aria-hidden="true">↗</span></button></div></article>`;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  document.querySelector('.dialog-close').focus({preventScroll:true});
}

function showAllProjects(trigger) {
  if (!dialog.open) dialogTrigger = trigger || document.activeElement;
  dialogContent.innerHTML = `<div class="dialog-inner"><p class="eyebrow">THE PROJECT NOTEBOOK</p><h2 id="dialog-title">A few things<br>I've <span class="serif">built.</span></h2><p class="dialog-summary">Different ideas. One common thread: learning by making something useful.</p><div class="dialog-project-list">${Object.entries(projects).map(([id,p]) => `<button data-dialog-project="${id}" aria-label="Read about ${p.name}"><span class="list-project-mark" style="background:${p.color};color:${p.ink}" aria-hidden="true">${p.mark}</span><div><h3>${p.name}</h3><p>${p.subtitle}</p></div><span class="list-project-arrow" aria-hidden="true">↗</span></button>`).join('')}</div></div>`;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  document.querySelector('.dialog-close').focus({preventScroll:true});
}

document.addEventListener('click', e => {
  const appButton = e.target.closest('[data-app]');
  if (appButton) openApp(appButton.dataset.app, appButton);
  const note = e.target.closest('[data-phone-project]');
  if (note) showPhoneProject(note.dataset.phoneProject);
  if (e.target.closest('[data-note-back]')) openApp(activeApp || 'notes');
  const expand = e.target.closest('[data-expand-project]');
  if (expand) showProject(expand.dataset.expandProject, expand);
  const projectCard = e.target.closest('[data-project]');
  if (projectCard) showProject(projectCard.dataset.project, projectCard);
  const dialogProject = e.target.closest('[data-dialog-project]');
  if (dialogProject) showProject(dialogProject.dataset.dialogProject);
  if (e.target.closest('[data-all-work]')) showAllProjects();
  if (e.target.closest('[data-close-dialog]')) { e.preventDefault(); dialog.close(); }
  if (e.target.closest('#copy-profile')) copyProfile();
});

document.getElementById('phone-back').addEventListener('click', () => {
  if (phoneProject) openApp(activeApp || 'notes');
  else closeApp();
});
document.getElementById('phone-close').addEventListener('click', closeApp);
document.getElementById('home-indicator').addEventListener('click', closeApp);
document.getElementById('all-projects').addEventListener('click', e => showAllProjects(e.currentTarget));
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => { dialogTrigger?.focus({preventScroll:true}); });
dialog.addEventListener('click', e => {
  if (e.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  if (e.clientX < bounds.left || e.clientX > bounds.right || e.clientY < bounds.top || e.clientY > bounds.bottom) dialog.close();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !dialog.open && activeApp) closeApp();
});

document.querySelectorAll('[data-filter]').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-filter]').forEach(b => {
      b.classList.toggle('active', b === button);
      b.setAttribute('aria-pressed', String(b === button));
    });
    document.querySelectorAll('.work-card').forEach(card => {
      card.hidden = button.dataset.filter !== 'all' && card.dataset.category !== button.dataset.filter;
    });
  });
});

function updateClocks() {
  const now = new Date();
  document.getElementById('year').textContent = now.getFullYear();
  document.getElementById('lagos-clock').textContent = new Intl.DateTimeFormat('en-GB', {timeZone:'Africa/Lagos',hour:'2-digit',minute:'2-digit'}).format(now);
  document.querySelector('.phone-time').textContent = new Intl.DateTimeFormat('en-GB', {hour:'2-digit',minute:'2-digit'}).format(now);
  document.querySelector('.widget-weekday').textContent = new Intl.DateTimeFormat('en', {weekday:'long'}).format(now).toUpperCase();
  document.querySelector('.widget-day').textContent = now.getDate();
  document.querySelector('.widget-month').textContent = new Intl.DateTimeFormat('en', {month:'long'}).format(now);
}
updateClocks();
setInterval(updateClocks, 30000);

let toastTimeout;
function toast(message) {
  const el = document.getElementById('toast');
  el.textContent = message;
  el.hidden = false;
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {el.hidden = true;}, 3000);
}

async function copyProfile() {
  try {
    await navigator.clipboard.writeText('https://github.com/urex014');
    toast('GitHub profile link copied.');
  } catch {
    toast('Profile: github.com/urex014');
  }
}
