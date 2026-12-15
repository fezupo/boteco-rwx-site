import { defineConfig } from 'astro/config';

// GitHub Pages serve o site em /<repo>/; Cloudflare Pages e o dev local, na raiz.
// SITE_BASE e SITE_URL permitem trocar de hospedagem sem mexer no código.
const isPagesBuild = process.env.GITHUB_PAGES === 'true';
const repository = process.env.GITHUB_REPOSITORY?.split('/')[1] ?? 'boteco-rwx-site';

export default defineConfig({
  output: 'static',
  site: process.env.SITE_URL ?? (isPagesBuild ? 'https://fezupo.github.io' : undefined),
  base: process.env.SITE_BASE ?? (isPagesBuild ? `/${repository}` : '/'),
});
