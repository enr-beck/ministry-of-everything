/* All drawings, as SVG text. */
import type { Desk, Tab } from './desks.ts';
import {
  drumming,
  effects,
  EYE_PLACES,
  face,
  HANDS,
  INK as D,
  type Mood,
  POSES,
  TICKING,
} from './moods.ts';
import type {
  Eyes,
  FaxSymbol,
  Float,
  Hat,
  Item,
  Lamp,
  Moon,
  Signature,
  Species,
  Tell,
  TrollMark,
} from './rules.ts';

/* What can differ about somebody besides hat and item */
interface Details {
  /* The wrong detail of a disguised shapeshifter */
  tell?: Tell | '';
  /* One for each head of the troll */
  marks?: TrollMark[];
  /* What is in the mermaid's bathtub */
  float?: Float;
  /* The werewolf has the form in its mouth */
  chewing?: boolean;
  /* Only once the colour of the eyes matters */
  eyes?: Eyes | undefined;
  mood?: Mood;
}
export interface SceneOptions extends Details {
  mode?: 'ashes' | 'hidden' | '';
  day?: string;
  moon?: Moon | '';
  offended?: boolean;
  torch?: { x: number; y: number } | undefined;
}

/* Details that differ between the real vampire or witch and the shapeshifter in disguise */
type Skin = [light: string, dark: string, tip: string];
const ROSY: Skin = ['#f0b795', '#d8936f', '#f8cdb2'];
const COLLARS = {
  high: `<path d="M104 196L88 132 142 178ZM216 196L232 132 178 178Z" fill="#b3182b"/>`,
  flat: `<path d="M126 184L160 206 194 184 204 206 172 222 160 208 148 222 116 206Z" fill="#fff" stroke="${D}" stroke-width="2"/>`,
};
const TEETH = {
  fangs: `<path d="M144 163l5 13 5-11ZM166 165l5 11 5-13Z" fill="#fff" stroke="${D}"/>`,
  straight: `<path d="M146 164Q160 169 174 164V173H146ZM153 166v7M160 167v6M167 166v7" fill="#fff" stroke="${D}" stroke-width="1.5"/>`,
};
const NOSES = {
  long: (colour: string) =>
    `<path d="M158 126Q146 146 126 158Q146 164 168 150Z" fill="${colour}" stroke="${D}" stroke-width="2"/>`,
  button: (colour: string) =>
    `<circle cx="160" cy="146" r="9" fill="${colour}" stroke="${D}" stroke-width="2"/>`,
};
const WART = `<circle cx="140" cy="153" r="4" fill="#5b3a1d"/>`;
/* Only on the real witch's skin, so that it can be told from the rosy one without seeing colours. Much
   larger than the wart, never round and not right next to it, so that nobody mixes them up. */
const BLOTCHES = `<g fill="#37521f"><path d="M147 104Q157 96 167 103T165 117Q157 112 150 117T147 104Z"/><path d="M190 107Q198 107 202 117T196 128Q194 119 189 117T190 107Z"/><path d="M181 141Q192 133 199 140T191 160Q186 153 178 157T181 141Z"/><path d="M136 172Q144 168 149 176T153 189Q144 186 139 180T136 172Z"/></g>`;
/* What tells the heads of the troll apart */
const MARK_ART: Record<TrollMark, string> = {
  noseRing: `<circle cx="160" cy="163" r="10" fill="none" stroke="${D}" stroke-width="8"/><circle cx="160" cy="163" r="10" fill="none" stroke="#ffd22e" stroke-width="5"/>`,
  eyePatch: `<path d="M106 104L214 138" stroke="${D}" stroke-width="5"/><path d="M122 114H156V128Q154 146 139 146T122 128Z" fill="${D}"/>`,
  plaster: `<g transform="rotate(-24 188 156)"><rect x="168" y="148" width="40" height="17" rx="7" fill="#fff" stroke="${D}" stroke-width="2"/><rect x="181" y="148" width="14" height="17" fill="#f1919f"/></g>`,
  monocle: `<circle cx="180" cy="128" r="17" fill="#dff1ff" fill-opacity=".55" stroke="#dda50f" stroke-width="5"/><path d="M196 136Q212 160 204 190" stroke="#dda50f" stroke-width="3" fill="none"/>`,
};
const trollHead = (details: Details) =>
  `<path d="M112 122Q92 104 84 122T108 152ZM208 122Q228 104 236 122T212 152Z" fill="#8c8350"/><path d="M106 124Q106 78 160 78T214 124Q220 190 160 192T106 124Z" fill="#b5ab6b"/><path d="M182 81Q214 92 214 124Q220 190 160 192Q204 160 182 81Z" fill="#8c8350"/><ellipse cx="160" cy="146" rx="17" ry="13" fill="#cfc588" stroke="${D}" stroke-width="2"/>${faceOf('troll', details)}<path d="M140 172l4-13 8 16ZM180 172l-4-13-8 16Z" fill="#fff" stroke="${D}"/>`;
/* Both heads are drawn like all others and then moved to the left and to the right */
const besideEachOther = (heads: string[]) =>
  heads
    .map((head, i) => `<g transform="translate(${[-8, 88][i]} 52) scale(.72)">${head}</g>`)
    .join('');
/* One of Medusa's snakes, with the place of its head */
const snake = (path: string, x: number, y: number) =>
  `<path d="${path}" stroke="${D}" stroke-width="13" stroke-linecap="round" fill="none"/><path d="${path}" stroke="#3f8f45" stroke-width="9" stroke-linecap="round" fill="none"/><ellipse cx="${x}" cy="${y}" rx="9" ry="7" fill="#59b05f" stroke="${D}" stroke-width="2"/><circle cx="${x - 3}" cy="${y - 1}" r="1.8" fill="${D}"/><circle cx="${x + 3}" cy="${y - 1}" r="1.8" fill="${D}"/>`;
const EYE_COLOURS: Record<Eyes, string> = { blue: '#2c50e8', yellow: '#ffd22e', red: '#e01f2f' };
const colouredEyes = (
  eyes: Eyes | undefined,
  places: readonly (readonly [x: number, y: number])[],
) =>
  eyes
    ? places
        .map(
          ([x, y]) =>
            `<circle cx="${x}" cy="${y}" r="11" fill="#fff" stroke="${D}" stroke-width="2"/><circle class="eye" cx="${x}" cy="${y}" r="8" fill="${EYE_COLOURS[eyes]}"/><circle cx="${x}" cy="${y}" r="3" fill="${D}"/>`,
        )
        .join('')
    : '';
