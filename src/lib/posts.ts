import { getCollection, type CollectionEntry } from 'astro:content';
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
