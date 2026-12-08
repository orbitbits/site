import type { APIRoute, GetStaticPaths } from 'astro';
import { renderScript } from '../../../lib/scripts';

const sources = import.meta.glob('../../../scripts/*.js', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;
const scripts = Object.fromEntries(
  Object.entries(sources).map(([path, source]) => [path.split('/').pop()!.replace(/\.js$/, ''), source]),
);

export const getStaticPaths: GetStaticPaths = () => Object.keys(scripts).map((name) => ({ params: { name } }));

export const GET: APIRoute = ({ params }) =>
  new Response(renderScript(scripts[params.name!]), { headers: { 'Content-Type': 'text/javascript; charset=utf-8' } });
