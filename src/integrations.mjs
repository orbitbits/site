// Build outputs that Astro does not generate in the previously published form:
// documentation redirect pages, sitemap.xml and the product installers.
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';
import { slugOf } from './i18n/content.mjs';
import { isAvailable } from './i18n/html.mjs';
import { basePath, isLocalizedPage, LOCALES } from './i18n/locales.mjs';

const SITE_URL = 'https://orbitbits.com';
const DOCS = 'src/content/docs';

const markdownFiles = (dir) => readdirSync(dir).filter((name) => name.endsWith('.md'));

/** Products with `published: false`; none of their URLs are published. */
function hiddenProducts() {
  const catalog = parse(readFileSync('src/data/catalog.yml', 'utf8'));
  const items = Array.isArray(catalog) ? catalog : Object.values(catalog).find(Array.isArray);
  return new Set(items.filter((item) => item.published === false).map((item) => item.key));
}

function documentation() {
  const pinned = parse(readFileSync('src/data/products.yml', 'utf8')).doc_versions ?? {};
  const hidden = hiddenProducts();
  return readdirSync(DOCS).filter((product) => !hidden.has(product)).map((product) => {
    const root = join(DOCS, product, 'documentation');
    const versions = readdirSync(root)
      .sort((a, b) => a.localeCompare(b, 'en', { numeric: true }))
      .reverse();
    const current = versions.includes(pinned[product]?.current) ? pinned[product].current : versions[0];
    const pages = Object.fromEntries(
      versions.map((version) => [
        version,
        markdownFiles(join(root, version)).map((name) => name.replace(/\.md$/, '')),
      ]),
    );
    return { product, versions, current, pages, root };
  });
}

/** Paths that forward to the current documentation, plus the legacy `/docs/` ones. */
export function redirects() {
  const map = new Map();
  for (const { product, versions, current, pages } of documentation()) {
    const base = `/${product}/documentation`;
    const url = (version, slug) => (slug === 'index' ? `${base}/${version}/` : `${base}/${version}/${slug}/`);
    map.set(`${base}/`, `${base}/${current}/`);
    for (const slug of pages[current]) {
      if (slug !== 'index') map.set(`${base}/${slug}/`, url(current, slug));
    }
    map.set(`/${product}/docs/`, `${base}/`);
    for (const version of versions) {
      for (const slug of pages[version]) {
        map.set(url(version, slug).replace('/documentation/', '/docs/'), url(version, slug));
      }
    }
  }
  return map;
}

const redirectPage = (target) => `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Redirecting…</title>
  <link rel="canonical" href="${target}" />
  <meta http-equiv="refresh" content="0; url=${target}" />
  <script>window.location.replace('${target}');</script>
</head>
<body>
  <p>Redirecting to <a href="${target}">${target}</a>…</p>
</body>
</html>
`;

/** `date` front matter of documentation pages and posts, for sitemap `lastmod`. */
function lastModified() {
  const dates = new Map();
  const read = (file) => {
    const match = /^date:\s*(\d{4}-\d\d-\d\d) (\d\d:\d\d:\d\d) ([+-]\d\d)(\d\d)/m.exec(readFileSync(file, 'utf8'));
    return match && `${match[1]}T${match[2]}${match[3]}:${match[4]}`;
  };
  for (const { product, pages, root } of documentation()) {
    for (const [version, slugs] of Object.entries(pages)) {
      for (const slug of slugs) {
        const path = slug === 'index' ? '' : `${slug}/`;
        dates.set(`/${product}/documentation/${version}/${path}`, read(join(root, version, `${slug}.md`)));
      }
    }
  }
  for (const name of markdownFiles('src/content/posts')) {
    const slug = name.replace(/^\d{4}-\d\d-\d\d-/, '').replace(/\.md$/, '');
    dates.set(`/blog/${slug}/`, read(join('src/content/posts', name)));
  }
  return dates;
}

function sitemap(dist) {
  const dates = lastModified();
  const urls = readdirSync(dist, { recursive: true })
    .filter((file) => file.endsWith('index.html'))
    .map((file) => `/${file.replaceAll('\\', '/').replace(/index\.html$/, '')}`)
    .sort()
    .map((path) => {
      const original = basePath(path);
      const date = dates.get(original);
      const alternates = isLocalizedPage(original)
        ? LOCALES.filter((locale) => isAvailable(locale.id, original))
            .map((locale) => [locale.tag, `${locale.prefix}${original}`])
            .concat([['x-default', original]])
            .map(([tag, href]) => `<xhtml:link rel="alternate" hreflang="${tag}" href="${SITE_URL}${href}"/>\n`)
            .join('')
        : '';
      return `<url>\n<loc>${SITE_URL}${path}</loc>\n${date ? `<lastmod>${date}</lastmod>\n` : ''}${alternates}</url>`;
    });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
}

export function legacyOutputs() {
  return {
    name: 'orbitbits-legacy-outputs',
    hooks: {
      'astro:server:setup': ({ server }) => {
        server.middlewares.use((request, response, next) => {
          const path = request.url?.split(/[?#]/)[0];
          const target = redirects().get(path);
          if (!target) return next();
          response.setHeader('Content-Type', 'text/html; charset=utf-8');
          response.end(redirectPage(target));
        });
      },
      'astro:build:done': ({ dir, logger }) => {
        const dist = fileURLToPath(dir);
        const map = redirects();
        for (const product of hiddenProducts()) rmSync(join(dist, product), { recursive: true, force: true });
        for (const [path, target] of map) {
          const file = join(dist, path, 'index.html');
          if (existsSync(file)) throw new Error(`Redirect would overwrite a page: ${path}`);
          mkdirSync(dirname(file), { recursive: true });
          writeFileSync(file, redirectPage(target));
        }
        for (const product of readdirSync('src/installers')) {
          if (!existsSync(join(dist, product, 'index.html'))) continue;
          cpSync(join('src/installers', product), join(dist, product), { recursive: true });
        }
        writeFileSync(join(dist, 'sitemap.xml'), sitemap(dist));
        // Read by `npm run i18n`: the messages the build needed and who lacked them.
        mkdirSync('.astro', { recursive: true });
        const messages = [...(globalThis.orbitbitsMessages ?? [])].map(([key, missing]) => [key, [...missing]]);
        writeFileSync('.astro/i18n-keys.json', JSON.stringify(messages));
        // A missing translation shows English and must not block the deploy of a fix.
        const missing = messages.filter(([, locales]) => locales.length > 0).length;
        if (missing) console.warn(`[i18n] ${missing} messages are not translated; run \`npm run i18n\``);
        logger.info(`${map.size} redirects, sitemap and installers written to ${relative('.', dist)}`);
      },
    },
  };
}
