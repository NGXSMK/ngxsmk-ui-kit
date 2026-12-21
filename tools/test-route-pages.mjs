import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

const root = 'dist/demo/browser';
const base = 'https://ngxsmk.github.io/ngxsmk-ui-kit';
const xml = await readFile(join(root, 'sitemap.xml'), 'utf8');
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);

function capture(html, pattern, label) {
  const match = html.match(pattern);
  assert.ok(match, `Missing ${label}`);
  return match[1];
}

test('sitemap route shells', async () => {
  assert.ok(urls.includes(`${base}/`));
  assert.ok(urls.includes(`${base}/api/`));
  assert.ok(urls.includes(`${base}/showcase/forms/`));
  assert.equal(new Set(urls).size, urls.length, 'duplicate sitemap URLs');
  const titles = new Map();
  for (const url of urls.filter((value) => !value.endsWith('.txt'))) {
    assert.ok(url.startsWith(`${base}/`) && url.endsWith('/'), url);
    const path = url.slice(base.length).replace(/^\/|\/$/g, '');
    const html = await readFile(join(root, path, 'index.html'), 'utf8');
    const title = capture(html, /<title>([^<]+)<\/title>/i, `${url} title`);
    const description = capture(
      html,
      /<meta name="description" content="([^"]+)"/i,
      `${url} description`,
    );
    const canonical = capture(html, /<link rel="canonical" href="([^"]+)"/i, `${url} canonical`);
    assert.equal(canonical, url);
    assert.equal(capture(html, /<meta property="og:url" content="([^"]+)"/i, `${url} og:url`), url);
    assert.equal(
      capture(html, /<meta property="og:title" content="([^"]+)"/i, `${url} og:title`),
      title,
    );
    assert.equal(
      capture(html, /<meta property="og:description" content="([^"]+)"/i, `${url} og:description`),
      description,
    );
    assert.equal(
      capture(html, /<meta name="twitter:title" content="([^"]+)"/i, `${url} twitter:title`),
      title,
    );
    assert.equal(
      capture(
        html,
        /<meta name="twitter:description" content="([^"]+)"/i,
        `${url} twitter:description`,
      ),
      description,
    );
    assert.ok(html.includes('<base href="/ngxsmk-ui-kit/"'));
    assert.match(html, /<script[^>]+src=/i);
    titles.set(url, title);
  }
  assert.notEqual(titles.get(`${base}/`), titles.get(`${base}/api/`));
  assert.notEqual(titles.get(`${base}/api/`), titles.get(`${base}/showcase/forms/`));
});
