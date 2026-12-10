export interface PageMeta {
  /** Public path of the page, e.g. "/tildr/". */
  url: string;
  key?: string;
  title?: string;
  seoTitle?: string;
  description?: string;
  image?: string;
  /** Original front matter date; marks the page as an article. */
  date?: string;
  /** Article author and tags, from the front matter. */
  author?: { name: string; url?: string };
  tags?: string[];
  category?: string;
  scripts?: string[];
  layoutScripts?: string[];
}

export function relativeUrl(href: string): string {
  if (!href) return href;
  if (/^[a-z][a-z0-9+.-]*:/i.test(href) || href.startsWith('/')) return href;
  return `/${href}`;
}