/* Coloured eyes are a clue, so they stay open and look the same in every mood */
const faceOf = (species: Species, { mood = 'calm', eyes }: Details) => face(species, mood, !eyes);
/* All heads start at y = 78, only the dwarf is moved down. They get the details of scene(). */
const HEADS: Record<Species, (details: Details) => string> = {
  vampire(details) {
    const { tell } = details;
    const [light, dark] = tell === 'skin' ? ROSY : ['#efe6ee', '#d3c4d6'];
    const collar = tell === 'collar' ? COLLARS.flat : COLLARS.high;
    const teeth = tell === 'fangs' ? TEETH.straight : TEETH.fangs;
    return `<path d="M70 262Q78 178 160 178T250 262Z" fill="#231326"/>${collar}<path d="M144 180L160 212 176 180Z" fill="#fff"/><path d="M114 118Q114 78 160 78T206 118Q206 186 160 190T114 118Z" fill="${light}"/><path d="M176 80Q206 88 206 118Q206 180 160 190Q194 160 176 80Z" fill="${dark}"/><path d="M112 124Q108 74 160 74T208 124Q196 100 172 98L160 114 148 98Q124 100 112 124Z" fill="#231326"/>${faceOf('vampire', details)}${teeth}`;
  },
  ghost: (details) =>
    `<path d="M92 262V142Q92 78 160 78T228 142V262L212 248 194 262 177 248 160 262 143 248 126 262 109 248Z" fill="#fff" opacity=".86"/><path d="M190 86Q228 100 228 142V262L212 248 200 258Q214 150 190 86Z" fill="#c9d3f0" opacity=".9"/>${faceOf('ghost', details)}`,
  robot: (details) =>
    `<path d="M86 262V206Q86 194 98 194H222Q234 194 234 206V262Z" fill="#8a97a8"/><path d="M200 194H222Q234 194 234 206V262H208Z" fill="#69768a"/><rect x="146" y="180" width="28" height="18" fill="#56627a"/><rect x="108" y="78" width="104" height="104" rx="8" fill="#b9c3cf"/><path d="M188 78H204Q212 78 212 86V174Q212 182 204 182H188Z" fill="#8f9bac"/><rect x="96" y="116" width="12" height="28" fill="#56627a"/><rect x="212" y="116" width="12" height="28" fill="#56627a"/>${faceOf('robot', details)}<g fill="#56627a"><circle cx="116" cy="87" r="3"/><circle cx="204" cy="87" r="3"/><circle cx="116" cy="174" r="3"/><circle cx="204" cy="174" r="3"/></g>`,
  witch(details) {
    const { tell } = details;
    const [light, dark, tip]: Skin = tell === 'skin' ? ROSY : ['#8fb850', '#6f973a', '#a7cf63'];
    const nose = tell === 'nose' ? NOSES.button : NOSES.long;
    const wart = tell === 'wart' ? '' : WART;
    const blotches = tell === 'skin' ? '' : BLOTCHES;
    return `<path d="M104 116Q84 190 96 232H224Q236 190 216 116Z" fill="#c4561d"/><path d="M78 262Q86 192 160 192T242 262Z" fill="#4a2468"/><path d="M116 118Q116 78 160 78T204 118Q204 170 160 194Q116 170 116 118Z" fill="${light}"/><path d="M178 81Q204 90 204 118Q204 170 160 194Q196 150 178 81Z" fill="${dark}"/>${blotches}<path d="M112 126Q112 74 160 74T208 126Q190 92 160 92T112 126Z" fill="#c4561d"/>${faceOf('witch', details)}${nose(tip)}${wart}`;
  },
  dwarf: (details) =>
    `<path d="M118 120Q118 78 160 78T202 120V150H118Z" fill="#eab08c"/><path d="M182 82Q202 92 202 120V150H186Z" fill="#cf8d69"/><path d="M104 128Q112 146 136 142Q160 132 184 142Q208 146 216 128Q240 210 200 262H120Q80 210 104 128Z" fill="#d9772b"/><path d="M196 144Q214 142 216 128Q240 210 200 262H176Q216 210 196 144Z" fill="#b2581a"/>${faceOf('dwarf', details)}<ellipse cx="160" cy="132" rx="15" ry="11" fill="#e08f73"/>`,
  alien: (details) =>
    `<path d="M100 262Q106 196 160 196T220 262Z" fill="#d8dde8"/><path d="M148 176h24v26h-24Z" fill="#7a55b8"/><path d="M100 124Q100 78 160 78T220 124Q214 172 160 188Q106 172 100 124Z" fill="#9d78d8"/><path d="M186 82Q220 92 220 124Q214 172 160 188Q208 150 186 82Z" fill="#7a55b8"/>${faceOf('alien', details)}`,
  dragon: (details) =>
    `<path d="M84 262Q90 188 160 188T236 262Z" fill="#23857c"/><path d="M128 262Q128 200 160 198T192 262Z" fill="#f3d98b"/><path d="M132 220H188M129 240H191" stroke="#c9a64f" stroke-width="4"/><path d="M114 112Q84 108 74 78Q100 84 124 96ZM206 112Q236 108 246 78Q220 84 196 96Z" fill="#fff3d6" stroke="${D}" stroke-width="2"/><path d="M112 118Q112 78 160 78T208 118L204 150H116Z" fill="#35a99d"/><path d="M180 81Q208 90 208 118L204 150H186Z" fill="#23857c"/><path d="M104 162Q104 138 160 138T216 162Q216 194 160 194T104 162Z" fill="#4cc2b5"/><path d="M196 143Q216 150 216 162Q216 194 160 194Q204 180 196 143Z" fill="#23857c"/>${faceOf('dragon', details)}<ellipse cx="142" cy="156" rx="7" ry="5" fill="${D}"/><ellipse cx="178" cy="156" rx="7" ry="5" fill="${D}"/><g fill="#fffaf2" stroke="#b9a9ad" stroke-width="2"><circle cx="106" cy="142" r="9"/><circle cx="94" cy="128" r="12"/><circle cx="226" cy="140" r="8"/><circle cx="234" cy="126" r="10"/></g>`,
  troll: (details) =>
    `<path d="M66 262Q66 186 158 186T246 262Z" fill="#6b4a2b"/><path d="M200 192Q246 204 246 262H214Z" fill="#4f351d"/>${besideEachOther([0, 1].map((i) => trollHead(details) + colouredEyes(details.eyes, EYE_PLACES.troll) + (details.marks?.[i] ? MARK_ART[details.marks[i]] : '')))}`,
  shapeshifter: (details) =>
    `<path d="M76 262Q70 220 108 204T160 180T216 206T246 262Z" fill="#a9a3b5"/><path d="M196 194Q220 200 230 220T246 262H206Q216 220 196 194Z" fill="#878095"/><path d="M112 122Q112 78 160 78T208 122Q212 160 198 176T186 208Q178 214 176 196T140 194Q134 216 126 200T112 122Z" fill="#c3bdce"/><path d="M180 81Q208 92 208 122Q212 160 198 176T186 208Q190 150 180 81Z" fill="#a19aaf"/>${faceOf('shapeshifter', details)}`,
  /* She stands behind a mirror frame, because nobody may look at her directly */
  medusa: (details) =>
    `<rect x="88" y="8" width="144" height="270" rx="66" fill="#d5ecf2" stroke="${D}" stroke-width="13"/><rect x="88" y="8" width="144" height="270" rx="66" fill="none" stroke="#dda50f" stroke-width="9"/><path d="M104 96L134 44M106 120L118 98" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M98 262Q100 194 160 194T222 262Z" fill="#fffaf2" stroke="${D}" stroke-width="2"/><path d="M148 176h24v24q-12 10-24 0Z" fill="#b98a4e"/>${snake('M128 120Q104 116 108 94T116 76', 116, 74)}${snake('M192 120Q216 116 212 94T204 76', 204, 74)}${snake('M124 140Q98 142 106 166', 106, 168)}${snake('M196 140Q222 142 214 166', 214, 168)}${snake('M144 92Q130 74 144 60', 144, 58)}${snake('M176 92Q190 74 176 60', 176, 58)}${snake('M128 156Q116 176 124 196', 124, 198)}${snake('M192 156Q204 176 196 196', 196, 198)}<path d="M122 120Q122 80 160 80T198 120Q198 172 160 188Q122 172 122 120Z" fill="#d9ab6c"/><path d="M178 83Q198 92 198 120Q198 172 160 188Q190 152 178 83Z" fill="#b98a4e"/>${faceOf('medusa', details)}<path d="M160 130L155 148H164" stroke="${D}" stroke-width="2.5" fill="none"/>`,
  mermaid: (details) =>
    `<path d="M104 214Q88 196 98 172Q74 172 66 148Q90 146 102 164Q108 144 130 140Q130 162 110 174Q108 194 122 208Z" fill="#23a08f" stroke="${D}" stroke-width="2"/><path d="M114 114Q96 170 110 216H210Q224 170 206 114Z" fill="#2c6fb5"/><path d="M116 216Q118 186 160 186T204 216Z" fill="#f0b795"/><path d="M118 118Q118 78 160 78T202 118Q202 170 160 188Q118 170 118 118Z" fill="#f8cdb2"/><path d="M180 81Q202 92 202 118Q202 170 160 188Q194 150 180 81Z" fill="#f0b795"/><path d="M112 132Q108 74 160 74T208 132Q198 98 164 96Q126 98 112 132Z" fill="#2c6fb5"/><g transform="translate(-60 46)"><path d="M176 98l5 9 10 1-7 7 2 10-10-5-9 5 2-10-8-7 11-1Z" fill="#ff8a5c" stroke="${D}" stroke-width="1.5"/></g>${faceOf('mermaid', details)}<ellipse cx="160" cy="212" rx="92" ry="9" fill="#8fd0ea"/>${details.float ? FLOAT_ART[details.float] : ''}<path d="M62 210H258Q256 250 236 270H84Q64 250 62 210Z" fill="#fff" stroke="${D}" stroke-width="3"/><path d="M220 212H256Q254 250 236 268H204Q222 244 220 212Z" fill="#d3d9e6"/><rect x="56" y="204" width="208" height="11" rx="5" fill="#fff" stroke="${D}" stroke-width="3"/><g fill="#4aa8d8" stroke="${D}" stroke-width="1.5"><path d="M92 226q-7 11 0 13t0-13ZM142 232q-7 11 0 13t0-13ZM112 238q-5 9 0 10t0-10Z"/></g>`,
  werewolf: (details) =>
    `<path d="M74 262Q80 188 160 188T246 262Z" fill="#a33d2f"/><path d="M124 196L138 262M196 196L182 262M92 226H228" stroke="#74291f" stroke-width="7"/><path d="M118 130Q90 116 88 78Q118 84 134 104ZM202 130Q230 116 232 78Q202 84 186 104Z" fill="#7b5a3c" stroke="${D}" stroke-width="2"/><path d="M114 114Q100 104 98 90Q114 96 124 106ZM206 114Q220 104 222 90Q206 96 196 106Z" fill="#e0a48f"/><path d="M114 116Q114 78 160 78T206 116L220 142 206 146 214 168 196 168 194 190 176 184 160 200 144 184 126 190 124 168 106 168 114 146 100 142Z" fill="#94704d"/><path d="M182 81Q206 92 206 116L220 142 206 146 214 168 196 168 194 190 176 184 160 200Q198 152 182 81Z" fill="#7b5a3c"/><ellipse cx="160" cy="156" rx="30" ry="25" fill="#c9a57c"/><ellipse cx="160" cy="140" rx="12" ry="8" fill="${D}"/>${faceOf('werewolf', details)}<path d="M160 148V158" stroke="${D}" stroke-width="3"/><path d="M142 164l4 12 6-9ZM178 164l-4 12-6-9Z" fill="#fff" stroke="${D}"/>${details.chewing ? `<path d="M132 168L186 164 194 202 182 196 174 208 162 198 150 210 142 200 130 204Z" fill="#fffaf2" stroke="${D}" stroke-width="2"/><path d="M142 178H180M144 187H182" stroke="#2134a6" stroke-width="3"/>` : ''}`,
};
/* What floats in the mermaid's bathtub */
const FLOAT_ART: Record<Float, string> = {
  duck: `<path d="M196 192Q194 208 214 208Q234 208 232 188Q224 196 214 190Q218 172 204 172T194 186Z" fill="#ffd22e" stroke="${D}" stroke-width="2"/><path d="M193 180l-10 4 11 4Z" fill="#e8652c"/><circle cx="202" cy="180" r="2.5" fill="${D}"/>`,
  boat: `<path d="M212 166L228 194H196Z" fill="#fff" stroke="${D}" stroke-width="2"/><path d="M186 190H238L226 208H198Z" fill="#fffaf2" stroke="${D}" stroke-width="2"/><path d="M212 166V190" stroke="${D}" stroke-width="2"/>`,
  bottle: `<g transform="rotate(-24 212 192)"><path d="M190 182H218Q224 182 226 187H236V197H226Q224 202 218 202H190Q186 202 186 198V186Q186 182 190 182Z" fill="#a9dcae" stroke="${D}" stroke-width="2"/><rect x="192" y="187" width="22" height="10" fill="#fffaf2" stroke="${D}"/><rect x="235" y="188" width="7" height="8" fill="#a5642d"/></g>`,
  lily: `<g transform="translate(0 -7)"><ellipse cx="212" cy="204" rx="27" ry="6" fill="#3f8f45" stroke="${D}" stroke-width="2"/><g fill="#f7b3cf" stroke="${D}" stroke-width="1.5"><path d="M212 202Q190 200 188 182Q204 184 212 202ZM212 202Q234 200 236 182Q220 184 212 202Z"/><path d="M212 202Q198 188 212 172Q226 188 212 202Z"/></g></g>`,
};
const HAT_ART: Record<Hat, string> = {
  none: '',
  topHat: `<path d="M122 88V22H198V88Z" fill="#231a2c"/><path d="M182 22H198V88H182Z" fill="#110b17"/><path d="M122 70H198V86H122Z" fill="#b3182b"/><rect x="98" y="84" width="124" height="11" rx="5" fill="#231a2c"/>`,
  hardHat: `<path d="M108 92Q108 38 160 38T212 92Z" fill="#ffd22e"/><path d="M186 44Q212 56 212 92H190Z" fill="#dda50f"/><path d="M150 34H170V92H150Z" fill="#ffe67d"/><rect x="96" y="86" width="128" height="11" rx="5" fill="#dda50f"/>`,
  flowers: (
    [
      [112, 96, '#fff'],
      [128, 84, '#e8365d'],
      [146, 77, '#ffd22e'],
      [165, 76, '#fff'],
      [184, 80, '#e8365d'],
      [202, 91, '#ffd22e'],
    ] as const
  )
    .map(
      ([x, y, c]) =>
        `<g fill="${c}" stroke="${D}" stroke-width="1">${[0, 72, 144, 216, 288].map((a) => `<circle cx="${x + 8 * Math.cos(a / 57.3)}" cy="${y + 8 * Math.sin(a / 57.3)}" r="7"/>`).join('')}</g><circle cx="${x}" cy="${y}" r="5" fill="#7a3c10"/>`,
    )
    .join(''),
};
const ITEM_ART: Record<Item, string> = {
  umbrella: `<path d="M286 128V240Q286 254 298 254T310 242" stroke="#74291f" stroke-width="6" fill="none"/><path d="M286 118L264 218Q286 230 308 218Z" fill="#2134a6"/><path d="M286 118L292 224 308 218Z" fill="#141f70"/><path d="M286 106V122" stroke="#74291f" stroke-width="5"/>`,
  chicken: `<path d="M330 186Q344 254 290 256Q244 256 250 212L252 176Q256 156 274 160Q290 166 284 194Q306 212 330 186Z" fill="#fff"/><path d="M330 186Q344 254 290 256Q322 238 330 186Z" fill="#dcd2d8"/><path d="M256 164q-2-18 8-10q4-14 10 0q12-4 6 12Z" fill="#d8202f"/><path d="M252 178l-16 7 17 5Z" fill="#f5a11c"/><circle cx="264" cy="176" r="4" fill="${D}"/><path d="M284 218Q300 236 314 216" stroke="#bbaab4" stroke-width="4" fill="none"/>`,
  suitcase: `<path d="M274 194V180H308V194" stroke="${D}" stroke-width="6" fill="none"/><rect x="244" y="192" width="94" height="64" rx="6" fill="#a5642d"/><path d="M322 192h10q6 0 6 6v52q0 6-6 6h-10Z" fill="#7d4619"/><path d="M262 192v64M316 192v64" stroke="#5a2f10" stroke-width="7"/><rect x="284" y="212" width="14" height="10" fill="#ffd22e"/>`,
  plant: `<path d="M292 216Q250 206 254 160Q288 170 292 216Q288 152 310 136Q326 170 294 216Q306 180 338 178Q336 212 294 218Z" fill="#3f8f45"/><path d="M294 216Q306 180 338 178Q336 212 294 218Z" fill="#2c6b34"/><path d="M264 210H322L314 256H272Z" fill="#c9562f"/><path d="M306 210h16l-8 46h-12Z" fill="#9c3d1c"/><rect x="259" y="204" width="68" height="12" fill="#dd6d43"/>`,
};
const ASHES = `<path d="M84 262Q110 214 160 208T238 262Z" fill="#8d8590"/><path d="M176 210Q214 220 238 262H196Q200 230 176 210Z" fill="#6d6572"/><path d="M92 262L104 226 134 262ZM228 262L216 226 188 262Z" fill="#b3182b"/>`;
const figure = (species: Species, hat: Hat, details: Details = {}) => {
  const hats = species === 'troll' ? besideEachOther([HAT_ART[hat], HAT_ART[hat]]) : HAT_ART[hat];
  /* The troll has them under what tells its heads apart */
  const eyes = species === 'troll' ? '' : colouredEyes(details.eyes, EYE_PLACES[species]);
  return HEADS[species](details) + eyes + hats;
};
/* A calendar on the wall. Some rules depend on the day. */
const calendar = (day: string) =>
  `<rect x="318" y="46" width="36" height="46" rx="3" fill="#fffaf2" stroke="#74291f" stroke-width="3"/><path d="M318 46H354V58H318Z" fill="#b3182b"/><path d="M327 41V51M345 41V51" stroke="${D}" stroke-width="3"/><text x="336" y="80" font-size="14" font-weight="700" text-anchor="middle" fill="${D}" font-family="Chivo,sans-serif">${day}</text>`;
