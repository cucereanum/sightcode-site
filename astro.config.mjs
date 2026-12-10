// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages project site: https://<user>.github.io/<repo>/
// If the repo gets another name, change `base`. With a custom domain, set `site` to it and `base` to '/'.
export default defineConfig({
  site: 'https://cucereanum.github.io',
  base: '/sightcode-site',
  trailingSlash: 'ignore',
});
