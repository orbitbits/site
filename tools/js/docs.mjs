// Copies the documentation and the installers of every product into the site.
//
// Each product repository keeps all its documentation versions in
// `<path>/<version>/*.md` and its installers (see src/data/documentation.yml). This
// script reads them from the sibling checkout or from GitHub, checks them and writes
// src/content/docs/<product>/documentation/<version>/ and src/installers/<product>/,
// which are not versioned here. The files are copied unchanged; nothing in them is
// executed.
//
//   node tools/js/docs.mjs                 # DOCS_SOURCE=auto
//   DOCS_SOURCE=remote node tools/js/docs.mjs
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const CONFIG = join(ROOT, 'src/data/documentation.yml');
const DOCS_OUTPUT = join(ROOT, 'src/content/docs');
const INSTALLERS_OUTPUT = join(ROOT, 'src/installers');
const VERSION = /^\d+\.\d+\.\d+$/;
const SOURCES = new Set(['auto', 'local', 'remote']);

class DocsError extends Error {}

/** Files below `dir`, as paths relative to it with `/` separators. */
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

/** Access to one product repository, in the sibling checkout or in GitHub. */
function openRepository(config, project, source) {
  const root = resolve(ROOT, config.local_root, project.repository);
  const docsDir = join(root, project.path);

  if (source === 'local' || (source === 'auto' && existsSync(docsDir))) {
    if (!existsSync(docsDir)) throw new DocsError(`${project.product}: ${docsDir} does not exist`);
    console.log(`[docs] ${project.product}: local ${relative(ROOT, root)}`);
    return {
      list: async () => localFiles(docsDir).map((path) => `${project.path}/${path}`),
      read: async (path) => {
        if (!existsSync(join(root, path))) throw new DocsError(`${project.product}: ${path} does not exist`);
        return readFileSync(join(root, path), 'utf8');
      },
      releases: async () => () => true,
    };
  }

  const repo = `${config.owner}/${project.repository}`;
  const api = `https://api.github.com/repos/${repo}/git`;
  const getJson = async (url) => (await fetchOk(url, githubHeaders())).json();
  console.log(`[docs] ${project.product}: github ${repo}@${project.branch}`);
  return {
    list: async () => {
      const tree = await getJson(`${api}/trees/${encodeURIComponent(project.branch)}?recursive=1`);
      if (tree.truncated) throw new DocsError(`${repo}: the file tree is truncated`);
      return tree.tree.filter((item) => item.type === 'blob').map((item) => item.path);
    },
    read: async (path) => {
      const url = `https://raw.githubusercontent.com/${repo}/${encodeURIComponent(project.branch)}/${path}`;
      return (await fetchOk(url, { 'User-Agent': 'orbitbits-site-docs' })).text();
    },
    /** Returns a function that tells whether a version was released. */
    releases: async () => {
      const refs = await getJson(`${api}/matching-refs/tags/v`);
      const tags = new Set(refs.map((item) => item.ref));
      return (version) => tags.has(`refs/tags/v${version}`);
    },
  };
}

/** Reads one project: its documentation, with paths relative to `path`, and its installers. */
async function readProject(config, project, source) {
  const repository = openRepository(config, project, source);
  const [paths, isReleased] = await Promise.all([repository.list(), repository.releases()]);

  const prefix = `${project.path}/`;
  const unreleased = new Set();
  const published = paths.filter((path) => {
    if (!path.startsWith(prefix)) return false;
    const [folder] = path.slice(prefix.length).split('/');
    // Anything that is not a version folder is kept, so that check() reports it.
    if (!VERSION.test(folder) || isReleased(folder)) return true;
    unreleased.add(folder);
    return false;
  });
  for (const version of unreleased) {
    console.warn(`[docs] ${project.product}: ${version} is not published, there is no tag v${version} yet`);
  }

  const [files, installers] = await Promise.all([
    Promise.all(published.map(async (path) => ({ path: path.slice(prefix.length), content: await repository.read(path) }))),
    Promise.all((project.installers ?? []).map(async (path) => ({ path, content: await repository.read(path) }))),
  ]);
  return { product: project.product, files, installers };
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

/** Checks one installer without running it; returns the problems found. */
function checkInstaller({ path, content }) {
  if (!content.trim()) return [`${path}: is empty`];
  if (!path.endsWith('.sh')) return [];
  if (!content.startsWith('#!')) return [`${path}: does not start with "#!"`];
  const { error, status, stderr } = spawnSync('sh', ['-n'], { input: content, encoding: 'utf8' });
  if (error) return [`${path}: could not check the syntax: ${error.message}`];
  return status === 0 ? [] : [`${path}: syntax error: ${stderr.trim()}`];
}

function write(target, content) {
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, content);
}

async function main() {
  const source = process.env.DOCS_SOURCE || 'auto';
  if (!SOURCES.has(source)) throw new DocsError(`DOCS_SOURCE must be auto, local or remote (got "${source}")`);

  const config = parse(readFileSync(CONFIG, 'utf8'));
  const projects = await Promise.all(config.projects.map((project) => readProject(config, project, source)));

  const problems = [];
  for (const { product, files, installers } of projects) {
    if (!files.some((file) => file.path.endsWith('.md'))) problems.push(`${product}: no documentation found`);
    for (const file of files) problems.push(...check(product, file).map((problem) => `${product}: ${problem}`));
    for (const file of installers) problems.push(...checkInstaller(file).map((problem) => `${product}: ${problem}`));
  }
  if (problems.length) throw new DocsError(`invalid files:\n  ${problems.join('\n  ')}`);

  // Nothing is replaced before every product was read and checked.
  for (const folder of [DOCS_OUTPUT, INSTALLERS_OUTPUT]) rmSync(folder, { recursive: true, force: true });
  for (const { product, files, installers } of projects) {
    const markdown = files.filter((file) => file.path.endsWith('.md'));
    for (const file of markdown) write(join(DOCS_OUTPUT, product, 'documentation', file.path), file.content);
    for (const file of installers) write(join(INSTALLERS_OUTPUT, product, basename(file.path)), file.content);

    const versions = new Set(markdown.map((file) => file.path.split('/')[0]));
    const ignored = files.length - markdown.length;
    console.log(
      `[docs] ${product}: ${markdown.length} pages in ${versions.size} versions, ${installers.length} installers` +
        (ignored ? `, ${ignored} non-Markdown files ignored` : ''),
    );
  }
}

main().catch((error) => {
  console.error(`[docs] ${error instanceof DocsError ? error.message : error.stack}`);
  process.exit(1);
});
