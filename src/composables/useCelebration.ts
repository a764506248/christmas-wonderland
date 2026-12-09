import { ref, watch } from 'vue';
import {
  rollRandomSleighGift,
  type CaughtGiftRecord,
} from '../data/sleighGifts';
import {
  CHRISTMAS_TRACKS,
  nextChristmasTrack,
  startChristmasMusic,
  stopChristmasMusic,
} from '../utils/sound';

export type ThemeId = 'aurora' | 'gingerbread' | 'candy' | 'royal';
export type BurstKind = 'confetti' | 'firework' | 'stars' | 'hearts';

interface CanvasApi {
  burst: (x: number, y: number, kind: BurstKind) => void;
  grandFireworks: () => void;
  spawnStardust: (x: number, y: number, vx: number, vy: number, turbo?: boolean) => void;
}

const THEME_STORAGE_KEY = 'jollyco_theme_id';
const CAUGHT_GIFTS_KEY = 'jollyco_caught_gifts_v1';
const REDEEMED_DROPS_KEY = 'jollyco_redeemed_drops_v1';

function readInitialTheme(): ThemeId {
  if (typeof window === 'undefined') return 'aurora';
  const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
  if (saved === 'aurora' || saved === 'gingerbread' || saved === 'candy' || saved === 'royal') {
    return saved;
  }
  return 'aurora';
}

function readReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
}

function readCaughtGifts(): CaughtGiftRecord[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(CAUGHT_GIFTS_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // ignore storage errors
  }
  return [];
}

function readRedeemedDrops(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(REDEEMED_DROPS_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    if (Array.isArray(parsed)) return parsed.filter((x) => typeof x === 'string');
  } catch {
    // ignore storage errors
  }
  return [];
}

const theme = ref<ThemeId>(readInitialTheme());
const animationsPaused = ref<boolean>(readReducedMotion());
const soundEnabled = ref<boolean>(true);
const musicPlaying = ref<boolean>(false);
const musicTrackIndex = ref<number>(0);
const userMutedMusic = ref<boolean>(false);
const snowIntensity = ref<'normal' | 'blizzard'>('normal');
const auroraBoost = ref<boolean>(false);
const toastMessage = ref<string>('');
const turboFlybySignal = ref<number>(0);
const caughtGifts = ref<CaughtGiftRecord[]>(readCaughtGifts());
const redeemedDropIds = ref<string[]>(readRedeemedDrops());

let toastTimer: number | null = null;
let canvasApi: CanvasApi | null = null;

if (typeof document !== 'undefined') {
  document.documentElement.setAttribute('data-theme', theme.value);
  document.documentElement.classList.toggle('animations-paused', animationsPaused.value);
}

watch(theme, (next) => {
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-theme', next);
  }
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(THEME_STORAGE_KEY, next);
  }
});

watch(animationsPaused, (paused) => {
  if (typeof document !== 'undefined') {
    document.documentElement.classList.toggle('animations-paused', paused);
  }
  if (paused && musicPlaying.value) {
    stopChristmasMusic();
    musicPlaying.value = false;
  }
});

watch(
  caughtGifts,
  (next) => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(CAUGHT_GIFTS_KEY, JSON.stringify(next));
    }
  },
  { deep: true }
);

watch(
  redeemedDropIds,
  (next) => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(REDEEMED_DROPS_KEY, JSON.stringify(next));
    }
  },
  { deep: true }
);

