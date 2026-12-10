// Turns the colors of the compiled stylesheet into theme variables.
//
// The styles are written once, for the dark theme. Every literal color becomes
// `var(--t-<role>-<hex>, <literal>)`, so the dark theme renders exactly what was
// written. The light value of each variable is derived here, from its role and
// the semantic tokens of src/styles/themes/_tokens.scss. Where the derived value
// is not good enough, src/styles/themes/_light.scss overrides it.

// Left as written: code and terminal surfaces stay dark, cubes are tuned by hand,
// and rules that mention the theme are already theme specific.
const UNTOUCHED =
  /data-theme|theme-toggle|\.cube|\bpre\b|\.highlight(?![\w-])|terminal|console|command|snippet|[.\-_]cli\b|code-block|products__networks/i;

// Panels that stay dark in the light theme: inside them every variable is unset,
// so the colors fall back to what was written.
const DARK_PANELS = [
  '.code-block__container',
  '.products__terminal',
  '.products__networks',
  '.tildr-terminal',
  '.tildr-panel__body',
  '.tildr-install__command',
  '.hero-terminal',
  '[data-key="seedctl"] .hero-stage',
  '[data-key="seedctl"] .terminal-card',
  '[data-key="seedctl"] .video-card',
  '[data-key="seedctl"] .command-wrapper',
];

const COLOR = /#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})(?![\w-])|rgba?\([^()]*\)|(?<![\w-])(?:white|black)(?![\w-])/gi;
const PAGE = [245, 245, 243];

function parseColor(text) {
  const value = text.toLowerCase();
  if (value === 'white') return [255, 255, 255, 1];
  if (value === 'black') return [0, 0, 0, 1];
  if (value.startsWith('#')) {
    let hex = value.slice(1);
    if (hex.length < 6) hex = [...hex].map((c) => c + c).join('');
    const part = (i) => parseInt(hex.slice(i, i + 2), 16);
    return [part(0), part(2), part(4), hex.length === 8 ? part(6) / 255 : 1];
  }
  const parts = value.match(/-?[\d.]+%?/g);
  if (!parts || parts.length < 3 || value.includes('var(')) return null;
  const number = (p, scale) => (p.endsWith('%') ? (parseFloat(p) / 100) * scale : parseFloat(p));
  return [number(parts[0], 255), number(parts[1], 255), number(parts[2], 255), parts[3] ? number(parts[3], 1) : 1];
}

const hex = (rgba) =>
  rgba.map((v, i) => Math.round(i === 3 ? v * 255 : v).toString(16).padStart(2, '0')).join('');

function hsl([r, g, b]) {
  const [x, y, z] = [r / 255, g / 255, b / 255];
  const max = Math.max(x, y, z);
  const min = Math.min(x, y, z);
  const l = (max + min) / 2;
  const d = max - min;
  if (!d) return [0, 0, l, 0];
  const h = max === x ? ((y - z) / d + 6) % 6 : max === y ? (z - x) / d + 2 : (x - y) / d + 4;
  return [h * 60, d / (1 - Math.abs(2 * l - 1)), l, d];
}

function fromHsl(h, s, l) {
  const f = (n) => {
    const k = (n + h / 30) % 12;
    return 255 * (l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1)));
  };
  return [f(0), f(8), f(4)];
}

const luminance = (rgb) =>
  rgb
    .slice(0, 3)
    .map((v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4))
    .reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);

const contrast = (a, b) => {
  const [high, low] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (high + 0.05) / (low + 0.05);
};

const percent = (value) => Math.round(Math.min(1, value) * 100);
const mix = (color, alpha) =>
  alpha >= 0.995 ? color : `color-mix(in srgb, ${color} ${percent(alpha)}%, transparent)`;

/** Colorful enough to be an accent rather than a neutral or a tinted near-black. */
const isAccent = (rgb) => {
  const [, saturation, lightness, chroma] = hsl(rgb);
  return chroma > 0.18 && saturation > 0.3 && lightness > 0.2;
};

/** Light value of a color used in a given role, or null to keep it as written. */
function light(role, rgba) {
  const [r, g, b, a] = rgba;
  const [h, s, l] = hsl(rgba);
  const accent = isAccent(rgba);
  const cyan = accent && h >= 165 && h <= 200;

  if (role === 'fg') {
    if (accent) {
      if (cyan) return 'var(--color-link)';
      if (contrast(rgba, PAGE) >= 4.7) return null;
      let darker = l;
      while (darker > 0.12 && contrast(fromHsl(h, s, darker), PAGE) < 4.7) darker -= 0.02;
      return `#${hex([...fromHsl(h, s, darker), 1]).slice(0, 6)}`;
    }
    if (l < 0.4) return null;
    if (a < 0.35) return mix('var(--color-text)', a);
    if (l > 0.85 && a > 0.85) return 'var(--color-text)';
    return l > 0.62 ? 'var(--color-text-secondary)' : 'var(--color-text-muted)';
  }

  if (role === 'bg') {
    if (accent) return null;
    if (l < 0.04) return mix('var(--color-background-secondary)', a);
    if (l < 0.07) return mix('var(--color-background)', a);
    if (l < 0.35) return mix(a < 0.3 ? 'var(--color-text)' : 'var(--color-surface)', a < 0.3 ? a * 0.35 : a);
    // Faint white overlays are the "glass" surfaces of the dark theme.
    if (l > 0.85 && a <= 0.2) return mix('var(--color-surface)', a * 14);
    return null;
  }

  if (role === 'line') {
    if (accent) return l > 0.7 ? mix('var(--color-link)', a * 1.6) : null;
    if (a >= 0.9) return l > 0.85 || l < 0.35 ? 'var(--color-border)' : null;
    return mix('var(--color-text)', Math.min(0.28, Math.max(0.1, a * 1.3)));
  }

  // Shadows only get softer.
  return `rgba(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)}, ${+(a * 0.35).toFixed(3)})`;
}

