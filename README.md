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
| `npm run dev` | Development server on `http://localhost:4000` |
| `npm run stop` | Stop a running development server |
| `npm run check` | Type check (`astro check`) |
| `npm run build` | Production build into `dist/` (styles, Astro, minification) |
| `npm run preview` | Serves the last build |
| `npm run verify` | Checks internal links and anchors of `dist/` |
| `npm run verify -- <dir>` | Also compares `dist/` with a previous build |
| `npm run commit` / `npm run push` | Automatic commit and push |

The build downloads each product `LICENSE` from GitHub and fails if that is not possible.

## Layout

| Path | Content |
|------|---------|
| `src/data/*.yml` | Texts, menus, products, versions and settings |
| `src/pages/` | Institutional and product pages, feeds and search indexes |
| `src/layouts/`, `src/components/` | Page structure |
| `src/components/starlight/` | Documentation layout (Starlight overrides) |
| `src/content/docs/<product>/documentation/<version>/` | Versioned documentation |
| `src/content/posts/`, `legal/`, `licenses/` | Blog, legal and license pages |
| `src/styles/` | Dart Sass, compiled to `/assets/css/styles.css` |
| `src/scripts/` | Browser scripts that receive build-time values (`__NAME__`) |
| `src/installers/<product>/` | Installers published at `/<product>/` |
| `src/integrations.mjs` | Redirect pages, `sitemap.xml` and installers |
| `public/` | Files published unchanged |

The ARGVUS website is a separate project ([argvus.orbitbits.com](https://argvus.orbitbits.com)).

## Content

**Blog post:** add `src/content/posts/YYYY-MM-DD-slug.md`, copying the front matter of an existing post. It is published at `/blog/slug/`.

**Documentation version:** copy the folder of the latest version to
`src/content/docs/<product>/documentation/<new-version>/` and set `version` in
every file. The highest version becomes the current one, unless
`src/data/products.yml` pins `doc_versions.<product>.current`. The
`/<product>/documentation/` URLs redirect to it. Published versions are
historical records: do not rewrite them.

**Pages of a version:** `part` sets the order and `section` the sidebar group.

**Content variables:** `{{ site_title }}`, `{{ email }}` and
`{% include version name="tildr" %}` are expanded in Markdown files
(see `src/lib/markdown.mjs`; an unknown variable fails the build).

## Deploy

A push to `main` runs `.github/workflows/deploy.yml`, which builds the site and
pushes `dist/` to `orbitbits/orbitbits.github.io` using the `DEPLOY_SSH_KEY`
secret.

---

## AI-assisted development

This project includes specialized AI agents for frontend, backend, documentation, and code review.
See [DEVELOPMENT-IA.md](./DEVELOPMENT-IA.md) for the full guide on how to use them with opencode.

---

## License

[Creative Commons Attribution 4.0 International](https://github.com/orbitbits/orbitbits.github.io/blob/main/LICENSE) (CC BY 4.0)

© 2026 orbitbits. All rights reserved.
