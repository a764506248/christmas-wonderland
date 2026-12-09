<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { useCelebration } from '../composables/useCelebration';
import { playDoorOpenChime, playFireworkPop, playGiftPop, playTurboWhoosh } from '../utils/sound';

type SleighCrew = 'santa' | 'polar' | 'ginger';
type TrajectoryKind = 'wave' | 'swoop' | 'roller';

interface GiftRecord {
  id: number;
  color: string;
  ribbon: string;
}

interface GiftPhysics {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vRot: number;
  swayPhase: number;
  landedAt: number | null;
}

const {
  animationsPaused,
  turboFlybySignal,
  fireBurst,
  fireGrandFireworks,
  spawnStardust,
  catchRandomGift,
  ensureMusicStartedOnInteraction,
  showToast,
} = useCelebration();

const sleighActive = ref(false);
const sleighCrew = ref<SleighCrew>('polar');
const sleighElRef = ref<HTMLButtonElement | null>(null);
const gifts = ref<GiftRecord[]>([]);

const giftElMap = new Map<number, HTMLElement>();
const giftPhysicsMap = new Map<number, GiftPhysics>();

let rafId = 0;
let autoFlybyTimer = 0;
let lastTs = 0;
let giftSeq = 1;
let dropCooldown = 0;

// Plain JS state for zero-rerender 60fps animation
const sleighState = {
  x: -360,
  y: 160,
  baseY: 160,
  dir: 1 as 1 | -1,
  angle: 0,
  turbo: false,
  trajectory: 'wave' as TrajectoryKind,
};

const GIFT_PALETTES = [
  { color: '#E62E3D', ribbon: '#FFC83D' },
  { color: '#2EF2C9', ribbon: '#E62E3D' },
  { color: '#FFC83D', ribbon: '#143A52' },
  { color: '#FF5D9E', ribbon: '#FFF6E5' },
];

const CREWS: SleighCrew[] = ['santa', 'polar', 'ginger'];
const TRAJECTORIES: TrajectoryKind[] = ['wave', 'swoop', 'roller'];

function setGiftRef(id: number, el: unknown) {
  if (el instanceof HTMLElement) {
    giftElMap.set(id, el);
    // Position from the physics state, never from a reactive style binding:
    // a bound transform gets rewritten on every gifts.value change and snaps
    // in-flight gifts back to their spawn point.
    const g = giftPhysicsMap.get(id);
    if (g) {
      el.style.transform = `translate3d(${g.x}px, ${g.y}px, 0) rotate(${g.rot}deg)`;
    }
  } else {
    giftElMap.delete(id);
  }
}

function launchSleighPass(isTurbo = false) {
  if (animationsPaused.value) {
    if (isTurbo) showToast('Resume animations first to launch the Sleigh! 🚀');
    return;
  }

  const w = window.innerWidth;
  const scrollY = window.scrollY || 0;
  const viewH = window.innerHeight || 720;

  sleighState.dir = Math.random() < 0.5 ? 1 : -1;
  sleighState.turbo = isTurbo;
  sleighState.trajectory = TRAJECTORIES[(Math.random() * TRAJECTORIES.length) | 0];
  sleighState.baseY = scrollY + Math.min(220, viewH * 0.25);
  sleighState.x = sleighState.dir === 1 ? -340 : w + 340;
  sleighState.y = sleighState.baseY;
  sleighState.angle = 0;

  sleighCrew.value = CREWS[(Math.random() * CREWS.length) | 0];
  sleighActive.value = true;
  dropCooldown = 0;

  if (isTurbo) {
    ensureMusicStartedOnInteraction();
    playTurboWhoosh();
    playFireworkPop();
    fireGrandFireworks();
    const crewLabel =
      sleighCrew.value === 'santa'
        ? 'Classic Santa'
        : sleighCrew.value === 'polar'
          ? 'Polar Bear Turbo'
          : 'Gingerbear Express';
    showToast(`${crewLabel} Sleigh incoming! Catch gifts all the way down! 🛷🎁`);
  }
}

function handleSleighClick(e: MouseEvent) {
  fireBurst(e.clientX, e.clientY, 'confetti');
  launchSleighPass(true);
}

