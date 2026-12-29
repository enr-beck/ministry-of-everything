/* Draws the certificate as a picture and shares it. */
import { portrait } from './art.ts';
import type { Hat, Species } from './rules.ts';

const WIDTH = 1080;
const HEIGHT = 1350;
const LEFT = 100;
const RIGHT = WIDTH - LEFT;
/* Always the same, whatever colours the device uses */
const INK = '#2a1014';
const BLUE = '#2134a6';
const RED = '#a3121b';
const SHEET = '#fffaf2';
const LINE = '#ccd3c8';
const SANS = 'Chivo, sans-serif';
const TYPEWRITER = "'Courier Prime', monospace";

/* All texts of the certificate */
export interface Certificate {
  office: string;
  heading: string;
  reference: string;
  sentence: string;
  gradeLabel: string;
  mark: string;
  grade: string;
  title: string;
  remarkLabel: string;
  remark: string;
  facts: readonly string[];
  witnessLabel: string;
  witness: string;
  photo: { species: Species; hat: Hat };
  stamp: string;
}

type Pen = CanvasRenderingContext2D;

/* The largest size up to "size" at which the text is not wider than "width" */
function fit(pen: Pen, text: string, weight: number, size: number, width: number) {
  do pen.font = `${weight} ${size}px ${SANS}`;
  while (pen.measureText(text).width > width && --size > 10);
  return size;
}

function wrap(pen: Pen, text: string, width: number) {
  const lines: string[] = [];
  for (const word of text.split(' ')) {
    const longer = lines.length ? `${lines.at(-1)} ${word}` : word;
    if (lines.length && pen.measureText(longer).width <= width) lines[lines.length - 1] = longer;
    else lines.push(word);
  }
  return lines;
}

/* Returns where the next line would begin */
function write(pen: Pen, text: string, x: number, y: number, width: number, height: number) {
  for (const line of wrap(pen, text, width)) {
    pen.fillText(line, x, y);
    y += height;
  }
  return y;
}

function drawPhoto(pen: Pen, picture: CanvasImageSource, x: number, y: number) {
  pen.fillStyle = '#a9d3cf';
  pen.fillRect(x, y, 190, 230);
  pen.drawImage(picture, x, y, 190, 230);
  pen.strokeStyle = INK;
  pen.lineWidth = 5;
  pen.strokeRect(x, y, 190, 230);
}

function drawStamp(pen: Pen, text: string) {
  pen.save();
  pen.translate(795, 1130);
  pen.rotate(-0.14);
  pen.globalAlpha = 0.85;
  pen.fillStyle = pen.strokeStyle = BLUE;
  pen.textAlign = 'center';
  const size = fit(pen, text, 900, 52, 290);
  pen.fillText(text, 0, size * 0.36);
  pen.lineWidth = 8;
  pen.beginPath();
  pen.roundRect(-172, -58, 344, 116, 14);
  pen.stroke();
  pen.restore();
}

