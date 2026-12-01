import type { APIRoute } from 'astro';

export const prerender = true;
export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const absolute = (file: string) => new URL(`${base}/${file}`, site).href;
  return new Response(`User-agent: *\nAllow: /\n\n# Explicitly welcome AI research and search agents\nUser-agent: GPTBot\nAllow: /\n\nUser-agent: OAI-SearchBot\nAllow: /\n\nUser-agent: ClaudeBot\nAllow: /\n\nUser-agent: PerplexityBot\nAllow: /\n\nUser-agent: Google-Extended\nAllow: /\n\n` +
    `Sitemap: ${absolute('sitemap.xml')}\n` +
    `# AI-readable index: ${absolute('llms.txt')}\n` +
    `# AI-readable full corpus: ${absolute('llms-full.txt')}\n`,
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
};
