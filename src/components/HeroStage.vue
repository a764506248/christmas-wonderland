<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { Gift, Rocket, ShoppingBag } from 'lucide-vue-next';
import { useCelebration } from '../composables/useCelebration';

const emit = defineEmits<{
  openGiftBag: [];
}>();

const {
  auroraBoost,
  animationsPaused,
  caughtGifts,
  fireBurst,
  triggerTurboFlyby,
} = useCelebration();

const now = ref(Date.now());
const parallaxX = ref(0);
const parallaxY = ref(0);
let tickTimer = 0;

const countdown = computed(() => {
  const target = new Date('2026-12-25T00:00:00-05:00').getTime();
  const diff = Math.max(0, target - now.value);
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  const secs = Math.floor((diff % 60000) / 1000);
  return {
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    mins: String(mins).padStart(2, '0'),
    secs: String(secs).padStart(2, '0'),
  };
});

function handleHeroPointerMove(e: PointerEvent) {
  if (animationsPaused.value || window.innerWidth < 1024) return;
  const nx = e.clientX / window.innerWidth - 0.5;
  const ny = e.clientY / window.innerHeight - 0.5;
  parallaxX.value = nx * 18;
  parallaxY.value = ny * 10;
}

function handleLaunchTurboClick(e: MouseEvent) {
  fireBurst(e.clientX, e.clientY - 20, 'stars');
  triggerTurboFlyby();
}

const FAIRY_BULBS = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  cx: 30 + i * 67,
  cy: 16 + Math.sin((i / 17) * Math.PI) * 24,
  color: ['#E62E3D', '#FFC83D', '#2EF2C9', '#4CC9F0', '#FF5D9E'][i % 5],
  delay: `${(i % 4) * 0.45}s`,
}));

onMounted(() => {
  tickTimer = window.setInterval(() => {
    now.value = Date.now();
  }, 1000);
});

onBeforeUnmount(() => {
  window.clearInterval(tickTimer);
});
</script>

<template>
  <section id="wonderland" class="hero-stage" @pointermove="handleHeroPointerMove">
    <!-- Full-bleed Pixar North Pole Illustrated Backdrop (60fps GPU-friendly) -->
    <div
      class="hero-backdrop-wrap"
      :style="{ transform: `translate3d(${parallaxX}px, ${parallaxY}px, 0) scale(1.04)` }"
      aria-hidden="true"
    >
      <img
        src="/hero-north-pole.png"
        alt="JollyCo North Pole Night Sky with Northern Lights and Snowglobe Village"
        fetchpriority="high"
        decoding="async"
        class="hero-backdrop-img"
      />
    </div>

    <!-- Zero-blur Multi-stop Aurora Glow -->
    <div class="aurora-layer" :class="{ 'aurora-layer--boost': auroraBoost }" aria-hidden="true">
      <div class="aurora-ribbon aurora-ribbon--1"></div>
      <div class="aurora-ribbon aurora-ribbon--2"></div>
    </div>

    <div class="hero-scrim" aria-hidden="true"></div>

    <svg class="garland-svg" viewBox="0 0 1200 72" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 14 Q 600 64 1200 14" fill="none" stroke="rgba(255,246,229,0.4)" stroke-width="3" />
      <g v-for="b in FAIRY_BULBS" :key="b.id">
        <rect :x="b.cx - 3" :y="b.cy - 2" width="6" height="6" rx="1.5" fill="#1F1638" />
        <circle
          :cx="b.cx"
          :cy="b.cy + 10"
          r="7.5"
          :fill="b.color"
          class="fairy-bulb"
          :style="{ animationDelay: b.delay }"
        />
      </g>
    </svg>

    <div class="container hero-content">
      <div class="hero-badge">
        <span class="pulse-dot" aria-hidden="true"></span>
        <span>JOLLYCO 2026 HOLIDAY SPECTACULAR</span>
      </div>

      <h1 class="hero-title text-3d-extrude">CHRISTMAS COUNTDOWN &amp; VIRTUAL ADVENT</h1>

      <p class="hero-subtitle">
        Send magical online Christmas gifts for kids — unwrap 24 Advent doors &amp; catch gifts from Santa’s Turbo Sleigh!
      </p>

      <div class="countdown-board" aria-label="Countdown to Christmas 2026">
        <div class="count-card">
          <span class="count-num">{{ countdown.days }}</span>
          <span class="count-unit">DAYS</span>
        </div>
        <span class="count-sep" aria-hidden="true">:</span>
        <div class="count-card">
          <span class="count-num">{{ countdown.hours }}</span>
          <span class="count-unit">HRS</span>
        </div>
        <span class="count-sep" aria-hidden="true">:</span>
        <div class="count-card">
          <span class="count-num">{{ countdown.mins }}</span>
          <span class="count-unit">MIN</span>
        </div>
        <span class="count-sep" aria-hidden="true">:</span>
        <div class="count-card count-card--mint">
          <span class="count-num">{{ countdown.secs }}</span>
          <span class="count-unit">SEC</span>
        </div>
      </div>

      <div class="hero-cta-row">
        <RouterLink to="/create" class="btn-3d btn-3d--primary">
          <Gift :size="18" />
          <span>SEND A FREE GIFT</span>
        </RouterLink>
        <button type="button" class="btn-3d btn-3d--gold" @click="handleLaunchTurboClick">
          <Rocket :size="18" />
          <span>LAUNCH TURBO FLYBY</span>
        </button>
      </div>

      <button type="button" class="catch-hud-btn" @click="emit('openGiftBag')">
        <ShoppingBag :size="15" />
        <span>My Gift Bag: <strong>{{ caughtGifts.length }}</strong> · Catch falling gifts anywhere!</span>
      </button>
    </div>

    <svg class="ground-hill" viewBox="0 0 1440 70" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 36 Q 360 -4 720 34 T 1440 22 L 1440 70 L 0 70 Z" fill="var(--sky-top)" />
    </svg>
  </section>
