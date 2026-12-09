// Keeps automatic translators from changing the brand name.

const BRAND = /OrbitBits/g;
const PROTECTED = '<span class="notranslate" translate="no">OrbitBits</span>';

// Comments, elements whose content is not markup, and single tags.
const MARKUP = /(<!--[\s\S]*?-->|<(?:script|style|textarea|title)\b(?:[^<>"']|"[^"]*"|'[^']*')*>[\s\S]*?<\/(?:script|style|textarea|title)\s*>|<\/?[a-zA-Z!](?:[^<>"']|"[^"]*"|'[^']*')*>)/i;
const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);

const isSkipped = (name, tag) =>
  name === 'svg' || name === 'option' || /\sclass=(["'])(?:(?!\1).)*\bnotranslate\b/.test(tag) || /\stranslate=["']no["']/.test(tag);

/** Wraps every visible brand name inside <body> in a notranslate span. */
export function protectBrand(html) {
  const open = [];
  let inBody = false;

  // With one capturing group, split() puts the markup at the odd positions.
  return html
    .split(new RegExp(MARKUP.source, 'gi'))
    .map((part, index) => {
      if (index % 2 === 0) {
        return inBody && !open.some((element) => element.skip) ? part.replace(BRAND, PROTECTED) : part;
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
