// Compiles the Sass sources to the same public URL used before the migration.
// The development server keeps them up to date through `watchStyles`.
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import * as sass from 'sass';
import { themeCss } from './theme.mjs';

const SOURCES = 'src/styles';

export function compileStyles() {
  const result = sass.compile(`${SOURCES}/main.scss`, {
    style: 'compressed',
    sourceMap: true,
    quietDeps: true,
    silenceDeprecations: ['import'],
  });
  mkdirSync('public/assets/css', { recursive: true });
  writeFileSync('public/assets/css/styles.css', `${themeCss(result.css)}\n/*# sourceMappingURL=styles.css.map */\n`);
  writeFileSync('public/assets/css/styles.css.map', JSON.stringify(result.sourceMap));
}

// Astro integration: the watcher lives inside the development server, so
// stopping the server also stops it.
export function watchStyles() {
  return {
    name: 'watch-styles',
    hooks: {
      'astro:server:setup': ({ server, logger }) => {
        const sources = path.resolve(SOURCES) + path.sep;
        const compile = () => {
          try {
            compileStyles();
          } catch (error) {
            logger.error(error.message);
          }
        };
        compile();
        server.watcher.add(sources);
        server.watcher.on('all', (_event, file) => {
          if (file.startsWith(sources) && file.endsWith('.scss')) compile();
        });
      },
    },
  };
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  compileStyles();
}