const MOON_ART: Record<Moon, string> = {
  new: '',
  waxing: `<path d="M55 35A13 13 0 0 1 55 61Z" fill="#fff3b8"/>`,
  full: `<circle cx="55" cy="48" r="13" fill="#fff3b8"/><circle cx="50" cy="44" r="3" fill="#e6d48c"/><circle cx="59" cy="53" r="4" fill="#e6d48c"/>`,
  waning: `<path d="M55 35A13 13 0 0 0 55 61Z" fill="#fff3b8"/>`,
};
/* The moon in a small window above the door */
const moonWindow = (moon: Moon) =>
  `<g transform="translate(-7)"><rect x="30" y="29" width="50" height="38" rx="3" fill="#1d2747" stroke="#74291f" stroke-width="3"/><circle cx="55" cy="48" r="13" fill="#33406b" stroke="#6d7cab"/>${MOON_ART[moon]}</g>`;
/* Everything is dark except where the torch points. The outlines are only just visible. */
const darkness = ({ x, y }: { x: number; y: number }) =>
  `<mask id="torch"><rect width="360" height="290" fill="#fff"/><circle id="torch-light" cx="${x}" cy="${y}" r="42"/></mask><rect width="360" height="290" fill="#0c0a14" fill-opacity=".985" mask="url(#torch)"/>`;
