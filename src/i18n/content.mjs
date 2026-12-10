// Translated posts and legal pages: src/content/<kind>/<locale>/<slug>.md.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { parse } from 'yaml';

export const KINDS = { posts: 'src/content/posts', legal: 'src/content/legal' };

export const slugOf = (file) => file.replace(/^\d{4}-\d\d-\d\d-/, '').replace(/\.md$/, '');

export function readMarkdown(file) {
  const [, front, body] = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(readFileSync(file, 'utf8')) ?? [];
  if (front === undefined) throw new Error(`Missing front matter: ${file}`);
  return { data: parse(front), body };
}

/** English originals of a kind, published only. */
export function originals(kind) {
  const root = join(process.cwd(), KINDS[kind]);
  return readdirSync(root)
    .filter((name) => name.endsWith('.md'))
    .map((name) => ({ slug: slugOf(name), file: join(root, name), ...readMarkdown(join(root, name)) }))
    .filter((entry) => entry.data.published !== false);
}

export const translationFile = (kind, locale, slug) => join(process.cwd(), KINDS[kind], locale, `${slug}.md`);

export const hasTranslation = (kind, locale, slug) => locale === 'en' || existsSync(translationFile(kind, locale, slug));

/** Fingerprint of the translatable parts of an original; a change marks translations as outdated. */
export const sourceHash = ({ data, body }) =>
  createHash('sha256')
    .update([data.title, data.description, data.intro, data.author?.description, body.trim()].join('\n'))
    .digest('hex')
    .slice(0, 12);

/** English-to-locale pairs taken from the front matter, so lists and metadata are translated too. */
export function contentMessages(locale) {
  const pairs = {};
  const add = (source, target) => {
    if (source && target) pairs[String(source).replace(/\s+/g, ' ').trim()] = String(target).trim();
  };
  for (const kind of Object.keys(KINDS)) {
    for (const original of originals(kind)) {
      const file = translationFile(kind, locale, original.slug);
      if (!existsSync(file)) continue;
      const { data } = readMarkdown(file);
      add(original.data.title, data.title);
      // The part before the dash is used alone in breadcrumbs.
      add(original.data.title.split(' — ')[0], data.title?.split(/ — |——|：/)[0]);
      add(original.data.description, data.description);
      add(original.data.intro, data.intro);
      add(original.data.author?.description, data.author_description);
    }
  }
  return pairs;
}
