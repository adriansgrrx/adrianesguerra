// Build-time pre-renderer: turns the client SPA into static HTML so crawlers
// and link-preview bots (Google, LinkedIn, Facebook, Bing, AI crawlers) see
// real content immediately on "/". Also emits a JSON-LD ItemList of featured
// projects and generates sitemap.xml.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');
const SITE_URL = 'https://www.adrianesguerra.site';

const { render, profileData, projectsData } = await import(
  pathToFileURL(path.join(ssrDir, 'entry-server.js')).href
);

const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');

const escapeAttr = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const setMeta = (html, attr, key, value) => {
  const re = new RegExp(`(<meta\\s+${attr}="${key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"\\s+content=")[^"]*(")`);
  return html.replace(re, `$1${escapeAttr(value)}$2`);
};

const injectApp = (html, appHtml) => html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

// 1. Home page (syncs title, description, and project structured data)
let homeHtml = template;
if (profileData.seo?.title) {
  homeHtml = homeHtml.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeAttr(profileData.seo.title)}</title>`);
  homeHtml = setMeta(homeHtml, 'property', 'og:title', profileData.seo.title);
  homeHtml = setMeta(homeHtml, 'name', 'twitter:title', profileData.seo.title);
}
if (profileData.seo?.description) {
  homeHtml = setMeta(homeHtml, 'name', 'description', profileData.seo.description);
  homeHtml = setMeta(homeHtml, 'property', 'og:description', profileData.seo.description);
  homeHtml = setMeta(homeHtml, 'name', 'twitter:description', profileData.seo.description);
}

// Deduplicate projects by slug/id and emit structured data as an ItemList
const seen = new Set();
const uniqueProjects = projectsData.filter((p) => {
  const key = p.slug || p.id;
  if (seen.has(key)) return false;
  seen.add(key);
  return true;
});

const projectsLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  '@id': `${SITE_URL}/#projects`,
  name: `Featured Projects by ${profileData.fullName}`,
  itemListElement: uniqueProjects.map((project, index) => {
    const demoUrl = project.demoUrl && project.demoUrl.startsWith('http') ? project.demoUrl : undefined;
    const codeUrl = project.githubUrl && project.githubUrl.startsWith('http') ? project.githubUrl : undefined;
    const imageUrl = project.image ? `${SITE_URL}${project.image}` : undefined;

    return {
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'CreativeWork',
        name: project.title,
        alternativeHeadline: project.subtitle || undefined,
        description: project.description,
        url: demoUrl || codeUrl || `${SITE_URL}/#projects`,
        image: imageUrl,
        genre: project.type,
        keywords: (project.technologies || []).join(', '),
        award: project.awardBadge || undefined,
        sameAs: [demoUrl, codeUrl].filter(Boolean),
        author: { '@id': `${SITE_URL}/#person` },
        creator: { '@id': `${SITE_URL}/#person` },
      },
    };
  }),
};

const ldScript = `<script type="application/ld+json">${JSON.stringify(projectsLd).replace(/</g, '\\u003c')}</script>`;
homeHtml = homeHtml.replace('</head>', `    ${ldScript}\n  </head>`);

fs.writeFileSync(path.join(distDir, 'index.html'), injectApp(homeHtml, render()));

// 2. Sitemap (single-page canonical URL)
const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${SITE_URL}/</loc>
    <lastmod>${today}</lastmod>
    <priority>1.0</priority>
  </url>
</urlset>
`;
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemap);

// Clean up any stale pre-rendered /projects/ directory from earlier builds
fs.rmSync(path.join(distDir, 'projects'), { recursive: true, force: true });
fs.rmSync(ssrDir, { recursive: true, force: true });

console.log(`Pre-rendered ${SITE_URL}/ with ${uniqueProjects.length} projects in structured data.`);
