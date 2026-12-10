import { unified } from '@astrojs/markdown-remark';
import starlight from '@astrojs/starlight';
import { defineConfig } from 'astro/config';
import { legacyOutputs } from './src/integrations.mjs';
import { watchStyles } from './tools/js/styles.mjs';
import {
  rehypeDocumentationTitle,
  rehypeKramdownIds,
  rehypeRougeMarkup,
  remarkAttributeLists,
  remarkContentVariables,
  remarkDefinitionLists,
} from './src/lib/markdown.mjs';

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
      rehypePlugins: [rehypeDocumentationTitle, rehypeKramdownIds, rehypeRougeMarkup],
    }),
  },
  integrations: [
    // Placeholder that keeps Starlight from adding its own sitemap integration:
    // sitemap.xml is written by `legacyOutputs`.
    { name: '@astrojs/sitemap', hooks: {} },
    // Documentation pages use Starlight's own layout with the OrbitBits identity.
    starlight({
      title: 'OrbitBits',
      description: 'Documentation of the OrbitBits products: Tildr, SeedCTL and Smog.',
      locales: { root: { label: 'English', lang: 'en-US' } },
      routeMiddleware: './src/starlightRouteData.ts',
      customCss: ['./src/styles/starlight.css', './src/styles/argvus-wordmark.css'],
      favicon: '/assets/images/favicon.svg',
      disable404Route: true,
      tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 4 },
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/orbitbits' }],
      components: {
        Head: override('Head'),
        SiteTitle: override('SiteTitle'),
        Sidebar: override('Sidebar'),
        Footer: override('Footer'),
        ThemeProvider: override('ThemeProvider'),
        ThemeSelect: override('ThemeSelect'),
      },
    }),
    legacyOutputs(),
    watchStyles(),
  ],
});
