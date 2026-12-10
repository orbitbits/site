// Translates the localized pages, then marks the brand names on every page,
// documentation included.
import { defineMiddleware } from 'astro:middleware';
import { translatePage } from './i18n/html.mjs';
import { markArgvus, protectBrand } from './lib/notranslate.mjs';

export const onRequest = defineMiddleware(async (context, next) => {
  const response = await next();
  if (!response.headers.get('content-type')?.includes('text/html')) return response;
  const html = translatePage(await response.text(), context.url.pathname);
  return new Response(markArgvus(protectBrand(html)), response);
});
