<script setup lang="ts">
import { computed, ref } from 'vue';
import { Menu, Music, Pause, Play, Share2, SkipForward, VolumeX, X } from 'lucide-vue-next';
import { useCelebration } from '../composables/useCelebration';
import { CHRISTMAS_TRACKS } from '../utils/sound';

const emit = defineEmits<{
  openShare: [];
}>();

const {
  animationsPaused,
  musicPlaying,
  musicTrackIndex,
  toggleAnimationsPaused,
  toggleMusic,
  cycleMusicTrack,
} = useCelebration();

const mobileOpen = ref(false);

const currentTrackTitle = computed(() => {
  const full = CHRISTMAS_TRACKS[musicTrackIndex.value]?.title || 'Jingle Bells';
  return full.length > 16 ? 'Merry Xmas' : full;
});

const navLinks = [
  { href: '#wonderland', label: 'Wonderland' },
  { href: '#advent-calendar', label: 'Advent Chalet' },
  { href: '#holiday-drops', label: 'Holiday Drops' },
  { href: '#wish-wall', label: 'Wish Wall' },
];

function closeMobile() {
  mobileOpen.value = false;
}
</script>

<template>
  <header class="nav-shell">
    <nav class="nav-bar" aria-label="Main navigation">
      <a href="#wonderland" class="brand-logo" @click="closeMobile">
        <span class="brand-hat" aria-hidden="true">
          <svg viewBox="0 0 40 40" width="32" height="32">
            <circle cx="20" cy="22" r="14" fill="#FFF6E5" />
            <circle cx="15" cy="21" r="2.2" fill="#1F1638" />
            <circle cx="25" cy="21" r="2.2" fill="#1F1638" />
            <ellipse cx="20" cy="25" rx="3.2" ry="2.2" fill="#1F1638" />
            <path d="M8 16 C12 4 24 2 33 10 C30 14 31 16 32 16 Z" fill="#E62E3D" />
            <rect x="6" y="14" width="28" height="5" rx="2.5" fill="#FFF6E5" />
            <circle cx="34" cy="11" r="3.5" fill="#FFF6E5" />
          </svg>
        </span>
        <span class="brand-text">
          <strong>JOLLYCO</strong>
          <small>NORTH POLE 2026</small>
        </span>
      </a>

      <ul class="nav-links">
        <li v-for="item in navLinks" :key="item.href">
          <a :href="item.href" class="nav-link">{{ item.label }}</a>
        </li>
      </ul>

      <div class="nav-actions">
        <!-- Christmas Jukebox Controls -->
        <div class="music-group">
          <button
            type="button"
            class="icon-pill"
            :class="{ 'icon-pill--playing': musicPlaying }"
            :aria-label="musicPlaying ? 'Pause Christmas music' : 'Play Christmas music'"
            @click="toggleMusic"
          >
            <Music v-if="musicPlaying" :size="15" />
            <VolumeX v-else :size="15" />
            <span class="pill-label">{{ musicPlaying ? currentTrackTitle : 'PLAY MUSIC' }}</span>
          </button>
          <button
            type="button"
            class="icon-pill icon-pill--next"
            aria-label="Next Christmas song"
            title="Next Christmas song"
            @click="cycleMusicTrack"
          >
            <SkipForward :size="14" />
          </button>
        </div>

        <button
          type="button"
          class="icon-pill icon-pill--share"
          aria-label="Share Holiday Wonderland"
          @click="emit('openShare')"
        >
          <Share2 :size="15" />
          <span class="pill-label">SHARE</span>
        </button>

        <!-- WCAG 2.2.2 Pause, Stop, Hide: no aria-pressed when label swaps -->
        <button
          type="button"
          class="icon-pill icon-pill--accent"
          @click="toggleAnimationsPaused"
        >
          <Play v-if="animationsPaused" :size="15" />
          <Pause v-else :size="15" />
          <span class="pill-label">{{ animationsPaused ? 'PLAY FX' : 'PAUSE FX' }}</span>
        </button>

        <button
          type="button"
          class="mobile-toggle"
          :aria-expanded="mobileOpen"
          aria-label="Toggle navigation menu"
          @click="mobileOpen = !mobileOpen"
        >
          <X v-if="mobileOpen" :size="20" />
          <Menu v-else :size="20" />
        </button>
      </div>
    </nav>

    <div v-if="mobileOpen" class="mobile-drawer">
      <a
        v-for="item in navLinks"
        :key="item.href"
        :href="item.href"
        class="mobile-link"
        @click="closeMobile"
      >
        {{ item.label }}
      </a>
    </div>
  </header>
