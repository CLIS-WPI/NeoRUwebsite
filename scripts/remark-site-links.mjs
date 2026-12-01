import { base } from './deployment.mjs';

// Resolve existing documentation links for both hosting paths, including MDX Cards.
export default function remarkSiteLinks() {
  const rewrite = (href) => typeof href === 'string' && /^\/NeoRUwebsite(?:\/|$)/.test(href)
    ? `${base.replace(/\/$/, '')}${href.slice('/NeoRUwebsite'.length) || '/'}`
    : href;
  const link = (node, ctx) => {
    const href = rewrite(node.url);
    if (href !== node.url) ctx.setField(node, 'url', href);
  };
  const jsx = (node, ctx) => {
    for (const attr of node.attributes ?? []) {
      if (attr.type === 'mdxJsxAttribute' && attr.name === 'href') {
        const href = rewrite(attr.value);
        if (href !== attr.value) ctx.setAttribute(node, 'href', href);
      }
    }
  };
  return { name: 'site-links', link, definition: link, mdxJsxFlowElement: jsx, mdxJsxTextElement: jsx };
}
