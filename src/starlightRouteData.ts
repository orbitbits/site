// Replaces Starlight's global sidebar with one per product and version.
import { defineRouteMiddleware } from '@astrojs/starlight/route-data';
import { docUrl, versionDocs } from './lib/docs';

export const onRequest = defineRouteMiddleware(async (context) => {
  const route = context.locals.starlightRoute;
  const { menu, version } = route.entry.data;
  if (!menu || !version) return;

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