/* Floats next to the head of somebody who was rejected before */
const OFFENDED = `<g transform="translate(101 45) rotate(-12)" fill="none" stroke="#e01f2f" stroke-width="6" stroke-linecap="round"><path d="M-6 -18Q-6 -6 -18 -6M6 -18Q6 -6 18 -6M-6 18Q-6 6 -18 6M6 18Q6 6 18 6"/></g>`;
/* The door while somebody comes in, only shown by src/moods.css */
const OPEN_DOOR = `<g class="open-door" visibility="hidden"><path d="M30 262V78H80V262Z" fill="#4a1f2b"/><path d="M30 262V78L12 90V262Z" fill="#b04f5d" stroke="#c8626f" stroke-width="2"/></g>`;
/* The figure with its mood. Only the outer group is moved by src/moods.css. */
const lively = (species: Species, hat: Hat, details: Details) => {
  const { mood = 'calm' } = details;
  return `<g class="figure ${mood}"><g transform="${POSES[mood]}">${figure(species, hat, details)}</g><g class="effects">${effects(species, mood)}</g></g>`;
};
/* The hands have the colour of the skin, also if that is the wrong detail of a disguise */
const hand = (species: Species, tell: Details['tell']) =>
  drumming(tell === 'skin' ? ROSY[0] : HANDS[species]);
