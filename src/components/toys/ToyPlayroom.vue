<script setup lang="ts">
import { computed, ref } from 'vue';
import { Music, Rocket, Sparkles } from 'lucide-vue-next';
import type { ToyId } from '../../data/toys';
import { useCelebration } from '../../composables/useCelebration';
import { CHRISTMAS_TRACKS, startChristmasMusic } from '../../utils/sound';
import { playFireworkPop, playMascotBoop, playWishBell } from '../../utils/sound';

const props = defineProps<{
  childName: string;
  packedToys: ToyId[];
}>();

const {
  musicPlaying,
  musicTrackIndex,
  fireBurst,
  fireGrandFireworks,
  showToast,
} = useCelebration();

const globeShaking = ref(false);
const bearHopping = ref(false);
const bearJokeIdx = ref(0);

const BEAR_JOKES = [
  'What do snowmen eat for breakfast? Frosted Flakes! ❄️',
  'Why is Santa so good at karate? Because he has a black belt! 🥋',
  'What falls at the North Pole but never gets hurt? Snow! 🌨️',
  'You are officially #1 on Santa’s Nice List! 🌟',
];

const activeToys = computed<ToyId[]>(() =>
  props.packedToys.length > 0 ? props.packedToys : ['snowglobe', 'musicbox', 'fireworks']
);

function shakeSnowglobe(e: MouseEvent) {
  globeShaking.value = true;
  playWishBell();
  fireBurst(e.clientX, e.clientY - 20, 'stars');
  showToast(`Swirling enchanted snow for ${props.childName}! 🔮❄️`);
  window.setTimeout(() => {
    globeShaking.value = false;
  }, 750);
}

function fireCannon(e: MouseEvent) {
  playFireworkPop();
  fireBurst(e.clientX, e.clientY - 30, 'firework');
  fireGrandFireworks();
  showToast(`Boom! North Pole Fireworks for ${props.childName}! 🎆`);
}

function playSong(idx: number) {
  musicTrackIndex.value = idx;
  musicPlaying.value = true;
  startChristmasMusic(idx);
  showToast(`Playing "${CHRISTMAS_TRACKS[idx].title}"! 🎶`);
}

function boopBear(e: MouseEvent) {
  playMascotBoop();
  bearHopping.value = true;
  bearJokeIdx.value = (bearJokeIdx.value + 1) % BEAR_JOKES.length;
  fireBurst(e.clientX, e.clientY - 20, 'hearts');
  window.setTimeout(() => {
    bearHopping.value = false;
  }, 560);
}
</script>

