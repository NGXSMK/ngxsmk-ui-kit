import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import ts from 'typescript';

const root = 'dist/demo/browser';
const base = 'https://ngxsmk.github.io/ngxsmk-ui-kit';
const source = await readFile('apps/demo/src/app/app.routes.ts', 'utf8');
const js = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
}).outputText;
const { routes } = await import(
  `data:text/javascript;base64,${Buffer.from(js).toString('base64')}`
);
const flatten = (rs, prefix = '') =>
  rs.flatMap((r) => {
    const path = [prefix, r.path].filter(Boolean).join('/');
    if (r.redirectTo || path.includes(':') || path.includes('*')) return [];
    return [
      ...(typeof r.title === 'string' && r.data?.description
        ? [{ path, title: r.title, description: r.data.description }]
        : []),
      ...flatten(r.children ?? [], path),
    ];
  });
const byPath = new Map(flatten(routes).map((r) => [r.path, r]));
const xml = await readFile(join(root, 'sitemap.xml'), 'utf8');
const paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((m) => m[1])
  .filter((u) => u.startsWith(`${base}/`) && !u.endsWith('.txt'))
  .map((u) => u.slice(base.length).replace(/^\/|\/$/g, ''));
const shell = await readFile(join(root, 'index.html'), 'utf8');
const escapeHtml = (s) =>
  String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
const replace = (html, pattern, value) => {
  if (!pattern.test(html)) throw new Error(`Missing HTML tag: ${pattern}`);
  return html.replace(pattern, () => value);
};
for (const path of paths) {
  const route = byPath.get(path);
  if (!route) throw new Error(`No metadata for sitemap route: ${path}`);
  const url = `${base}/${path ? `${path}/` : ''}`;
  const title = escapeHtml(route.title);
  const description = escapeHtml(route.description);
  let html = shell;
  html = replace(html, /<title>[^<]*<\/title>/i, `<title>${title}</title>`);
  html = replace(
    html,
    /<meta\s+name="description"[^>]*>/i,
    `<meta name="description" content="${description}">`,
  );
  html = replace(html, /<link\s+rel="canonical"[^>]*>/i, `<link rel="canonical" href="${url}">`);
  html = replace(
    html,
    /<meta\s+property="og:title"[^>]*>/i,
    `<meta property="og:title" content="${title}">`,
  );
  html = replace(
    html,
    /<meta\s+property="og:description"[^>]*>/i,
    `<meta property="og:description" content="${description}">`,
  );
  html = replace(
    html,
    /<meta\s+property="og:url"[^>]*>/i,
    `<meta property="og:url" content="${url}">`,
  );
  html = replace(
    html,
    /<meta\s+name="twitter:title"[^>]*>/i,
    `<meta name="twitter:title" content="${title}">`,
  );
  html = replace(
    html,
    /<meta\s+name="twitter:description"[^>]*>/i,
    `<meta name="twitter:description" content="${description}">`,
  );
  const dir = join(root, path);
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, 'index.html'), html);
}