/* mode: 'ashes' for the crumbled vampire, 'hidden' for the dwarf without a stool
   day: the word on the calendar, moon: its phase, without them there is none
   float: what is in the mermaid's bathtub, chewing: the werewolf has the form in its mouth
   tell: the wrong detail of a disguised shapeshifter, marks: one for each head of the troll
   eyes: their colour, once it matters
   mood: how they feel, which never hides or changes anything that matters for the rules
   offended: for somebody who comes back after being rejected
   torch: where it points during a power cut */
export const scene = (
  species: Species,
  hat: Hat,
  item: Item,
  label: string,
  { mode = '', day = '', moon = '', offended = false, torch, ...details }: SceneOptions = {},
) =>
  `<svg viewBox="0 0 360 290" role="img" aria-label="${label}"><rect width="360" height="290" fill="#fbd3d8"/><rect y="0" width="360" height="26" fill="#f1919f"/><path d="M22 262V70H88V262Z" fill="#c8626f"/><path d="M30 262V78H80V262Z" fill="#b04f5d"/><circle cx="73" cy="176" r="4" fill="#ffd22e"/><rect x="34" y="92" width="42" height="18" fill="#fffaf2"/><text x="55" y="105" font-size="12" font-weight="700" text-anchor="middle" fill="${D}" font-family="Chivo,sans-serif">404</text>${OPEN_DOOR}<circle cx="284" cy="70" r="27" fill="#fffaf2" stroke="#74291f" stroke-width="6"/><path d="M284 70V52M284 70L297 78" stroke="${D}" stroke-width="4"/>${day && calendar(day)}${moon && moonWindow(moon)}${details.mood === 'impatient' ? TICKING : ''}${
    mode === 'ashes'
      ? ASHES +
        colouredEyes(details.eyes, [
          [146, 236],
          [176, 236],
        ]) +
        `<g transform="translate(0 126)">${HAT_ART[hat]}</g>`
      : `<g transform="translate(0 ${mode === 'hidden' ? 150 : species === 'dwarf' ? 48 : 0})">${lively(species, hat, details)}</g>`
  }${offended ? OFFENDED : ''}<rect y="252" width="360" height="38" fill="#74291f"/><rect y="252" width="360" height="9" fill="#a34a3a"/>${details.mood === 'impatient' ? hand(species, details.tell) : ''}${mode === 'hidden' ? '' : `<g class="item">${ITEM_ART[item]}</g>`}${torch ? darkness(torch) : ''}</svg>`;
