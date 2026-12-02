// The production website is served at the domain root on Cloudflare Workers
// and Pages. Only GitHub Actions builds use the repository subdirectory.
const githubPages = process.env.GITHUB_ACTIONS === 'true'
  && process.env.CF_PAGES !== '1'
  && process.env.WORKERS_CI !== '1';

export const site = (process.env.SITE_URL || (githubPages
  ? 'https://clis-wpi.github.io'
  : 'https://neoru.io')).replace(/\/$/, '');
export const base = githubPages ? '/NeoRUwebsite/' : '/';