<template>
  <section class="section-block">
    <div class="container">
      <div class="section-header">
        <span class="section-pill">
          <Sparkles :size="15" />
          <span>INTERACTIVE TOY PLAYROOM</span>
        </span>
        <h2 class="section-title">{{ childName.toUpperCase() }}'S UNWRAPPED TOYS — TAP TO PLAY!</h2>
        <p class="section-desc">
          Every toy inside your gift box is real and ready to play right now!
        </p>
      </div>

      <div class="toy-grid">
        <!-- 1. Crystal Snowglobe -->
        <article v-if="activeToys.includes('snowglobe')" class="toy-card">
          <div class="toy-head">
            <h3>🔮 Crystal Snowglobe</h3>
            <span class="toy-tag toy-tag--mint">TOY</span>
          </div>
          <div class="toy-stage" :class="{ 'toy-stage--shake': globeShaking }">
            <svg viewBox="0 0 160 150" width="146" height="136" aria-hidden="true">
              <circle cx="80" cy="68" r="52" fill="#143A52" stroke="#FFF6E5" stroke-width="4" />
              <polygon points="56,96 80,50 104,96" fill="#2D6A4F" />
              <rect x="64" y="78" width="32" height="22" rx="4" fill="#9C4221" />
              <polygon points="58,80 80,62 102,80" fill="#E62E3D" />
              <rect x="75" y="86" width="10" height="14" rx="2" fill="#FFC83D" />
              <circle cx="54" cy="46" r="3" fill="#FFF6E5" />
              <circle cx="106" cy="42" r="3.5" fill="#2EF2C9" />
              <circle cx="70" cy="34" r="2.5" fill="#FFC83D" />
              <circle cx="94" cy="54" r="2.5" fill="#FFF6E5" />
              <rect x="44" y="114" width="72" height="22" rx="8" fill="#5C2E1F" stroke="#FFC83D" stroke-width="2.5" />
            </svg>
          </div>
          <p class="toy-desc">Give the crystal dome a big shake to swirl enchanted snowflakes!</p>
          <button type="button" class="btn-3d btn-3d--mint toy-btn" @click="shakeSnowglobe">
            <Sparkles :size="16" />
            <span>SHAKE SNOWGLOBE</span>
          </button>
        </article>

        <!-- 2. Sky Fireworks Cannon -->
        <article v-if="activeToys.includes('fireworks')" class="toy-card">
          <div class="toy-head">
            <h3>🎆 Sky Fireworks Cannon</h3>
            <span class="toy-tag toy-tag--red">TOY</span>
          </div>
          <div class="toy-stage">
            <svg viewBox="0 0 160 150" width="146" height="136" aria-hidden="true">
              <circle cx="48" cy="36" r="5" fill="#FFC83D" />
              <circle cx="118" cy="30" r="6" fill="#FF5D9E" />
              <circle cx="92" cy="22" r="4" fill="#2EF2C9" />
              <g transform="rotate(-28 80 86)">
                <rect x="44" y="68" width="76" height="30" rx="12" fill="#E62E3D" stroke="#FFC83D" stroke-width="3" />
                <rect x="64" y="68" width="12" height="30" fill="#FFF6E5" />
                <rect x="92" y="68" width="12" height="30" fill="#FFF6E5" />
              </g>
              <circle cx="72" cy="112" r="14" fill="#5C2E1F" stroke="#FFC83D" stroke-width="3" />
            </svg>
          </div>
          <p class="toy-desc">Blast colorful peppermint &amp; gold fireworks into the night sky!</p>
          <button type="button" class="btn-3d btn-3d--primary toy-btn" @click="fireCannon">
            <Rocket :size="16" />
            <span>LAUNCH FIREWORKS</span>
          </button>
        </article>

        <!-- 3. North Pole Music Box -->
        <article v-if="activeToys.includes('musicbox')" class="toy-card">
          <div class="toy-head">
            <h3>🎵 North Pole Music Box</h3>
            <span class="toy-tag toy-tag--gold">TOY</span>
          </div>
          <div class="toy-stage">
            <svg viewBox="0 0 160 150" width="146" height="136" aria-hidden="true">
              <rect x="34" y="68" width="92" height="54" rx="12" fill="#5C2E1F" stroke="#FFC83D" stroke-width="3" />
              <rect x="40" y="54" width="80" height="16" rx="6" fill="#E62E3D" stroke="#FFC83D" stroke-width="2" />
              <circle cx="80" cy="96" r="16" fill="#FFC83D" />
              <text x="80" y="102" text-anchor="middle" font-size="18" fill="#1F1638" font-weight="bold">♪</text>
              <circle cx="62" cy="36" r="6" fill="#2EF2C9" />
              <circle cx="102" cy="30" r="5" fill="#FF5D9E" />
            </svg>
          </div>
          <p class="toy-desc">Pick a classic Christmas tune to play on the North Pole music box:</p>
          <div class="song-pills">
            <button
              v-for="(track, idx) in CHRISTMAS_TRACKS"
              :key="track.id"
              type="button"
              class="song-pill"
              :class="{ 'song-pill--active': musicPlaying && musicTrackIndex === idx }"
              @click="playSong(idx)"
            >
              <Music :size="13" />
              <span>{{ idx === 1 ? 'Merry Xmas' : track.title }}</span>
            </button>
          </div>
        </article>

        <!-- 4. Talking Polar Bear Plush -->
        <article v-if="activeToys.includes('polarbear')" class="toy-card">
          <div class="toy-head">
            <h3>🐻‍❄️ Talking Barnaby Bear</h3>
            <span class="toy-tag toy-tag--mint">TOY</span>
          </div>
          <div class="toy-stage" :class="{ 'toy-stage--hop': bearHopping }">
            <span class="bear-bubble">{{ BEAR_JOKES[bearJokeIdx] }}</span>
            <svg viewBox="0 0 140 110" width="120" height="94" aria-hidden="true">
              <circle cx="48" cy="32" r="12" fill="#FFF6E5" stroke="#143A52" stroke-width="2.5" />
              <circle cx="92" cy="32" r="12" fill="#FFF6E5" stroke="#143A52" stroke-width="2.5" />
              <circle cx="70" cy="62" r="36" fill="#FFF6E5" stroke="#143A52" stroke-width="2.5" />
              <rect x="44" y="48" width="52" height="16" rx="8" fill="#143A52" stroke="#FFC83D" stroke-width="2.5" />
              <rect x="50" y="51" width="17" height="10" rx="4" fill="#2EF2C9" />
              <rect x="73" y="51" width="17" height="10" rx="4" fill="#2EF2C9" />
              <ellipse cx="70" cy="72" rx="6" ry="4" fill="#1F1638" />
              <rect x="44" y="88" width="52" height="14" rx="7" fill="#E62E3D" />
            </svg>
          </div>
          <button type="button" class="btn-3d btn-3d--gold toy-btn" @click="boopBear">
            <span>BOOP BARNABY FOR A JOKE!</span>
          </button>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.toy-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
}