export const faxMachine = (lamp: Lamp, symbol: FaxSymbol, label: string) => {
  const light = { red: '#e01f2f', white: '#fff', blue: '#2c50e8' }[lamp];
  const drawing = {
    snail: `<path d="M206 88h42q8 0 8-12" stroke-width="6"/><circle cx="222" cy="70" r="16"/><path d="M222 70a6 6 0 1 1-6 8"/><path d="M256 76l-4-12M256 76l7-10"/>`,
    pretzel: `<path d="M218 90Q250 74 246 58Q238 46 228 60Q218 46 210 58Q206 74 238 90" stroke-width="7"/>`,
    anchor: `<circle cx="228" cy="50" r="6"/><path d="M228 56V94M216 64h24M206 78Q210 94 228 94T250 78" stroke-width="6"/>`,
  }[symbol];
  return `<svg viewBox="0 0 320 170" role="img" aria-label="${label}"><path d="M60 60Q40 30 70 6Q72 26 88 30Q92 8 114 0Q108 26 128 36Q146 60 120 70Z" fill="#e8452c"/><path d="M78 62Q72 42 92 32Q96 48 108 48Q118 60 104 68Z" fill="#fff3b8"/><path d="M30 66H290L306 150H14Z" fill="#dcd3cd"/><path d="M14 150H306V162H14Z" fill="#9b8f8a"/><rect x="186" y="34" width="86" height="68" rx="5" fill="#fffaf2" stroke="${D}" stroke-width="4"/><g fill="none" stroke="${D}" stroke-width="4" stroke-linecap="round">${drawing}</g><circle cx="60" cy="108" r="19" fill="${light}" stroke="${D}" stroke-width="5"/><g fill="#8d807b">${[0, 1, 2].map((i) => [0, 1, 2].map((j) => `<rect x="${100 + i * 20}" y="${84 + j * 18}" width="14" height="12" rx="2"/>`).join('')).join('')}</g><path d="M190 118H270V126H190Z" fill="${D}"/></svg>`;
};
export const sandwich = (label: string) =>
  `<svg viewBox="0 0 320 170" role="img" aria-label="${label}"><ellipse cx="160" cy="140" rx="136" ry="22" fill="#9b8f8a"/><ellipse cx="160" cy="134" rx="136" ry="22" fill="#fffaf2" stroke="${D}" stroke-width="4"/><path d="M62 104H258V122Q258 134 246 134H74Q62 134 62 122Z" fill="#d9a05b"/><path d="M54 98Q66 112 80 100T108 100 136 100 164 100 192 100 220 100 246 100 266 98V88H54Z" fill="#3f8f45"/><path d="M58 78H262L236 96 214 82 188 102 164 86H58Z" fill="#f5a11c"/><path d="M62 80Q58 34 108 30H206Q214 44 228 42 226 58 242 58 244 72 258 80Z" fill="#a5642d"/><path d="M72 74Q70 44 110 40H200Q208 54 220 52 220 66 234 68L240 74Z" fill="#d9a05b"/><g fill="#a5642d"><circle cx="108" cy="58" r="4"/><circle cx="142" cy="52" r="4"/><circle cx="176" cy="62" r="4"/></g><g fill="#d9a05b"><circle cx="272" cy="70" r="5"/><circle cx="288" cy="92" r="4"/><circle cx="274" cy="126" r="5"/></g></svg>`;
export const tubePost = (label: string) =>
  `<svg viewBox="0 0 320 170" role="img" aria-label="${label}"><path d="M0 44H190Q236 44 236 90V170" stroke="${D}" stroke-width="52" fill="none"/><path d="M0 44H190Q236 44 236 90V170" stroke="#b9c3cf" stroke-width="44" fill="none"/><path d="M0 32H190Q246 32 248 84" stroke="#fff" stroke-width="5" fill="none" opacity=".7"/><rect x="28" y="14" width="16" height="60" fill="#69768a" stroke="${D}" stroke-width="3"/><rect x="206" y="128" width="60" height="16" fill="#69768a" stroke="${D}" stroke-width="3"/><g transform="translate(150 44) rotate(9)"><rect x="-48" y="-17" width="96" height="34" rx="8" fill="#c9562f" stroke="${D}" stroke-width="3"/><rect x="-28" y="-11" width="56" height="22" fill="#fffaf2" stroke="${D}" stroke-width="2"/><path d="M-20 -4H20M-20 4H10" stroke="#2134a6" stroke-width="3"/></g><path d="M112 82l-10 16M146 86v20M182 88l12 16" stroke="#b3182b" stroke-width="5" stroke-linecap="round"/><path d="M62 152V112" stroke="${D}" stroke-width="9"/><circle cx="62" cy="106" r="12" fill="#e01f2f" stroke="${D}" stroke-width="3"/><rect x="34" y="146" width="56" height="16" rx="4" fill="#69768a" stroke="${D}" stroke-width="3"/></svg>`;
export const bossArt = (label: string) =>
  `<svg viewBox="0 0 320 170" role="img" aria-label="${label}"><path d="M84 170Q88 118 160 116T236 170Z" fill="#33406b"/><path d="M140 118L160 142 180 118Z" fill="#fff"/><path d="M154 126H166L172 160 160 170 148 160Z" fill="#b3182b"/><path d="M116 66Q116 18 160 18T204 66Q206 122 160 126T116 66Z" fill="#eab08c"/><path d="M182 23Q204 32 204 66Q206 122 160 126Q200 96 182 23Z" fill="#cf8d69"/><path d="M116 70Q104 58 112 42Q124 46 122 66ZM204 70Q216 58 208 42Q196 46 198 66Z" fill="#8d8590"/><path d="M124 52L152 62M196 52L168 62" stroke="${D}" stroke-width="7"/><g fill="#dff1ff" stroke="${D}" stroke-width="4"><circle cx="142" cy="72" r="13"/><circle cx="178" cy="72" r="13"/></g><path d="M155 72H165" stroke="${D}" stroke-width="4"/><circle cx="145" cy="74" r="4" fill="${D}"/><circle cx="181" cy="74" r="4" fill="${D}"/><path d="M130 100Q144 86 160 95Q176 86 190 100Q174 108 160 101Q146 108 130 100Z" fill="#8d8590" stroke="${D}" stroke-width="2"/><path d="M148 114Q160 107 172 114" stroke="${D}" stroke-width="3" fill="none"/><path d="M246 170V128H288V170Z" fill="#fffaf2" stroke="${D}" stroke-width="3"/><path d="M288 138q16 0 16 12t-16 12" fill="none" stroke="${D}" stroke-width="5"/><path d="M256 120q-6-8 0-16t0-16M274 120q-6-8 0-16t0-16" fill="none" stroke="#9b8f8a" stroke-width="4"/></svg>`;
