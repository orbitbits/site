import { getCollection, type CollectionEntry } from 'astro:content';
import { publishedProducts } from './data';
import { parseDate } from './text';

export type Post = CollectionEntry<'posts'>;

export async function publishedPosts(): Promise<Post[]> {
  const posts = await getCollection('posts', (post) => post.data.published !== false);
  return posts.sort((a, b) => parseDate(b.data.date).time - parseDate(a.data.date).time);
}

export async function hasPublishedPosts(): Promise<boolean> {
  return (await publishedPosts()).length > 0;
}

export const postUrl = (post: Post) => `/blog/${post.id}/`;

/** Product an article is about: the `product` front matter, else the name in the title. */
export const postProduct = (post: Post) =>
  publishedProducts.find((item) =>
    post.data.product ? item.key === post.data.product : post.data.title.toLowerCase().includes(item.key),
  );
