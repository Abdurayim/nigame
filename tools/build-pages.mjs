// Builds the language pages and search files from index.html.
// Run after editing index.html, locale.js or games.js:  node tools/build-pages.mjs
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const write = (f, s) => { fs.mkdirSync(path.dirname(path.join(root, f)), { recursive: true }); fs.writeFileSync(path.join(root, f), s); };

const SITE = 'https://' + read('CNAME').trim() + '/';
const LANGS = ['uz', 'ru', 'en'];
const pathFor = l => (l === 'uz' ? '' : l + '/');
const today = new Date().toISOString().slice(0, 10);

// UI strings: rows of [uz, en, ru]
const localeSrc = read('locale.js');
const ui = vm.runInNewContext(localeSrc.slice(0, localeSrc.indexOf('const picker')) + '\nui');

// Game type names
const sandbox = {};
vm.runInNewContext(read('games.js') + '\nthis.formats=formats', sandbox);
const block = localeSrc.split('formats.splice(0,formats.length,...lines(`')[1].split('`')[0];
const pairs = block.trim().split('\n').map(r => r.split('|'));
const typeNames = { uz: sandbox.formats, en: pairs.map(p => p[0]), ru: pairs.map(p => p[1]) };

const meta = {
  uz: {
    title: 'niGame — o‘yin yaratish: boshlang‘ich sinf uchun interaktiv o‘yinlar',
    description: 'Boshlang‘ich sinf o‘qituvchilari uchun bepul o‘yin yaratish platformasi: viktorina, juftini top, rost yoki yolg‘on va boshqalar. Ro‘yxatdan o‘tmasdan, havola va QR kod bilan ulashing.',
    locale: 'uz_UZ', level: 'Boshlang‘ich sinf (1–4-sinf)'
  },
  ru: {
    title: 'niGame (НиГейм) — конструктор интерактивных игр для начальной школы',
    description: 'Бесплатный конструктор дидактических игр для учителей начальных классов: викторины, найди пару, правда или ложь и другие. Без регистрации, делитесь по ссылке и QR-коду.',
    locale: 'ru_RU', level: 'Начальная школа (1–4 классы)'
  },
  en: {
    title: 'niGame — create interactive games for primary school',
    description: 'Free game maker for primary school teachers: quizzes, match pairs, true or false, memory cards and more. No sign-up. Share with students by link or QR code.',
    locale: 'en_US', level: 'Primary school (grades 1–4)'
  }
};

const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function head(l) {
  const m = meta[l], url = SITE + pathFor(l);
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'niGame',
    alternateName: ['nigame', 'nigame.uz', 'НиГейм', 'Нигейм', 'NiGame'],
    url,
    description: m.description,
    inLanguage: l,
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'Any',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'UZS' },
    educationalLevel: m.level,
    audience: { '@type': 'EducationalAudience', educationalRole: 'teacher' },
    author: { '@type': 'Person', name: 'Olimova Nigora Safar qizi' },
    image: SITE + 'og-' + l + '.png'
  };
  return [
    `<title>${m.title}</title>`,
    `<meta name="description" content="${esc(m.description)}">`,
    `<link rel="canonical" href="${url}">`,
    ...LANGS.map(x => `<link rel="alternate" hreflang="${x}" href="${SITE + pathFor(x)}">`),
    `<link rel="alternate" hreflang="x-default" href="${SITE}">`,
    `<meta name="theme-color" content="#7242e8">`,
    `<link rel="icon" href="favicon.svg" type="image/svg+xml">`,
    `<link rel="apple-touch-icon" href="apple-touch-icon.png">`,
    `<link rel="preload" href="Nunito.woff2" as="font" type="font/woff2" crossorigin>`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="niGame">`,
    `<meta property="og:title" content="${esc(m.title)}">`,
    `<meta property="og:description" content="${esc(m.description)}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:image" content="${SITE}og-${l}.png">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta property="og:locale" content="${m.locale}">`,
    ...LANGS.filter(x => x !== l).map(x => `<meta property="og:locale:alternate" content="${meta[x].locale}">`),
    `<meta name="twitter:card" content="summary_large_image">`,
    `<script type="application/ld+json">${JSON.stringify(ld)}</script>`
  ].join('\n');
}

const types = l => '<ul>' + typeNames[l].map(t => `<li>${t}</li>`).join('') + '</ul>';
const fill = (html, tag, content) => html.replace(new RegExp(`<!--${tag}-->[\\s\\S]*?<!--/${tag}-->`), `<!--${tag}-->\n${content}\n<!--/${tag}-->`);

function translate(html, l) {
  const col = l === 'en' ? 1 : 2;
  const rows = ui.map(r => [r[0], r[col]]).sort((a, b) => b[0].length - a[0].length);
  const pattern = new RegExp(rows.map(r => r[0].replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'), 'gu');
  const map = new Map(rows);
  const [before, body] = html.split(/(?=<body>)/);
  // Leave scripts untouched
  const out = body.split(/(<script[\s\S]*?<\/script>)/).map((part, i) => i % 2 ? part : part.replace(pattern, k => map.get(k))).join('');
  return before + out;
}

const source = read('index.html');
for (const l of LANGS) {
  let html = fill(fill(source, 'seo', head(l)), 'types', types(l));
  if (l !== 'uz') {
    html = html
      .replace('<html lang="uz" data-page-lang="uz">', `<html lang="${l}" data-page-lang="${l}">`)
      .replace('<meta charset="utf-8">', '<meta charset="utf-8">\n<base href="../">')
      .replace(/<p data-only="uz"[^>]*>[\s\S]*?<\/p>\n/g, '');
    html = translate(html, l);
    write(l + '/index.html', html);
  } else {
    write('index.html', html);
  }
}

const alt = LANGS.map(x => `    <xhtml:link rel="alternate" hreflang="${x}" href="${SITE + pathFor(x)}"/>`)
  .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}"/>`).join('\n');
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${LANGS.map(l => `  <url>
    <loc>${SITE + pathFor(l)}</loc>
    <lastmod>${today}</lastmod>
${alt}
  </url>`).join('\n')}
</urlset>
`);
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}sitemap.xml\n`);
console.log('Built index.html, ru/index.html, en/index.html, sitemap.xml, robots.txt');
