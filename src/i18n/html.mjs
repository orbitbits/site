// Translation of a rendered page. Templates are written once, in English; this
// rewrites the HTML of the other languages from the message catalogs, keyed by
// the English text. Inline markup becomes placeholders, so catalogs hold text:
//   {0}      an element kept as it is (code, icon, brand, line break)
//   <1>x</1> an inline element whose content is translated (link, emphasis)
//   {#0}     a number
import { hasTranslation } from './content.mjs';
import { CLIENT_STRINGS } from './client.mjs';
import { basePath, isLocalizedPage, localeOfPath, LOCALES } from './locales.mjs';
import { catalog, lookup, translate } from './translate.mjs';

const SITE = 'https://orbitbits.com';

const MARKUP =
  /(<!--[\s\S]*?-->|<(?:script|style|textarea|title)\b(?:[^<>"']|"[^"]*"|'[^']*')*>[\s\S]*?<\/(?:script|style|textarea|title)\s*>|<\/?[a-zA-Z!](?:[^<>"']|"[^"]*"|'[^']*')*>)/i;
const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
const INLINE = new Set(['a', 'abbr', 'b', 'br', 'cite', 'code', 'em', 'i', 'img', 'kbd', 'mark', 'q', 's', 'small', 'span', 'strong', 'sub', 'sup', 'svg', 'time', 'u', 'var', 'wbr']);
const ATTRIBUTES = ['alt', 'aria-label', 'data-button', 'data-label', 'data-title', 'placeholder', 'title'];
const METAS = new Set(['description', 'og:title', 'og:description', 'twitter:title', 'twitter:description']);
// Technical labels that are the same in every language.
const TECHNICAL_CLASSES = /\s(?:ob-tags|blog__tags)\s/;

function parse(html) {
  const root = { name: '', open: '', close: '', children: [] };
  const stack = [root];
  html.split(new RegExp(MARKUP.source, 'gi')).forEach((part, index) => {
    const parent = stack.at(-1);
    if (index % 2 === 0) {
      if (part) parent.children.push(part);
      return;
    }
    const tag = /^<(\/?)([a-zA-Z][\w:-]*)/.exec(part);
    if (!tag) {
      parent.children.push({ name: '!', open: part, close: '', children: [] });
      return;
    }
    const [, closing, rawName] = tag;
    const name = rawName.toLowerCase();
    if (['script', 'style', 'textarea', 'title'].includes(name) && !closing) {
      const open = /^<(?:[^<>"']|"[^"]*"|'[^']*')*>/.exec(part)[0];
      const end = part.lastIndexOf('</');
      parent.children.push({ name, open, close: part.slice(end), children: [part.slice(open.length, end)] });
    } else if (closing) {
      const found = stack.findLastIndex((node) => node.name === name);
      if (found > 0) {
        stack[found].close = part;
        stack.length = found;
      } else {
        parent.children.push({ name: '!', open: part, close: '', children: [] });
      }
    } else {
      const node = { name, open: part, close: '', children: [] };
      parent.children.push(node);
      if (!VOID.has(name) && !part.endsWith('/>')) stack.push(node);
    }
  });
  return root;
}

const serialize = (node) => (typeof node === 'string' ? node : node.open + node.children.map(serialize).join('') + node.close);

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', copy: '©', mdash: '—', ndash: '–', rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”', hellip: '…', rarr: '→', larr: '←', times: '×', middot: '·' };
const decode = (value) =>
  value.replace(/&(#x?[0-9a-f]+|\w+);/gi, (match, name) => {
    if (name[0] !== '#') return ENTITIES[name] ?? match;
    const hex = name[1].toLowerCase() === 'x';
    return String.fromCodePoint(parseInt(name.slice(hex ? 2 : 1), hex ? 16 : 10));
  });
const encode = (value) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const encodeAttribute = (value) => encode(value).replace(/"/g, '&quot;');

const attribute = (open, name) => {
  const match = new RegExp(`\\s${name}=(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`).exec(open);
  return match ? decode(match[1] ?? match[2] ?? match[3]) : undefined;
};
const setAttribute = (open, name, value) => {
  const text = ` ${name}="${encodeAttribute(value)}"`;
  const pattern = new RegExp(`\\s${name}=(?:"[^"]*"|'[^']*'|[^\\s>]+)`);
  return pattern.test(open) ? open.replace(pattern, () => text) : open.replace(/\s*\/?>$/, (end) => `${text}${end}`);
};
const classes = (node) => ` ${attribute(node.open, 'class') ?? ''} `;

/** Text a visitor reads, as opposed to identifiers, numbers and addresses. */
const isText = (key) =>
  /\p{L}{2}/u.test(key.replace(/<\/?\d+>|\{#?\d+\}/g, '')) &&
  !/^(?:https?:|mailto:|[/#$.-])\S*$/.test(key) &&
  !/^\S+@\S+\.\S+$/.test(key) &&
  !/^[a-z0-9]+(?:[-_.][a-z0-9]+)+$/.test(key);

const shorten = (text, length) => (text.length <= length ? text : `${text.slice(0, length - 1).trimEnd()}…`);

/** Translates a plain string, keeping its numbers and surrounding punctuation. */
function translateText(locale, source) {
  const [, before, core, after] = /^([\s:·|–—-]*)([\s\S]*?)(\s*)$/.exec(source);
  const numbers = [];
  const key = core.replace(/\s+/g, ' ').replace(/\d+(?:[.,]\d+)*/g, (number) => `{#${numbers.push(number) - 1}}`);
  if (!isText(key)) return source;
  // Titles and descriptions from the front matter contain their numbers literally.
  const plain = core.replace(/\s+/g, ' ');
  // Meta descriptions are cut off: cut the translation of the full sentence instead.
  if (plain.endsWith('...')) {
    const messages = catalog(locale);
    const full = Object.keys(messages).find((item) => item.startsWith(plain.slice(0, -3)) && item.length > plain.length);
    if (full) return before + shorten(messages[full], plain.length) + after;
  }
  const found = (numbers.length ? catalog(locale)[plain] : undefined) ?? lookup(locale, key);
  if (found === undefined) return source;
  return before + found.replace(/\{#(\d+)\}/g, (match, i) => numbers[i] ?? match) + after;
}

const isOpaque = (node) =>
  ['br', 'code', 'img', 'kbd', 'svg', 'time', 'wbr'].includes(node.name) ||
  node.name === '!' ||
  attribute(node.open, 'translate') === 'no' ||
  attribute(node.open, 'data-i18n') === 'keep' ||
  / notranslate /.test(classes(node)) ||
  !hasText(node);

const hasText = (node) =>
  node.children.some((child) => (typeof child === 'string' ? /\p{L}|\p{N}/u.test(decode(child)) : hasText(child)));

const isInline = (node) => typeof node === 'string' || node.name === '!' || (INLINE.has(node.name) && node.children.every(isInline));

/** Translates a run of text and inline elements as one message. */
function translateRun(context, run) {
  const slots = [];
  const numbers = [];
  const build = (nodes) =>
    nodes
      .map((node) => {
        if (typeof node === 'string') {
          return decode(node)
            .replace(/\s+/g, ' ')
            .replace(/\d+(?:[.,]\d+)*/g, (number) => `{#${numbers.push(number) - 1}}`);
        }
        const index = slots.push(node) - 1;
        if (isOpaque(node)) return `{${index}}`;
        return `<${index}>${build(node.children)}</${index}>`;
      })
      .join('');

  let message = build(run);
  // Icons and spaces around the sentence stay outside the key.
  let head = '';
  let tail = '';
  // Only decoration: code or a brand name at either end belongs to the sentence.
  const decorative = (index) => !hasText(slots[index]) || attribute(slots[index].open, 'data-i18n') === 'keep';
  for (let match; (match = /^(?:\s+|:|\{(\d+)\})/.exec(message)) && (!match[1] || decorative(match[1])); message = message.slice(match[0].length)) head += match[0];
  for (let match; (match = /(?:\s+|\{(\d+)\})$/.exec(message)) && (!match[1] || decorative(match[1])); message = message.slice(0, -match[0].length)) tail = match[0] + tail;

  // Opaque elements still have attributes, and some have content of their own.
  slots.forEach((node) => isOpaque(node) && visit(context, node));

  const restore = (text) =>
    text
      .replace(/\{#(\d+)\}/g, (match, i) => numbers[i] ?? match)
      .split(/(<\/?\d+>|\{\d+\})/)
      .map((part) => {
        const slot = /^(?:<(\/?)(\d+)>|\{(\d+)\})$/.exec(part);
        if (!slot) return encode(part);
        const node = slots[slot[2] ?? slot[3]];
        if (!node) return '';
        if (slot[3] !== undefined) return serialize(node);
        return slot[1] ? node.close : node.open;
      })
      .join('');

  slots.forEach((node) => isOpaque(node) || translateElement(context, node));
  if (!isText(message)) return null;
  // Front matter titles and descriptions are known with their numbers written out.
  const literal = numbers.length ? message.replace(/\{#(\d+)\}/g, (match, i) => numbers[i]) : '';
  const found = (literal && catalog(context.locale.id)[literal]) || lookup(context.locale.id, message);
  if (found === undefined) return null;
  return restore(head) + restore(found) + restore(tail);
}

/** Attributes and links of one element. */
function translateElement(context, node) {
  for (const name of ATTRIBUTES) {
    const value = attribute(node.open, name);
    if (value) node.open = setAttribute(node.open, name, translateText(context.locale.id, value));
  }
  if (node.name === 'a') {
    const href = attribute(node.open, 'href');
    const path = href && /^(?:https:\/\/orbitbits\.com)?(\/(?!\/)[^?#]*)([?#].*)?$/.exec(href);
    if (path) {
      if (isAvailable(context.locale.id, path[1])) node.open = setAttribute(node.open, 'href', `${context.locale.prefix}${path[1]}${path[2] ?? ''}`);
      else if (/\/(?:documentation|license)\//.test(path[1])) node.open = setAttribute(setAttribute(node.open, 'hreflang', 'en'), 'data-english-only', '');
    }
  }
}

function formatDate(context, node) {
  const date = /^(\d{4})-(\d\d)-(\d\d)/.exec(attribute(node.open, 'datetime') ?? '');
  const original = decode(node.children.filter((child) => typeof child === 'string').join('')).trim();
  if (!date || !original) return;
  const long = /^(?:January|February|March|April|May|June|July|August|September|October|November|December) /.test(original);
  const format = new Intl.DateTimeFormat(context.locale.tag, { year: 'numeric', month: long ? 'long' : 'short', day: 'numeric', timeZone: 'UTC' });
  node.children = [encode(format.format(Date.UTC(date[1], date[2] - 1, date[3])))];
}

function translateJsonLd(context, node) {
  const data = JSON.parse(node.children[0]);
  for (const key of ['description', 'headline']) {
    if (data[key]) data[key] = translateText(context.locale.id, data[key]);
  }
  for (const key of ['url', 'mainEntityOfPage']) {
    const path = data[key]?.startsWith?.(`${SITE}/`) && data[key].slice(SITE.length);
    if (path && isAvailable(context.locale.id, path)) data[key] = `${SITE}${context.locale.prefix}${path}`;
  }
  if (data['@type'] !== 'SoftwareApplication') data.inLanguage = context.locale.tag;
  node.children = [JSON.stringify(data).replace(/</g, '\\u003c')];
}

function visit(context, node) {
  if (typeof node === 'string' || node.name === '!') return;
  if (node.name === 'script') {
    if (attribute(node.open, 'type') === 'application/ld+json') translateJsonLd(context, node);
    return;
  }
  // `data-i18n="off"` marks content that is already in the page language.
  const mode = attribute(node.open, 'data-i18n');
  if (mode === 'keep') return;
  translateElement(context, node);
  if (node.name === 'meta') {
    const name = attribute(node.open, 'name') ?? attribute(node.open, 'property');
    const content = attribute(node.open, 'content');
    if (METAS.has(name) && content) node.open = setAttribute(node.open, 'content', translateText(context.locale.id, content));
    return;
  }
  if (node.name === 'time') return formatDate(context, node);
  if (node.name === 'title') {
    node.children = [node.children.join('').split(' | ').map((part) => encode(translateText(context.locale.id, decode(part)))).join(' | ')];
    return;
  }
  if (mode === 'off') {
    node.children.forEach((child) => visitLinks(context, child));
    return;
  }
  if (['code', 'pre', 'style', 'svg', 'textarea'].includes(node.name)) return;
  if (attribute(node.open, 'translate') === 'no' || / notranslate /.test(classes(node)) || TECHNICAL_CLASSES.test(classes(node))) return;

  // Split the children into runs of inline content separated by block elements.
  const output = [];
  let run = [];
  const flush = () => {
    const direct = run.some((child) => typeof child === 'string' && /\p{L}/u.test(decode(child)));
    const translated = direct ? translateRun(context, run) : null;
    if (translated !== null) {
      output.push(translated);
    } else {
      if (!direct) run.forEach((child) => visit(context, child));
      output.push(...run);
    }
    run = [];
  };
  for (const child of node.children) {
    if (isInline(child)) run.push(child);
    else {
      flush();
      visit(context, child);
      output.push(child);
    }
  }
  flush();
  node.children = output;
}

/** Only rewrites links, inside content that is already translated. */
function visitLinks(context, node) {
  if (typeof node === 'string' || node.name === '!') return;
  if (node.name === 'a') {
    const title = attribute(node.open, 'title');
    translateElement(context, node);
    if (title) node.open = setAttribute(node.open, 'title', title);
  }
  node.children.forEach((child) => visitLinks(context, child));
}

/** Whether a page exists in a language. */
export function isAvailable(locale, path) {
  if (!isLocalizedPage(path)) return false;
  const entry = /^\/(blog|legal)\/([a-z0-9-]+)\/?$/.exec(path);
  return !entry || hasTranslation(entry[1] === 'blog' ? 'posts' : 'legal', locale, entry[2]);
}

/** `lang`, hreflang and Open Graph locales, for every page that has versions. */
function describeLanguages(html, locale, path) {
  const available = LOCALES.filter((item) => isAvailable(item.id, path));
  const alternates = available.map((item) => `<link rel="alternate" hreflang="${item.tag}" href="${SITE}${item.prefix}${path}" />`);
  alternates.push(`<link rel="alternate" hreflang="x-default" href="${SITE}${path}" />`);
  const og = [`<meta property="og:locale" content="${locale.og}" />`].concat(
    available.filter((item) => item !== locale).map((item) => `<meta property="og:locale:alternate" content="${item.og}" />`),
  );
  return html
    .replace(/(<html\b[^>]*?\slang=)("[^"]*"|'[^']*'|[^\s>]+)/, `$1"${locale.tag}"`)
    .replace('</head>', () => `${[...alternates, ...og].join('\n')}\n</head>`);
}

export function translatePage(html, pathname) {
  const locale = localeOfPath(pathname);
  const path = basePath(pathname).replace(/\/?$/, '/');
  if (!isLocalizedPage(path)) return html;
  if (locale.id === 'en') return describeLanguages(html, locale, path);

  const document = parse(html);
  visit({ locale }, document);
  let result = serialize(document);
  result = result
    .replace(/(<link rel="canonical" href="|<meta property="og:url" content=")https:\/\/orbitbits\.com\//g, `$1${SITE}${locale.prefix}/`);

  const client = Object.fromEntries(CLIENT_STRINGS.map((source) => [source, translate(locale.id, source)]));
  const json = JSON.stringify(client).replace(/</g, '\\u003c');
  result = result.replace('</body>', () => `<script type="application/json" id="ob-i18n">${json}</script>\n</body>`);
  return describeLanguages(result, locale, path);
}
