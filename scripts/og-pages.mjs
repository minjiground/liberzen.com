// 빌드 후 실행: dist/index.html 을 바탕으로 페이지마다 og 태그가 다른 HTML을 만든다.
//   dist/index.html, dist/about/index.html, dist/contact/index.html, dist/shop/<연도>/index.html
// Netlify는 실제 파일이 있으면 SPA 리다이렉트보다 먼저 그 파일을 내려주므로
// 공유 봇은 페이지별 태그를 받고, 브라우저에서는 그대로 React 앱이 동작한다.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { DEFAULT_OG_IMAGE, SEO_PAGES, SITE_URL } from '../src/config/seo.js';

const OG_IMAGE_WIDTH = 1200;
const OG_IMAGE_HEIGHT = 630;

const escape = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

// 기존 title/description/og/twitter/canonical 태그를 지우고 페이지용 태그를 넣는다
export const renderPage = (html, page) => {
  const url = `${SITE_URL}${page.path === '/' ? '/' : page.path}`;
  const image = `${SITE_URL}${page.image}`;
  const tags = [
    `<title>${escape(page.title)}</title>`,
    `<meta name="description" content="${escape(page.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="LIBERZEN" />`,
    `<meta property="og:locale" content="ko_KR" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${escape(page.title)}" />`,
    `<meta property="og:description" content="${escape(page.description)}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="${OG_IMAGE_WIDTH}" />`,
    `<meta property="og:image:height" content="${OG_IMAGE_HEIGHT}" />`,
    `<meta property="og:image:alt" content="${escape(page.imageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escape(page.title)}" />`,
    `<meta name="twitter:description" content="${escape(page.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
  ];

  return html
    .replace(/<title>[\s\S]*?<\/title>\s*/g, '')
    .replace(/<link\s+rel="canonical"[^>]*>\s*/g, '')
    .replace(/<meta\s[^>]*?(?:name|property)="(?:description|og:[^"]+|twitter:[^"]+)"[^>]*>\s*/g, '')
    .replace('</head>', `  ${tags.join('\n    ')}\n  </head>`);
};

const main = () => {
  const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
  const template = readFileSync(join(dist, 'index.html'), 'utf8');

  for (const page of SEO_PAGES) {
    // 공유 이미지가 없는 페이지(예: 대표 이미지가 없는 연도)는 기본 이미지 사용
    const image = existsSync(join(dist, page.image)) ? page.image : DEFAULT_OG_IMAGE;
    const file = join(dist, page.path, 'index.html');
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, renderPage(template, { ...page, image }));
  }
  console.log(`og-pages: ${SEO_PAGES.length} pages written`);
};

if (import.meta.url === pathToFileURL(process.argv[1]).href) main();
