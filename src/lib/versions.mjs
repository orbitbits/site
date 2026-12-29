// Versions of the products. They are the folders that `npm run docs` writes in
// src/content/docs/<product>/documentation/, so no version is typed in this site.
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

/** Newest first: `0.10.0` comes before `0.9.0`. */
export const compareVersions = (a, b) => b.localeCompare(a, 'en', { numeric: true });

/** Versions of a product, newest first; empty when it has no documentation. */
export function versionsOf(product) {
  const root = join(process.cwd(), 'src/content/docs', product, 'documentation');
  return existsSync(root) ? readdirSync(root).sort(compareVersions) : [];
}