function roleOf(property, clippedToText) {
  if (property.startsWith('--')) {
    if (/bg|background|surface/.test(property)) return 'bg';
    if (/border|line/.test(property)) return 'line';
    if (/text|fg|muted|heading|body/.test(property)) return 'fg';
    return null;
  }
  if (/^(color|fill|stroke|caret-color|-webkit-text-fill-color|text-decoration-color)$/.test(property)) return 'fg';
  if (/^background(-color|-image)?$/.test(property)) return clippedToText ? 'fg' : 'bg';
  if (/^(border|outline|column-rule)/.test(property) && !/radius|width|style|spacing|collapse/.test(property)) return 'line';
  if (/shadow$/.test(property)) return 'shadow';
  return null;
}

/** Splits minified or expanded CSS into a tree of `{ prelude, children }` and statements. */
function parse(css) {
  const root = { children: [] };
  const stack = [root];
  let buffer = '';
  let quote = '';
  let parens = 0;
  for (let i = 0; i < css.length; i += 1) {
    const char = css[i];
    if (quote) {
      buffer += char;
      if (char === '\\') buffer += css[(i += 1)] ?? '';
      else if (char === quote) quote = '';
    } else if (char === '/' && css[i + 1] === '*') {
      i = css.indexOf('*/', i + 2) + 1;
    } else if (char === '"' || char === "'") {
      quote = char;
      buffer += char;
    } else if (char === '(') {
      parens += 1;
      buffer += char;
    } else if (char === ')') {
      parens -= 1;
      buffer += char;
    } else if (char === '{') {
      const node = { prelude: buffer.trim(), children: [] };
      stack.at(-1).children.push(node);
      stack.push(node);
      buffer = '';
    } else if (char === '}' || (char === ';' && parens === 0)) {
      if (buffer.trim()) stack.at(-1).children.push(buffer.trim());
      buffer = '';
      if (char === '}') stack.pop();
    } else {
      buffer += char;
    }
  }
  if (buffer.trim()) root.children.push(buffer.trim());
  return root.children;
}

const serialize = (nodes) =>
  nodes
    .map((node, index) => {
      if (typeof node === 'string') return index < nodes.length - 1 ? `${node};` : node;
      return `${node.prelude}{${serialize(node.children)}}`;
    })
    .join('');

const split = (statement) => {
  const colon = statement.indexOf(':');
  return [statement.slice(0, colon).trim(), statement.slice(colon + 1)];
};

function themeRule(rule, variables) {
  const declarations = rule.children.filter((child) => typeof child === 'string');
  const clipped = declarations.some((d) => /background-clip\s*:\s*text/.test(d));
  // Text on an accent fill keeps its color, because the fill stays in the light theme.
  const onAccent = declarations.some((d) => {
    const [property, value] = split(d);
    return /^background/.test(property) && !clipped && (value.match(COLOR) ?? []).some((text) => {
      const color = parseColor(text);
      return color && color[3] > 0.6 && isAccent(color);
    });
  });

  rule.children = rule.children.map((child) => {
    if (typeof child !== 'string') return child;
    const [property, value] = split(child);
    const role = roleOf(property, clipped);
    if (!role || (role === 'fg' && onAccent) || value.includes('url(')) return child;
    const themed = value.replace(COLOR, (text) => {
      const color = parseColor(text);
      if (!color || color[3] === 0) return text;
      const replacement = light(role, color);
      if (!replacement) return text;
      const name = `--t-${role}-${hex(color)}`;
      variables.set(name, replacement);
      return `var(${name}, ${text})`;
    });
    return `${property}:${themed}`;
  });
}

function walk(nodes, variables, untouched) {
  for (const node of nodes) {
    if (typeof node === 'string') continue;
    const skip = untouched || UNTOUCHED.test(node.prelude);
    if (node.children.some((child) => typeof child !== 'string')) walk(node.children, variables, skip);
    if (!skip && !node.prelude.startsWith('@')) themeRule(node, variables);
  }
}

export function themeCss(css) {
  const tree = parse(css);
  const variables = new Map();
  walk(tree, variables, false);
  const definitions = [...variables].map(([name, value]) => `${name}:${value}`).join(';');
  const reset = [...variables.keys()].map((name) => `${name}:initial`).join(';');
  return `${serialize(tree)}:root[data-theme="light"]{${definitions}}:root[data-theme="light"] :is(${DARK_PANELS.join(',')}){${reset}}`;
}
