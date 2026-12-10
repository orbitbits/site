// Validates the translations. Run after `npm run build`.
//   npm run i18n                 everything, including the built pages
//   npm run i18n -- pt-br de-de  the sources of those languages only
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { KINDS, originals, readMarkdown, sourceHash, translationFile } from '../../src/i18n/content.mjs';
import { isAvailable } from '../../src/i18n/html.mjs';
import { basePath, isLocalizedPage, localeOfPath, LOCALES, TRANSLATED } from '../../src/i18n/locales.mjs';
import { catalog, MESSAGES } from '../../src/i18n/translate.mjs';

const SITE = 'https://orbitbits.com';
const only = process.argv.slice(2);
const locales = TRANSLATED.filter((locale) => only.length === 0 || only.includes(locale.id));
const problems = [];
const report = (where, message) => problems.push(`${where}: ${message}`);

const ids = new Set(TRANSLATED.map((locale) => locale.id));
for (const root of [MESSAGES, ...Object.values(KINDS)]) {
  if (!existsSync(root)) continue;
  for (const name of readdirSync(root)) {
    if (statSync(join(root, name)).isDirectory() && !ids.has(name)) report(join(root, name), 'unknown language folder');
  }
}

if (!existsSync('.astro/i18n-keys.json')) throw new Error('Run `npm run build` first.');
const keys = JSON.parse(readFileSync('.astro/i18n-keys.json', 'utf8')).map(([key]) => key);

const placeholders = (text) => (text.match(/<\/?\d+>|\{#?\d+\}|\{[a-z]+\}/g) ?? []).sort().join(' ');
const fences = (body) => body.match(/^(```|~~~)[\s\S]*?^\1/gm) ?? [];
const prose = (body) => body.replace(/^(```|~~~)[\s\S]*?^\1/gm, '');
const headings = (body) => (prose(body).match(/^#{1,6}(?=\s)/gm) ?? []).join(' ');
const links = (body) => [...prose(body).matchAll(/\]\(\s*([^)\s]+)|\b(?:href|src)="([^"]+)"|<(https?:[^>]+)>/g)].map((m) => m[1] ?? m[2] ?? m[3]).sort().join(' ');
const inlineCode = (body) => (prose(body).match(/`[^`\n]+`/g) ?? []).sort().join(' ');

for (const locale of locales) {
  const messages = catalog(locale.id);
  const missing = keys.filter((key) => messages[key] === undefined);
  if (missing.length) report(locale.id, `${missing.length} messages missing, e.g. "${missing[0].slice(0, 70)}"`);

  const files = existsSync(join(MESSAGES, locale.id)) ? readdirSync(join(MESSAGES, locale.id)) : [];
  for (const file of files) {
    for (const [source, target] of Object.entries(JSON.parse(readFileSync(join(MESSAGES, locale.id, file), 'utf8')))) {
      if (!keys.includes(source)) report(locale.id, `unused or outdated message "${source.slice(0, 70)}"`);
      else if (typeof target !== 'string' || !target.trim()) report(locale.id, `empty translation of "${source.slice(0, 70)}"`);
      else if (placeholders(source) !== placeholders(target)) report(locale.id, `placeholders differ in "${source.slice(0, 70)}"`);
    }
  }

  for (const [kind, root] of Object.entries(KINDS)) {
    const published = originals(kind);
    const folder = join(root, locale.id);
    for (const name of existsSync(folder) ? readdirSync(folder) : []) {
      if (!published.some((entry) => `${entry.slug}.md` === name)) report(join(folder, name), 'no published original has this name');
    }
    for (const original of published) {
      const file = translationFile(kind, locale.id, original.slug);
      const where = join(root, locale.id, `${original.slug}.md`);
      if (!existsSync(file)) {
        report(where, 'missing');
        continue;
      }
      const { data, body } = readMarkdown(file);
      for (const field of ['title', 'description', 'intro']) {
        if (original.data[field] && !data[field]) report(where, `front matter "${field}" missing`);
      }
      if (original.data.author?.description && !data.author_description) report(where, 'front matter "author_description" missing');
      if (data.source_hash !== sourceHash(original)) report(where, `outdated (source_hash should be ${sourceHash(original)})`);
      // Chinese, Japanese and Korean say the same in far fewer characters.
      const shortest = /^(?:ja|ko|zh)-/.test(locale.id) ? 0.25 : 0.5;
      if (body.trim().length < original.body.trim().length * shortest) report(where, 'body is empty or much shorter than the original');
      if (fences(body).join('\n') !== fences(original.body).join('\n')) report(where, 'code blocks differ from the original');
      if (headings(body) !== headings(original.body)) report(where, 'heading levels differ from the original');
      if (links(body) !== links(original.body)) report(where, 'links differ from the original');
      if (inlineCode(body) !== inlineCode(original.body)) report(where, 'inline code differs from the original');
    }
  }
}

// The built pages: language, canonical, alternates and sitemap.
if (only.length === 0) {
  const sitemap = readFileSync('dist/sitemap.xml', 'utf8');
  const pages = readdirSync('dist', { recursive: true })
    .filter((file) => file.endsWith('index.html'))
    .map((file) => `/${file.replaceAll('\\', '/').replace(/index\.html$/, '')}`)
    .filter((path) => isLocalizedPage(basePath(path)));
  const canonicals = new Set();
  for (const path of pages) {
    const html = readFileSync(join('dist', path, 'index.html'), 'utf8');
    const locale = localeOfPath(path);
    const lang = /<html[^>]*?\slang="?([\w-]+)/.exec(html)?.[1];
    if (lang !== locale.tag) report(path, `lang is "${lang}"`);
    const canonical = /<link rel="?canonical"? href="?([^" >]+)/.exec(html)?.[1];
    if (canonical !== `${SITE}${path}`) report(path, `canonical is "${canonical}"`);
    if (canonicals.has(canonical)) report(path, 'duplicate canonical');
    canonicals.add(canonical);
    const alternates = new Map(
      [...html.matchAll(/<link rel="?alternate"? hreflang="?([\w-]+)"? href="?([^" >]+)/g)].map((m) => [m[1], m[2]]),
    );
    const expected = LOCALES.filter((item) => isAvailable(item.id, basePath(path)));
    if (alternates.size !== expected.length + 1) report(path, `${alternates.size} alternates, expected ${expected.length + 1}`);
    for (const item of expected) {
      const target = `${item.prefix}${basePath(path)}`;
      if (alternates.get(item.tag) !== `${SITE}${target}`) report(path, `wrong alternate for ${item.tag}`);
      if (!existsSync(join('dist', target, 'index.html'))) report(path, `alternate ${target} does not exist`);
    }
    if (!sitemap.includes(`<loc>${SITE}${path}</loc>`)) report(path, 'not in the sitemap');
  }
  console.log(`${pages.length} localized pages checked`);
}

console.log(problems.length ? `${problems.slice(0, 60).join('\n')}\n${problems.length} problem(s)` : 'Translations are complete.');
process.exitCode = problems.length ? 1 : 0;
