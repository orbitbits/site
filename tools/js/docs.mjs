// Copies the documentation of every product into the Starlight collection.
//
// Each product repository keeps all its documentation versions in
// `<path>/<version>/*.md` (see src/data/documentation.yml). This script reads them
// from the sibling checkout or from GitHub, checks the front matter and writes
// src/content/docs/<product>/documentation/<version>/, which is not versioned
// here. The files are copied unchanged; nothing in them is executed.
//
//   node tools/js/docs.mjs                 # DOCS_SOURCE=auto
//   DOCS_SOURCE=remote node tools/js/docs.mjs
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const CONFIG = join(ROOT, 'src/data/documentation.yml');
const OUTPUT = join(ROOT, 'src/content/docs');
const VERSION = /^\d+\.\d+\.\d+$/;
const SOURCES = new Set(['auto', 'local', 'remote']);

class DocsError extends Error {}

/** Markdown files below `dir`, as paths relative to it with `/` separators. */
function localFiles(dir) {
  const files = [];
  const walk = (current) => {
    for (const name of readdirSync(current)) {
      const path = join(current, name);
      if (statSync(path).isDirectory()) walk(path);
      else files.push(relative(dir, path).split(sep).join('/'));
    }
  };
  walk(dir);
  return files;
}

function githubHeaders() {
  const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'orbitbits-site-docs' };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  return headers;
}

async function fetchOk(url, headers) {
  const response = await fetch(url, { headers });
  if (!response.ok) throw new DocsError(`${response.status} ${response.statusText} for ${url}`);
  return response;
}

/** Reads the documentation of one project; returns [{ path, content }] relative to its docs path. */
async function readProject(config, project, source) {
  const localDir = resolve(ROOT, config.local_root, project.repository, project.path);
  const useLocal = source === 'local' || (source === 'auto' && existsSync(localDir));

  if (useLocal) {
    if (!existsSync(localDir)) throw new DocsError(`${project.product}: ${localDir} does not exist`);
    console.log(`[docs] ${project.product}: local ${relative(ROOT, localDir)}`);
    return localFiles(localDir).map((path) => ({ path, content: readFileSync(join(localDir, path), 'utf8') }));
  }

  const repo = `${config.owner}/${project.repository}`;
  console.log(`[docs] ${project.product}: github ${repo}@${project.branch}:${project.path}`);
  const treeUrl = `https://api.github.com/repos/${repo}/git/trees/${encodeURIComponent(project.branch)}?recursive=1`;
  const tree = await (await fetchOk(treeUrl, githubHeaders())).json();
  if (tree.truncated) throw new DocsError(`${repo}: the file tree is truncated`);

  const prefix = `${project.path}/`;
  const paths = tree.tree.filter((item) => item.type === 'blob' && item.path.startsWith(prefix)).map((item) => item.path);
  return Promise.all(
    paths.map(async (path) => {
      const url = `https://raw.githubusercontent.com/${repo}/${encodeURIComponent(project.branch)}/${path}`;
      const content = await (await fetchOk(url, { 'User-Agent': 'orbitbits-site-docs' })).text();
      return { path: path.slice(prefix.length), content };
    }),
  );
}

function frontMatter(content) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  if (!match) return null;
  return parse(match[1]) ?? {};
}

/** Checks one file; returns the problems found. */
function check(product, file) {
  const [version, ...rest] = file.path.split('/');
  if (!rest.length) return [`${file.path}: must be inside a version folder (<version>/${file.path})`];
  if (!VERSION.test(version)) return [`${file.path}: "${version}" is not a version folder (X.Y.Z)`];
  if (!file.path.endsWith('.md')) return [];

  const data = frontMatter(file.content);
  if (!data) return [`${file.path}: missing front matter`];
  const problems = [];
  if (!data.title) problems.push(`${file.path}: missing title`);
  if (String(data.version) !== version) problems.push(`${file.path}: version "${data.version}" does not match the folder ${version}`);
  for (const key of ['menu', 'doc_product']) {
    if (data[key] !== product) problems.push(`${file.path}: ${key} "${data[key]}" should be "${product}"`);
  }
  return problems;
}

async function main() {
  const source = process.env.DOCS_SOURCE || 'auto';
  if (!SOURCES.has(source)) throw new DocsError(`DOCS_SOURCE must be auto, local or remote (got "${source}")`);

  const config = parse(readFileSync(CONFIG, 'utf8'));
  const projects = await Promise.all(config.projects.map(async (project) => [project, await readProject(config, project, source)]));

  const problems = [];
  for (const [project, files] of projects) {
    if (!files.some((file) => file.path.endsWith('.md'))) problems.push(`${project.product}: no documentation found`);
    for (const file of files) problems.push(...check(project.product, file).map((problem) => `${project.product}: ${problem}`));
  }
  if (problems.length) throw new DocsError(`invalid documentation:\n  ${problems.join('\n  ')}`);

  rmSync(OUTPUT, { recursive: true, force: true });
  for (const [project, files] of projects) {
    const markdown = files.filter((file) => file.path.endsWith('.md'));
    const skipped = files.length - markdown.length;
    for (const file of markdown) {
      const target = join(OUTPUT, project.product, 'documentation', file.path);
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, file.content);
    }
    const versions = new Set(markdown.map((file) => file.path.split('/')[0]));
    console.log(`[docs] ${project.product}: ${markdown.length} pages in ${versions.size} versions${skipped ? `, ${skipped} non-Markdown files ignored` : ''}`);
  }
}

main().catch((error) => {
  console.error(`[docs] ${error instanceof DocsError ? error.message : error.stack}`);
  process.exit(1);
});
