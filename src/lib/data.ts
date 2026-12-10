// Single source of truth for the site data files in `src/data/`.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';
import { resolveUrl } from './resolve-url.mjs';

export const SITE_URL = 'https://orbitbits.com';

function load<T = any>(name: string): T {
  return parse(readFileSync(join(process.cwd(), 'src/data', `${name}.yml`), 'utf8')) as T;
}

export const about = load('about');
export const announcement = load('announcement');
export const base = load('base');
export const blog = load('blog');
export const catalog = load<CatalogEntry[]>('catalog');
export const contact = load('contact');
export const footer = load('footer');
export const home = load('home');
export const leadership = load('leadership');

// `url` values may be plain URLs or `https://raw.` pointers; resolve them once here.
base.author.url = await resolveUrl(base.author.url);
for (const executive of leadership.executives) {
  executive.url = await resolveUrl(executive.url);
}
export const maintenance = load('maintenance');
export const nav = load('nav');
export const page = load('page');
export const products = load('products');
export const projects = load('projects');
export const seedctl = load('seedctl');

export const siteTitle: string = base.title.text;

export interface RepoStats {
  show_min: number;
  platform: string;
  project?: string;
  repository?: string;
  owner?: string;
}

export interface CatalogEntry {
  key: string;
  order: number;
  title: string;
  description: string;
  logo: string;
  banner?: string;
  license?: string;
  tags: string[];
  carousel: boolean;
  published: boolean;
  stars?: RepoStats;
  forks?: RepoStats;
}

export const publishedProducts = [...catalog]
  .filter((item) => item.published)
  .sort((a, b) => a.order - b.order);

export function productVersion(name: string): string {
  return products.versions.find((item: { name: string }) => item.name === name)?.version ?? '';
}
