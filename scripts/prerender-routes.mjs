/**
 * Build 後產生每個「路由 × 語言」的實體 HTML 檔，以及對應的 sitemap.xml。
 *
 * 為什麼需要這個：
 * 1. GitHub Pages 是純靜態伺服器，沒有 SPA fallback。dist 裡若只有 index.html，
 *    /news 找不到對應檔案就會回 HTTP 404——即使 404.html 用 JS 把畫面導正、
 *    真人看起來正常，Google 收到的仍是 404，等於宣告此頁不存在而不會收錄。
 * 2. 靜態伺服器解析檔案時完全忽略查詢字串，所以 /about?lang=en 不可能回傳
 *    和 /about 不同的 HTML。語言必須放進路徑，英日文才有自己可被收錄的網址。
 *
 * 產生結果：
 *   dist/index.html      dist/about.html      ← 中文（預設語言，無前綴）
 *   dist/en.html         dist/en/about.html   ← 英文
 *   dist/ja.html         dist/ja/about.html   ← 日文
 *   dist/jp.html         dist/jp/about.html   ← 轉址到 /ja（jp 常被誤當成日文前綴）
 *   dist/mentors/3.html  dist/en/mentors/3.html ← 每位導師一頁，分享卡片顯示該導師
 *   dist/sitemap.xml     ← 依同一份資料產生，不需手動維護
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const distDir = join(root, 'dist');

const seo = JSON.parse(readFileSync(join(root, 'src/seo/pages.json'), 'utf8'));
const { siteUrl, ogImage, siteName, htmlLang, pages } = seo;

const DEFAULT_LANG = 'zh';
const LANGS = ['zh', 'en', 'ja'];
const TODAY = new Date().toISOString().slice(0, 10);

const escapeAttr = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** 某語言下某路由的網址路徑：buildPath('en', '/about') → '/en/about' */
function buildPath(lang, route) {
  const clean = route === '/' ? '' : route;
  if (lang === DEFAULT_LANG) return clean === '' ? '/' : clean;
  return `/${lang}${clean}`;
}