function spawnFallingGift(docX: number, docY: number, isTurbo: boolean) {
  const id = giftSeq++;
  const pal = GIFT_PALETTES[id % GIFT_PALETTES.length];
  giftPhysicsMap.set(id, {
    id,
    x: docX,
    y: docY,
    vx: (Math.random() - 0.5) * (isTurbo ? 85 : 55),
    vy: 120 + Math.random() * 60,
    rot: (Math.random() - 0.5) * 24,
    vRot: (Math.random() - 0.5) * 85,
    swayPhase: Math.random() * Math.PI * 2,
    landedAt: null,
  });

  const next = [...gifts.value, { id, color: pal.color, ribbon: pal.ribbon }];
  if (next.length > 14) {
    const removed = next.shift();
    if (removed) {
      giftPhysicsMap.delete(removed.id);
      giftElMap.delete(removed.id);
    }
  }
  gifts.value = next;
}

function catchGift(id: number, e: MouseEvent) {
  giftPhysicsMap.delete(id);
  giftElMap.delete(id);
  gifts.value = gifts.value.filter((g) => g.id !== id);

  const reward = catchRandomGift();
  if (reward.rarity === 'legendary') {
    playDoorOpenChime();
    fireBurst(e.clientX, e.clientY, 'firework');
  } else {
    playGiftPop();
    fireBurst(e.clientX, e.clientY, 'stars');
  }

  const rarityTag =
    reward.rarity === 'legendary' ? '★ LEGENDARY' : reward.rarity === 'rare' ? 'RARE' : 'GIFT';
  const codeHint = reward.promoCode ? ` (Code: ${reward.promoCode})` : '';
  showToast(`${reward.emoji} [${rarityTag}] Caught ${reward.name}!${codeHint}`, 3800);
}

function stepAnimation(ts: number) {
  if (!lastTs) lastTs = ts;
  const dt = Math.min((ts - lastTs) / 1000, 0.05);
  lastTs = ts;

  const w = window.innerWidth;
  const docH = Math.max(document.documentElement.scrollHeight, window.innerHeight);

  if (!animationsPaused.value && sleighActive.value) {
    const baseSpeed = sleighState.turbo ? (w < 640 ? 410 : 600) : w < 640 ? 270 : 380;
    const prevX = sleighState.x;
    const prevY = sleighState.y;

    sleighState.x += baseSpeed * sleighState.dir * dt;
    const totalSpan = w + 680;
    const progress =
      sleighState.dir === 1 ? (sleighState.x + 340) / totalSpan : (w + 340 - sleighState.x) / totalSpan;

    let offsetY = 0;
    if (sleighState.trajectory === 'wave') {
      offsetY = -Math.sin(progress * Math.PI) * 90 + Math.sin(progress * Math.PI * 3) * 26;
    } else if (sleighState.trajectory === 'swoop') {
      offsetY = Math.sin(progress * Math.PI) * 140 - 40;
    } else {
      offsetY = Math.sin(progress * Math.PI * 4) * 55;
    }
    sleighState.y = Math.max(40, sleighState.baseY + offsetY);

    const dx = sleighState.x - prevX;
    const dy = sleighState.y - prevY;
    if (Math.abs(dx) > 0.1) {
      const rawDeg = (Math.atan2(dy, Math.abs(dx)) * 180) / Math.PI;
      sleighState.angle = Math.max(-18, Math.min(18, rawDeg));
    }

    if (sleighElRef.value) {
      const flip = sleighState.dir === -1 ? 'scaleX(-1) ' : '';
      sleighElRef.value.style.transform = `translate3d(${sleighState.x}px, ${sleighState.y}px, 0) ${flip}rotate(${sleighState.angle}deg)`;
    }

    // Stardust trail in viewport coordinates
    const viewY = sleighState.y - (window.scrollY || 0) + 54;
    if (viewY > -40 && viewY < window.innerHeight + 40) {
      const exhaustX = sleighState.dir === 1 ? sleighState.x + 28 : sleighState.x + 260;
      spawnStardust(exhaustX, viewY, -1.6 * sleighState.dir, 0.35, sleighState.turbo);
    }

    // Drop gifts across visible horizontal span
    dropCooldown -= dt;
    if (dropCooldown <= 0 && sleighState.x > -20 && sleighState.x < w - 40) {
      spawnFallingGift(sleighState.x + 110, sleighState.y + 62, sleighState.turbo);
      dropCooldown = sleighState.turbo ? 0.26 : 0.55;
    }

    if ((sleighState.dir === 1 && sleighState.x > w + 360) || (sleighState.dir === -1 && sleighState.x < -360)) {
      sleighActive.value = false;
      sleighState.turbo = false;
    }
  }

  // Full-document falling gift physics (gifts fall all the way to docH - 72!)
  if (!animationsPaused.value && giftPhysicsMap.size > 0) {
    const expiredIds: number[] = [];
    const floorY = docH - 72;

    giftPhysicsMap.forEach((g) => {
      if (g.landedAt === null) {
        g.swayPhase += dt * 3.0;
        g.x += (g.vx + Math.sin(g.swayPhase) * 28) * dt;
        g.x = Math.max(12, Math.min(w - 68, g.x));
        g.y += g.vy * dt;
        g.vy = Math.min(430, g.vy + 300 * dt);
        g.rot += g.vRot * dt;

        if (g.y >= floorY) {
          g.y = floorY;
          g.landedAt = ts;
          g.rot = 0;
        }
      } else if (ts - g.landedAt > 2600) {
        expiredIds.push(g.id);
      }

      const el = giftElMap.get(g.id);
      if (el) {
        el.style.transform = `translate3d(${g.x}px, ${g.y}px, 0) rotate(${g.rot}deg)`;
        if (g.landedAt !== null) {
          const remain = 1 - Math.max(0, (ts - g.landedAt - 1800) / 800);
          el.style.opacity = String(Math.max(0, Math.min(1, remain)));
        }
      }
    });

    if (expiredIds.length > 0) {
      for (const id of expiredIds) {
        giftPhysicsMap.delete(id);
        giftElMap.delete(id);
      }
      gifts.value = gifts.value.filter((item) => !expiredIds.includes(item.id));
    }
  }

  rafId = window.requestAnimationFrame(stepAnimation);
}

