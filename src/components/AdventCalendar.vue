<script setup lang="ts">
import { computed, ref } from 'vue';
import { Lock, Sparkles, Unlock } from 'lucide-vue-next';
import { CALENDAR_DOORS, type CalendarDoor } from '../data/calendarDoors';
import { THEME_OPTIONS } from '../data/brandData';
import { useCelebration } from '../composables/useCelebration';
import { playDoorOpenChime, playFireworkPop, playLockedBump } from '../utils/sound';

const props = defineProps<{
  openedIds: number[];
  compact?: boolean;
}>();

const emit = defineEmits<{
  openDoor: [door: CalendarDoor];
}>();

const {
  theme,
  setTheme,
  fireBurst,
  fireGrandFireworks,
  triggerBlizzard,
  triggerAuroraBoost,
  showToast,
} = useCelebration();

const demoUnlockAll = ref(false);
const shakingDoorId = ref<number | null>(null);
const CURRENT_DAY = 9;

const openedSet = computed(() => new Set(props.openedIds));
const openedCount = computed(() => props.openedIds.length);
const progressPct = computed(() => Math.round((openedCount.value / 24) * 100));

const nextMilestoneText = computed(() => {
  if (openedCount.value < 3) return `${3 - openedCount.value} more to unlock Blizzard Mode ❄️`;
  if (openedCount.value < 6) return `${6 - openedCount.value} more to unlock Aurora Storm 🌌`;
  if (openedCount.value < 12) return `${12 - openedCount.value} more to unlock Grand Fireworks 🎆`;
  return 'All North Pole FX unlocked! Tap any badge below to replay ✨';
});

function isUnlocked(doorId: number): boolean {
  return demoUnlockAll.value || doorId <= CURRENT_DAY;
}

function handleDoorClick(door: CalendarDoor, e: MouseEvent) {
  if (!isUnlocked(door.id)) {
    playLockedBump();
    shakingDoorId.value = door.id;
    window.setTimeout(() => {
      if (shakingDoorId.value === door.id) shakingDoorId.value = null;
    }, 480);
    showToast(`Day ${door.id} is locked until Dec ${door.id}! Toggle "Preview All 24 Doors" to peek ✨`);
    return;
  }

  playDoorOpenChime();
  const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
  fireBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 'confetti');
  emit('openDoor', door);
}

function triggerMilestone(kind: 'blizzard' | 'aurora' | 'fireworks', threshold: number) {
  if (openedCount.value < threshold) {
    showToast(`Unwrap ${threshold} doors to unlock this FX (${openedCount.value}/${threshold})!`);
    return;
  }
  if (kind === 'blizzard') triggerBlizzard(true);
  if (kind === 'aurora') triggerAuroraBoost(true);
  if (kind === 'fireworks') {
    playFireworkPop();
    fireGrandFireworks();
    showToast('North Pole Fireworks launched! 🎆');
  }
}
</script>

