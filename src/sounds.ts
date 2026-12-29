/* The sounds at the counter. All of them are computed, so there are no files to load.
   Each device decides for itself whether it plays them. */
import { soundIcon } from './art.ts';

const KEY = 'ministry-of-everything-sounds';

/* Schedules one sound that begins at the given time */
type Sound = (audio: BaseAudioContext, out: AudioNode, at: number) => void;

/* A gain that jumps to its peak and then fades away */
function fading(audio: BaseAudioContext, out: AudioNode, at: number, peak: number, length: number) {
  const gain = audio.createGain();
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.exponentialRampToValueAtTime(peak, at + 0.004);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
  gain.connect(out);
  return gain;
}

function tone(audio: BaseAudioContext, out: AudioNode, at: number, length: number) {
  const oscillator = audio.createOscillator();
  oscillator.connect(out);
  oscillator.start(at);
  oscillator.stop(at + length);
  return oscillator;
}

function noise(
  audio: BaseAudioContext,
  out: AudioNode,
  at: number,
  length: number,
  type: BiquadFilterType,
  frequency: number,
) {
  const buffer = audio.createBuffer(1, Math.ceil(audio.sampleRate * length), audio.sampleRate);
  const samples = buffer.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
  const source = audio.createBufferSource();
  source.buffer = buffer;
  const filter = audio.createBiquadFilter();
  filter.type = type;
  filter.frequency.value = frequency;
  source.connect(filter).connect(out);
  source.start(at);
}

export const SOUNDS = {
  /* The table booms, the stamp slaps. Small speakers only play the slap. */
  stamp(audio, out, at) {
    const boom = tone(audio, fading(audio, out, at, 0.7, 0.22), at, 0.22);
    boom.type = 'triangle';
    boom.frequency.setValueAtTime(170, at);
    boom.frequency.exponentialRampToValueAtTime(48, at + 0.18);
    noise(audio, fading(audio, out, at, 0.8, 0.11), at, 0.11, 'lowpass', 1400);
  },
  /* Two notes, as in a waiting room */
  gong(audio, out, at) {
    for (const [delay, note] of [
      [0, 659.3],
      [0.38, 523.3],
    ] as const)
      for (const [partial, peak, length] of [
        [1, 0.22, 1.3],
        [2, 0.06, 0.7],
        [3.01, 0.03, 0.35],
      ] as const) {
        const start = at + delay;
        tone(audio, fading(audio, out, start, peak, length), start, length).frequency.value =
          note * partial;
      }
  },
  /* The case creaks in the heat, the fire crackles */
  fax(audio, out, at) {
    for (const [delay, from, to] of [
      [0, 34, 78],
      [0.75, 70, 30],
    ] as const) {
      const start = at + delay;
      const wood = audio.createBiquadFilter();
      wood.type = 'bandpass';
      wood.frequency.value = 950;
      wood.Q.value = 5;
      wood.connect(fading(audio, out, start, 1.2, 0.55));
      const creak = tone(audio, wood, start, 0.55);
      creak.type = 'square';
      creak.frequency.setValueAtTime(from, start);
      creak.frequency.linearRampToValueAtTime(to, start + 0.5);
    }
    for (let i = 0; i < 36; i++) {
      const start = at + Math.random() * 1.7;
      const peak = 0.1 + Math.random() * 0.45;
      noise(audio, fading(audio, out, start, peak, 0.03), start, 0.03, 'highpass', 1800);
    }
  },
} satisfies Record<string, Sound>;
export type SoundId = keyof typeof SOUNDS;

function savedChoice() {
  try {
    return localStorage.getItem(KEY) !== 'off';
  } catch {
    return true;
  }
}
let on = savedChoice();

let audio: AudioContext | undefined;
let volume: GainNode;

/* Browsers only allow sound after a click or a key, so this is created with the first sound */
function start() {
  if (!audio) {
    /* On an iPhone the voice chat may run on the same device. "ambient" plays along with it. */
    const { audioSession } = navigator as { audioSession?: { type: string } };
    if (audioSession) audioSession.type = 'ambient';
    audio = new AudioContext();
    volume = audio.createGain();
    volume.connect(audio.destination);
  }
  /* A phone call or a locked screen pauses it */
  if (audio.state !== 'running') audio.resume().catch(() => {});
  return audio;
}

/* A sound must never stop the game, for example on a device without any audio */
export function play(id: SoundId, delay = 0) {
  if (!on) return;
  try {
    const audio = start();
    SOUNDS[id](audio, volume, audio.currentTime + delay);
  } catch {}
}

/* The button that turns the sounds on and off, with its name in the current language */
export function drawSoundButton(button: HTMLElement, name: string) {
  const draw = () => {
    button.innerHTML = soundIcon(on);
    button.setAttribute('aria-pressed', String(on));
  };
  button.title = name;
  button.setAttribute('aria-label', name);
  button.onclick = () => {
    on = !on;
    try {
      localStorage.setItem(KEY, on ? 'on' : 'off');
    } catch {}
    /* Also silences what is still playing */
    if (audio) volume.gain.value = Number(on);
    play('stamp');
    draw();
  };
  draw();
}