/* A poster below a garland, for the motto of the shift */
export const mottoPoster = (label: string) =>
  `<svg viewBox="0 0 320 170" role="img" aria-label="${label}"><path d="M0 4Q160 44 320 4" stroke="${D}" stroke-width="3" fill="none"/><g stroke="${D}" stroke-width="2" stroke-linejoin="round"><path d="M14 8L42 14 24 38Z" fill="#e8365d"/><path d="M56 16L84 20 68 45Z" fill="#fffaf2"/><path d="M236 20L264 16 252 45Z" fill="#2c50e8"/><path d="M278 14L306 8 296 38Z" fill="#e8365d"/></g><path d="M102 14H218V152H102Z" fill="#fffaf2" stroke="${D}" stroke-width="4"/><path d="M112 24H208V108H112Z" fill="#2b2f6b"/><circle cx="160" cy="66" r="29" fill="#ffe67d"/><path d="M170 39A29 29 0 0 1 170 93Q188 66 170 39Z" fill="#dda50f"/><g fill="#dda50f"><circle cx="148" cy="56" r="5"/><circle cx="156" cy="78" r="6"/><circle cx="142" cy="72" r="3"/></g><g fill="#fff"><circle cx="122" cy="36" r="2.5"/><circle cx="198" cy="34" r="2.5"/><circle cx="124" cy="94" r="2.5"/><circle cx="200" cy="92" r="2"/></g><path d="M118 121H202" stroke="${D}" stroke-width="8"/><path d="M132 137H188" stroke="#b3182b" stroke-width="6"/><g fill="#e01f2f" stroke="${D}" stroke-width="2"><circle cx="110" cy="21" r="5"/><circle cx="210" cy="21" r="5"/></g></svg>`;
/* Two sealed letters. Only the password opens them. */
export const circularLetters = (label: string) => {
  const letter = `<path d="M-68 -44H68V44H-68Z" fill="#fffaf2" stroke="${D}" stroke-width="4" stroke-linejoin="round"/><path d="M-66 42L-14 -4M66 42L14 -4" stroke="#c9bdb5" stroke-width="4"/><path d="M-68 -44L0 14 68 -44Z" fill="#e6dbd3" stroke="${D}" stroke-width="4" stroke-linejoin="round"/>`;
  return `<svg viewBox="0 0 320 170" role="img" aria-label="${label}"><g transform="translate(206 74) rotate(14)">${letter}</g><g transform="translate(132 106) rotate(-5) scale(1.12)">${letter}<path d="M-12 6V-6Q-12 -19 0 -19T12 -6V6" stroke="${D}" stroke-width="11" fill="none"/><path d="M-12 6V-6Q-12 -19 0 -19T12 -6V6" stroke="#b9c3cf" stroke-width="5" fill="none"/><rect x="-21" y="2" width="42" height="33" rx="5" fill="#ffd22e" stroke="${D}" stroke-width="3"/><path d="M12 4H19V33H8Z" fill="#dda50f"/><circle cx="0" cy="15" r="5" fill="${D}"/><path d="M0 15V26" stroke="${D}" stroke-width="5"/></g></svg>`;
};
export const signatureArt = (kind: Signature, label: string | undefined) => {
  if (kind === 'missing') return '';
  const drips = kind === 'red' ? 'M60 18v9M100 16v7' : '';
  return `<svg viewBox="0 0 130 30" role="img" aria-label="${label}"><path d="M4 22Q18-6 22 14T38 18Q46 2 50 16T72 14Q84 4 88 18T126 10${drips}" stroke="${kind === 'red' ? '#c4101f' : '#2134a6'}" stroke-width="3" fill="none"/></svg>`;
};
/* The seals of the tube post. They only differ in the animal, where it looks, and the crown. */
const SEAL_ANIMALS = [
  '<path d="M7 45Q12 40 20 40H38Q42 40 42 34V28Q42 23 46.5 23T51 28V36Q51 46 41 46H7Z"/><path d="M45 24L42 16M49 24L52 17"/><circle cx="25" cy="31" r="11.5"/><path d="M25 31a3 3 0 0 1 3-3a5 5 0 0 1 2 9a8 8 0 0 1-12-6"/>',
  '<path d="M8 31Q18 36 30 31Q32 29 31 25A8 8 0 1 1 46.5 26Q46 30 43 33Q46 47 28 47Q11 47 8 31Z"/><path d="M46.5 20L55 24 46.5 27Z"/><circle cx="40" cy="22" r="1"/><path d="M18 38Q26 43 33 37"/>',
];
const CROWN_PLACES = ['translate(25 17)', 'translate(39 13)'];
export const sealPicture = (
  { animal, left, crown }: { animal: number; left: boolean; crown: boolean },
  label: string,
) =>
  `<svg class="seal" viewBox="0 0 72 72" role="img" aria-label="${label}" fill="none" stroke="#2134a6" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="36" cy="36" r="34"/><circle cx="36" cy="36" r="30" stroke-width="1" stroke-dasharray="1 3"/><g transform="${left ? 'translate(66 5) scale(-1 1)' : 'translate(6 5)'}">${SEAL_ANIMALS[animal]}${crown ? `<path transform="${CROWN_PLACES[animal]}" d="M-7 0V-9L-3 -5 0 -11 3 -5 7 -9V0Z" fill="#2134a6"/>` : ''}</g></svg>`;
/* The alien's digits. Chosen so that they are easy to mix up when described */
export const SIGNS = [
  '<circle cx="20" cy="20" r="14"/><circle cx="20" cy="20" r="2"/>',
  '<circle cx="20" cy="20" r="14"/><path d="M10 10L30 30M30 10L10 30"/>',
  '<path d="M20 5L36 34H4Z"/>',
  '<path d="M20 5L36 34H4ZM20 5V34"/>',
  '<path d="M4 14q8-10 16 0t16 0M4 28q8-10 16 0t16 0"/>',
  '<path d="M4 10q8-9 16 0t16 0M4 21q8-9 16 0t16 0M4 32q8-9 16 0t16 0"/>',
  '<path d="M20 36V20M6 5V12Q6 20 20 20T34 12V5"/>',
  '<path d="M20 36V5M6 5V12Q6 20 20 20T34 12V5"/>',
  '<path d="M12 4V36M28 4V36M12 13H28M12 26H28"/>',
  '<path d="M21 20a4 4 0 1 0-5 4a9 9 0 1 0-4-12a14 14 0 1 0 22 0"/>',
];
export const signArt = (sign: number, label: string) =>
  `<svg viewBox="0 0 40 40" role="img" aria-label="${label}" fill="none" stroke="#2134a6" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">${SIGNS[sign]}</svg>`;

