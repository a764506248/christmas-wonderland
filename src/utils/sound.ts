import { useCelebration } from '../composables/useCelebration';

let audioCtx: AudioContext | null = null;
let musicTimer: number | null = null;
let currentStep = 0;
let currentTrack = 0;
let nextNoteTime = 0;

export interface ChristmasTrack {
  id: string;
  title: string;
  tempoMs: number;
  notes: Array<[number, number, number]>; // [melodyHz (0=rest), bassHz (0=rest), beats]
}

// Frequencies (Hz)
const C4 = 261.63, D4 = 293.66, E4 = 329.63, F4 = 349.23, G4 = 392.0, A4 = 440.0, B4 = 493.88;
const C5 = 523.25, D5 = 587.33, E5 = 659.25, F5 = 698.46, G5 = 783.99;
const G3 = 196.0, A3 = 220.0, F3 = 174.61;

export const CHRISTMAS_TRACKS: ChristmasTrack[] = [
  {
    id: 'jingle-bells',
    title: 'Jingle Bells',
    tempoMs: 210,
    notes: [
      [E5, C4, 1], [E5, 0, 1], [E5, G3, 2],
      [E5, C4, 1], [E5, 0, 1], [E5, G3, 2],
      [E5, C4, 1], [G5, G3, 1], [C5, C4, 1.5], [D5, 0, 0.5],
      [E5, C4, 4],
      [F5, F3, 1], [F5, 0, 1], [F5, C4, 1.5], [F5, 0, 0.5],
      [F5, F3, 1], [E5, C4, 1], [E5, C4, 1], [E5, 0, 1],
      [E5, G3, 1], [D5, 0, 1], [D5, G3, 1], [E5, 0, 1],
      [D5, G3, 2], [G5, G3, 2],
      [E5, C4, 1], [E5, 0, 1], [E5, G3, 2],
      [E5, C4, 1], [E5, 0, 1], [E5, G3, 2],
      [E5, C4, 1], [G5, G3, 1], [C5, C4, 1.5], [D5, 0, 0.5],
      [E5, C4, 4],
      [F5, F3, 1], [F5, 0, 1], [F5, C4, 1.5], [F5, 0, 0.5],
      [F5, F3, 1], [E5, C4, 1], [E5, C4, 1], [E5, 0, 1],
      [G5, G3, 1], [G5, 0, 1], [F5, G3, 1], [D5, 0, 1],
      [C5, C4, 4],
    ],
  },
  {
    id: 'we-wish',
    title: 'We Wish You a Merry Christmas',
    tempoMs: 240,
    notes: [
      [D4, G3, 1],
      [G4, G3, 1], [G4, 0, 0.5], [A4, 0, 0.5], [G4, G3, 0.5], [F4, 0, 0.5],
      [E4, C4, 1], [E4, 0, 1], [E4, C4, 1],
      [A4, A3, 1], [A4, 0, 0.5], [B4, 0, 0.5], [A4, A3, 0.5], [G4, 0, 0.5],
      [F4, D4, 1], [D4, 0, 1], [D4, D4, 1],
      [B4, G3, 1], [B4, 0, 0.5], [C5, 0, 0.5], [B4, G3, 0.5], [A4, 0, 0.5],
      [G4, C4, 1], [E4, 0, 1], [D4, G3, 0.5], [D4, 0, 0.5],
      [E4, C4, 1], [A4, D4, 1], [F4, D4, 1],
      [G4, G3, 3],
    ],
  },
  {
    id: 'silent-night',
    title: 'Silent Night',
    tempoMs: 320,
    notes: [
      [G4, C4, 1.5], [A4, 0, 0.5], [G4, C4, 1],
      [E4, C4, 3],
      [G4, C4, 1.5], [A4, 0, 0.5], [G4, C4, 1],
      [E4, C4, 3],
      [D5, G3, 2], [D5, G3, 1],
      [B4, G3, 3],
      [C5, C4, 2], [C5, C4, 1],
      [G4, C4, 3],
      [A4, F3, 2], [A4, F3, 1],
      [C5, F3, 1.5], [B4, 0, 0.5], [A4, F3, 1],
      [G4, C4, 1.5], [A4, 0, 0.5], [G4, C4, 1],
      [E4, C4, 3],
    ],
  },
];

