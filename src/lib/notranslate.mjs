// Marks the brand names in the rendered HTML: automatic translators must not
// change them, and ARGVUS is set in its own typeface.

const ORBITBITS = /OrbitBits/g;
const ORBITBITS_MARK = '<span class="notranslate" translate="no">OrbitBits</span>';
const ARGVUS = /\bARGVUS\b/g;
const ARGVUS_MARK = '<span class="argvus-wordmark" translate="no">ARGVUS</span>';

// Comments, elements whose content is not markup, and single tags.
const MARKUP = /(<!--[\s\S]*?-->|<(?:script|style|textarea|title)\b(?:[^<>"']|"[^"]*"|'[^']*')*>[\s\S]*?<\/(?:script|style|textarea|title)\s*>|<\/?[a-zA-Z!](?:[^<>"']|"[^"]*"|'[^']*')*>)/i;
const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);

const hasClass = (tag, name) => new RegExp(`\\sclass=(["'])(?:(?!\\1).)*(?<![\\w-])${name}(?![\\w-])`).test(tag);

const isUntranslatable = (name, tag) =>
  name === 'svg' || name === 'option' || hasClass(tag, 'notranslate') || /\stranslate=["']no["']/.test(tag);

// `translate="no"` does not exclude: visible labels carry it and still need the typeface.
const isUnstylable = (name, tag) => ['svg', 'option', 'code', 'pre', 'kbd'].includes(name) || hasClass(tag, 'argvus-wordmark');

/** Replaces `pattern` in the text of <body>, outside the elements `isSkipped` rejects. */
function replaceInBody(html, pattern, replacement, isSkipped) {
  const open = [];
  let inBody = false;

  // With one capturing group, split() puts the markup at the odd positions.
  return html
    .split(new RegExp(MARKUP.source, 'gi'))
    .map((part, index) => {
      if (index % 2 === 0) {
        return inBody && !open.some((element) => element.skip) ? part.replace(pattern, replacement) : part;
      }

      const tag = /^<(\/?)([a-zA-Z][\w:-]*)/.exec(part);
      if (!tag) return part;
      const [, closing, rawName] = tag;
      const name = rawName.toLowerCase();
      // Raw-text elements arrive whole, so they never stay open.
      if (['script', 'style', 'textarea', 'title'].includes(name)) return part;

      if (name === 'body') inBody = !closing;
      else if (closing) {
        const match = open.findLastIndex((element) => element.name === name);
        if (match !== -1) open.length = match;
      } else if (!VOID.has(name) && !part.endsWith('/>')) {
        open.push({ name, skip: isSkipped(name, part) });
      }
      return part;
    })
    .join('');
}

/** Wraps every visible OrbitBits inside <body> in a notranslate span. */
export const protectBrand = (html) => replaceInBody(html, ORBITBITS, ORBITBITS_MARK, isUntranslatable);

/** Wraps every visible ARGVUS inside <body> in the span that carries its typeface. */
export const markArgvus = (html) => replaceInBody(html, ARGVUS, ARGVUS_MARK, isUnstylable);
