import path from 'node:path';
import { defineConfig } from 'vite';

/* Relative paths, so that the build also runs in a subfolder (GitHub Pages: /ministry-of-everything/). */
export default defineConfig({
  base: './',
  build: {
    rolldownOptions: {
      input: {
        game: path.join(import.meta.dirname, 'index.html'),
        ideas: path.join(import.meta.dirname, 'ideas/index.html'),
      },
    },
  },
});