<template>
  <section id="advent-calendar" :class="compact ? 'chalet-compact' : 'section-block scroll-reveal'">
    <div :class="compact ? '' : 'container'">
      <div v-if="!compact" class="section-header">
        <span class="section-pill">
          <Sparkles :size="15" />
          <span>NORTH POLE TOY-SHOP</span>
        </span>
        <h2 class="section-title">24 DAYS OF HOLIDAY DROPS</h2>
        <p class="section-desc">
          Tap any gift door to unwrap today’s illustrated keepsake, promo perk, or full-screen North Pole FX.
        </p>
      </div>

      <!-- Controls Bar: Theme Switcher + Preview All Toggle -->
      <div v-if="!compact" class="controls-bar">
        <div class="theme-pills" role="group" aria-label="Switch holiday theme">
          <button
            v-for="t in THEME_OPTIONS"
            :key="t.id"
            type="button"
            class="theme-pill"
            :class="{ 'theme-pill--active': theme === t.id }"
            @click="setTheme(t.id)"
          >
            <span class="swatch-dot" :style="{ background: t.swatch }"></span>
            <span>{{ t.emoji }} {{ t.label }}</span>
          </button>
        </div>

        <button
          type="button"
          class="demo-toggle"
          :class="{ 'demo-toggle--on': demoUnlockAll }"
          @click="demoUnlockAll = !demoUnlockAll"
        >
          <Unlock v-if="demoUnlockAll" :size="16" />
          <Lock v-else :size="16" />
          <span>{{ demoUnlockAll ? 'All 24 Doors Unlocked' : 'Preview All 24 Doors' }}</span>
        </button>
      </div>

      <!-- Milestone Progress Card -->
      <div v-if="!compact" class="milestone-card">
        <div class="milestone-top">
          <div>
            <strong class="milestone-count">{{ openedCount }} / 24 Unwrapped</strong>
            <p class="milestone-hint">{{ nextMilestoneText }}</p>
          </div>
          <div class="milestone-badges">
            <button
              type="button"
              class="m-badge"
              :class="{ 'm-badge--ready': openedCount >= 3 }"
              @click="triggerMilestone('blizzard', 3)"
            >
              ❄️ 3 Doors · Blizzard
            </button>
            <button
              type="button"
              class="m-badge"
              :class="{ 'm-badge--ready': openedCount >= 6 }"
              @click="triggerMilestone('aurora', 6)"
            >
              🌌 6 Doors · Aurora Storm
            </button>
            <button
              type="button"
              class="m-badge"
              :class="{ 'm-badge--ready': openedCount >= 12 }"
              @click="triggerMilestone('fireworks', 12)"
            >
              🎆 12 Doors · Fireworks
            </button>
          </div>
        </div>
        <div class="progress-track" role="progressbar" :aria-valuenow="openedCount" aria-valuemin="0" aria-valuemax="24">
          <div class="progress-fill" :style="{ width: `${Math.max(4, progressPct)}%` }"></div>
        </div>
      </div>

      <!-- JOLLYCO ADVENT CHALET Cabinet with Marquee Bulbs -->
      <div class="cabinet-frame">
        <div class="chalet-marquee">
          <div class="marquee-dots" aria-hidden="true">
            <span class="dot dot--red"></span>
            <span class="dot dot--gold"></span>
            <span class="dot dot--mint"></span>
          </div>
          <strong class="chalet-title">JOLLYCO ADVENT CHALET</strong>
          <div class="marquee-dots" aria-hidden="true">
            <span class="dot dot--mint"></span>
            <span class="dot dot--gold"></span>
            <span class="dot dot--red"></span>
          </div>
        </div>

        <div class="cabinet-grid">
          <button
            v-for="door in CALENDAR_DOORS"
            :key="door.id"
            type="button"
            class="door-slot"
            :class="{
              'door-slot--opened': openedSet.has(door.id),
              'door-slot--today': door.id === CURRENT_DAY && !openedSet.has(door.id),
              'door-slot--locked': !isUnlocked(door.id),
              'door-slot--shake': shakingDoorId === door.id,
            }"
            :aria-label="`Day ${door.id}: ${door.title}${isUnlocked(door.id) ? '' : ' (Locked)'}`"
            @click="handleDoorClick(door, $event)"
          >
            <!-- Interior backing visible when 3D flap swings open -->
            <span class="door-inside">
              <span class="inside-emoji">{{ door.sticker }}</span>
              <span class="inside-label">OPENED</span>
            </span>

            <!-- 3D Hinged Gift Door Flap -->
            <span
              class="door-flap"
              :class="`pattern-${door.pattern}`"
              :style="{
                '--box-color': door.boxColor,
                '--ribbon-color': door.accentColor,
              }"
            >
              <span class="ribbon-v" aria-hidden="true"></span>
              <span class="ribbon-h" aria-hidden="true"></span>
              <span class="bow-knot" aria-hidden="true">🎀</span>

              <span class="door-day-tag">{{ door.id }}</span>
              <span class="door-sticker">{{ door.sticker }}</span>

              <span v-if="!isUnlocked(door.id)" class="door-lock-chip">🔒</span>
              <span v-else-if="door.id === CURRENT_DAY" class="door-today-chip">TODAY</span>
            </span>
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.controls-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 1.1rem;
}

.theme-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.theme-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.48rem 0.9rem;
  border-radius: 999px;
  border: 1.5px solid rgba(255, 255, 255, 0.22);
  background: rgba(255, 255, 255, 0.08);
  color: #fff6e5;
  font-size: 0.83rem;
  font-weight: 700;
  cursor: pointer;
  transition: transform 0.16s ease, background-color 0.16s ease;
}

