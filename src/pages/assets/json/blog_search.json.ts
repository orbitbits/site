import type { APIRoute } from 'astro';
import { postUrl, publishedPosts } from '../../../lib/posts';

export const GET: APIRoute = async () => {
  const posts = await publishedPosts();
  const index = posts.map((post) => ({ title: post.data.title, tags: post.data.tags.join(', '), url: postUrl(post) }));
  return new Response(JSON.stringify(index), { headers: { 'Content-Type': 'application/json' } });
};
