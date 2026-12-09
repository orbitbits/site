// Marks the brand name as not translatable on every page, documentation included.
import { defineMiddleware } from 'astro:middleware';
import { protectBrand } from './lib/notranslate.mjs';

export const onRequest = defineMiddleware(async (_context, next) => {
  const response = await next();
  if (!response.headers.get('content-type')?.includes('text/html')) return response;
  return new Response(protectBrand(await response.text()), response);
});
