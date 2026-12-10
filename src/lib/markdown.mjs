// Markdown behaviour carried over from the previous kramdown pipeline, so that
// existing content, heading anchors and styles keep working unchanged.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import hljs from 'highlight.js/lib/core';
import bash from 'highlight.js/lib/languages/bash';
import dos from 'highlight.js/lib/languages/dos';
import ini from 'highlight.js/lib/languages/ini';
import json from 'highlight.js/lib/languages/json';
import { visit } from 'unist-util-visit';
import { parse } from 'yaml';
import { translate } from '../i18n/translate.mjs';

hljs.registerLanguage('bash', bash);
hljs.registerLanguage('dos', dos);
hljs.registerLanguage('ini', ini);
hljs.registerLanguage('json', json);

const data = (name) => parse(readFileSync(join(process.cwd(), 'src/data', `${name}.yml`), 'utf8'));

function variables(locale) {
  const base = data('base');
  const projects = data('projects');
  return {
    site_title: base.title.text,
    email: base.email,
    url_full: 'https://orbitbits.com',
    'site.url': 'https://orbitbits.com',
    'site.data.base.github.user': base.github.user,
    'site.data.projects.argvus.url': projects.argvus.url,
    'site.data.projects.argvus.repository': projects.argvus.repository,
    'site.data.projects.argvus.statement': translate(locale, projects.argvus.statement),
  };
}

/** Expands the `{{ variable }}` and `{% ... %}` markers used inside content files. */
export function expandContent(source, path = '') {
  // Translated files live in a folder named after the language.
  const locale = /[\\/]content[\\/](?:posts|legal)[\\/]([a-z]{2}-[a-z]{2})[\\/]/.exec(path)?.[1] ?? 'en';
  const values = variables(locale);
  const versions = data('products').versions;
  return source
    .replace(/\{%-?\s*include assign\.liquid\s*-?%\}/g, '')
    .replace(/\{%-?\s*assign site_title = base_data\.title\.text\s*-?%\}/g, '')
    .replace(/\{%-?\s*rawfile [^%]*%\}/g, '')
    .replace(/\{%-?\s*include version name="([\w-]+)"\s*-?%\}/g, (_, name) => {
      const found = versions.find((item) => item.name === name);
      if (!found) throw new Error(`Unknown product version: ${name}`);
      return found.version;
    })
    .replace(/\{%-?\s*include markdown\/details(?:\s+summary="([^"]*)")?\s*-?%\}/g, (_, summary = '') =>
      `<div id="details-start" class="details-start" data-summary="${summary.replace(/&/g, '&amp;').replace(/</g, '&lt;')}"></div>`)
    .replace(/\{%-?\s*include markdown\/enddetails\s*-?%\}/g, '<div class="details-end"></div>')
    .replace(/\{%-?\s*include markdown\/tabs\s*-?%\}/g, '<div id="tabs-start" class="tabs-start" aria-hidden="true"></div>')
    .replace(/\{%-?\s*include markdown\/endtabs\s*-?%\}/g, '<div class="tabs-end" aria-hidden="true"></div>')
    .replace(/\{\{\s*([\w.]+)\s*\}\}/g, (_, key) => {
      if (!(key in values)) throw new Error(`Unknown content variable: ${key}`);
      return values[key];
    });
}

/** Runs {@link expandContent} before parsing, so variables work in links and code too. */
export function remarkContentVariables() {
  const parser = this.parser;
  // The colon of `{:...}` is escaped so it is not read as a directive (`:target`).
  this.parser = (document, file) =>
    parser(expandContent(String(document), file?.path).replace(/(\]\([^)\n]*\)\{)(?=:)/g, '$1\\'), file);
}