</template>

<style scoped>
.nav-shell {
  position: fixed;
  top: 0.8rem;
  left: 0;
  right: 0;
  z-index: 35;
  width: min(1180px, 100% - 1.25rem);
  margin-inline: auto;
  pointer-events: none;
}

.nav-bar {
  pointer-events: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.6rem;
  padding: 0.5rem 0.8rem;
  border-radius: 999px;
  background: rgba(9, 18, 44, 0.8);
  border: 1.5px solid rgba(255, 255, 255, 0.18);
  backdrop-filter: blur(14px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.4), 0 0 20px rgba(46, 242, 201, 0.12);
}

.brand-logo {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  text-decoration: none;
  color: #fff6e5;
}

.brand-hat {
  display: grid;
  place-items: center;
  animation: gentle-sway 3.2s ease-in-out infinite;
}

.brand-text {
  display: flex;
  flex-direction: column;
  line-height: 1.05;
}

.brand-text strong {
  font-family: var(--font-display);
  font-size: 1.02rem;
  font-weight: 800;
  letter-spacing: 0.04em;
  color: #fff6e5;
}

.brand-text small {
  font-size: 0.62rem;
  color: var(--accent-gold);
  font-weight: 800;
  letter-spacing: 0.08em;
}

.nav-links {
  display: none;
  list-style: none;
  margin: 0;
  padding: 0;
  gap: 0.25rem;
}

@media (min-width: 980px) {
  .nav-links {
    display: flex;
  }
}

.nav-link {
  display: inline-block;
  padding: 0.42rem 0.78rem;
  border-radius: 999px;
  color: rgba(255, 246, 229, 0.88);
  text-decoration: none;
  font-size: 0.86rem;
  font-weight: 700;
  transition: background-color 0.16s ease, color 0.16s ease;
}

.nav-link:hover {
  background: rgba(255, 255, 255, 0.14);
  color: var(--accent-gold);
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 0.35rem;
}

.music-group {
  display: inline-flex;
  align-items: center;
  gap: 0.22rem;
}

.icon-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.32rem;
  padding: 0.44rem 0.72rem;
  border-radius: 999px;
  border: 1px solid rgba(46, 242, 201, 0.35);
  background: rgba(20, 58, 82, 0.78);
  color: var(--aurora-1);
  font-size: 0.74rem;
  font-weight: 800;
  letter-spacing: 0.04em;
  cursor: pointer;
  transition: transform 0.15s ease, background-color 0.15s ease;
}

.icon-pill:hover {
  background: rgba(20, 58, 82, 0.96);
  transform: translateY(-1px);
}

.icon-pill--playing {
  background: rgba(46, 242, 201, 0.22);
  border-color: var(--aurora-1);
  box-shadow: 0 0 12px rgba(46, 242, 201, 0.3);
}

.icon-pill--next {
  padding: 0.44rem 0.52rem;
}

.icon-pill--share {
  background: rgba(230, 46, 61, 0.22);
  border-color: rgba(255, 93, 158, 0.55);
  color: #ffd6e7;
}

.icon-pill--accent {
  background: rgba(255, 200, 61, 0.16);
  border-color: rgba(255, 200, 61, 0.5);
  color: var(--accent-gold);
}

.pill-label {
  display: none;
}

@media (min-width: 600px) {
  .pill-label {
    display: inline;
  }
}

.mobile-toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: 999px;
  border: none;
  background: var(--accent-red);
  color: #fff6e5;
  cursor: pointer;
}

@media (min-width: 980px) {
  .mobile-toggle {
    display: none;
  }
}

.mobile-drawer {
  pointer-events: auto;
  margin-top: 0.5rem;
  padding: 0.75rem;
  border-radius: 20px;
  background: rgba(9, 18, 44, 0.95);
  border: 1.5px solid rgba(255, 200, 61, 0.35);
  backdrop-filter: blur(14px);
  display: grid;
  gap: 0.35rem;
}

.mobile-link {
  padding: 0.65rem 0.9rem;
  border-radius: 12px;
  color: #fff6e5;
  text-decoration: none;
  font-weight: 700;
}

.mobile-link:hover {
  background: rgba(255, 255, 255, 0.12);
}
</style>
