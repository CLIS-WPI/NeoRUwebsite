// Keep the existing GitHub Pages build while serving Cloudflare at the domain root.
// Set SITE_URL when attaching a custom domain so canonical URLs follow it.
const cloudflare = process.env.CF_PAGES === '1';
export const site = (process.env.SITE_URL || (cloudflare
  ? 'https://neoruwebsite.pages.dev'
  : 'https://clis-wpi.github.io')).replace(/\/$/, '');
export const base = cloudflare ? '/' : '/NeoRUwebsite/';
