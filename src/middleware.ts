// Marks the brand name as not translatable on every page.
// Starlight owns the <html> and <body> tags of documentation pages. The site
// styles are scoped by attributes on them, so they are restored here.
import { defineMiddleware } from 'astro:middleware';
import { protectBrand } from './lib/notranslate.mjs';

// `locals.starlightRoute` throws outside of Starlight pages.
function isDocumentation(locals: App.Locals): boolean {
  try {
    return Boolean(locals.starlightRoute);
  } catch {
    return false;
  }
}

export const onRequest = defineMiddleware(async (context, next) => {
  const response = await next();
  if (!response.headers.get('content-type')?.includes('text/html')) return response;
  const html = protectBrand(await response.text());
  if (!isDocumentation(context.locals)) return new Response(html, response);
  return new Response(
    html
      .replace(/(<html[^>]*?)data-theme="dark"/, '$1data-theme="light"')
      // Starlight's print stylesheet is not part of the design.
      .replace(/<link rel="stylesheet" href="[^"]*\/print\.[^"]*\.css" media="print">/, '')
      .replace('<body', '<body id="top" class="d-flex flex-column min-vh-100" data-key="doc"'),
    response,
  );
});