.theme-pill:hover {
  background: rgba(255, 255, 255, 0.18);
  transform: translateY(-1px);
}

.theme-pill--active {
  background: var(--card-cream);
  color: var(--ink-dark);
  border-color: var(--accent-gold);
}

.swatch-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
}

.demo-toggle {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.5rem 1rem;
  border-radius: 999px;
  border: 1.5px solid rgba(255, 200, 61, 0.45);
  background: rgba(9, 18, 44, 0.72);
  color: var(--accent-gold);
  font-size: 0.83rem;
  font-weight: 800;
  cursor: pointer;
  transition: all 0.18s ease;
}

.demo-toggle--on {
  background: var(--btn-gold-bg);
  color: var(--ink-dark);
  border-color: #fff6e5;
}

.milestone-card {
  padding: 1rem 1.25rem;
  border-radius: 22px;
  background: rgba(255, 246, 229, 0.08);
  border: 1.5px solid rgba(255, 255, 255, 0.18);
  backdrop-filter: blur(10px);
  margin-bottom: 1.35rem;
}

.milestone-top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 0.75rem;
}

.milestone-count {
  font-family: var(--font-display);
  font-size: 1.15rem;
  color: var(--accent-gold);
}

.milestone-hint {
  margin: 0.15rem 0 0;
  font-size: 0.85rem;
  color: rgba(255, 246, 229, 0.82);
}

.milestone-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.m-badge {
  padding: 0.38rem 0.78rem;
  border-radius: 999px;
  border: 1.5px dashed rgba(255, 255, 255, 0.3);
  background: rgba(255, 255, 255, 0.08);
  color: rgba(255, 246, 229, 0.72);
  font-size: 0.78rem;
  font-weight: 700;
  cursor: pointer;
}

.m-badge--ready {
  border-style: solid;
  border-color: var(--accent-gold);
  background: rgba(255, 200, 61, 0.22);
  color: #fff6e5;
}

.progress-track {
  height: 10px;
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.38);
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, var(--aurora-1), var(--accent-gold), var(--accent-red));
  transition: width 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}

/* Toy-Shop Advent Chalet */
.cabinet-frame {
  padding: clamp(0.85rem, 2.2vw, 1.65rem);
  border-radius: 30px;
  background: var(--cabinet-bg);
  background-image: linear-gradient(45deg, var(--cabinet-pattern) 25%, transparent 25%),
    linear-gradient(-45deg, var(--cabinet-pattern) 25%, transparent 25%);
  background-size: 28px 28px;
  border: 8px solid var(--cabinet-frame);
  outline: 3px solid var(--cabinet-frame-border);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.52), inset 0 4px 20px rgba(0, 0, 0, 0.4);
}

.chalet-marquee {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.6rem 1rem;
  border-radius: 16px;
  background: rgba(9, 18, 44, 0.75);
  border: 2px solid rgba(255, 200, 61, 0.45);
  margin-bottom: 1rem;
}

.chalet-title {
  font-family: var(--font-display);
  font-size: clamp(0.88rem, 2vw, 1.15rem);
  letter-spacing: 0.1em;
  color: var(--accent-gold);
  text-align: center;
}

.marquee-dots {
  display: flex;
  gap: 0.4rem;
}

.dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  animation: bulb-twinkle 1.8s ease-in-out infinite;
}

.dot--red {
  background: #e62e3d;
  box-shadow: 0 0 8px #e62e3d;
}

.dot--gold {
  background: #ffc83d;
  box-shadow: 0 0 8px #ffc83d;
  animation-delay: 0.4s;
}

.dot--mint {
  background: #2ef2c9;
  box-shadow: 0 0 8px #2ef2c9;
  animation-delay: 0.8s;
}

.cabinet-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: clamp(0.5rem, 1.4vw, 0.95rem);
}

@media (min-width: 680px) {
  .cabinet-grid {
    grid-template-columns: repeat(6, 1fr);
  }
}

.door-slot {
  position: relative;
  aspect-ratio: 1 / 1.06;
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
  perspective: 900px;
}

