'use strict';

/* Amara: everything the site says, and the templates that turn it into HTML.
   The browser uses this file for case studies and the Ask menu; build.mjs uses the same file to write the
   finished pages. After editing it, run:  node build.mjs */

const SITE = 'https://amarachukwu.name.ng';
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const src = n => `/assets/crew/${n}.webp`;

const projects = [
  {
    id: 'outreachly', title: "Outreachly: B2B lead discovery and outreach platform",
    description: "Outreachly finds real businesses that need your service and keeps leads, contacts and follow-ups in one place. Built by Amarachukwu Onuoha.",
    alt: "A spreadsheet of leads", kind: "BusinessApplication",
    who: 'reachy-found', name: 'Outreachly', cat: 'web',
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
    id: 'gideon', title: "Gideon: desktop AI assistant built with Tauri and Rust",
    description: "Gideon is a desktop AI assistant that opens from a small notch. Built with Tauri, Rust, React and Python by Amarachukwu Onuoha.",
    alt: "A laptop with a chat open from a notch at the top of the screen", kind: "ProductivityApplication",
    who: 'reachy-told-you', name: 'Gideon', cat: 'ai',
    category: 'Desktop app / AI assistant',
    subtitle: 'A little help. Right where you work.',
    summary: 'A desktop AI assistant built around a small, expandable overlay, with conversation and connected tools close at hand.',
    tags: ['Tauri 2', 'Rust', 'React', 'TypeScript', 'Python', 'SQLite'],
    problem: 'Useful information and actions are spread across apps. I wanted an assistant that felt like part of the desktop and could stay out of the way until needed.',
    approach: 'I built a lightweight overlay using Tauri and React, backed by a Python AI service and SQLite. The interface expands from a small notch, with ongoing work on reminders, calendar integration, and financial tools. Browser automation remains a work in progress.',
    role: 'Desktop architecture, interface development, assistant orchestration, and integrations.'
  },
  {
    id: 'nationos', title: "NationOS: AI decision support for public institutions",
    description: "NationOS is a hackathon prototype that links evidence, options and decision history for Nigerian public institutions. AI work by Amarachukwu Onuoha.",
    alt: "A bar chart with a rising line", kind: "BusinessApplication",
    who: 'reachy-looking', name: 'NationOS', cat: 'ai',
    category: 'Hackathon prototype / Decision support',
    subtitle: 'A clearer picture. A better next step.',
    summary: 'A decision-support and future-planning prototype for Nigerian public institutions, connecting evidence, options, and decision history.',
    tags: ['Next.js', 'React', 'TypeScript', 'AI integration', 'Data visualization'],
    problem: 'Public decisions affect connected systems, but the data and reasoning behind them can be fragmented. Changes in leadership can also make earlier decisions difficult to understand or continue.',
    approach: 'Our hackathon prototype brings regional comparisons, evidence, and scenario exploration into a shared decision workspace. I worked on the AI side of the project, helping connect questions with context and supporting evidence. It is a prototype for decision support, with illustrative scenarios rather than forecasts to rely on.',
    role: 'AI integration and collaboration on the hackathon prototype.'
  },
  {
    id: 'plugpage', title: "PlugPage: websites for small businesses with WhatsApp",
    description: "PlugPage builds clear landing pages for small businesses that run on Instagram and WhatsApp, with enquiries sent straight to WhatsApp.",
    alt: "A small shop with a striped awning", kind: null,
    who: 'reachy-found', name: 'PlugPage', cat: 'web',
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
    id: 'opiniated', title: "Opiniated: survey rewards platform with bank payouts",
    description: "Opiniated rewards people for surveys, with points, referrals, signature checks and Paystack payouts. Built by Amarachukwu Onuoha.",
    alt: "A survey clipboard beside a stack of coins", kind: "LifestyleApplication",
    who: 'reachy-hello', name: 'Opiniated', cat: 'web',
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
    id: 'nvas', title: "NVAS: network vulnerability assessment system",
    description: "NVAS scans authorized networks with Nmap and explains open ports and services clearly. A cybersecurity project by Amarachukwu Onuoha.",
    alt: "A padlock connected to four network points", kind: "SecurityApplication",
    who: 'reachy-surprised', name: 'NVAS', cat: 'security',
    category: 'Cybersecurity / Learning project',
    subtitle: 'Make network exposure easier to understand.',
    summary: 'A Network Vulnerability Assessment System developed as a cybersecurity training project during my SIWES placement.',
    tags: ['Next.js', 'Nmap', 'Wireshark', 'Docker', 'Linux', 'Network security'],
    problem: 'Raw scan output can be hard to interpret. Understanding exposed ports, services, and possible weaknesses is a useful first step toward improving an authorized network.',
    approach: 'I worked with network scanning and a web interface to make assessment results easier to inspect. The project grew alongside practical training in Nmap, Wireshark, Linux, and Docker-based labs at Cloud Space Technologies. It was built for authorized testing and learning.',
    role: 'Assessment workflow, scanner interface, network security practice, and reporting.'
  }
];