/** kramdown inline attribute lists: `[text](url){:.class key="value"}`. */
export function remarkAttributeLists() {
  return (tree) => {
    visit(tree, (node) => {
      if (!Array.isArray(node.children)) return;
      for (let i = 1; i < node.children.length; i += 1) {
        const text = node.children[i];
        const target = node.children[i - 1];
        if (text.type !== 'text' || !['link', 'image'].includes(target.type)) continue;
        // Escapes such as `\_` split the list into several text nodes.
        while (node.children[i + 1]?.type === 'text' && !text.value.includes('}')) {
          text.value += node.children.splice(i + 1, 1)[0].value;
        }
        const match = /^\{:\s*([^}]*)\}/.exec(text.value);
        if (!match) continue;
        const properties = {};
        // Smartypants runs first and may have turned `--` inside class names into dashes.
        const list = match[1].replace(/—/g, '---').replace(/–/g, '--');
        for (const [, cls, key, value] of list.matchAll(
          /\.([\w-]+)|([\w-]+)=["'“”‘’]([^"'“”‘’]*)["'“”‘’]/g,
        )) {
          if (cls) (properties.className ??= []).push(cls);
          else properties[key] = value;
        }
        target.data = { ...target.data, hProperties: { ...target.data?.hProperties, ...properties } };
        text.value = text.value.slice(match[0].length);
      }
    });
  };
}

const definitionNode = (hName, children) => ({ type: 'paragraph', data: { hName }, children });

/** kramdown definition lists: a term line followed by `:   definition`. */
function definition(paragraph) {
  if (paragraph.type !== 'paragraph') return null;
  for (const [index, child] of paragraph.children.entries()) {
    const match = child.type === 'text' && /\n:[ \t]+/.exec(child.value);
    if (!match) continue;
    const before = { type: 'text', value: child.value.slice(0, match.index) };
    const after = { type: 'text', value: child.value.slice(match.index + match[0].length) };
    return [
      definitionNode('dt', [...paragraph.children.slice(0, index), before].filter((n) => n.value !== '')),
      definitionNode('dd', [after, ...paragraph.children.slice(index + 1)].filter((n) => n.value !== '')),
    ];
  }
  return null;
}

export function remarkDefinitionLists() {
  return (tree) => {
    visit(tree, (node) => {
      if (!Array.isArray(node.children) || node.data?.hName === 'dl') return;
      const children = [];
      for (const child of node.children) {
        const items = definition(child);
        if (!items) children.push(child);
        else if (children.at(-1)?.data?.hName === 'dl') children.at(-1).children.push(...items);
        else children.push(definitionNode('dl', items));
      }
      node.children = children;
    });
  };
}

const textOf = (node) =>
  node.type === 'text' ? node.value : (node.children ?? []).map(textOf).join('');

/** Same algorithm as kramdown-parser-gfm, which produced the published anchors. */
function headingId(text) {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{Nd}\p{Pc}\- \t]/gu, '')
    .replace(/[ \t]/g, '-');
}

// Translated posts and legal pages keep the heading ids of the English original,
// so anchors and links keep working in every language.
function originalHeadings(path = '') {
  const match = /^(.*[\\/]content[\\/](?:posts|legal))[\\/][a-z]{2}-[a-z]{2}[\\/]([^\\/]+)\.md$/.exec(path);
  if (!match) return null;
  const [, root, slug] = match;
  const file = readdirSync(root).find((name) => name.replace(/^\d{4}-\d\d-\d\d-/, '') === `${slug}.md`);
  if (!file) return null;
  return readFileSync(join(root, file), 'utf8')
    .replace(/^(```|~~~)[\s\S]*?^\1/gm, '')
    .split('\n')
    .map((line) => /^#{1,6}\s+(.*?)\s*#*$/.exec(line)?.[1])
    .filter(Boolean)
    .map((text) => text.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[`*]/g, ''));
}

export function rehypeKramdownIds() {
  return (tree, file) => {
    const seen = new Map();
    const english = originalHeadings(file.path);
    let heading = 0;
    visit(tree, 'element', (node) => {
      if (!/^h[1-6]$/.test(node.tagName) || node.properties.id) return;
      // Smart punctuation is applied after kramdown computes ids. Dashes need no
      // reversal: content writes them literally and non-letters are dropped.
      const raw = (english?.[heading++] ?? textOf(node))
        .replace(/[“”]/g, '"')
        .replace(/[‘’]/g, "'")
        .replace(/…/g, '...');
      const id = headingId(raw);
      const count = seen.get(id);
      seen.set(id, count === undefined ? 1 : count + 1);
      node.properties.id = count === undefined ? id : `${id}-${count}`;
    });
  };
}

