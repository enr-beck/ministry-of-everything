import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin, transformWithOxc } from 'vite';
import { ROOM_PATH } from './src/room-messages.ts';

/* Puts the service worker into the build, with the list of all files and a version made from their content.
   The same version is in the page, so that it notices when it is outdated (src/pwa.ts). */
const serviceWorker: Plugin = {
  name: 'service-worker',
  apply: 'build',
  async writeBundle(options) {
    const dir = options.dir!;
    const files = readdirSync(dir, { recursive: true, withFileTypes: true })
      .filter((entry) => entry.isFile())
      .map((entry) => path.relative(dir, path.join(entry.parentPath, entry.name)))
      .map((file) => file.split(path.sep).join('/'))
      .sort();
    const file = path.join(import.meta.dirname, 'src/service-worker.ts');
    const { code: source } = await transformWithOxc(readFileSync(file, 'utf8'), file, {
      sourcemap: false,
    });
    const hash = createHash('sha256').update(source);
    for (const file of files) hash.update(file).update(readFileSync(path.join(dir, file)));
    const version = hash.digest('hex').slice(0, 12);
    const page = path.join(dir, 'index.html');
    const html = readFileSync(page, 'utf8');
    const marked = html.replace('name="version" content=""', `name="version" content="${version}"`);
    if (marked === html) throw new Error('index.html: the place for the version is missing');
    writeFileSync(page, marked);
    writeFileSync(
      path.join(dir, 'service-worker.js'),
      `const VERSION = ${JSON.stringify(version)};\nconst FILES = ${JSON.stringify(files)};\n${source}`,
    );
  },
};

/* On the server, Caddy passes this on to the room server. During development "npm run rooms" starts it. */
const proxy = {
  [`^/${ROOM_PATH}$`]: { target: `http://127.0.0.1:${process.env.ROOM_PORT ?? 18431}`, ws: true },
};

/* Whoever closes the page also cuts its connection to the room, which is not an error */
const quietProxy: Plugin = {
  name: 'quiet-proxy',
  configResolved({ logger }) {
    const { error } = logger;
    logger.error = (message, options) => {
      const code = (options?.error as NodeJS.ErrnoException | undefined)?.code;
      const isCut = code === 'ECONNRESET' || code === 'EPIPE';
      if (!isCut || !message.includes('ws proxy')) error(message, options);
    };
  },
};

/* Relative paths, so that the build also runs in a subfolder (GitHub Pages: /ministry-of-everything/). */
export default defineConfig({
  /* The pages live in src, their folders become the addresses. The paths below are relative to it. */
  root: path.join(import.meta.dirname, 'src'),
  base: './',
  publicDir: '../public',
  plugins: [serviceWorker, quietProxy],
  server: { proxy },
  preview: { proxy },
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    rolldownOptions: {
      input: {
        game: path.join(import.meta.dirname, 'src/index.html'),
        howToPlay: path.join(import.meta.dirname, 'src/how-to-play/index.html'),
      },
    },
  },
});