@media (min-width: 780px) {
  .toy-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.toy-card {
  padding: 1.25rem;
  border-radius: 26px;
  background: rgba(20, 58, 82, 0.45);
  border: 2.5px solid rgba(255, 200, 61, 0.45);
  backdrop-filter: blur(10px);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 0.75rem;
  box-shadow: 0 16px 36px rgba(0, 0, 0, 0.35);
}

.toy-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.toy-head h3 {
  margin: 0;
  font-family: var(--font-display);
  font-size: 1.15rem;
  color: #fff6e5;
}

.toy-tag {
  padding: 0.2rem 0.6rem;
  border-radius: 999px;
  font-size: 0.68rem;
  font-weight: 800;
  letter-spacing: 0.06em;
}

.toy-tag--mint {
  background: #2ef2c9;
  color: #09122c;
}

.toy-tag--red {
  background: #e62e3d;
  color: #fff6e5;
}

.toy-tag--gold {
  background: #ffc83d;
  color: #1f1638;
}

.toy-stage {
  min-height: 150px;
  border-radius: 20px;
  background: rgba(9, 18, 44, 0.68);
  border: 1.5px solid rgba(255, 255, 255, 0.14);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 0.75rem;
  gap: 0.45rem;
}

.toy-stage--shake {
  animation: globe-shake 0.55s ease-in-out;
}

@keyframes globe-shake {
  0%,
  100% {
    transform: rotate(0deg);
  }
  20% {
    transform: rotate(-10deg) scale(1.04);
  }
  40% {
    transform: rotate(10deg) scale(1.06);
  }
  60% {
    transform: rotate(-7deg);
  }
  80% {
    transform: rotate(6deg);
  }
}

.toy-stage--hop {
  animation: float-bob 0.45s ease-in-out;
}

.bear-bubble {
  padding: 0.35rem 0.7rem;
  border-radius: 12px;
  background: #fff6e5;
  color: #1f1638;
  font-size: 0.78rem;
  font-weight: 700;
  text-align: center;
}

.toy-desc {
  margin: 0;
  font-size: 0.88rem;
  line-height: 1.5;
  color: rgba(255, 246, 229, 0.85);
}

.toy-btn {
  width: 100%;
}

.song-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.song-pill {
  flex: 1 1 90px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.3rem;
  padding: 0.58rem 0.65rem;
  border-radius: 999px;
  border: 1.5px solid rgba(255, 200, 61, 0.45);
  background: rgba(255, 200, 61, 0.14);
  color: #ffc83d;
  font-size: 0.76rem;
  font-weight: 800;
  cursor: pointer;
}

.song-pill--active {
  background: #ffc83d;
  color: #1f1638;
}
</style>
