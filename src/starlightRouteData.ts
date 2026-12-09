// Replaces Starlight's global sidebar with one per product and version, and
// marks the pages of older versions (banner, left out of the search).
import { defineRouteMiddleware } from '@astrojs/starlight/route-data';
import { docUrl, productVersions, versionDocs } from './lib/docs';

export const onRequest = defineRouteMiddleware(async (context) => {
  const route = context.locals.starlightRoute;
  // The site writes sitemap.xml itself (see integrations.mjs), not sitemap-index.xml.
  for (const tag of route.head) {
    if (tag.tag === 'link' && tag.attrs?.rel === 'sitemap') tag.attrs.href = '/sitemap.xml';
  }
  const { menu, version, doc_product: product } = route.entry.data;
  if (!menu || !version) return;

  const latest = await productVersions(product);
  if (version !== latest.current) {
    // Search covers only the latest version of each product.
    route.entry.data.pagefind = false;
    route.entry.data.banner = {
      content: `You are reading the documentation of version ${version}. <a href="${latest.basePath}/${latest.current}/">Read the latest version (${latest.current})</a>.`,
    };
  }

  const docs = await versionDocs(menu, version);
  const links = docs.map((doc) => ({
    type: 'link' as const,
    label: doc.data.title,
    href: docUrl(doc),
    isCurrent: doc.id === route.entry.id,
    badge: undefined,
    attrs: {},
  }));
  const sections = [...new Set(docs.map((doc) => doc.data.section))];

  route.sidebar = sections.map((section) => ({
    type: 'group' as const,
    label: section,
    entries: links.filter((_, index) => docs[index].data.section === section),
    collapsed: false,
    badge: undefined,
  }));
  const current = links.findIndex((link) => link.isCurrent);
  route.pagination = { prev: links[current - 1], next: links[current + 1] };
});
