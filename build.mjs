/* Writes the finished pages from content.js, so every word is in the HTML before any script runs.
   Usage: node build.mjs   (no packages needed; commit what it changes) */
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
const c = createRequire(import.meta.url)('./content.js');
const { SITE, esc, projects } = c;
const today = new Date().toISOString().slice(0, 10);
const NAME = 'Amarachukwu Onuoha', PROFILE = 'https://github.com/urex014', me = `${SITE}/#person`;

const json = data => `<script type="application/ld+json">\n${JSON.stringify(data, null, 1).replace(/</g, '\\u003c')}\n</script>`;
const person = {
  '@type': 'Person', '@id': me, name: NAME, alternateName: 'Amara', url: `${SITE}/`, jobTitle: 'Full-stack software engineer',
  description: c.faqs[0].a, sameAs: [PROFILE],
  affiliation: { '@type': 'CollegeOrUniversity', name: 'Augustine University' },
  address: { '@type': 'PostalAddress', addressCountry: 'NG' },
  knowsAbout: ['Full-stack web development', 'Next.js', 'React', 'TypeScript', 'Node.js', 'Python', 'Tauri', 'Rust', 'AI integration', 'Cybersecurity']
};
const site = { '@type': 'WebSite', '@id': `${SITE}/#website`, url: `${SITE}/`, name: NAME, alternateName: 'Amara', inLanguage: 'en', publisher: { '@id': me } };

const head = ({ title, description, path, image, imageAlt, type, graph }) => `
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="author" content="${NAME}">
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
  <link rel="canonical" href="${SITE}${path}">
  <meta property="og:site_name" content="${NAME}">
  <meta property="og:type" content="${type}">
  <meta property="og:url" content="${SITE}${path}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:image" content="${SITE}${image}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${esc(imageAlt)}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" type="image/svg+xml" href="/assets/favicon.svg">
  <link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
  ${json({ '@context': 'https://schema.org', '@graph': graph })}
  `;

/* ---------- Home ---------- */
const homeDescription = 'Full-stack software engineer in Nigeria building web products, AI tools and secure systems with Next.js, TypeScript, Python and Rust. See six projects.';
const parts = {
  head: head({
    title: `${NAME} | Full-Stack Software Engineer in Nigeria`, description: homeDescription, path: '/', type: 'profile',
    image: '/assets/social-card.png', imageAlt: 'Reachy the green dinosaur waving under the words Amarachukwu Onuoha builds software.',
    graph: [site, { '@type': 'ProfilePage', '@id': `${SITE}/#page`, url: `${SITE}/`, name: `${NAME}, full-stack software engineer`, description: homeDescription, isPartOf: { '@id': `${SITE}/#website` }, dateModified: today, mainEntity: { '@id': me } }, person,
      { '@type': 'ItemList', name: `Projects by ${NAME}`, itemListElement: projects.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: `${SITE}/projects/${p.id}/` })) }]
  }),
  stage: c.stageHTML(), tags: c.tagsHTML(), panels: c.panelsHTML(), rows: c.rowsHTML(), crew: c.crewHTML(), faq: c.faqHTML(),
  'work-title': c.caption(['Six things', 'I built.'], 'h2', 'work-title'),
  'about-title': c.caption(['I like knowing how', 'things work.'], 'h2', 'about-title'),
  'faq-title': c.caption(['The short', 'answers.'], 'h2', 'faq-title')
};
let home = readFileSync('index.html', 'utf8');
for (const [k, v] of Object.entries(parts)) {
  const re = new RegExp(`(<!-- build:${k} -->)[\\s\\S]*?(<!-- /build:${k} -->)`);
  if (!re.test(home)) throw new Error(`index.html has no place for "${k}"`);
  home = home.replace(re, (_, a, b) => a + v + b);
}
writeFileSync('index.html', home);

