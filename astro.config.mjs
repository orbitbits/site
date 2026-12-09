import { unified } from '@astrojs/markdown-remark';
import starlight from '@astrojs/starlight';
import { defineConfig } from 'astro/config';
import { legacyOutputs } from './src/integrations.mjs';
import { watchStyles } from './tools/js/styles.mjs';
import {
  rehypeKramdownIds,
  rehypeRougeMarkup,
  remarkAttributeLists,
  remarkContentVariables,
  remarkDefinitionLists,
} from './src/lib/markdown.mjs';

// Starlight's global styles would override the OrbitBits design.
const withoutStarlightStyles = {
  name: 'orbitbits-without-starlight-styles',
  enforce: 'pre',
  load(id) {
    if (/@astrojs\/starlight\/(dist\/)?style\/[\w-]+\.css$/.test(id.split('?')[0]) && !id.includes('?url')) {
      return '';
    }
  },
};

const empty = './src/components/starlight/Empty.astro';
const override = (name) => `./src/components/starlight/${name}.astro`;

export default defineConfig({
  site: 'https://orbitbits.com',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  // Code samples rely on the original whitespace; HTML is minified after the build.
  compressHTML: false,
  devToolbar: { enabled: false },
  prefetch: false,
  markdown: {
    syntaxHighlight: false,
    processor: unified({
      smartypants: { dashes: 'oldschool' },
      remarkPlugins: [remarkContentVariables, remarkAttributeLists, remarkDefinitionLists],
      rehypePlugins: [rehypeKramdownIds, rehypeRougeMarkup],
    }),
  },
  vite: { plugins: [withoutStarlightStyles] },
  integrations: [
    // Placeholder that keeps Starlight from adding its own sitemap integration:
    // sitemap.xml is written by `legacyOutputs`.
    { name: '@astrojs/sitemap', hooks: {} },
    starlight({
      title: 'OrbitBits',
      locales: { root: { label: 'English', lang: 'en-US' } },
      routeMiddleware: './src/starlightRouteData.ts',
      pagefind: false,
      expressiveCode: false,
      disable404Route: true,
      markdown: { headingLinks: false },
      tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 5 },
      components: {
        Head: override('Head'),
        PageFrame: override('PageFrame'),
        Sidebar: override('Sidebar'),
        TableOfContents: override('TableOfContents'),
        Pagination: override('Pagination'),
        Banner: empty,
        ContentPanel: empty,
        DraftContentNotice: empty,
        FallbackContentNotice: empty,
        Footer: empty,
        Header: empty,
        Hero: empty,
        MarkdownContent: empty,
        PageSidebar: empty,
        PageTitle: empty,
        Search: empty,
        SkipLink: empty,
        ThemeProvider: empty,
        ThemeSelect: empty,
        TwoColumnContent: empty,
      },
    }),
    legacyOutputs(),
    watchStyles(),
  ],
});
