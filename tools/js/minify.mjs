// author: William C. Canin
// Post-build step: minifies the JavaScript and HTML of dist/ and optimizes images.
import os from "node:os";

if (!globalThis.navigator) {
  globalThis.navigator = { hardwareConcurrency: os.cpus().length };
}

import { Transformer } from "@napi-rs/image";
import { build as esbuild } from "esbuild";
import { minify as htmlMinify } from "html-minifier-terser";
import { promises as fs } from "node:fs";
import path from "node:path";

const buildDir = "dist";

async function files(pattern) {
  return Array.fromAsync(fs.glob(`${buildDir}/${pattern}`));
}

async function minifyJavaScript() {
  const entryPoints = await files("assets/js/**/*.js");
  if (!entryPoints.length) return;

  await esbuild({
    entryPoints,
    outdir: `${buildDir}/assets/js`,
    minify: true,
    allowOverwrite: true,
    bundle: false,
  });
  console.log(`JavaScript: ${entryPoints.length} files minified`);
}

async function minifyHtml() {
  const pages = await files("**/*.html");

  await Promise.all(
    pages.map(async (file) => {
      const content = await fs.readFile(file, "utf8");
      const minified = await htmlMinify(content, {
        collapseWhitespace: true,
        removeComments: true,
        minifyCSS: false,
        minifyJS: false,
      });
      await fs.writeFile(file, minified);
    }),
  );
  console.log(`HTML: ${pages.length} files minified`);
}

// Re-encodes each image in place and writes the .webp/.avif variants used by <picture>.
async function minifyImages() {
  const images = await files("assets/images/**/*.{jpg,jpeg,png}");

  await Promise.all(
    images.map(async (file) => {
      const transformer = new Transformer(await fs.readFile(file));
      const jpeg = await transformer.jpeg(75);
      const webp = await transformer.webp(75);
      const avif = await transformer.avif({ quality: 50, speed: 4 });
      const base = path.join(path.dirname(file), path.basename(file, path.extname(file)));

      await fs.writeFile(file, jpeg);
      await fs.writeFile(`${base}.webp`, webp);
      await fs.writeFile(`${base}.avif`, avif);
    }),
  );
  console.log(`Images: ${images.length} files optimized`);
}

await minifyJavaScript();
await minifyHtml();
await minifyImages();