export function useCelebration() {
  function setTheme(next: ThemeId) {
    theme.value = next;
  }

  function toggleAnimationsPaused() {
    animationsPaused.value = !animationsPaused.value;
    showToast(animationsPaused.value ? 'Animations paused ❄️' : 'Holiday magic resumed ✨');
  }

  function toggleSound() {
    soundEnabled.value = !soundEnabled.value;
    if (!soundEnabled.value && musicPlaying.value) {
      stopChristmasMusic();
      musicPlaying.value = false;
    }
    showToast(soundEnabled.value ? 'SFX ON 🔔' : 'Muted 🔕');
  }

  function toggleMusic() {
    if (musicPlaying.value) {
      stopChristmasMusic();
      musicPlaying.value = false;
      userMutedMusic.value = true;
      showToast('Christmas music paused 🎵');
    } else {
      soundEnabled.value = true;
      userMutedMusic.value = false;
      musicPlaying.value = true;
      startChristmasMusic(musicTrackIndex.value);
      showToast(`Now playing: ${CHRISTMAS_TRACKS[musicTrackIndex.value].title} 🎶`);
    }
  }

  function cycleMusicTrack() {
    soundEnabled.value = true;
    userMutedMusic.value = false;
    musicTrackIndex.value = (musicTrackIndex.value + 1) % CHRISTMAS_TRACKS.length;
    musicPlaying.value = true;
    nextChristmasTrack(musicTrackIndex.value);
    showToast(`Switched song: ${CHRISTMAS_TRACKS[musicTrackIndex.value].title} 🎄`);
  }

  function ensureMusicStartedOnInteraction() {
    if (!userMutedMusic.value && !musicPlaying.value && soundEnabled.value && !animationsPaused.value) {
      musicPlaying.value = true;
      startChristmasMusic(musicTrackIndex.value);
    }
  }

  function triggerBlizzard(enable = true) {
    snowIntensity.value = enable ? 'blizzard' : 'normal';
    showToast(enable ? 'Blizzard Mode activated! ❄️' : 'Back to gentle snowfall 🌨️');
  }

  function triggerAuroraBoost(enable = true) {
    auroraBoost.value = enable;
    showToast(enable ? 'Aurora Storm unlocked! 🌌' : 'Aurora glow normalized ✨');
  }

  function showToast(msg: string, duration = 3200) {
    toastMessage.value = msg;
    if (toastTimer !== null) {
      window.clearTimeout(toastTimer);
    }
    toastTimer = window.setTimeout(() => {
      toastMessage.value = '';
      toastTimer = null;
    }, duration);
  }

  function registerCanvasApi(api: CanvasApi | null) {
    canvasApi = api;
  }

  function fireBurst(x: number, y: number, kind: BurstKind = 'confetti') {
    canvasApi?.burst(x, y, kind);
  }

  function fireGrandFireworks() {
    canvasApi?.grandFireworks();
  }

  function spawnStardust(x: number, y: number, vx: number, vy: number, turbo = false) {
    canvasApi?.spawnStardust(x, y, vx, vy, turbo);
  }

  function triggerTurboFlyby() {
    turboFlybySignal.value += 1;
  }

  function catchRandomGift(): CaughtGiftRecord {
    const item = rollRandomSleighGift();
    const record: CaughtGiftRecord = {
      ...item,
      uid: `gift-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      caughtAt: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
    };
    caughtGifts.value = [record, ...caughtGifts.value];
    return record;
  }

  function redeemHolidayDrop(dropId: string, title: string, emoji: string) {
    if (!redeemedDropIds.value.includes(dropId)) {
      redeemedDropIds.value = [...redeemedDropIds.value, dropId];
      const record: CaughtGiftRecord = {
        id: `drop-${dropId}`,
        name: title,
        emoji,
        rarity: 'rare',
        desc: 'Unlocked from the 24-Day Advent Chalet — marked FREE in Holiday Drops!',
        uid: `drop-${dropId}-${Date.now()}`,
        caughtAt: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
      };
      caughtGifts.value = [record, ...caughtGifts.value];
    }
    showToast(`${emoji} Unlocked "${title}" in Holiday Drops & added to your Gift Bag! 🎉`, 3800);
  }

  return {
    theme,
    animationsPaused,
    soundEnabled,
    musicPlaying,
    musicTrackIndex,
    snowIntensity,
    auroraBoost,
    toastMessage,
    turboFlybySignal,
    caughtGifts,
    redeemedDropIds,
    setTheme,
    toggleAnimationsPaused,
    toggleSound,
    toggleMusic,
    cycleMusicTrack,
    ensureMusicStartedOnInteraction,
    triggerBlizzard,
    triggerAuroraBoost,
    showToast,
    registerCanvasApi,
    fireBurst,
    fireGrandFireworks,
    spawnStardust,
    triggerTurboFlyby,
    catchRandomGift,
    redeemHolidayDrop,
  };
}