watch(turboFlybySignal, () => {
  launchSleighPass(true);
});

onMounted(() => {
  rafId = window.requestAnimationFrame(stepAnimation);

  window.setTimeout(() => {
    if (!animationsPaused.value) launchSleighPass(false);
  }, 500);

  autoFlybyTimer = window.setInterval(() => {
    if (!animationsPaused.value && !sleighActive.value) {
      launchSleighPass(false);
    }
  }, 10500);
});

onBeforeUnmount(() => {
  window.cancelAnimationFrame(rafId);
  window.clearInterval(autoFlybyTimer);
  giftElMap.clear();
  giftPhysicsMap.clear();
});
</script>

<template>
  <div class="sleigh-overlay" aria-hidden="false">
    <!-- Flying Random-Variant Sleigh -->
    <button
      v-if="sleighActive"
      ref="sleighElRef"
      type="button"
      class="turbo-sleigh-actor"
      aria-label="Click the flying Santa sleigh for turbo fireworks and gift rain"
      @click="handleSleighClick"
    >
      <svg viewBox="0 0 360 128" class="sleigh-svg">
        <!-- Thruster Flame -->
        <polygon
          points="8,74 42,64 42,84"
          :fill="sleighCrew === 'santa' ? '#FFC83D' : sleighCrew === 'polar' ? '#2EF2C9' : '#FF5D9E'"
        />
        <!-- Sleigh Body (color shifts by crew) -->
        <path
          d="M44 76 Q82 94 134 76 L146 46 L62 46 Z"
          :fill="sleighCrew === 'polar' ? '#143A52' : sleighCrew === 'ginger' ? '#9C4221' : '#E62E3D'"
          stroke="#FFC83D"
          stroke-width="3"
        />
        <path d="M36 88 Q92 102 152 84" fill="none" stroke="#FFC83D" stroke-width="5.5" stroke-linecap="round" />

        <!-- Gift Sack -->
        <circle cx="80" cy="42" r="17" fill="#8C0D18" />
        <rect x="68" y="26" width="14" height="14" rx="3" fill="#2EF2C9" transform="rotate(-12 68 26)" />
        <rect x="82" y="24" width="14" height="14" rx="3" fill="#FFC83D" transform="rotate(14 82 24)" />

        <!-- Driver Crew Variant -->
        <template v-if="sleighCrew === 'santa'">
          <circle cx="114" cy="38" r="14" fill="#FFD6BA" />
          <path d="M100 42 Q114 60 128 42 Z" fill="#FFF6E5" />
          <path d="M100 28 Q114 4 134 18 L127 29 Z" fill="#E62E3D" />
          <rect x="98" y="26" width="32" height="6" rx="3" fill="#FFF6E5" />
          <circle cx="136" cy="19" r="4.5" fill="#FFF6E5" />
        </template>
        <template v-else-if="sleighCrew === 'polar'">
          <circle cx="114" cy="36" r="15" fill="#FFF6E5" />
          <circle cx="104" cy="24" r="5" fill="#FFF6E5" />
          <circle cx="124" cy="24" r="5" fill="#FFF6E5" />
          <rect x="101" y="29" width="26" height="9" rx="4.5" fill="#143A52" stroke="#FFC83D" stroke-width="2" />
          <rect x="104" y="31" width="9" height="5" rx="2" fill="#2EF2C9" />
          <rect x="115" y="31" width="9" height="5" rx="2" fill="#2EF2C9" />
          <path d="M100 24 Q114 4 132 16 L126 26 Z" fill="#E62E3D" />
          <circle cx="134" cy="17" r="4.5" fill="#FFF6E5" />
        </template>
        <template v-else>
          <circle cx="114" cy="36" r="14" fill="#B5653B" />
          <circle cx="109" cy="34" r="2.2" fill="#FFF6E5" />
          <circle cx="119" cy="34" r="2.2" fill="#FFF6E5" />
          <path d="M109 41 Q114 46 119 41" fill="none" stroke="#FFF6E5" stroke-width="2.2" stroke-linecap="round" />
          <path d="M102 24 Q114 6 130 17 L125 25 Z" fill="#2EF2C9" />
        </template>

        <!-- Reins & 3 Galloping Reindeer -->
        <path d="M142 52 Q210 62 314 46" fill="none" stroke="#FFC83D" stroke-width="2.2" stroke-dasharray="5 4" />
        <g transform="translate(184, 34)">
          <ellipse cx="22" cy="22" rx="18" ry="10" fill="#B5653B" />
          <circle cx="38" cy="12" r="8" fill="#B5653B" />
          <path d="M36 4 L32 -7 M40 4 L46 -6" stroke="#FFE5B4" stroke-width="2.5" stroke-linecap="round" />
          <path d="M10 30 L4 42 M32 30 L40 42" stroke="#8D4925" stroke-width="3.2" stroke-linecap="round" />
        </g>
        <g transform="translate(238, 28)">
          <ellipse cx="22" cy="22" rx="18" ry="10" fill="#C97B48" />
          <circle cx="38" cy="12" r="8" fill="#C97B48" />
          <path d="M36 4 L32 -7 M40 4 L46 -6" stroke="#FFE5B4" stroke-width="2.5" stroke-linecap="round" />
          <path d="M10 30 L4 42 M32 30 L40 42" stroke="#8D4925" stroke-width="3.2" stroke-linecap="round" />
        </g>
        <g transform="translate(292, 24)">
          <ellipse cx="22" cy="22" rx="19" ry="11" fill="#D98A54" />
          <circle cx="40" cy="11" r="8.5" fill="#D98A54" />
          <circle cx="49" cy="12" r="4" fill="#FF3B4E" />
          <path d="M38 3 L34 -9 M42 3 L48 -8" stroke="#FFE5B4" stroke-width="2.6" stroke-linecap="round" />
          <path d="M10 31 L3 44 M33 31 L42 44" stroke="#8D4925" stroke-width="3.2" stroke-linecap="round" />
        </g>
      </svg>
    </button>

    <!-- Full-Page Falling Gift Boxes -->
    <button
      v-for="g in gifts"
      :key="g.id"
      :ref="(el) => setGiftRef(g.id, el)"
      type="button"
      class="falling-gift-btn"

      aria-label="Catch falling holiday gift"
      @click.stop="catchGift(g.id, $event)"
    >
      <svg viewBox="0 0 48 48" width="52" height="52">
        <rect x="6" y="14" width="36" height="28" rx="6" :fill="g.color" stroke="#FFF6E5" stroke-width="2.2" />
        <rect x="21" y="14" width="6" height="28" :fill="g.ribbon" />
        <rect x="6" y="25" width="36" height="6" :fill="g.ribbon" />
        <circle cx="20" cy="10" r="4.5" fill="none" :stroke="g.ribbon" stroke-width="3" />
        <circle cx="28" cy="10" r="4.5" fill="none" :stroke="g.ribbon" stroke-width="3" />
      </svg>
    </button>
  </div>
</template>

<style scoped>
.sleigh-overlay {
  position: absolute;
  inset: 0;
  z-index: 28;
  pointer-events: none;
  overflow: hidden;
}

.turbo-sleigh-actor {
  position: absolute;
  top: 0;
  left: 0;
  transform: translate3d(-450px, -250px, 0);
  pointer-events: auto;
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
  will-change: transform;
}

.sleigh-svg {
  width: clamp(200px, 26vw, 330px);
  height: auto;
}

.falling-gift-btn {
  position: absolute;
  top: 0;
  left: 0;
  width: 56px;
  height: 56px;
  display: grid;
  place-items: center;
  pointer-events: auto;
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
  will-change: transform, opacity;
}
</style>