/** 換掉 <title>，找不到就報錯——寧可 build 失敗也不要靜默產出錯誤的 meta */
function replaceTitle(html, value) {
  if (!/<title>[\s\S]*?<\/title>/.test(html)) {
    throw new Error('找不到 <title>，index.html 結構可能已變動');
  }
  return html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeAttr(value)}</title>`);
}

function replaceHtmlLang(html, value) {
  return html.replace(/<html\s+lang=["'][^"']*["']/i, `<html lang="${escapeAttr(value)}"`);
}

/** 換掉指定 meta 的 content，沒有就補上一個 */
function replaceMeta(html, attr, key, value) {
  const re = new RegExp(`(<meta\\s+${attr}=["']${key}["'][^>]*content=["'])([\\s\\S]*?)(["'])`, 'i');
  if (re.test(html)) return html.replace(re, `$1${escapeAttr(value)}$3`);
  return html.replace('</head>', `    <meta ${attr}="${key}" content="${escapeAttr(value)}">\n  </head>`);
}

function replaceCanonical(html, href) {
  const re = /(<link\s+rel=["']canonical["'][^>]*href=["'])([\s\S]*?)(["'])/i;
  if (re.test(html)) return html.replace(re, `$1${escapeAttr(href)}$3`);
  return html.replace('</head>', `    <link rel="canonical" href="${escapeAttr(href)}" />\n  </head>`);
}

/** 三語互指。每個版本都是自我 canonical，hreflang 才會被 Google 採用。 */
function replaceHreflang(html, route) {
  const alternates = [
    ['zh-Hant', `${siteUrl}${buildPath('zh', route)}`],
    ['en', `${siteUrl}${buildPath('en', route)}`],
    ['ja', `${siteUrl}${buildPath('ja', route)}`],
    ['x-default', `${siteUrl}${buildPath('zh', route)}`],
  ];
  let out = html;
  for (const [hreflang, href] of alternates) {
    const re = new RegExp(
      `(<link\\s+rel=["']alternate["']\\s+hreflang=["']${hreflang}["'][^>]*href=["'])([\\s\\S]*?)(["'])`,
      'i'
    );
    if (re.test(out)) out = out.replace(re, `$1${escapeAttr(href)}$3`);
  }
  return out;
}

function writeFile(relPath, content) {
  const full = join(distDir, relPath);
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, content, 'utf8');
}

const template = readFileSync(join(distDir, 'index.html'), 'utf8');
let count = 0;

// ── 導師頁 /mentors/<索引> ─────────────────────────────────────────────────────
// 靜態主機忽略查詢字串，/mentors?mentor=3 拿到的是 /mentors 的 HTML，og:url 也是 /mentors，
// FB 等平台就會把分享卡片連回清單頁。所以每位導師要有自己的路徑與靜態頁。
// 標題與描述的規則必須和 src/components/Seo.tsx 的 mentorFor() 一致。
const locales = Object.fromEntries(
  LANGS.map((lang) => [lang, JSON.parse(readFileSync(join(root, `src/locales/${lang}.json`), 'utf8'))])
);
const mentorCount = locales[DEFAULT_LANG].mentors.list.length;
const mentorRoutes = Array.from({ length: mentorCount }, (_, i) => `/mentors/${i}`);

function mentorMeta(lang, idx) {
  const mentors = locales[lang].mentors;
  const mentor = mentors.list[idx];
  return {
    title: `${mentor.name}｜${mentors.title}｜${siteName[lang]}`,
    description: String(mentor.shortDesc ?? '').replace(/<[^>]*>/g, '').trim(),
  };
}

/** 導師照片的分享圖：public/og/<照片檔名>.jpg（FB、LINE 對 webp 支援不穩，另存 jpg） */
function mentorImage(idx) {
  const photo = locales[DEFAULT_LANG].mentors.list[idx].photo;
  if (!photo) return null;
  const stem = photo.replace(/^.*\//, '').replace(/\.[^.]+$/, '');
  if (!existsSync(join(root, 'public/og', `${stem}.jpg`))) return null;
  const m = locales[DEFAULT_LANG].mentors.list[idx];
  return { url: `${siteUrl}/og/${stem}.jpg`, width: m.photoWidth, height: m.photoHeight };
}

const routeEntries = [
  ...Object.entries(pages).map(([route, byLang]) => [route, (lang) => byLang[lang], null]),
  ...mentorRoutes.map((route, idx) => [route, (lang) => mentorMeta(lang, idx), mentorImage(idx)]),
];

for (const lang of LANGS) {
  for (const [route, metaFor, image] of routeEntries) {
    const meta = metaFor(lang);
    const isHome = route === '/';
    const url = `${siteUrl}${buildPath(lang, route)}`;
    const title = meta.title; // pages.json 存的就是完整標題，不再自動附加站名

    let html = template;
    html = replaceHtmlLang(html, htmlLang[lang]);
    html = replaceTitle(html, title);
    html = replaceMeta(html, 'name', 'title', title);
    html = replaceMeta(html, 'name', 'description', meta.description);
    html = replaceMeta(html, 'property', 'og:locale', htmlLang[lang].replace('-', '_'));
    html = replaceMeta(html, 'property', 'og:site_name', siteName[lang]);
    html = replaceMeta(html, 'property', 'og:url', url);
    html = replaceMeta(html, 'property', 'og:title', title);
    html = replaceMeta(html, 'property', 'og:description', meta.description);
    html = replaceMeta(html, 'property', 'og:image', image ? image.url : ogImage);
    if (image?.width && image?.height) {
      html = replaceMeta(html, 'property', 'og:image:width', String(image.width));
      html = replaceMeta(html, 'property', 'og:image:height', String(image.height));
      html = replaceMeta(html, 'property', 'twitter:image', image.url);
    }
    html = replaceMeta(html, 'property', 'twitter:url', url);
    html = replaceMeta(html, 'property', 'twitter:title', title);
    html = replaceMeta(html, 'property', 'twitter:description', meta.description);
    html = replaceCanonical(html, url);
    html = replaceHreflang(html, route);

    if (lang === DEFAULT_LANG) {
      writeFile(isHome ? 'index.html' : `${route.slice(1)}.html`, html);
      count++;
    } else if (isHome) {
      // /en 與 /en/ 都要能命中，兩種形式各寫一份（canonical 都指向 /en）
      writeFile(`${lang}.html`, html);
      writeFile(`${lang}/index.html`, html);
      count += 2;
    } else {
      writeFile(`${lang}${route}.html`, html);
      count++;
    }
  }
}

// ── /jp 轉址頁 ────────────────────────────────────────────────────────────────
// 日文的語言代碼是 ja，但 /jp 很常被猜成日文版網址，Google 也曾回報 /jp/ 為 404。
// 靜態主機沒辦法回 301，改用立即的 meta refresh（Google 視同永久轉址）+ canonical。
// 這些頁面不列入 sitemap。
// 轉址本身用站內路徑（本地 serve:dist 測試時不會跳到正式站），canonical 仍用完整網址。
function redirectHtml(path) {
  const href = escapeAttr(path);
  return (
    `<!doctype html>\n<html lang="ja">\n  <head>\n` +
    `    <meta charset="UTF-8" />\n` +
    `    <title>Redirecting…</title>\n` +
    `    <link rel="canonical" href="${escapeAttr(siteUrl + path)}" />\n` +
    `    <meta http-equiv="refresh" content="0; url=${href}" />\n` +
    `    <script>location.replace(${JSON.stringify(path)} + location.search + location.hash);</script>\n` +
    `  </head>\n  <body><a href="${href}">${href}</a></body>\n</html>\n`
  );
}

for (const route of Object.keys(pages)) {
  const html = redirectHtml(buildPath('ja', route));
  if (route === '/') {
    writeFile('jp.html', html);
    writeFile('jp/index.html', html);
  } else {
    writeFile(`jp${route}.html`, html);
  }
}

// ── sitemap.xml ──────────────────────────────────────────────────────────────
const entries = [];
for (const lang of LANGS) {
  for (const route of [...Object.keys(pages), ...mentorRoutes]) {
    const loc = `${siteUrl}${buildPath(lang, route)}`;
    const alts = [
      ['zh-Hant', `${siteUrl}${buildPath('zh', route)}`],
      ['en', `${siteUrl}${buildPath('en', route)}`],
      ['ja', `${siteUrl}${buildPath('ja', route)}`],
      ['x-default', `${siteUrl}${buildPath('zh', route)}`],
    ]
      .map(([h, href]) => `    <xhtml:link rel="alternate" hreflang="${h}" href="${escapeAttr(href)}"/>`)
      .join('\n');

    const priority = route === '/' ? '1.0' : ['/news', '/videos', '/timeline'].includes(route) ? '0.9' : '0.7';
    const changefreq = ['/', '/news', '/videos', '/timeline', '/changelog'].includes(route) ? 'weekly' : 'monthly';

    entries.push(
      `  <url>\n` +
        `    <loc>${escapeAttr(loc)}</loc>\n` +
        `    <lastmod>${TODAY}</lastmod>\n` +
        `    <changefreq>${changefreq}</changefreq>\n` +
        `    <priority>${priority}</priority>\n` +
        `${alts}\n` +
        `  </url>`
    );
  }
}

writeFile(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n` +
    `        xmlns:xhtml="http://www.w3.org/1999/xhtml">\n` +
    `${entries.join('\n')}\n` +
    `</urlset>\n`
);

console.log(`[prerender] 產生 ${count} 個靜態頁 + sitemap.xml (${entries.length} 筆網址)`);