async function loadPhoto({ species, hat }: Certificate['photo']) {
  const picture = new Image(190, 230);
  picture.src =
    'data:image/svg+xml,' +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="380" height="460" viewBox="54 6 212 257">${portrait(species, hat)}</svg>`,
    );
  await picture.decode();
  return picture;
}

export async function drawCertificate(content: Certificate) {
  /* A canvas does not wait for fonts. Without them it takes others, which is better than no picture. */
  const fonts = [`400 20px ${SANS}`, `700 20px ${SANS}`, `900 20px ${SANS}`];
  const [photo] = await Promise.all([
    loadPhoto(content.photo),
    ...[...fonts, `400 20px ${TYPEWRITER}`, `700 20px ${TYPEWRITER}`].map((font) =>
      document.fonts.load(font).catch(() => []),
    ),
  ]);
  const canvas = document.createElement('canvas');
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const pen = canvas.getContext('2d')!;
  const width = RIGHT - LEFT;

  pen.fillStyle = SHEET;
  pen.fillRect(0, 0, WIDTH, HEIGHT);
  pen.strokeStyle = INK;
  pen.lineWidth = 8;
  pen.strokeRect(36, 36, WIDTH - 72, HEIGHT - 72);
  pen.lineWidth = 2;
  pen.strokeRect(50, 50, WIDTH - 100, HEIGHT - 100);

  pen.fillStyle = BLUE;
  pen.font = `700 36px ${SANS}`;
  pen.fillText(content.office, LEFT, 132);
  pen.fillStyle = INK;
  fit(pen, content.heading, 900, 100, width);
  pen.fillText(content.heading, LEFT, 232);
  pen.font = `400 30px ${TYPEWRITER}`;
  pen.fillText(content.reference, LEFT, 290);
  pen.fillRect(LEFT, 320, width, 4);

  pen.font = `400 36px ${TYPEWRITER}`;
  write(pen, content.sentence, LEFT, 382, width, 46);

  /* The grade in a box, the title next to it */
  pen.fillStyle = BLUE;
  pen.beginPath();
  pen.roundRect(LEFT, 540, 210, 240, 14);
  pen.fill();
  pen.fillStyle = SHEET;
  pen.textAlign = 'center';
  pen.font = `900 170px ${SANS}`;
  pen.fillText(content.mark, LEFT + 105, 712);
  fit(pen, content.grade, 700, 30, 190);
  pen.fillText(content.grade, LEFT + 105, 756);
  pen.textAlign = 'left';
  pen.fillStyle = INK;
  pen.font = `700 30px ${SANS}`;
  pen.fillText(content.gradeLabel, 350, 570);
  const longest = content.title.split(' ').sort((a, b) => b.length - a.length)[0]!;
  const size = fit(pen, longest, 900, 62, RIGHT - 350);
  write(pen, content.title, 350, 580 + size, RIGHT - 350, size * 1.1);

  pen.font = `700 30px ${SANS}`;
  pen.fillText(content.remarkLabel, LEFT, 850);
  pen.fillStyle = RED;
  pen.font = `700 34px ${TYPEWRITER}`;
  write(pen, content.remark, LEFT, 894, width, 42);
  pen.fillStyle = LINE;
  pen.fillRect(LEFT, 962, width, 3);

  drawPhoto(pen, photo, LEFT, 996);
  pen.fillStyle = INK;
  pen.font = `400 26px ${SANS}`;
  pen.fillText(content.witnessLabel, 316, 1026);
  pen.font = `700 26px ${SANS}`;
  let y = write(pen, content.witness, 316, 1060, 270, 32) + 14;
  pen.font = `400 26px ${SANS}`;
  for (const fact of content.facts) y = write(pen, fact, 316, y, 270, 32);
  drawStamp(pen, content.stamp);

  /* Where the game is, without the name of the file */
  const address = location.host + location.pathname.replace(/(index\.html)?$/, '');
  pen.fillStyle = INK;
  pen.textAlign = 'center';
  fit(pen, address, 400, 26, width);
  pen.fillText(address.replace(/\/$/, ''), WIDTH / 2, 1276);

  const blob = await new Promise<Blob>((resolve, reject) =>
    canvas.toBlob((x) => (x ? resolve(x) : reject(new Error('no picture'))), 'image/png'),
  );
  /* The server allows pictures from data:, but not from blob: (deploy/setup.sh) */
  return { blob, url: canvas.toDataURL('image/png') };
}

export const canShare = (file: File) => !!navigator.canShare?.({ files: [file] });

function download(file: File, url: string) {
  const link = document.createElement('a');
  link.href = url;
  link.download = file.name;
  link.click();
}

/* Where nothing can be shared, the picture is saved instead */
export async function shareOrSave(file: File, url: string) {
  if (!canShare(file)) {
    download(file, url);
    return;
  }
  try {
    await navigator.share({ files: [file] });
  } catch (error) {
    /* Closing the menu is no error */
    if ((error as Error).name !== 'AbortError') download(file, url);
  }
}
