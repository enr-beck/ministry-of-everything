import path from 'node:path';
import { defineConfig } from 'vite';

/* The room server as a single file, so that the server only needs Node and no packages. */
export default defineConfig({
  publicDir: false,
  ssr: { noExternal: true },
  build: {
    ssr: path.join(import.meta.dirname, 'server/main.ts'),
    outDir: 'dist-server',
    emptyOutDir: true,
    target: 'node18',
    rolldownOptions: { output: { entryFileNames: 'rooms.mjs' } },
  },
});
