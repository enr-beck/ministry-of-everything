/* The colours of the large areas. Each device chooses its own, the drawings stay the same.
   The values are in src/style.css, the names in src/lang under "colours".
   The first one is the default. A short script in the head of each page already sets the saved choice,
   so that the page does not flash in other colours. */
export const COLOURS = [
  'greyGreen',
  'cream',
  'pink',
  'doveBlue',
  'lilac',
  'mint',
  'apricot',
  'stoneGrey',
  'nightShift',
] as const;
export type Colours = (typeof COLOURS)[number];

const KEY = 'ministry-of-everything-colours';
const root = () => document.documentElement;

/* The frame of the browser or the installed app gets the colour of the bar */
function colourFrame() {
  const bar = getComputedStyle(root()).getPropertyValue('--dark').trim();
  document.querySelector<HTMLMetaElement>('meta[name=theme-color]')!.content = bar;
}

/* Lists all colours in a <select> with the names of the current language */
export function fillColourMenu(menu: HTMLSelectElement, names: Record<Colours, string>) {
  menu.innerHTML = COLOURS.map((k) => `<option value="${k}">${names[k]}</option>`).join('');
  const chosen = root().dataset.colours;
  menu.value = COLOURS.find((k) => k === chosen) ?? COLOURS[0];
  menu.onchange = () => {
    root().dataset.colours = menu.value;
    try {
      localStorage.setItem(KEY, menu.value);
    } catch {}
    colourFrame();
  };
  colourFrame();
}