</template>

<style scoped>
.hero-stage {
  position: relative;
  overflow: hidden;
  min-height: min(94vh, 840px);
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding-top: 5.5rem;
}

.hero-backdrop-wrap {
  position: absolute;
  inset: -2%;
  z-index: 0;
  pointer-events: none;
  will-change: transform;
  transition: transform 0.2s ease-out;
}

.hero-backdrop-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 35%;
}

.aurora-layer {
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  opacity: 0.5;
  transition: opacity 0.45s ease;
}

.aurora-layer--boost {
  opacity: 0.88;
}

.aurora-ribbon {
  position: absolute;
  width: 130%;
  height: 320px;
  left: -15%;
  border-radius: 50%;
  mix-blend-mode: screen;
}

.aurora-ribbon--1 {
  top: -70px;
  background: radial-gradient(ellipse at center, rgba(46, 242, 201, 0.35) 0%, rgba(46, 242, 201, 0.08) 45%, transparent 72%);
  animation: aurora-drift 14s ease-in-out infinite alternate;
}

.aurora-ribbon--2 {
  top: 20px;
  background: radial-gradient(ellipse at 65% 40%, rgba(255, 93, 158, 0.28) 0%, rgba(76, 201, 240, 0.08) 45%, transparent 72%);
  animation: aurora-drift 18s ease-in-out infinite alternate-reverse;
}

@keyframes aurora-drift {
  0% {
    transform: translateX(-5%) translateY(0);
  }
  100% {
    transform: translateX(6%) translateY(18px);
  }
}

.hero-scrim {
  position: absolute;
  inset: 0;
  z-index: 2;
  pointer-events: none;
  background: linear-gradient(
    180deg,
    rgba(9, 18, 44, 0.5) 0%,
    rgba(9, 18, 44, 0.35) 40%,
    rgba(9, 18, 44, 0.86) 88%,
    var(--sky-top) 100%
  );
}

.garland-svg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 64px;
  pointer-events: none;
  z-index: 3;
}

.fairy-bulb {
  animation: bulb-twinkle 2.2s ease-in-out infinite;
}

.hero-content {
  position: relative;
  z-index: 10;
  text-align: center;
  padding-block: clamp(1.5rem, 4vw, 3rem) clamp(1.5rem, 3vw, 2.5rem);
  display: flex;
  flex-direction: column;
  align-items: center;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.45rem 1.05rem;
  border-radius: 999px;
  background: rgba(20, 58, 82, 0.88);
  border: 1.5px solid rgba(46, 242, 201, 0.55);
  box-shadow: 0 8px 24px rgba(46, 242, 201, 0.22);
  color: var(--aurora-1);
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  margin-bottom: 0.9rem;
}

.pulse-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--aurora-1);
}

.hero-title {
  margin: 0 0 0.7rem;
  font-family: var(--font-display);
  font-size: clamp(2.45rem, 6.8vw, 4.6rem);
  line-height: 1.02;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: #fff6e5;
}

.hero-subtitle {
  margin: 0 auto 1.4rem;
  max-width: 580px;
  font-size: clamp(0.96rem, 1.7vw, 1.12rem);
  line-height: 1.55;
  font-weight: 500;
  color: rgba(255, 246, 229, 0.92);
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.55);
}

.countdown-board {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.65rem 0.9rem;
  border-radius: 22px;
  background: rgba(9, 18, 44, 0.82);
  border: 2px solid rgba(255, 200, 61, 0.55);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.45);
  margin-bottom: 1.5rem;
}

.count-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-width: clamp(54px, 11vw, 72px);
  padding: 0.45rem 0.5rem;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 200, 61, 0.25);
}

.count-card--mint {
  border-color: rgba(46, 242, 201, 0.5);
  background: rgba(46, 242, 201, 0.12);
}

.count-num {
  font-family: var(--font-display);
  font-size: clamp(1.35rem, 3vw, 1.85rem);
  font-weight: 800;
  line-height: 1;
  color: var(--accent-gold);
  font-variant-numeric: tabular-nums;
}

.count-card--mint .count-num {
  color: var(--aurora-1);
}

.count-unit {
  font-size: 0.68rem;
  font-weight: 800;
  letter-spacing: 0.06em;
  color: rgba(255, 246, 229, 0.75);
  margin-top: 0.2rem;
}

.count-sep {
  font-family: var(--font-display);
  font-size: 1.35rem;
  font-weight: 800;
  color: rgba(255, 246, 229, 0.55);
}

.hero-cta-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.85rem;
  width: 100%;
  max-width: 520px;
}

.hero-cta-row > * {
  flex: 1 1 210px;
}

.catch-hud-btn {
  margin-top: 1.15rem;
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.48rem 1rem;
  border-radius: 999px;
  border: 2px solid var(--accent-gold);
  background: rgba(255, 246, 229, 0.96);
  color: var(--ink-dark);
  font-size: 0.82rem;
  font-weight: 800;
  cursor: pointer;
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.35);
  transition: transform 0.15s ease;
}

.catch-hud-btn:hover {
  transform: translateY(-2px);
}

.catch-hud-btn strong {
  color: #e62e3d;
  font-family: var(--font-display);
  font-size: 0.95rem;
}

.ground-hill {
  position: relative;
  z-index: 6;
  width: 100%;
  height: 44px;
  margin-top: -20px;
}
</style>
