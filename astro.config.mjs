import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://konrad.malinowski.ct8.pl',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory', inlineStylesheets: 'never' },
});