/* ---------- Project pages ---------- */
const shell = (headHTML, body) => `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#000000">${headHTML}<link rel="preload" href="/assets/fonts/poppins-300.woff" as="font" type="font/woff" crossorigin>
  <link rel="stylesheet" href="/styles.css">
</head>
<body class="case-page">
  <a class="skip-link" href="#main">Skip to the page</a>
  <header class="topbar">
    <a href="/" class="brand"><img src="/assets/logo-light.svg" alt="Amara, home"></a>
    <nav aria-label="Main"><a href="/#work">Projects</a><a href="/#about" class="wide">About</a><a href="/#contact">Contact</a></nav>
  </header>
  ${body}
  <footer class="footer"><span>${NAME}, full-stack software engineer in Nigeria</span><a href="/#contact">Contact</a><a href="${PROFILE}" target="_blank" rel="me noopener">GitHub</a></footer>
</body>
</html>
`;
mkdirSync('assets/projects', { recursive: true });
for (const p of projects) {
  const path = `/projects/${p.id}/`, url = SITE + path, card = `/assets/projects/${p.id}.png`;
  writeFileSync(`assets/projects/${p.id}.svg`, c.picture(p.id) + '\n');
  const work = { '@type': p.kind ? 'SoftwareApplication' : 'CreativeWork', '@id': `${url}#project`, name: p.name, headline: p.subtitle, description: p.summary, url: p.link || url, mainEntityOfPage: url, image: SITE + card, keywords: p.tags.join(', '), creator: { '@id': me } };
  if (p.kind) work.applicationCategory = p.kind;
  const crumbs = `<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> / ${esc(p.name)}</nav>`;
  const html = shell(head({
    title: p.title, description: p.description, path, type: 'article', image: card, imageAlt: `${p.name}: ${p.alt}, with Reachy the green dinosaur`,
    graph: [{ '@type': 'WebPage', '@id': url, url, name: p.title, description: p.description, isPartOf: { '@id': `${SITE}/#website` }, dateModified: today, mainEntity: { '@id': `${url}#project` }, breadcrumb: { '@id': `${url}#crumbs` } }, work, person, site,
      { '@type': 'BreadcrumbList', '@id': `${url}#crumbs`, itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` }, { '@type': 'ListItem', position: 2, name: p.name, item: url }] }]
  }), `<main id="main"><article>${c.caseHTML(p, 'h1').replace('<h1 id', `${crumbs}<h1 id`).replace(/ data-project="[^"]*"/g, '')}</article>
  <section class="more" aria-labelledby="more-title"><h2 id="more-title">More from <strong>Amara.</strong></h2>
    <ul>${projects.filter(q => q !== p).map(q => `<li><a href="/projects/${q.id}/"><b>${esc(q.name)}</b><span>${esc(q.subtitle)}</span></a></li>`).join('')}</ul>
    <p>${esc(c.faqs[0].a)} <a href="/#contact">Get in touch</a>.</p></section></main>`);
  mkdirSync(`projects/${p.id}`, { recursive: true });
  writeFileSync(`projects/${p.id}/index.html`, html);
}

/* ---------- Not found, sitemap, robots, llms.txt ---------- */
writeFileSync('404.html', shell(`
  <title>Page not found | ${NAME}</title>
  <meta name="robots" content="noindex">
  <link rel="icon" type="image/svg+xml" href="/assets/favicon.svg">
  `, '<main id="main" class="lost"><img src="/assets/crew/reachy-surprised.webp" alt="Reachy looking surprised"><h1>Reachy can\'t find <strong>this page.</strong></h1><a class="pill lime" href="/">Go to the home page</a></main>'));
writeFileSync('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${['/', ...projects.map(p => `/projects/${p.id}/`)].map(u => `  <url><loc>${SITE}${u}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`);
writeFileSync('robots.txt', `# Everyone is welcome, search engines and AI assistants included.
User-agent: *
Allow: /

Sitemap: ${SITE}/sitemap.xml
`);
writeFileSync('llms.txt', `# ${NAME}

> ${c.faqs[0].a}

## Projects

${projects.map(p => `- [${p.name}](${SITE}/projects/${p.id}/): ${p.summary}`).join('\n')}

## Short answers

${c.faqs.slice(2).map(f => `- ${f.q} ${f.a}`).join('\n')}

## Links

- [Home and contact](${SITE}/)
- [GitHub](${PROFILE})
`);
console.log(`Built the home page, ${projects.length} project pages, 404, sitemap, robots and llms.txt`);
