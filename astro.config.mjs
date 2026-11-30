// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const isGitHubPages = process.env.GITHUB_PAGES === 'true';

// https://astro.build/config
export default defineConfig({
  site: isGitHubPages ? 'https://alterashy.github.io' : undefined,
  base: isGitHubPages ? '/personal-portofolio-web' : '/',
  vite: {
    plugins: [tailwindcss()],
  },
});
