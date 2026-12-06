import { describe, expect, it } from 'vitest';
import { renderPage } from './og-pages.mjs';
import { SEO_PAGES } from '../src/config/seo.js';
import { CURRENT_YEAR, FIRST_YEAR } from '../src/config/years.js';

const template = `<!doctype html><html><head>
    <meta charset="utf-8" />
    <title>OLD</title>
    <meta
      name="description"
      content="old description"
    />
    <meta property="og:title" content="old" />
    <meta name="twitter:card" content="summary" />
  </head><body><div id="root"></div></body></html>`;

const page = SEO_PAGES.find((p) => p.path === '/about');

describe('og-pages', () => {
  it('has a page for home, about, contact and every collection year', () => {
    const paths = SEO_PAGES.map((p) => p.path);
    expect(paths).toEqual(expect.arrayContaining(['/', '/about', '/contact']));
    for (let year = FIRST_YEAR; year <= CURRENT_YEAR; year += 1) {
      expect(paths).toContain(`/shop/${year}`);
    }
  });

  it('replaces the default tags with page-specific absolute og tags', () => {
    const html = renderPage(template, page);
    expect(html).not.toContain('OLD');
    expect(html).not.toContain('old description');
    expect(html.match(/<title>/g)).toHaveLength(1);
    expect(html.match(/property="og:title"/g)).toHaveLength(1);
    expect(html).toContain('<title>About | LIBERZEN</title>');
    expect(html).toContain('<meta property="og:url" content="https://www.liberzen.com/about" />');
    expect(html).toContain('<meta property="og:image" content="https://www.liberzen.com/og/about.jpg" />');
    expect(html).toContain('<link rel="canonical" href="https://www.liberzen.com/about" />');
    expect(html).toContain('<div id="root"></div>');
  });

  it('escapes quotes in descriptions', () => {
    const html = renderPage(template, { ...page, description: 'say "hi" & <bye>' });
    expect(html).toContain('content="say &quot;hi&quot; &amp; &lt;bye&gt;"');
  });
});
