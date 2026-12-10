// Published posts and legal pages of one language.
import { getCollection } from 'astro:content';
import { publishedPosts, type Post } from './posts';

/** Posts that exist in a language: all of them in English. */
export async function postsIn(locale: string): Promise<Post[]> {
  const posts = await publishedPosts();
  if (locale === 'en') return posts;
  const translated = new Set((await getCollection('postTranslations')).map((entry) => entry.id));
  return posts.filter((post) => translated.has(`${locale}/${post.id}`));
}

/** The entry whose body is shown: the translation, or the original in English. */
export async function bodyIn(kind: 'postTranslations' | 'legalTranslations', locale: string, original: any) {
  if (locale === 'en') return original;
  const entry = (await getCollection(kind)).find((item) => item.id === `${locale}/${original.id}`);
  if (!entry) throw new Error(`Missing ${locale} translation of ${original.id}`);
  return entry;
}
