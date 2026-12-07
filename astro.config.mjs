import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://decant.link',
  output: 'static',
  trailingSlash: 'never',
  devToolbar: { enabled: false },
});