function getAudioContext(ignoreSoundFlag = false): AudioContext | null {
  const { soundEnabled } = useCelebration();
  if ((!ignoreSoundFlag && !soundEnabled.value) || typeof window === 'undefined') return null;

  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;

  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function scheduleMusicBoxNote(ctx: AudioContext, freq: number, when: number, durSec: number, gainPeak: number, type: OscillatorType) {
  if (freq <= 0) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, when);

  gain.gain.setValueAtTime(0.0001, when);
  gain.gain.exponentialRampToValueAtTime(gainPeak, when + 0.018);
  gain.gain.exponentialRampToValueAtTime(0.0001, when + durSec);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(when);
  osc.stop(when + durSec + 0.03);
}

function scheduleSleighBellTick(ctx: AudioContext, when: number) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(3520, when);
  gain.gain.setValueAtTime(0.0001, when);
  gain.gain.exponentialRampToValueAtTime(0.015, when + 0.006);
  gain.gain.exponentialRampToValueAtTime(0.0001, when + 0.06);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(when);
  osc.stop(when + 0.07);
}

function schedulerTick() {
  const ctx = getAudioContext();
  if (!ctx) {
    stopChristmasMusic();
    return;
  }

  const track = CHRISTMAS_TRACKS[currentTrack] || CHRISTMAS_TRACKS[0];
  const stepSecBase = track.tempoMs / 1000;

  while (nextNoteTime < ctx.currentTime + 0.25) {
    const [mel, bass, beats] = track.notes[currentStep % track.notes.length];
    const durSec = Math.max(0.14, beats * stepSecBase);

    if (mel > 0) {
      scheduleMusicBoxNote(ctx, mel, nextNoteTime, durSec * 0.92, 0.065, 'triangle');
      // Subtle celesta octave shimmer
      scheduleMusicBoxNote(ctx, mel * 2, nextNoteTime, durSec * 0.45, 0.018, 'sine');
    }
    if (bass > 0) {
      scheduleMusicBoxNote(ctx, bass, nextNoteTime, durSec * 0.95, 0.04, 'sine');
      if (track.id === 'jingle-bells') {
        scheduleSleighBellTick(ctx, nextNoteTime);
      }
    }

    nextNoteTime += durSec;
    currentStep = (currentStep + 1) % track.notes.length;
  }
}

export function startChristmasMusic(trackIdx = 0) {
  const ctx = getAudioContext(true);
  if (!ctx) return;

  stopChristmasMusic();
  currentTrack = trackIdx % CHRISTMAS_TRACKS.length;
  currentStep = 0;
  nextNoteTime = ctx.currentTime + 0.04;
  schedulerTick();
  musicTimer = window.setInterval(schedulerTick, 85);
}

export function stopChristmasMusic() {
  if (musicTimer !== null) {
    window.clearInterval(musicTimer);
    musicTimer = null;
  }
}

export function nextChristmasTrack(trackIdx: number) {
  startChristmasMusic(trackIdx);
}

function playTone(
  freq: number,
  startOffset: number,
  duration: number,
  type: OscillatorType = 'sine',
  peakGain = 0.12
) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playDoorOpenChime() {
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((n, idx) => playTone(n, idx * 0.075, 0.38, 'triangle', 0.11));
}

export function playLockedBump() {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(220, now);
  osc.frequency.exponentialRampToValueAtTime(110, now + 0.14);
  gain.gain.setValueAtTime(0.14, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.18);
}

export function playFireworkPop() {
  const sparkleNotes = [587.33, 880, 1174.66, 1318.51, 1567.98];
  sparkleNotes.forEach((n, idx) => playTone(n, idx * 0.06, 0.32, 'sine', 0.08));
}

export function playWishBell() {
  playTone(987.77, 0, 0.28, 'triangle', 0.1);
  playTone(1318.51, 0.09, 0.42, 'triangle', 0.11);
}

export function playMascotBoop() {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(420, now);
  osc.frequency.exponentialRampToValueAtTime(760, now + 0.12);
  gain.gain.setValueAtTime(0.12, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.2);
}

export function playTurboWhoosh() {
  const notes = [440, 554.37, 659.25, 880, 1108.73, 1318.51];
  notes.forEach((n, idx) => playTone(n, idx * 0.055, 0.34, 'triangle', 0.095));
}

export function playGiftPop() {
  playTone(783.99, 0, 0.16, 'sine', 0.12);
  playTone(1174.66, 0.06, 0.26, 'triangle', 0.12);
}
