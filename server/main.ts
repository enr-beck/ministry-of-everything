/* The room server. Passes on the clock, events and the result between the devices of a shift and writes nothing down,
   neither to a file nor to the log. Only reachable from this computer, Caddy stands in front of it. */
import { readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { type WebSocket, WebSocketServer } from 'ws';
import { HEARTBEAT_SECONDS, readClientMessage, ROOM_PATH } from '../src/room-messages.ts';
import { type Member, Rooms } from './rooms.ts';

const PORT = Number(process.env.ROOM_PORT ?? 18431);
const MAX_CONNECTIONS = 2000;
/* More messages than this between two heartbeats are not from the game */
const MAX_MESSAGES = 60;

const rooms = new Rooms();
const connections = new Map<WebSocket, { alive: boolean; messages: number }>();

/* In bytes. The review of a shift is the longest message, tests/rooms.ts checks that it fits. */
const MAX_MESSAGE = 4096;

/* The game asks here whether there is a room server at all */
const server = createServer((request, response) => {
  response.writeHead(request.url === `/${ROOM_PATH}` ? 204 : 404).end();
});
const sockets = new WebSocketServer({ noServer: true, maxPayload: MAX_MESSAGE });

/* Other websites have no business here. Whoever is not a browser sends no origin. */
function isOwnPage(origin: string | undefined, host: string | undefined) {
  if (origin === undefined) return true;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

server.on('upgrade', (request, socket, head) => {
  const welcome =
    request.url === `/${ROOM_PATH}` &&
    isOwnPage(request.headers.origin, request.headers.host) &&
    connections.size < MAX_CONNECTIONS;
  if (!welcome) {
    socket.end('HTTP/1.1 403 Forbidden\r\nConnection: close\r\n\r\n');
    return;
  }
  sockets.handleUpgrade(request, socket, head, (ws) => {
    const connection = { alive: true, messages: 0 };
    const member: Member = { send: (message) => ws.send(JSON.stringify(message)) };
    connections.set(ws, connection);
    ws.on('pong', () => {
      connection.alive = true;
    });
    ws.on('message', (data, isBinary) => {
      const message = isBinary ? undefined : readClientMessage(String(data));
      if (!message || ++connection.messages > MAX_MESSAGES) ws.close(1008);
      else rooms.receive(member, message);
    });
    /* A "close" event always follows */
    ws.on('error', () => {});
    ws.on('close', () => {
      connections.delete(ws);
      rooms.left(member);
    });
  });
});

setInterval(() => {
  for (const [ws, connection] of connections) {
    if (!connection.alive) {
      ws.terminate();
      continue;
    }
    connection.alive = false;
    connection.messages = 0;
    ws.ping();
  }
  rooms.heartbeat();
}, HEARTBEAT_SECONDS * 1000);

/* On the server, a deployment may replace files but not restart anything. So this ends by itself as soon as
   there is another version of it, and systemd starts that one (deploy/setup.sh). */
if (process.env.EXIT_ON_UPDATE) {
  const file = process.argv[1]!;
  const running = readFileSync(file, 'utf8');
  setInterval(
    () => {
      try {
        const current = readFileSync(file, 'utf8');
        if (current && current !== running) process.exit();
      } catch {}
    },
    Number(process.env.EXIT_ON_UPDATE) * 1000,
  );
}

server.listen(PORT, '127.0.0.1');
