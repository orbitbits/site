// Index read by the documentation search (Fuse.js, scoped by product and version).
import type { APIRoute } from 'astro';
import { allDocs, docUrl } from '../../../lib/docs';
import { stripHtml } from '../../../lib/text';

const decode = (value: string) =>
  value
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&');

export const GET: APIRoute = async () => {
  const docs = await allDocs();
  const index = docs.map((doc) => ({
    title: doc.data.title,
    url: docUrl(doc),
    menu: doc.data.menu,
    version: doc.data.version,
    section: doc.data.section,
    content: decode(stripHtml(doc.rendered?.html ?? '')).replace(/\s+/g, ' ').trim(),
  }));
  return new Response(JSON.stringify(index), { headers: { 'Content-Type': 'application/json' } });
};