// highlight.js scopes mapped to the Rouge token classes styled in `_highlight.scss`.
const LANGUAGES = {
  sh: ['bash', {}],
  shell: ['bash', {}],
  bash: ['bash', {}],
  batch: ['dos', {}],
  toml: ['ini', { section: 'nn', attr: 'py' }],
  json: ['json', { attr: 'nl', string: 's2', punctuation: 'p', number: 'mi' }],
};
const TOKENS = {
  comment: 'c',
  built_in: 'nb',
  keyword: 'k',
  string: 's',
  variable: 'nv',
  number: 'mi',
  literal: 'kc',
  attr: 'na',
  section: 'nn',
  punctuation: 'p',
  operator: 'o',
  meta: 'c',
  subst: 'si',
  'char escape_': 'se',
};

/** Colours shell flags and operators, which highlight.js leaves as plain text. */
function shellTokens(html) {
  let depth = 0;
  return html
    .split(/(<[^>]+>)/)
    .map((part) => {
      if (part.startsWith('<')) {
        depth += part.startsWith('</') ? -1 : 1;
        return part;
      }
      if (depth > 0) return part;
      return part.replace(
        /((?:&amp;)+)|(&#?\w+;)|(?<=^|\s)(-{1,2}[A-Za-z][\w-]*)|([()[\]|;]+)/g,
        (match, ampersand, entity, flag, operator) => {
          if (entity) return match;
          return `<span class="${flag ? 'nt' : 'o'}">${ampersand ?? flag ?? operator}</span>`;
        },
      );
    })
    .join('');
}

function highlight(code, language) {
  const entry = LANGUAGES[language];
  if (!entry) return null;
  const [name, overrides] = entry;
  const classes = { ...TOKENS, ...overrides };
  const html = hljs
    .highlight(code, { language: name })
    .value.replace(/<span class="([^"]+)">/g, (_, scope) => {
      const key = scope.replace(/hljs-/g, '').replace(/ [a-z]+_$/, '');
      return `<span class="${classes[scope.replace(/hljs-/g, '')] ?? classes[key] ?? 'n'}">`;
    });
  return name === 'bash' || name === 'dos' ? shellTokens(html) : html;
}

const escapeCode = (value) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const isDocumentation = (file) => /[\\/]src[\\/]content[\\/]docs[\\/]/.test(String(file?.path ?? ''));

/**
 * Starlight shows the page title as the <h1>. Many documentation pages open with
 * a heading that repeats it; that first heading is dropped when rendering (the
 * Markdown files stay as published).
 */
export function rehypeDocumentationTitle() {
  return (tree, file) => {
    if (!isDocumentation(file)) return;
    const title = String(file.data?.astro?.frontmatter?.title ?? '').trim().toLowerCase();
    const index = tree.children.findIndex((node) => node.type === 'element');
    const first = tree.children[index];
    if (title && first && /^h[1-6]$/.test(first.tagName) && textOf(first).trim().toLowerCase() === title) {
      tree.children.splice(index, 1);
    }
  };
}

/** Emits the same wrapper markup as Rouge; the copy button and styles depend on it. */
export function rehypeRougeMarkup() {
  return (tree, file) => {
    // Documentation pages use Starlight's code blocks (Expressive Code).
    if (isDocumentation(file)) return;
    visit(tree, 'element', (node, index, parent) => {
      if (node.tagName === 'pre' && node.children[0]?.tagName === 'code') {
        const code = node.children[0];
        const language =
          (code.properties.className ?? [])
            .map((name) => /^language-(.+)$/.exec(name)?.[1])
            .find(Boolean) ?? 'plaintext';
        const source = textOf(code);
        const body = highlight(source, language) ?? escapeCode(source);
        parent.children[index] = {
          type: 'raw',
          value:
            `<div class="language-${language} highlighter-rouge"><div class="highlight">` +
            `<pre class="highlight"><code>${body}</code></pre></div></div>`,
        };
        return;
      }
      if (node.tagName === 'code' && parent?.tagName !== 'pre') {
        node.properties.className = ['language-plaintext', 'highlighter-rouge'];
      }
    });
  };
}