/* What each project looks like, drawn flat like the crew. 300 x 260. */
const LIME = '#B7FF4A', DEEP = '#7DB82E', INK = '#000', COAL = '#2B2B2B', GREY = '#8A8A8A', FOG = '#D6D6D6';
const draw = {
  outreachly: `<rect x="18" y="22" width="264" height="222" rx="22" fill="${COAL}"/><path d="M18 74h264v148a22 22 0 0 1-22 22H40a22 22 0 0 1-22-22z" fill="#fff"/><rect x="38" y="40" width="110" height="16" rx="8" fill="${LIME}"/>${[0, 1, 2, 3].map(i => `<rect x="38" y="${92 + i * 37}" width="78" height="16" rx="8" fill="${INK}"/><rect x="128" y="${92 + i * 37}" width="50" height="16" rx="8" fill="${FOG}"/><rect x="190" y="${87 + i * 37}" width="74" height="26" rx="8" fill="${LIME}"/>`).join('')}`,
  gideon: `<rect x="26" y="20" width="248" height="184" rx="20" fill="#fff"/><rect x="38" y="32" width="224" height="160" rx="10" fill="${COAL}"/><path d="M84 32h132v34a18 18 0 0 1-18 18h-96a18 18 0 0 1-18-18z" fill="${INK}"/><circle cx="110" cy="57" r="10" fill="${LIME}"/><rect x="130" y="50" width="66" height="14" rx="7" fill="#fff"/><rect x="56" y="104" width="112" height="28" rx="14" fill="${GREY}"/><rect x="118" y="144" width="126" height="28" rx="14" fill="${LIME}"/><path d="M6 204h288v12a24 24 0 0 1-24 24H30a24 24 0 0 1-24-24z" fill="#fff"/><path d="M6 222h288a24 24 0 0 1-24 18H30a24 24 0 0 1-24-18z" fill="${GREY}"/>`,
  nationos: `<rect x="18" y="20" width="264" height="224" rx="24" fill="#fff"/><g>${[[52, 92, FOG], [102, 128, GREY], [152, 74, FOG], [202, 152, LIME]].map(([x, h, c]) => `<rect x="${x}" y="${216 - h}" width="38" height="${h}" rx="10" fill="${c}"/>`).join('')}</g><path d="M60 98 118 66l54 44 66-72" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><circle cx="238" cy="40" r="15" fill="${INK}"/><rect x="38" y="214" width="224" height="10" rx="5" fill="${INK}"/>`,
  plugpage: `<rect x="34" y="60" width="232" height="184" rx="18" fill="${COAL}"/><path d="M34 226h232a18 18 0 0 1-18 18H52a18 18 0 0 1-18-18z" fill="${GREY}"/>${[0, 1, 2, 3, 4].map(i => `<path d="M${20 + i * 52} 24h52v66a26 26 0 0 1-52 0z" fill="${i % 2 ? '#fff' : LIME}"/>`).join('')}<rect x="20" y="16" width="260" height="22" rx="11" fill="#fff"/><rect x="54" y="134" width="104" height="76" rx="12" fill="#fff"/><circle cx="106" cy="172" r="20" fill="${LIME}"/><path d="M180 130h62v114h-62z" fill="${INK}"/><circle cx="193" cy="190" r="5" fill="${LIME}"/>`,
  opiniated: `<rect x="34" y="24" width="184" height="222" rx="22" fill="${COAL}"/><rect x="48" y="44" width="156" height="188" rx="12" fill="#fff"/><rect x="88" y="10" width="76" height="36" rx="14" fill="${GREY}"/>${[0, 1, 2].map(i => `<rect x="62" y="${68 + i * 48}" width="30" height="30" rx="9" fill="${[LIME, LIME, FOG][i]}"/><rect x="104" y="${76 + i * 48}" width="82" height="14" rx="7" fill="${INK}"/>`).join('')}<g stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="m70 83 6 7 11-13M70 131l6 7 11-13"/></g><g>${[224, 190, 156].map(y => `<ellipse cx="228" cy="${y}" rx="54" ry="22" fill="${DEEP}"/><ellipse cx="228" cy="${y - 12}" rx="54" ry="22" fill="${LIME}"/>`).join('')}<ellipse cx="228" cy="144" rx="30" ry="11" fill="${DEEP}"/></g>`,
  nvas: `<g stroke="#fff" stroke-width="6"><path d="M150 140 40 60M150 140 262 56M150 140 34 214M150 140 268 210"/></g>${[[40, 58, COAL], [262, 54, LIME], [34, 214, LIME], [268, 210, COAL]].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="23" fill="${c}" stroke="#fff" stroke-width="6"/>`).join('')}<path d="M108 128V90a42 42 0 0 1 84 0v38" fill="none" stroke="${INK}" stroke-width="34"/><path d="M108 128V90a42 42 0 0 1 84 0v38" fill="none" stroke="#fff" stroke-width="20"/><rect x="82" y="116" width="136" height="118" rx="26" fill="${LIME}"/><path d="M82 198h136v10a26 26 0 0 1-26 26h-84a26 26 0 0 1-26-26z" fill="${DEEP}"/><circle cx="150" cy="164" r="16" fill="${INK}"/><rect x="142" y="166" width="16" height="38" rx="8" fill="${INK}"/>`
};
const picture = id => `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="260" viewBox="0 0 300 260">${draw[id]}</svg>`;
const pic = id => `/assets/projects/${id}.svg`;

/* The scenes, in order. cap is [thin white words, bold lime words]; pose is Reachy's drawing. */
const scenes = [
  { id: 'hero', cap: ['Amarachukwu Onuoha builds', 'software.'], pose: 'reachy-hello', say: 'Hi!' },
  { id: 'burst', cap: ["Let's take it", 'apart.'], pose: 'reachy-found', burst: ['gideon', 'plugpage', 'opiniated', 'nvas'] },
  { id: 'outreachly', cap: ['Reachy finds your', 'next client.'], pose: 'reachy-found', say: 'Found one!', text: 'Outreachly, my lead discovery product. Tell Reachy your service and he hands you one list of real businesses that need it.', uses: 'Next.js, TypeScript, MongoDB, Google Places' },
  { id: 'gideon', cap: ['Gideon waits', 'in a notch.'], pose: 'reachy-told-you', say: 'Psst…', text: "A desktop AI assistant that opens from a small notch when you need it, and stays out of the way when you don't.", uses: 'Tauri, Rust, React, Python, SQLite' },
  { id: 'plugpage', cap: ['Your shop gets its', 'own website.'], pose: 'reachy-hello', say: "We're open!", text: 'Plenty of small businesses run on Instagram and WhatsApp alone. PlugPage gives them a clear page that sends enquiries straight to WhatsApp.', uses: 'Web design, landing pages, WhatsApp' },
  { id: 'opiniated', cap: ['Your opinion', 'pays.'], pose: 'reachy-looking', say: 'Hmm…', text: 'People answer surveys and earn points they can cash out. Behind that sit signature checks, referrals and bank payouts.', uses: 'Next.js, MongoDB, CPX Research, Paystack' },
  { id: 'nvas', cap: ['See what your network', 'is showing.'], pose: 'reachy-surprised', say: "That's open?!", text: 'NVAS scans a network you have permission to test, then explains the open ports and services in words you can act on.', uses: 'Next.js, Nmap, Wireshark, Docker, Linux' }
];
/* The whole crew, for the footer. The number is each one's height next to Reachy. */
const everyone = [['freelancer', .68], ['message', .56], ['reachy-found', 1], ['client-needs', .74], ['client-doesnt', .64]];
/* What people tap on the end card, and how it reads in the WhatsApp message. */
const asks = [['A website', 'a website'], ['An app', 'an app'], ['An AI tool', 'an AI tool'], ['Something else', 'something else']];

/* The phone, top plate first. */
const layers = [
  { name: 'Glass', who: 'reachy-hello', title: 'Glass: what people touch', uses: 'It has to work on a real phone, on a slow connection, with one thumb.' },
  { name: 'Interface', who: 'reachy-found', title: 'Interface: what they see', uses: 'React, Next.js, TypeScript, Tailwind CSS and React Native.' },
  { name: 'Logic', who: 'reachy-told-you', title: 'Logic: what it does', uses: 'Node.js, Express, Python and the APIs that connect everything.' },
  { name: 'Data', who: 'reachy-looking', title: 'Data: what it remembers', uses: 'MongoDB, Prisma and SQLite. Reachy knows where everything is.' },
  { name: 'Shell', who: 'reachy-surprised', title: 'Shell: what holds it all', uses: 'Docker, Linux, Tauri and Rust, with security checked at the door.' }
];

/* Short answers, shown on the page and used by the Ask menu. */
const faqs = [
  { q: 'Who is Amarachukwu Onuoha?', a: 'Amarachukwu Onuoha, or Amara, is a full-stack software engineer in Nigeria and a Software Engineering student at Augustine University, building web products, AI tools and secure systems.', re: /\b(who|about|amara)\b/i },
  { q: 'What has Amara built?', a: 'Six projects: Outreachly, a lead discovery platform; Gideon, a desktop AI assistant; PlugPage, websites for small businesses; Opiniated, a survey rewards platform; NationOS, a decision-support prototype; and NVAS, a network vulnerability assessment system.', re: /\b(built|projects?|portfolio|made)\b/i },
  { q: 'Which technologies does Amara use?', a: 'Mostly Next.js, React and TypeScript on the front, Node.js, MongoDB and Python behind, and Tauri, Rust and SQLite for desktop work.', re: /\b(stack|tech|technolog\w*|tools|languages?)\b/i },
  { q: 'Can Amara build a website for my business?', a: 'Yes. PlugPage is a website service for small businesses: clear landing pages, with enquiries sent straight to WhatsApp.', re: /\b(website|business|landing|shop)\b/i },
  { q: 'How do I get in touch?', a: 'Use the WhatsApp button or the email address in the contact section of this site, or find Amara on GitHub as urex014.', re: /\btouch\b/i }
];

/* ================= Templates ================= */
/* A caption: every word is its own piece so it can pop in; the whole line is read out once. */
const caption = (cap, tag = 'h2', id = '') => `<${tag} class="cap"${id ? ` id="${id}"` : ''} aria-label="${esc(cap.join(' '))}">${cap.map((l, i) => `<span class="${i ? 'hot' : ''}" aria-hidden="true">${l.split(' ').map(w => `<b>${esc(w)}</b>`).join(' ')}</span>`).join(' ')}</${tag}>`;

const bits = Array.from({ length: 26 }, (_, i) => `<i style="left:${(i * 37 + 5) % 100}%;top:${28 + (i * 53 + 9) % 42}%;background:${['#B7FF4A', '#fff', '#555'][i % 3]};rotate:${(i * 47) % 180}deg"></i>`).join('');
const extras = { gideon: '<i class="beam"></i>', opiniated: `<div class="bits">${bits}</div>` };
const reachy = s => `<div class="who"><i class="shade"></i><img src="${src(s.pose)}" alt="" draggable="false">${s.say ? `<span class="say">${esc(s.say)}</span>` : ''}</div>`;
const nameOf = id => projects.find(p => p.id === id).name, altOf = id => projects.find(p => p.id === id).alt;

const stageHTML = () => scenes.map((s, i) => `
  <section class="scene" data-scene="${s.id}">
    <div class="backdrop" aria-hidden="true">${extras[s.id] || ''}</div>
    ${caption(s.cap, i ? 'h2' : 'h1')}
    <div class="act${s.burst ? ' act-burst' : ''}">
      ${s.burst ? s.burst.map(id => `<figure class="bit"><img src="${pic(id)}" alt="" draggable="false"><figcaption>${esc(nameOf(id))}</figcaption></figure>`).join('') : ''}
      ${s.text ? `<img class="thing" src="${pic(s.id)}" alt="${esc(altOf(s.id))}" width="300" height="260" draggable="false">` : ''}${reachy(s)}
    </div>
    ${i === 0 ? '<p class="line">Full-stack software engineer in Nigeria. Web products, AI tools and secure systems.</p><p class="go"><a class="pill lime" href="#work">See the projects</a><span class="hint">or keep scrolling</span></p>' : ''}
    ${s.text ? `<div class="note"><p>${esc(s.text)}</p><p class="made">${esc(s.uses)}</p><a class="pill" href="/projects/${s.id}/" data-project="${s.id}">Open ${esc(nameOf(s.id))}</a></div>` : ''}
  </section>`).join('') + '<svg class="ring" id="ring" aria-hidden="true"><circle r="0"/></svg>';
const panelsHTML = () => layers.map(l => `<li class="panel"><h3><mark>${esc(l.title.split(':')[0])}</mark>${esc(l.title.split(':')[1])}</h3><p>${esc(l.uses)}</p></li>`).join('');
const tagsHTML = () => layers.map(l => `<span>${l.name}</span>`).join('');
const rowsHTML = () => projects.map(p => `<li><a class="row" href="/projects/${p.id}/" data-project="${p.id}"><span class="row-name"><img src="${pic(p.id)}" alt="">${esc(p.name)}</span><span class="row-meta">${esc(p.category.split(' / ').join(', '))}</span><span class="tag">${esc(p.subtitle)}</span></a></li>`).join('');
const crewHTML = () => `<div class="everyone" role="img" aria-label="The whole Outreachly crew: the freelancer, the message, Reachy, the client who needs you and the client who doesn't">${everyone.map(([img, h]) => `<span style="--s:${h}"><i class="shade"></i><img src="${src('edge-' + img)}" alt="" draggable="false"></span>`).join('')}</div>`;

const faqHTML = () => faqs.map(f => `<div class="qa"><h3>${esc(f.q)}</h3><p>${esc(f.a)}</p></div>`).join('');

/* One case study, used by the pop-over on the home page and by the project's own page. */
const caseHTML = (p, h = 'h2') => {
  const next = projects[(projects.indexOf(p) + 1) % projects.length], sub = h === 'h1' ? 'h2' : 'h3';
  return `
    <header class="case-top"><${h} id="case-title">${esc(p.name)}</${h}><p>${esc(p.subtitle)}</p><div class="case-art"><img src="${pic(p.id)}" alt="${esc(p.alt)}" width="300" height="260"><img src="${src(p.who)}" alt="Reachy, the green dinosaur"></div></header>
    <div class="case-body">
      <p class="case-summary">${esc(p.summary)}</p>
      <div class="case-cols"><div><${sub}>The problem</${sub}><p>${esc(p.problem)}</p></div><div><${sub}>What I did</${sub}><p>${esc(p.approach)}</p></div><div><${sub}>My part</${sub}><p>${esc(p.role)}</p></div></div>
      <p class="case-tech"><b>Built with</b> ${esc(p.tags.join(', '))}</p>
      <p class="case-actions">${p.link ? `<a class="pill lime" href="${p.link}" target="_blank" rel="noopener">${esc(p.linkLabel)}</a>` : '<span>There is no public link for this one yet.</span>'}<a class="next" href="/projects/${next.id}/" data-project="${next.id}">Next: ${esc(next.name)}</a></p>
    </div>`;
};

if (typeof module !== 'undefined') module.exports = { SITE, esc, projects, picture, pic, faqs, caption, stageHTML, panelsHTML, tagsHTML, rowsHTML, crewHTML, faqHTML, caseHTML };
