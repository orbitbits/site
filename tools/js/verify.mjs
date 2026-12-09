// Checks dist/: internal links, assets and anchors. With a directory argument, also
// compares every page with a previous build of the site (URLs, SEO, ids, scripts, text).
//   npm run verify [-- /path/to/previous/build]
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const dist = "dist";
const previous = process.argv[2];

const list = (root) =>
  readdirSync(root, { recursive: true })
    .map((file) => file.replaceAll("\\", "/"))
    .filter((file) => statSync(join(root, file)).isFile())
    .sort();

const entities = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
const decode = (value) =>
  value.replace(/&(#x?[0-9a-f]+|\w+);/gi, (match, name) => {
    if (name[0] !== "#") return entities[name] ?? match;
    const hex = name[1].toLowerCase() === "x";
    return String.fromCodePoint(parseInt(name.slice(hex ? 2 : 1), hex ? 16 : 10));
  });

const stripCode = (html) => html.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/g, " ");

function tags(html, name) {
  const found = html.replace(/(<script\b[^>]*>)[\s\S]*?<\/script>/g, "$1</script>").matchAll(
    new RegExp(`<${name}(?=[\\s/>])((?:[^>"']|"[^"]*"|'[^']*')*)>`, "g"),
  );
  return [...found].map((match) =>
    Object.fromEntries(
      [...match[1].matchAll(/([^\s=/"'>]+)(?:=(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g)].map((a) => [
        a[1].toLowerCase(),
        decode(a[2] ?? a[3] ?? a[4] ?? ""),
      ]),
    ),
  );
}

function describe(html) {
  const all = tags(html, "[a-zA-Z][\\w-]*");
  // Inline highlight spans are removed first so they do not introduce spaces.
  const body = stripCode(html.slice(html.indexOf("<body"))).replace(/<\/?span[^>]*>/g, "")
    // The old table of contents dropped parts of headings with inline code.
    .replace(/<ul[^>]*id="?toc-list-doc[\s\S]*?<\/ul>/, "");
  return {
    title: decode(/<title>([\s\S]*?)<\/title>/.exec(html)?.[1].trim() ?? ""),
    meta: tags(html, "meta")
      .map((m) => `${m.name ?? m.property ?? m["http-equiv"] ?? "charset"}=${m.content ?? m.charset}`)
      .sort(),
    links: tags(html, "link")
      .filter((l) => !l.href?.startsWith("/_astro/"))
      .map((l) => `${l.rel} ${l.href}`)
      .sort(),
    rootAttributes: [...tags(html, "html"), ...tags(html, "body")].map((a) =>
      Object.entries(a)
        .filter(([key]) => ["lang", "id", "class", "data-key", "data-theme"].includes(key))
        .sort()
        .join(" "),
    ),
    scripts: tags(html, "script")
      .filter((s) => s.src && !s.src.startsWith("/_astro/"))
      .map((s) => s.src),
    ids: all.filter((a) => a.id).map((a) => a.id).sort(),
    hrefs: tags(html, "a").map((a) => a.href ?? ""),
    images: tags(html, "img").map((a) => `${a.src} | ${a.alt ?? ""}`),
    classes: [...new Set(all.flatMap((a) => (a.class ?? "").split(/\s+/).filter(Boolean)))].sort(),
    text: decode(body.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim(),
  };
}

const problems = [];
const report = (page, message) => problems.push(`${page}: ${message}`);

// --- Internal links and anchors -------------------------------------------------
const files = list(dist);
const pages = files.filter((file) => file.endsWith(".html"));
const html = new Map(pages.map((page) => [page, readFileSync(join(dist, page), "utf8")]));

const resolve = (path) => {
  const clean = decodeURIComponent(path).replace(/^\//, "");
  return [clean, join(clean, "index.html")].find(
    (candidate) => existsSync(join(dist, candidate)) && statSync(join(dist, candidate)).isFile(),
  );
};

for (const [page, source] of html) {
  const url = new URL(page.replace(/index\.html$/, ""), "https://orbitbits.com/");
  const references = [
    ...tags(source, "a").map((t) => t.href),
    ...tags(source, "link").map((t) => t.href),
    ...tags(source, "img").map((t) => t.src),
    ...tags(source, "script").map((t) => t.src),
  ];
  for (const reference of references) {
    if (!reference || /^(mailto|tel|data|javascript):/.test(reference)) continue;
    const target = new URL(reference, url);
    if (target.origin !== url.origin) continue;
    const file = resolve(target.pathname);
    if (!file) report(page, `broken link ${reference}`);
    else if (target.hash.length > 1 && html.has(file)) {
      const anchor = decodeURIComponent(target.hash.slice(1));
      if (!tags(html.get(file), "[a-zA-Z][\\w-]*").some((a) => a.id === anchor || a.name === anchor))
        report(page, `missing anchor ${reference}`);
    }
  }
}

// --- Comparison with a previous build -------------------------------------------
if (previous) {
  for (const file of list(previous)) {
    if (!files.includes(file)) report(file, "missing from dist");
  }
  for (const [page, source] of html) {
    if (!existsSync(join(previous, page))) continue;
    const before = describe(readFileSync(join(previous, page), "utf8"));
    const after = describe(source);
    for (const key of Object.keys(before)) {
      if (JSON.stringify(before[key]) === JSON.stringify(after[key])) continue;
      if (typeof before[key] === "string") {
        let at = 0;
        while (before[key][at] === after[key][at]) at++;
        const cut = (value) => JSON.stringify(value.slice(Math.max(0, at - 40), at + 60));
        report(page, `${key} differs: ${cut(before[key])} -> ${cut(after[key])}`);
      } else {
        const only = (a, b) => a.filter((item) => !b.includes(item)).slice(0, 6);
        report(
          page,
          `${key} differs: -${JSON.stringify(only(before[key], after[key]))} +${JSON.stringify(only(after[key], before[key]))}`,
        );
      }
    }
  }
}

console.log(problems.join("\n"));
console.log(`\n${pages.length} pages checked, ${problems.length} differences or problems`);
process.exitCode = problems.length ? 1 : 0;
