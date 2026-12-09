// Documentation versioning: every product has independent versions, discovered
// from src/content/docs/<product>/documentation/<version>/.
import { getCollection, type CollectionEntry } from 'astro:content';
import { catalog, products } from './data';

export type Doc = CollectionEntry<'docs'>;

export const docUrl = (doc: Doc) => `/${doc.id}/`;

export async function allDocs(): Promise<Doc[]> {
  // `published: false` in data/catalog.yml also hides the documentation of a product.
  const hidden = new Set(catalog.filter((item) => item.published === false).map((item) => item.key));
  const docs = await getCollection('docs', (doc) => doc.data.published !== false && !hidden.has(doc.data.menu));
  return docs.sort((a, b) => (a.id < b.id ? -1 : 1));
}

/** Pages of one product version, in reading order (`part`, then file name). */
export async function versionDocs(product: string, version: string): Promise<Doc[]> {
  const docs = await allDocs();
  return docs
    .filter((doc) => doc.data.menu === product && doc.data.version === version)
    .sort((a, b) => a.data.part - b.data.part);
}

const compare = (a: string, b: string) => a.localeCompare(b, 'en', { numeric: true });

export async function productVersions(product: string) {
  const docs = await allDocs();
  const all = [...new Set(docs.filter((d) => d.data.doc_product === product).map((d) => d.data.version))]
    .sort(compare)
    .reverse();
  // data/products.yml may pin the current version; otherwise the highest one.
  const pinned = products.doc_versions?.[product]?.current;
  return {
    all,
    current: all.includes(pinned) ? (pinned as string) : all[0],
    basePath: `/${product}/documentation`,
  };
}

/** Products that have documentation, in catalog order, for the product selector. */
export async function docProducts() {
  const docs = await allDocs();
  const withDocs = new Set(docs.map((doc) => doc.data.doc_product));
  return [...catalog]
    .filter((item) => item.published !== false && withDocs.has(item.key))
    .sort((a, b) => a.order - b.order)
    .map((item) => ({ key: item.key, title: item.title, href: `/${item.key}/documentation/` }));
}

/**
 * The same page in every version of a product, for the version selector. A
 * version that lacks the page links to its first page instead.
 */
export async function versionLinks(product: string, page: string) {
  const { all, current, basePath } = await productVersions(product);
  const docs = await allDocs();
  return all.map((version) => {
    const exists = docs.some((doc) => doc.id === `${product}/documentation/${version}${page ? `/${page}` : ''}`);
    return {
      version,
      current: version === current,
      href: exists && page ? `${basePath}/${version}/${page}/` : `${basePath}/${version}/`,
    };
  });
}
