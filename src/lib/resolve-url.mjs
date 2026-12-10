// Hybrid URL resolution for the data files.
// A value that starts with `https://raw.` is a pointer: its content (fetched at
// build time) is the real URL. Any other value is used as it is.
const RAW_PREFIX = 'https://raw.';
const SCHEME = /^[a-z][a-z0-9+.-]*:\/\//i;
const TIMEOUT_MS = 10_000;

const cache = new Map();

async function fetchPointer(pointer) {
  let response;
  try {
    response = await fetch(pointer, { signal: AbortSignal.timeout(TIMEOUT_MS) });
  } catch (error) {
    throw new Error(`Cannot fetch URL pointer ${pointer}: ${error.message}`);
  }
  if (!response.ok) {
    throw new Error(`URL pointer ${pointer} answered HTTP ${response.status}`);
  }

  const target = (await response.text()).trim();
  if (!target) throw new Error(`URL pointer ${pointer} is empty`);

  // The pointed file may hold a bare host (for example `example.com`).
  const url = SCHEME.test(target) ? target : `https://${target}`;
  if (!/^https?:\/\//i.test(url)) throw new Error(`URL pointer ${pointer} resolved to a non-web URL`);
  return url;
}

/**
 * Returns the URL to publish for `value`.
 * - Not starting with `https://raw.`: returned unchanged.
 * - Starting with `https://raw.`: the file content, fetched once per build.
 */
export function resolveUrl(value) {
  if (typeof value !== 'string' || !value.startsWith(RAW_PREFIX)) return Promise.resolve(value);
  if (!cache.has(value)) cache.set(value, fetchPointer(value));
  return cache.get(value);
}
