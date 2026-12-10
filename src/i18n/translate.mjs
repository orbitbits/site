// Message catalogs. The English text is the key, so English stays where it is
// written and a changed sentence shows up as a missing translation.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { contentMessages } from './content.mjs';

export const MESSAGES = 'src/i18n/messages';

const cache = new Map();

export function catalog(locale) {
  // Catalogs are read once per build; the development server re-reads them.
  if (!cache.has(locale) || import.meta.env?.DEV) {
    const dir = join(process.cwd(), MESSAGES, locale);
    const messages = contentMessages(locale);
    if (existsSync(dir)) {
      for (const file of readdirSync(dir).filter((name) => name.endsWith('.json')).sort()) {
        Object.assign(messages, JSON.parse(readFileSync(join(dir, file), 'utf8')));
      }
    }
    cache.set(locale, messages);
  }
  return cache.get(locale);
}

/** Every key looked up during the build, with whether each language had it. */
const usage = (globalThis.orbitbitsMessages ??= new Map());

/** Translation of a normalized key, or undefined. */
export function lookup(locale, key) {
  const found = catalog(locale)[key];
  if (!usage.has(key)) usage.set(key, new Set());
  if (found === undefined) usage.get(key).add(locale);
  return found;
}

/** For text built in templates. Falls back to English and records the miss. */
export function translate(locale, source) {
  if (locale === 'en' || !source) return source;
  return lookup(locale, source.replace(/\s+/g, ' ').trim()) ?? source;
}
