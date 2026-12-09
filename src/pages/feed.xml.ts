// Atom feed with the same URL and entry ids as before, so readers see no duplicates.
import type { APIRoute } from 'astro';
import { base, SITE_URL, siteTitle } from '../lib/data';
import { postUrl, publishedPosts } from '../lib/posts';
import { bannerPath, escapeXml, parseDate, stripHtml } from '../lib/text';

const cdata = (value: string) => `<![CDATA[${value.replaceAll(']]>', ']]]]><![CDATA[>')}]]>`;

export const GET: APIRoute = async () => {
  const posts = (await publishedPosts()).slice(0, 10);
  const entries = posts.map((post) => {
    const url = `${SITE_URL}${postUrl(post)}`;
    const date = parseDate(post.data.date).iso;
    const title = escapeXml(post.data.title);
    const summary = stripHtml(post.data.description ?? '');
    const image = post.data.image ?? bannerPath(post.data.banner);
    return (
      `<entry><title type="html">${title}</title>` +
      `<link href="${url}" rel="alternate" type="text/html" title="${title}" />` +
      `<published>${date}</published><updated>${date}</updated>` +
      `<id>${url.replace(/\/$/, '')}</id>` +
      `<content type="html" xml:base="${url}">${cdata(post.rendered?.html ?? '')}</content>` +
      `<author><name>${escapeXml(post.data.author.name)}</name></author>` +
      post.data.tags.map((tag) => `<category term="${escapeXml(tag)}" />`).join('') +
      `<summary type="html">${cdata(summary)}</summary>` +
      (post.data.image && image
        ? `<media:thumbnail xmlns:media="http://search.yahoo.com/mrss/" url="${new URL(image, `${SITE_URL}/`).href}" />`
        : '') +
      `</entry>`
    );
  });
  const xml =
    `<?xml version="1.0" encoding="utf-8"?><feed xmlns="http://www.w3.org/2005/Atom" >` +
    `<generator uri="https://astro.build/">Astro</generator>` +
    `<link href="${SITE_URL}/feed.xml" rel="self" type="application/atom+xml" />` +
    `<link href="${SITE_URL}/" rel="alternate" type="text/html" />` +
    `<updated>${new Date().toISOString()}</updated><id>${SITE_URL}/feed.xml</id>` +
    `<title type="html">${escapeXml(siteTitle)}</title><subtitle>${escapeXml(base.description)}</subtitle>` +
    entries.join('') +
    `</feed>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/atom+xml; charset=utf-8' } });
};