/* Only the figure, for the certificate, the waiting room and the app icons in scripts/icons.ts */
export type PortraitDetails = Pick<Details, 'float' | 'mood'>;
export const portrait = (species: Species, hat: Hat, details?: PortraitDetails) =>
  figure(species, hat, details);
export const itemArt = (item: Item) => ITEM_ART[item];

/* The wooden handle of a stamp. What is written on the stamp is not part of the drawing. */
export const stampHandle = `<svg viewBox="0 0 48 52" aria-hidden="true"><path d="M16 24H32L36 52H12Z" fill="#a5642d" stroke="${D}" stroke-width="2"/><path d="M25 24H32L36 52H28Z" fill="#7d4619"/><circle cx="24" cy="16" r="14" fill="#c98645" stroke="${D}" stroke-width="2"/><path d="M26 3a14 14 0 0 1 0 26Q36 16 26 3Z" fill="#a5642d"/></svg>`;

const TAB_ICONS: Record<Tab | 'review' | 'more', string> = {
  review:
    'M12 3.500l2.5 5.300 5.800.7-4.300 4 1.200 5.800-5.200-2.900-5.200 2.900 1.200-5.800-4.300-4 5.800-.7z',
  steps: 'M4 6l2 2 3-4M4 15l2 2 3-4M12 7h8M12 16h8',
  motto: 'M5 21V4h14l-4 4.500 4 4.500H5',
  rules:
    'M15.500 6.500a3.500 3 0 0 0-7 0c0 3.500 7 4 7 7.500M8.500 17.500a3.500 3 0 0 0 7 0c0-3.500-7-4-7-7.500',
  files: 'M3 19V5h6l2 3h10v11z',
  fees: 'M12 4a8 8 0 1 0 .01 0M8.500 9h7M12 9v7',
  papers: 'M8 3h8l4 4v10H8zM4 7v14h12',
  fax: 'M13 3L6 13h5l-1 8 8-11h-6z',
  circulars: 'M3 6h18v12H3zM3 7l9 7 9-7',
  quirks: 'M6 20V10a6 6 0 0 1 12 0v10l-3-2-3 2-3-2zM10 10v1M14 10v1',
  more: 'M5 12h.01M12 12h.01M19 12h.01',
};
export const tabIcon = (tab: keyof typeof TAB_ICONS) =>
  `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${TAB_ICONS[tab]}" ${tab === 'more' ? 'stroke-width="4"' : ''}/></svg>`;

/* A loudspeaker, with waves or crossed out */
export const soundIcon = (on: boolean) =>
  `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/>` +
  `<path d="${on ? 'M15.5 9a4 4 0 0 1 0 6M18 6a8 8 0 0 1 0 12' : 'M16 9l6 6M22 9l-6 6'}"/></svg>`;

/* The colours are in src/counter.css */
export const coin = (fee: number) => `<span class="coin coin-${fee}">${fee}</span>`;

/* Front and edge of the paper in each colour */
export const PAPER_COLOURS = [
  ['#ffc4d0', '#e795a7'],
  ['#ffe66b', '#dbb92b'],
  ['#b9ccff', '#8aa3e6'],
] as const;

/* What stands at each desk. The colours are the same as in src/furniture.css. */
const drawerArt = (y: number) =>
  `<path d="M11 ${y}H53V${y + 14}H11Z" fill="#5d8f7e"/><path d="M17 ${y + 4}H35V${y + 10}H17Z" fill="#fffaf2" stroke-width="1.5"/><path d="M41 ${y + 7}h7" stroke-width="3.5"/>`;
const FURNITURE: Record<Desk, string> = {
  archive: `<path d="M7 4H57V60H7Z" fill="#3f6b5c"/>${[8, 25, 42].map(drawerArt).join('')}`,
  cashier:
    '<path d="M4 12H60V56H4Z" fill="#8c2f3d"/><path d="M8 9H32V51H8ZM32 9H56V51H32Z" fill="#fffaf2"/>' +
    '<path d="M12 18H27M12 26H27M12 34H27M12 42H27M37 18H45M37 26H45" stroke-width="1.5"/>' +
    '<circle cx="46" cy="39" r="8.5" fill="#ffd22e"/><path d="M42.5 36h7M46 36v7"/>',
  caretaker:
    '<path d="M12 3H52V58H12Z" fill="#45678a"/><path d="M17 8H47V53H17Z" fill="#6c90b5"/>' +
    '<path d="M24 15H40M24 21H40M24 27H40M15 58V62M49 58V62" stroke-width="2.5"/>' +
    '<path d="M36 40v-3a4 4 0 0 1 8 0v3" fill="none"/><path d="M34 40H46V49H34Z" fill="#ffd22e"/>',
};
export const furnitureArt = (desk: Desk) =>
  `<svg viewBox="0 0 64 64" aria-hidden="true" stroke="${D}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${FURNITURE[desk]}</svg>`;

/* The caretaker's keys, on a hook in the locker */
export const keyRing = `<svg class="key-ring" viewBox="0 0 74 60" aria-hidden="true" stroke="${D}" stroke-width="2" stroke-linejoin="round"><path d="M37 0v8" stroke-width="5"/><circle cx="37" cy="17" r="9" fill="none" stroke-width="6"/><circle cx="37" cy="17" r="9" fill="none" stroke="#d5dde3" stroke-width="2.5"/>${[
  ['#ffd22e', 38],
  ['#d5dde3', 2],
  ['#e79a5f', -36],
]
  .map(
    ([colour, angle]) =>
      `<path transform="rotate(${angle} 37 17)" fill="${colour}" d="M37 24a7 7 0 0 1 3 13.3V56h-6v-3h-4v-4h4v-3h-3v-4h3v-4.700A7 7 0 0 1 37 24Z"/>`,
  )
  .join('')}</svg>`;
