<!-- markdownlint-disable MD033 -->
<!-- markdownlint-disable MD041 -->

<div align="center">
  <img src="https://raw.githubusercontent.com/orbitbits/orbitbits-logo/refs/heads/main/svg/site/orbitbits-transparent-dark.svg" alt="OrbitBits Logo" width="120"/>
</div>

## Introduction

Source code of the site [orbitbits.com](https://orbitbits.com), built with [Astro](https://astro.build) and TypeScript. Product documentation uses [Starlight](https://starlight.astro.build). The output is static.

## Requirements

- Node.js >= 24
- npm

## Usage

```shell
git clone https://github.com/orbitbits/site.git
cd site
npm install
```

| Command | What it does |
|---------|--------------|
| `npm run docs` | Copies the product documentation and installers (`DOCS_SOURCE=auto`, `local` or `remote`); run before `dev`, `check` and `build` |
| `npm run dev` | Development server on `http://localhost:4321` |
| `npm run stop` | Stop a running development server |
| `npm run check` | Type check (`astro check`) |
| `npm run build` | Production build into `dist/` (styles, Astro, minification) |
| `npm run preview` | Serves the last build |
| `npm run verify` | Checks internal links and anchors of `dist/` |
| `npm run verify -- <dir>` | Also compares `dist/` with a previous build |
| `npm run i18n` | Checks the translations and the built pages (after `npm run build`) |
| `npm run i18n -- <locale>` | Checks the translations of the given languages only, e.g. `pt-br` |
| `npm run commit` / `npm run push` | Automatic commit and push |

The build downloads each product `LICENSE` from GitHub and fails if that is not possible.

## Layout

| Path | Content |
|------|---------|
| `src/data/*.yml` | Texts, menus, products and settings |
| `src/pages/` | Institutional and product pages, feeds and search indexes |
| `src/pages/[...lang]/` | Localized pages, one route per language |
| `src/i18n/` | Languages, translation of the HTML, message catalogs, glossary |
| `src/layouts/`, `src/components/` | Page structure |
| `src/components/starlight/` | Documentation layout (Starlight overrides) |
| `src/content/docs/<product>/documentation/<version>/` | Versioned documentation, copied by `npm run docs` from the product repositories (git-ignored) |
| `src/data/documentation.yml` | Product repositories, documentation paths and installers that `npm run docs` reads |
| `tools/js/docs.mjs` | Copies and checks the product documentation and installers |
| `tools/js/i18n.mjs` | Checks the translations |
| `src/content/posts/`, `legal/`, `licenses/` | Blog, legal and license pages; translations in `<locale>/` folders |
| `src/styles/` | Dart Sass, compiled to `/assets/css/styles.css` |
| `src/styles/themes/` | Theme tokens and the light theme (see [Themes](#themes)) |
| `src/fonts/` | Typeface of the ARGVUS name (`ARGVUS.woff2`, loaded by `src/styles/argvus-wordmark.css`) |
| `src/scripts/` | Browser scripts that receive build-time values (`__NAME__`) |
| `src/installers/<product>/` | Installers published at `/<product>/`, copied by `npm run docs` from the product repositories (git-ignored) |
| `src/integrations.mjs` | Redirect pages, `sitemap.xml` and installers |
| `public/` | Files published unchanged |

The ARGVUS website is a separate project ([argvus.orbitbits.com](https://argvus.orbitbits.com)).

## Themes

The site has two themes: dark (default) and light. Visitors switch with the sun/moon button in the navigation, or with the theme select in the documentation. The operating system preference is not consulted. The choice is saved in `localStorage` under `orbitbits-theme` (`dark` or `light`) and applied before the page is painted by `public/assets/js/theme_load.js`; switching is in `public/assets/js/theme.js`.

Stylesheets are written with the dark colors. At build time, `tools/js/theme.mjs` turns literal colors into variables whose light value it derives, so the dark theme renders exactly what was written.

- Semantic tokens: `src/styles/themes/_tokens.scss`. Use them in new components.
- Hand-tuned light values: `src/styles/themes/_light.scss`.
- Panels that stay dark in the light theme (code, terminals) are listed in `DARK_PANELS` in `tools/js/theme.mjs`. Add new dark panels there.
- Documentation (Starlight) colors: `src/styles/starlight.css`.

## Content

**Blog post:** add `src/content/posts/YYYY-MM-DD-slug.md`, copying the front matter of an existing post. It is published at `/blog/slug/`. Translations are described in [Internationalization](#internationalization). The optional front matter field `product` takes the key of an entry in `src/data/catalog.yml` (`tildr`, `smog` or `seedctl`) and associates the article with that product (product label and closing call to action); when it is absent, the product is recognized by its name in the post title.

**Documentation:** written in the product repositories, never in this site:
`products/<repo>/docs/site/<version>/*.md`. A new version is a new folder there,
copied from the latest one with `version` updated in every file (for Tildr,
`make docs-version`). `npm run docs` copies them into
`src/content/docs/<product>/documentation/<version>/` before `dev`, `check` and
`build`. The highest version folder is the current version everywhere: product
pages, `{% include version name="tildr" %}` and the `/<product>/documentation/`
redirects. No version number is typed in this site. When reading from GitHub
(deploy), a version is published only when its tag `v<version>` exists; a local
checkout shows every version, for preview. Published versions are historical
records: do not rewrite them.

**Installers:** the scripts listed under `installers` in `src/data/documentation.yml`
are written in the product repositories, on their `main` branch (for Tildr,
`tools/installers/*.sh`). `npm run docs` copies them into `src/installers/<product>/`,
and they are published at `/<product>/<file>`. Edit them in the product repository,
never in this site. The build stops when an installer is missing or empty, or when
a `.sh` file has a syntax error.

**Pages of a version:** `part` sets the order and `section` the sidebar group.

**Content variables:** `{{ site_title }}`, `{{ email }}` and
`{% include version name="tildr" %}` are expanded in Markdown files
(see `src/lib/markdown.mjs`; an unknown variable fails the build).

## Internationalization

The site is published in nine languages. English is the default and lives at the root; the other languages live under their prefix. The list is `LOCALES` in `src/i18n/locales.mjs`.

| Language | Code | Path |
|----------|------|------|
| English | `en` | `/` |
| 日本語 | `ja-jp` | `/ja-jp/` |
| Español | `es-es` | `/es-es/` |
| 简体中文 | `zh-cn` | `/zh-cn/` |
| Français | `fr-fr` | `/fr-fr/` |
| 한국어 | `ko-kr` | `/ko-kr/` |
| Русский | `ru-ru` | `/ru-ru/` |
| Deutsch | `de-de` | `/de-de/` |
| Português (Brasil) | `pt-br` | `/pt-br/` |

The translations are machine-produced and have not been reviewed by native speakers.

**Translated:** the pages that exist in every language (`isLocalizedPage` in `src/i18n/locales.mjs`): home, About, Products, Contact, the product pages, the blog and the legal pages. Articles and legal texts are translated too.

**English only:** product documentation (`/<product>/documentation/`), software licenses (`/<product>/license/`), the feed (`/feed.xml`) and the installer scripts (`src/installers/<product>/`). Links to them from translated pages are marked as English. The brand name `OrbitBits` is never translated (`src/lib/notranslate.mjs`).

The name `ARGVUS` is also kept out of translation and set in its own typeface. Write it as plain text: the middleware wraps every visible occurrence inside `<body>` in `<span class="argvus-wordmark" translate="no">`, except in `svg`, `option`, `code`, `pre` and `kbd` elements. Do not add the span by hand, because it changes the message keys. The style is in `src/styles/argvus-wordmark.css`.

**How it works:** templates, `src/data/*.yml` and the English Markdown stay in English. The middleware (`src/middleware.ts`) rewrites the rendered HTML of each localized page (`src/i18n/html.mjs`). Every English text is the key of a message in `src/i18n/messages/<locale>/*.json` (all files of the folder are read). Text without a translation stays English. Translated pages also get `lang`, `hreflang`, canonical and `og:locale` values. A message looks like this:

```json
{
  "Back to Home": "Voltar ao início"
}
```

Keep the placeholders of the English text in the translation; `npm run i18n` checks them. `{0}` is an element kept as it is (code, icon, line break), `<1>…</1>` is an element whose text is translated (link, emphasis), `{#0}` is a number and `{name}` is a value filled by a script. The rules for translators are in `src/i18n/glossary.md`.

**Changing a text:** the English text is the key, so a changed sentence has no translation yet and shows in English in every language.

1. Change the English text and run `npm run build`.
2. Run `npm run i18n`. It reports the new text as missing and the old key as unused.
3. In each `src/i18n/messages/<locale>/*.json`, replace the old key with the new text and translate it.

**Post and legal page translations:** a post goes in `src/content/posts/<locale>/<slug>.md`, where `<slug>` is the English file name without the date (`2026-04-28-tildr-is-now-available.md` becomes `tildr-is-now-available.md`). A legal page goes in `src/content/legal/<locale>/<slug>.md` with the same name as the English file.

The front matter holds only `title`, `description` (when the original has one), `intro` (legal pages), `author_description` (posts, when the original author has one) and `source_hash`. Any other field fails the build. `source_hash` is 12 characters that identify the English text: write any value, run `npm run build` and `npm run i18n`, and copy the value printed in `outdated (source_hash should be …)`. A change to the English original makes its translations outdated in the same way.

The body is Markdown with the same structure: code blocks and inline code are unchanged; links, images, HTML tags, `{{ … }}` and `{% … %}` variables are kept; heading levels are kept. A body shorter than half of the original (a quarter in Chinese, Japanese and Korean) is reported.

A post or legal page without a translation has no page in that language and is not listed in its blog; a note on the blog index counts the missing articles. Its entry in the language menu is marked "English only" and leads to the English page. Translated legal pages show a notice that the English text prevails.

**Client scripts:** scripts show text with `window.obT(text, values)` (`public/assets/js/theme_load.js`). Translated pages embed the translations of the strings listed in `CLIENT_STRINGS` (`src/i18n/client.mjs`) in `<script id="ob-i18n">`. For a new string in a script:

1. Call `window.obT('Text')` in the script.
2. Add the same text to `CLIENT_STRINGS`. A string missing from that list stays in English without being reported.
3. Add its translation to each `src/i18n/messages/<locale>/*.json`.

Values fill the `{name}` placeholders: `window.obT('Minimum {min} characters ({remaining} remaining)', { min, remaining })`.

**Adding a language:**

1. Add an entry to `LOCALES` in `src/i18n/locales.mjs`: `id` (for example `it-it`), `tag` (`it-IT`), `prefix` (`/it-it`), `og` (`it_IT`), `name` (in that language) and `english` (in English). Routes, the language menu, hreflang, the sitemap and the validation follow from this list.
2. Add the language to the table in `src/i18n/glossary.md`.
3. Create `src/i18n/messages/<id>/messages.json`. `npm run i18n` lists the missing messages.
4. Optionally add post and legal translations in `src/content/posts/<id>/` and `src/content/legal/<id>/`.

**Validation:**

```shell
npm run build                 # pages and .astro/i18n-keys.json
npm run i18n                  # every language and the built pages
npm run i18n -- pt-br de-de   # the sources of those languages only
```

- `npm run build` does not fail on missing messages. It prints `[i18n] N messages are not translated` and the English text is shown. It fails on invalid content, such as front matter that does not match the schema.
- `npm run i18n` checks the messages (placeholders, unused keys, folders of unknown languages), the post and legal translations (front matter, `source_hash`, code, headings, links, inline code, length) and, without a language argument, the built pages (`lang`, canonical, alternates, sitemap). It exits with an error when it finds a problem, and it needs a previous `npm run build`.

## Deploy

A push to `main` runs `.github/workflows/deploy.yml`, which builds the site and
pushes `dist/` to `orbitbits/orbitbits.github.io` using the `DEPLOY_SSH_KEY`
secret. The site also rebuilds when a product repository sends `docs-updated`
(when its docs or installers change on `main`, and at the end of a release), and
CI downloads the documentation and installers from the products' `main` branch
(`DOCS_SOURCE=remote`).

---

## AI-assisted development

This project includes specialized AI agents for frontend, backend, documentation, and code review.
See [DEVELOPMENT-IA.md](./DEVELOPMENT-IA.md) for the full guide on how to use them with opencode.

---

## License

[Creative Commons Attribution 4.0 International](https://github.com/orbitbits/orbitbits.github.io/blob/main/LICENSE) (CC BY 4.0)

© 2026 orbitbits. All rights reserved.
