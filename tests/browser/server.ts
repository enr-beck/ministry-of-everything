import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import path from 'node:path';
import { test as base } from '@playwright/test';

export const DIST = path.join(import.meta.dirname, '../../dist');
export const TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.webmanifest': 'application/manifest+json',
};

/* A server of its own for each test, which can go offline and get a new version */
interface Server {
  root: string;
  online: boolean;
  url: string;
}
export const test = base.extend<{ server: Server }>({
  server: async ({}, use) => {
    const server: Server = { root: DIST, online: true, url: '' };
    const http = createServer(async (request, response) => {
      if (!server.online) return request.socket.destroy();
      const name = new URL(request.url!, 'http://x').pathname.replace(/\/$/, '/index.html');
      try {
        const body = await readFile(path.join(server.root, name));
        response.setHeader('content-type', TYPES[path.extname(name)] ?? 'text/plain');
        response.end(body);
      } catch {
        response.writeHead(404).end();
      }
    });
    await new Promise<void>((ready) => http.listen(0, '127.0.0.1', ready));
    server.url = `http://127.0.0.1:${(http.address() as AddressInfo).port}/`;
    await use(server);
    http.closeAllConnections();
    http.close();
  },
});
