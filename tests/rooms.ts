/* Checks the room server: first the rooms alone, then the real server over WebSocket. Part of npm test */
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { copyFileSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { setTimeout as wait } from 'node:timers/promises';
import { KEEP_WITHOUT_HOST, MAX_OTHERS, MAX_ROOMS, Rooms } from '../server/rooms.ts';
import { PLAYERS, type Desk, desksFor, type Seat, swapSeats } from '../src/desks.ts';
import {
  readClientMessage,
  readServerMessage,
  type RoomState,
  type ServerMessage,
} from '../src/room-messages.ts';
import type { CounterState, Mistake } from '../src/session.ts';
import { endedShift, reviewOf } from '../src/shift-review.ts';
import { SEALED_FORMS } from '../src/tube-post.ts';

const KEY = 'a'.repeat(32);
const CODE = 'ABCDEF';
const running: RoomState = { phase: 'running', left: 60_000, event: null };
const dark: RoomState = { ...running, event: 'powerCut' };

/* ---------- Messages ---------- */
{
  const host = { type: 'host', code: CODE, key: KEY, state: running };
  const read = (x: unknown) => readClientMessage(JSON.stringify(x));
  assert.deepEqual(read(host), host);
  /* Nothing else is passed on, above all no solution */
  assert.deepEqual(read({ ...host, state: { ...running, stamp: 1 }, more: 1 }), host);
  assert.equal(readClientMessage('{'), undefined);
  for (const bad of [
    null,
    [],
    { type: 'join', code: 'abcdef' },
    { type: 'join', code: 'ABCDEFG' },
    { ...host, key: 'short' },
    { ...host, state: { ...running, event: 'party' } },
    { ...host, state: { ...running, phase: 'later' } },
    { ...host, state: { ...running, left: -1 } },
    { ...host, state: { ...running, left: '5' } },
    { ...host, state: null },
  ])
    assert.equal(read(bad), undefined, JSON.stringify(bad));
  assert.deepEqual(read({ type: 'busy', stamp: 1 }), { type: 'busy' });
  /* A form on its way, and the seal that somebody has put on it */
  const form = { place: 1, round: 2 };
  const away = { ...host, state: { ...running, form } };
  assert.deepEqual(read({ ...away, state: { ...running, form: { ...form, office: 1 } } }), away);
  assert.deepEqual(read({ type: 'seal', form, seal: 7, right: 1 }), {
    type: 'seal',
    form,
    seal: 7,
  });
  for (const bad of [
    { ...host, state: { ...running, form: { place: 2, round: 0 } } },
    { ...host, state: { ...running, form: { place: 0, round: -1 } } },
    { ...host, state: { ...running, phase: 'waiting', form } },
    { type: 'seal', form, seal: 8 },
    { type: 'seal', form, seal: '1' },
    { type: 'seal', seal: 1 },
  ])
    assert.equal(read(bad), undefined, JSON.stringify(bad));
  assert.equal(readServerMessage('{"type":"room"}'), undefined);
  const room = { type: 'room', state: running, others: 1, busy: 0, host: true, desks: [], seal: 3 };
  assert.deepEqual(readServerMessage(JSON.stringify(room)), room);
  assert.equal(readServerMessage(JSON.stringify({ ...room, seal: 8 })), undefined);
}

/* ---------- The review after the shift ---------- */
const answer: Mistake = { kind: 'answer', answer: { stamp: 1, fee: 3, paper: 2 } };
const counterState = {
  code: CODE,
  quirks: true,
  case: 1,
  complaints: 2,
  end: { how: 'time', seconds: 600 },
  records: [
    {
      startedAt: 1,
      seconds: 60,
      mistakes: [
        answer,
        answer,
        { kind: 'stool', stool: '3' },
        { kind: 'late', desks: 2 },
        { kind: 'seal', seal: 5 },
        { kind: 'recall' },
      ],
    },
    undefined,
  ],
} as Partial<CounterState> as CounterState;
const review = reviewOf(counterState, counterState.end!);
const over: RoomState = { phase: 'over', left: 0, event: null, review };
{
  const read = (state: unknown) =>
    readClientMessage(JSON.stringify({ type: 'host', code: CODE, key: KEY, state }));
  const readState = (state: unknown) => {
    const message = read(state);
    return message?.type === 'host' ? message.state : undefined;
  };
  assert.deepEqual(readState(over), over);
  /* The others get the same as the counter has, with every single mistake */
  const { records, ...rest } = endedShift(CODE, readState(over)!.review!, 5);
  const { records: original, ...shared } = counterState;
  assert.deepEqual(rest, { ...shared, endedAt: 5 });
  assert.deepEqual(records[0]!.mistakes, original[0]!.mistakes);
  assert.equal(records[0]!.seconds, 60);
  assert.equal(records[1], null);

  /* Nothing about a running shift, and nothing that is unknown, above all no solution */
  assert.equal(readState({ ...running, review }), undefined);
  const [first] = review.cases;
  const more = { ...review, solution: 1, cases: [{ ...first, solution: 1 }, null] };
  assert.deepEqual(readState({ ...over, review: more }), over);
  const withMistake = (times: unknown, mistake: unknown) => ({
    ...review,
    cases: [{ seconds: 1, mistakes: [{ times, mistake }] }],
  });
  for (const bad of [
    null,
    { ...review, complaints: 4 },
    { ...review, case: 0.5 },
    { ...review, end: { how: 'party', seconds: 1 } },
    { ...review, end: { how: 'done', seconds: -1 } },
    { ...review, cases: [first, null, null] },
    { ...review, cases: [{ ...first, seconds: '1' }] },
    withMistake(0, answer),
    withMistake(100, answer),
    withMistake(1, { kind: 'toString' }),
    withMistake(1, { kind: 'late', desks: 4 }),
    withMistake(1, { kind: 'seal', seal: 8 }),
    withMistake(1, { kind: 'stool', stool: '<b>' }),
    withMistake(1, { kind: 'answer', answer: { stamp: 3 } }),
  ])
    assert.equal(readState({ ...over, review: bad }), undefined, JSON.stringify(bad));
}
/* The longest review: in every case each mistake that can happen to one applicant, over and over */
const kinds: Mistake[] = [
  answer,
  { kind: 'answer', answer: { stamp: 0, fee: 0, paper: 0 } },
  { kind: 'answer', answer: { stamp: 0, fee: 1, paper: 0 } },
  { kind: 'grips' },
  ...['0', '1', '2', '3'].map((stool): Mistake => ({ kind: 'stool', stool })),
];
/* Only some of the forms need a seal, and one of the six is the right one */
const sealing: Mistake[] = [
  { kind: 'recall' },
  ...[0, 1, 2, 3, 4].map((seal): Mistake => ({ kind: 'seal', seal })),
];
const longest: RoomState = {
  ...over,
  review: reviewOf(
    {
      ...counterState,
      case: 5,
      records: Array.from({ length: 6 }, (_, i) => ({
        startedAt: 0,
        seconds: 86_400,
        mistakes: Array.from({ length: 200 }, () =>
          i < SEALED_FORMS ? [...kinds, ...sealing] : kinds,
        ).flat(),
      })),
    },
    { how: 'complaints', seconds: 86_400 },
  ),
};

/* ---------- Rooms ---------- */
let now = 0;
class Device {
  heard: ServerMessage[] = [];
  send(message: ServerMessage) {
    this.heard.push(message);
  }
  get last() {
    return this.heard.at(-1);
  }
}
const host = (rooms: Rooms, device: Device, state = running, key = KEY, code = CODE) =>
  rooms.receive(device, { type: 'host', code, key, state });
const join = (rooms: Rooms, device: Device, code = CODE) =>
  rooms.receive(device, { type: 'join', code });

{
  const rooms = new Rooms(() => now);
  const [counter, archive, stranger] = [new Device(), new Device(), new Device()];
  join(rooms, archive);
  assert.deepEqual(archive.last, { type: 'none' });

  /* Everyone gets the same clock, which goes on by itself */
  host(rooms, counter);
  now += 10_000;
  join(rooms, archive);
  const after10 = {
    type: 'room',
    state: { ...running, left: 50_000 },
    others: 1,
    busy: 0,
    host: true,
    desks: [],
  };
  assert.deepEqual(archive.last, after10);
  assert.deepEqual(counter.last, after10);

  /* Before the first case it stands still */
  const waitingRoom = new Rooms(() => now);
  const waiting: RoomState = { phase: 'waiting', left: 60_000, event: null };
  host(waitingRoom, stranger, waiting);
  now += 5000;
  waitingRoom.heartbeat();
  assert.deepEqual(stranger.last, {
    type: 'room',
    state: waiting,
    others: 0,
    busy: 0,
    host: true,
    desks: [],
  });

  /* The power cut reaches the others, and nobody but the counter can cause or end one */
  host(rooms, counter, dark);
  assert.deepEqual(archive.last, {
    type: 'room',
    state: dark,
    others: 1,
    busy: 0,
    host: true,
    desks: [],
  });
  host(rooms, stranger, running, 'b'.repeat(32));
  assert.deepEqual(stranger.last, { type: 'taken' });
  host(rooms, archive, running, 'b'.repeat(32));
  rooms.receive(archive, { type: 'close' });
  rooms.heartbeat();
  assert.deepEqual(counter.last, {
    type: 'room',
    state: dark,
    others: 1,
    busy: 0,
    host: true,
    desks: [],
  });

  /* The counter is gone for a moment and comes back over a new connection, before or after the old one ends */
  rooms.left(counter);
  assert.deepEqual(archive.last, {
    type: 'room',
    state: dark,
    others: 1,
    busy: 0,
    host: false,
    desks: [],
  });
  const [again, oncemore] = [new Device(), new Device()];
  host(rooms, again, dark);
  host(rooms, oncemore, dark);
  rooms.left(again);
  rooms.heartbeat();
  assert.deepEqual(archive.last, {
    type: 'room',
    state: dark,
    others: 1,
    busy: 0,
    host: true,
    desks: [],
  });

  /* After the shift everyone gets the review, also whoever comes later */
  const late = new Device();
  host(rooms, oncemore, over);
  assert.deepEqual(archive.last, {
    type: 'room',
    state: over,
    others: 1,
    busy: 0,
    host: true,
    desks: [],
  });
  join(rooms, late);
  assert.deepEqual(late.last, {
    type: 'room',
    state: over,
    others: 2,
    busy: 0,
    host: true,
    desks: [],
  });

  /* Leaving the shift closes the room for all */
  rooms.receive(oncemore, { type: 'close' });
  assert.deepEqual(archive.last, { type: 'closed' });
  assert.equal(rooms.size, 0);
  join(rooms, archive);
  assert.deepEqual(archive.last, { type: 'none' });
}
{
  /* The boss is at every desk, and the counter hears how many look busy */
  const rooms = new Rooms(() => now);
  const [counter, archive, cashier] = [new Device(), new Device(), new Device()];
  const lookBusy = (device: Device) => rooms.receive(device, { type: 'busy' });
  const busy = () => counter.last?.type === 'room' && counter.last.busy;
  const visit: RoomState = { ...running, event: 'boss' };
  host(rooms, counter);
  join(rooms, archive);
  join(rooms, cashier);
  lookBusy(archive);
  assert.equal(busy(), 0, 'nobody can look busy in advance');
  host(rooms, counter, visit);
  assert.equal(archive.last?.type === 'room' && archive.last.state.event, 'boss');
  lookBusy(archive);
  lookBusy(archive);
  lookBusy(counter);
  lookBusy(new Device());
  assert.equal(busy(), 1);
  lookBusy(cashier);
  host(rooms, counter, visit);
  assert.equal(busy(), 2);
  rooms.left(cashier);
  assert.equal(busy(), 1);
  /* The next visit begins from scratch */
  host(rooms, counter);
  host(rooms, counter, visit);
  assert.equal(busy(), 0);
}
{
  /* A form goes to the others and comes back with a seal */
  const rooms = new Rooms(() => now);
  const [counter, archive, cashier] = [new Device(), new Device(), new Device()];
  const seal = (device: Device, round: number, seal: number) =>
    rooms.receive(device, { type: 'seal', form: { place: 0, round }, seal });
  const back = () => (counter.last?.type === 'room' ? counter.last.seal : undefined);
  const away = (round: number): RoomState => ({ ...running, form: { place: 0, round } });
  host(rooms, counter);
  join(rooms, archive);
  join(rooms, cashier);
  seal(archive, 0, 1);
  assert.equal(back(), undefined, 'there is no form yet');
  host(rooms, counter, away(0));
  assert.deepEqual(archive.last?.type === 'room' && archive.last.state.form, away(0).form);
  seal(counter, 0, 1);
  seal(new Device(), 0, 1);
  assert.equal(back(), undefined);
  /* The first one counts, also when the counter repeats itself */
  seal(archive, 0, 1);
  seal(cashier, 0, 2);
  host(rooms, counter, away(0));
  assert.equal(back(), 1);
  /* When the same form is sent again, a seal from the time before is too late */
  host(rooms, counter, away(1));
  seal(archive, 0, 1);
  assert.equal(back(), undefined);
  seal(archive, 1, 3);
  assert.equal(back(), 3);
  host(rooms, counter);
  assert.equal(back(), undefined);
}
{
  /* Abandoned rooms disappear, and there is an end to both rooms and devices */
  const rooms = new Rooms(() => now);
  const counter = new Device();
  host(rooms, counter);
  for (let i = 0; i < MAX_OTHERS; i++) join(rooms, new Device());
  const oneTooMany = new Device();
  join(rooms, oneTooMany);
  assert.deepEqual(oneTooMany.last, { type: 'none' });
  rooms.left(counter);
  now += KEEP_WITHOUT_HOST;
  rooms.heartbeat();
  assert.equal(rooms.size, 1);
  now += 1;
  rooms.heartbeat();
  assert.equal(rooms.size, 0);
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const code = (i: number) => 'AAAA' + letters[Math.floor(i / 26)] + letters[i % 26];
  for (let i = 0; i < MAX_ROOMS; i++) host(rooms, new Device(), running, KEY, code(i));
  const last = new Device();
  host(rooms, last, running, KEY, 'BBBBBB');
  assert.deepEqual(last.last, { type: 'taken' });
}

/* ---------- Desks and swapping roles ---------- */
{
  const read = (x: unknown) => readClientMessage(JSON.stringify(x));
  const joining = { type: 'join', code: CODE, device: KEY, desk: 'archive' };
  assert.deepEqual(read({ ...joining, more: 1 }), joining);
  assert.equal(read({ ...joining, desk: 'counter' }), undefined);
  assert.equal(read({ ...joining, device: 'me' }), undefined);
  const next = {
    type: 'next',
    code: 'BCDEFG',
    time: 'tight',
    quirks: false,
    seats: { counter: 'archive', archive: 'counter' },
  };
  assert.deepEqual(read({ ...next, more: 1 }), next);
  /* What is turned off, also if a newer version knows more of it */
  const features = ['tubePost', 'boss'];
  assert.deepEqual(read({ ...next, features: ['party', 'boss', 'tubePost', 'boss'] }), {
    ...next,
    features,
  });
  assert.deepEqual(read({ ...next, features: [] }), { ...next, features: [] });
  for (const bad of [
    { code: 'x' },
    { time: 'toString' },
    { quirks: 1 },
    { features: 'boss' },
    { seats: null },
    { seats: { archive: 'boss' } },
    { seats: { boss: 'archive' } },
    { seats: { archive: 'counter', cashier: 'counter' } },
  ])
    assert.equal(read({ ...next, ...bad }), undefined, JSON.stringify(bad));
  const seat = { type: 'next', code: 'BCDEFG', time: 'tight', quirks: false, seat: null };
  assert.deepEqual(readServerMessage(JSON.stringify(seat)), seat);
  assert.equal(readServerMessage(JSON.stringify({ ...seat, seat: 'boss' })), undefined);
}
for (const players of PLAYERS) {
  const desks = desksFor(players).map(([desk]) => desk);
  assert.equal(swapSeats(players, []), undefined);
  /* After as many shifts as there are players, everyone has had every seat once */
  const been: Seat[] = ['counter'];
  for (let i = 1; i < players; i++) been.push(swapSeats(players, desks)![been.at(-1)!]!);
  assert.deepEqual(new Set(been), new Set(['counter', ...desks]));
  /* Whoever is there gets a seat of their own, and one of them the counter */
  for (const missing of desks) {
    const there = desks.filter((desk) => desk !== missing);
    const seats = swapSeats(players, there);
    if (!there.length) continue;
    assert.equal(new Set(Object.values(seats!)).size, players);
    assert.ok(there.some((desk) => seats![desk] === 'counter'));
  }
}
{
  const rooms = new Rooms(() => now);
  const sit = (device: Device, id: string, desk?: Desk) =>
    rooms.receive(device, { type: 'join', code: CODE, device: id.repeat(32), desk });
  const taken = () => (counter.last?.type === 'room' ? counter.last.desks : undefined);
  const [counter, a, b] = [new Device(), new Device(), new Device()];
  host(rooms, counter);

  /* Each desk is given out only once, and is free again when its device is gone */
  sit(a, 'a', 'archive');
  sit(b, 'b');
  sit(b, 'b', 'archive');
  assert.deepEqual(b.heard.at(-2), { type: 'occupied', desk: 'archive' });
  assert.deepEqual(taken(), ['archive']);
  sit(b, 'b', 'cashier');
  assert.deepEqual(taken(), ['archive', 'cashier']);
  rooms.left(b);
  assert.deepEqual(taken(), ['archive']);
  sit(b, 'b', 'cashier');

  /* The same device after a reload keeps its desk, although its old connection still looks alive */
  const reloaded = new Device();
  sit(reloaded, 'a', 'archive');
  assert.deepEqual(new Set(taken()), new Set(['archive', 'cashier']));
  assert.ok(!reloaded.heard.some((x) => x.type === 'occupied'));
  rooms.left(a);
  assert.equal(taken()?.length, 2);

  /* Only the counter can start the next shift, and only after this one */
  const start = (device: Device) =>
    rooms.receive(device, {
      type: 'next',
      code: 'BCDEFG',
      time: 'plenty',
      quirks: true,
      features: ['boss'],
      seats: swapSeats(3, ['archive', 'cashier'])!,
    });
  const isNext = (device: Device) => device.last?.type === 'next';
  start(counter);
  assert.ok(!isNext(counter));
  host(rooms, counter, over);
  start(b);
  assert.ok(!isNext(b));

  /* A phone that is locked right now is sent on later, and so is whoever has no desk */
  rooms.left(b);
  start(counter);
  const next = {
    type: 'next',
    code: 'BCDEFG',
    time: 'plenty',
    quirks: true,
    features: ['boss'],
  };
  assert.deepEqual(counter.last, { ...next, seat: 'cashier' });
  assert.deepEqual(reloaded.last, { ...next, seat: 'counter' });
  sit(b, 'b', 'cashier');
  assert.deepEqual(b.last, { ...next, seat: 'archive' });
  const late = new Device();
  sit(late, 'c');
  assert.deepEqual(late.last, { ...next, seat: null });
  const again = new Device();
  host(rooms, again, over);
  assert.deepEqual(again.last, { ...next, seat: 'cashier' });
  now += KEEP_WITHOUT_HOST + 1;
  rooms.heartbeat();
  assert.equal(rooms.size, 0);

  /* They meet in the new room over the same or a new connection */
  rooms.receive(reloaded, { type: 'host', code: 'BCDEFG', key: KEY, state: running });
  rooms.receive(counter, { type: 'join', code: 'BCDEFG', desk: 'cashier' });
  assert.equal(counter.last?.type === 'room' && counter.last.host, true);
}

/* ---------- The real server ---------- */
const PORT = 18086;
/* A copy, to see that the server ends by itself when a deployment replaces it */
const folder = mkdtempSync(path.join(tmpdir(), 'ministry-rooms-'));
const file = path.join(folder, 'main.ts');
copyFileSync(path.join(import.meta.dirname, '../server/main.ts'), file);
const absolute = (name: string) => JSON.stringify(path.join(import.meta.dirname, '..', name));
writeFileSync(
  file,
  readFileSync(file, 'utf8')
    .replace("'./rooms.ts'", absolute('server/rooms.ts'))
    .replace("'../src/room-messages.ts'", absolute('src/room-messages.ts'))
    .replace("'ws'", absolute('node_modules/ws/wrapper.mjs')),
);
const server = spawn(process.execPath, [file], {
  env: { ...process.env, ROOM_PORT: String(PORT), EXIT_ON_UPDATE: '0.1' },
  stdio: 'inherit',
});
const ended = new Promise<number | null>((resolve) => server.on('exit', resolve));
try {
  const get = (name: string) => fetch(`http://127.0.0.1:${PORT}/${name}`).catch(() => null);
  for (let i = 0; i < 100 && !(await get('room')); i++) await wait(50);
  assert.equal((await get('room'))!.status, 204);
  assert.equal((await get('other'))!.status, 404);

  const connect = async () => {
    const socket = new WebSocket(`ws://127.0.0.1:${PORT}/room`);
    const heard: ServerMessage[] = [];
    socket.onmessage = (e) => heard.push(readServerMessage(String(e.data))!);
    await new Promise((resolve, reject) => {
      socket.onopen = resolve;
      socket.onerror = reject;
    });
    return { socket, heard, say: (x: unknown) => socket.send(JSON.stringify(x)) };
  };
  const until = async (is: () => boolean, what: string) => {
    for (let i = 0; i < 100 && !is(); i++) await wait(20);
    assert.ok(is(), what);
  };
  const [counter, archive, rude] = [await connect(), await connect(), await connect()];
  counter.say({ type: 'host', code: CODE, key: KEY, state: running });
  await until(() => counter.heard.length > 0, 'the counter opens a room');
  archive.say({ type: 'join', code: CODE });
  await until(() => archive.heard.length > 0, 'the archive finds it');
  counter.say({ type: 'host', code: CODE, key: KEY, state: dark });
  const isDark = (x?: ServerMessage) => x?.type === 'room' && x.state.event === 'powerCut';
  await until(() => isDark(archive.heard.at(-1)), 'the power cut arrives');
  counter.say({ type: 'host', code: CODE, key: KEY, state: longest });
  const isOver = (x?: ServerMessage) => x?.type === 'room' && x.state.review?.cases.length === 6;
  await until(() => isOver(archive.heard.at(-1)), 'even the longest review arrives');
  rude.say({ type: 'nonsense' });
  await until(() => rude.socket.readyState === WebSocket.CLOSED, 'nonsense ends the connection');
  counter.socket.close();
  const isAlone = (x?: ServerMessage) => x?.type === 'room' && !x.host;
  await until(() => isAlone(archive.heard.at(-1)), 'the archive hears that the counter is gone');

  /* Other websites cannot use it */
  const { WebSocket: Client } = await import('ws');
  const foreign = new Client(`ws://127.0.0.1:${PORT}/room`, { origin: 'https://example.com' });
  await assert.rejects(
    new Promise((resolve, reject) => foreign.on('open', resolve).on('error', reject)),
    /403/,
  );

  assert.equal(server.exitCode, null);
  writeFileSync(file, '// newer');
  assert.equal(await Promise.race([ended, wait(3000, 'still running')]), 0);
} finally {
  server.kill();
  rmSync(folder, { recursive: true, force: true });
}
console.log('OK: rooms');