.door-inside {
  position: absolute;
  inset: 0;
  border-radius: 16px;
  background: radial-gradient(circle at center, #fff6e5 0%, #f5dfc0 100%);
  border: 2px dashed #c89f72;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.2rem;
  box-shadow: inset 0 6px 14px rgba(0, 0, 0, 0.18);
}

.inside-emoji {
  font-size: clamp(1.35rem, 3vw, 1.9rem);
}

.inside-label {
  font-size: 0.68rem;
  font-weight: 800;
  letter-spacing: 0.06em;
  color: #7c4d2b;
}

.door-flap {
  position: absolute;
  inset: 0;
  border-radius: 16px;
  background-color: var(--box-color);
  border: 2.5px solid rgba(255, 255, 255, 0.45);
  box-shadow: 0 8px 18px rgba(0, 0, 0, 0.34);
  transform-origin: left center;
  backface-visibility: hidden;
  transition: transform 0.52s cubic-bezier(0.34, 1.56, 0.64, 1),
    opacity 0.35s ease,
    filter 0.2s ease;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.door-slot:hover .door-flap {
  transform: rotateY(-14deg) translateY(-2px);
  filter: brightness(1.08);
}

.door-slot--opened .door-flap {
  transform: rotateY(-102deg);
  opacity: 0;
  pointer-events: none;
}

.door-slot--today .door-flap {
  box-shadow: 0 0 0 3px var(--aurora-1), 0 0 24px rgba(46, 242, 201, 0.72);
  animation: gentle-sway 2.8s ease-in-out infinite;
}

.door-slot--locked .door-flap {
  filter: saturate(0.75) brightness(0.84);
}

.door-slot--shake {
  animation: lock-shake 0.42s ease-in-out;
}

@keyframes lock-shake {
  0%,
  100% {
    transform: translateX(0);
  }
  25% {
    transform: translateX(-6px) rotate(-2deg);
  }
  75% {
    transform: translateX(6px) rotate(2deg);
  }
}

.pattern-dots {
  background-image: radial-gradient(rgba(255, 255, 255, 0.24) 2.2px, transparent 2.2px);
  background-size: 14px 14px;
}

.pattern-stripes {
  background-image: repeating-linear-gradient(
    -45deg,
    rgba(255, 255, 255, 0.18),
    rgba(255, 255, 255, 0.18) 8px,
    transparent 8px,
    transparent 16px
  );
}

.pattern-stars {
  background-image: radial-gradient(rgba(255, 200, 61, 0.36) 2px, transparent 2px);
  background-size: 18px 18px;
}

.pattern-plaid {
  background-image: linear-gradient(90deg, rgba(255, 255, 255, 0.15) 50%, transparent 50%),
    linear-gradient(rgba(255, 255, 255, 0.15) 50%, transparent 50%);
  background-size: 18px 18px;
}

.ribbon-v {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50%;
  width: 11px;
  transform: translateX(-50%);
  background: var(--ribbon-color);
  opacity: 0.92;
}

.ribbon-h {
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  height: 11px;
  transform: translateY(-50%);
  background: var(--ribbon-color);
  opacity: 0.92;
}

.bow-knot {
  position: absolute;
  top: 4px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 0.95rem;
  z-index: 2;
  filter: drop-shadow(0 2px 3px rgba(0, 0, 0, 0.35));
}

.door-day-tag {
  position: relative;
  z-index: 3;
  min-width: 32px;
  padding: 0.15rem 0.45rem;
  border-radius: 8px;
  background: #fff6e5;
  color: #1f1638;
  font-family: var(--font-display);
  font-size: clamp(0.92rem, 2vw, 1.18rem);
  font-weight: 800;
  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.25);
}

.door-sticker {
  position: absolute;
  top: 5px;
  right: 5px;
  font-size: 0.85rem;
  z-index: 3;
}

.door-lock-chip {
  position: absolute;
  bottom: 5px;
  right: 5px;
  font-size: 0.8rem;
  z-index: 3;
}

.door-today-chip {
  position: absolute;
  bottom: 5px;
  left: 50%;
  transform: translateX(-50%);
  padding: 0.08rem 0.45rem;
  border-radius: 999px;
  background: var(--aurora-1);
  color: #09122c;
  font-size: 0.62rem;
  font-weight: 800;
  letter-spacing: 0.05em;
  z-index: 3;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.35);
}
</style>
