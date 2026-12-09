<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { Check, Download, Gift, Heart, Sparkles, X } from 'lucide-vue-next';
import type { CalendarDoor } from '../data/calendarDoors';
import { useCelebration } from '../composables/useCelebration';
import { attachClosedByFallback, closeTopLayer } from '../utils/dialogHelper';
import { playFireworkPop } from '../utils/sound';

const props = defineProps<{
  door: CalendarDoor | null;
}>();

const emit = defineEmits<{
  close: [];
}>();

const dialogRef = ref<HTMLDialogElement | null>(null);
const liked = ref(false);
let cleanupFallback: (() => void) | null = null;

const {
  redeemedDropIds,
  redeemHolidayDrop,
  fireBurst,
  fireGrandFireworks,
  triggerBlizzard,
  triggerAuroraBoost,
  showToast,
} = useCelebration();

const isAlreadyClaimed = computed(() =>
  Boolean(props.door?.redeemDropId && redeemedDropIds.value.includes(props.door.redeemDropId))
);

async function requestClose() {
  await closeTopLayer(dialogRef.value);
  emit('close');
}

function handleCancel(e: Event) {
  e.preventDefault();
  requestClose();
}

function claimDropReward(door: CalendarDoor, e: MouseEvent) {
  if (!door.redeemDropId) return;
  fireBurst(e.clientX, e.clientY, 'confetti');
  redeemHolidayDrop(door.redeemDropId, door.title.replace(/^Unlock\s+/i, ''), door.sticker);
  requestClose();
  window.setTimeout(() => {
    document.getElementById('holiday-drops')?.scrollIntoView({ behavior: 'smooth' });
  }, 260);
}

function activateEffect(action: 'blizzard' | 'aurora' | 'fireworks' | undefined) {
  if (action === 'blizzard') {
    triggerBlizzard(true);
  } else if (action === 'aurora') {
    triggerAuroraBoost(true);
  } else if (action === 'fireworks') {
    playFireworkPop();
    fireGrandFireworks();
    showToast('North Pole Fireworks launched! 🎆');
  }
  requestClose();
}

function downloadKeepsakeCard(door: CalendarDoor) {
  const canvas = document.createElement('canvas');
  canvas.width = 640;
  canvas.height = 400;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const grad = ctx.createLinearGradient(0, 0, 640, 400);
  grad.addColorStop(0, '#09122C');
  grad.addColorStop(1, door.boxColor);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 640, 400);

  ctx.strokeStyle = '#FFC83D';
  ctx.lineWidth = 6;
  ctx.strokeRect(18, 18, 604, 364);

  ctx.fillStyle = '#FFF6E5';
  ctx.textAlign = 'center';
  ctx.font = '800 20px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`JOLLYCO · ${door.subtitle}`, 320, 96);

  ctx.font = '800 32px "Bricolage Grotesque", "Fredoka", sans-serif';
  ctx.fillStyle = '#FFC83D';
  ctx.fillText(`${door.sticker} ${door.title}`, 320, 175);

  ctx.fillStyle = '#FFF6E5';
  ctx.font = '500 17px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(door.message.slice(0, 48), 320, 245);
  if (door.message.length > 48) {
    ctx.fillText(door.message.slice(48, 96), 320, 278);
  }

  ctx.fillStyle = 'rgba(255,246,229,0.75)';
  ctx.font = '700 15px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('2026 JOLLYCO HOLIDAY WONDERLAND', 320, 344);

  const a = document.createElement('a');
  a.href = canvas.toDataURL('image/png');
  a.download = `jollyco-day-${door.id}.png`;
  a.click();
  showToast(`Saved Day ${door.id} Keepsake Card! 🎨`);
}

function sendHeart(e: MouseEvent) {
  liked.value = true;
  fireBurst(e.clientX, e.clientY, 'hearts');
  showToast('Sent North Pole love to Barnaby! ❤️');
}

watch(
  () => props.door,
  (next) => {
    const dlg = dialogRef.value;
    if (!dlg) return;
    liked.value = false;
    if (next && !dlg.open) {
      dlg.showModal();
    } else if (!next && dlg.open) {
      closeTopLayer(dlg);
    }
  }
);

onMounted(() => {
  const dlg = dialogRef.value;
  if (!dlg) return;
  cleanupFallback = attachClosedByFallback(dlg, requestClose);
  if (props.door && !dlg.open) {
    dlg.showModal();
  }
});

onBeforeUnmount(() => {
  cleanupFallback?.();
});
</script>

<template>
  <dialog
    ref="dialogRef"
    closedby="any"
    aria-labelledby="door-modal-title"
    @cancel="handleCancel"
  >
    <div v-if="door" class="modal-card">
      <button type="button" class="close-btn" aria-label="Close modal" @click="requestClose">
        <X :size="20" />
      </button>

      <div class="illust-banner" :style="{ background: door.boxColor }">
        <span class="day-pill">DAY {{ door.id }}</span>
        <svg viewBox="0 0 140 110" width="132" height="104" aria-hidden="true" class="illust-svg">
          <template v-if="door.illustration === 'penguin'">
            <ellipse cx="70" cy="64" rx="34" ry="36" fill="#143A52" />
            <ellipse cx="70" cy="70" rx="23" ry="27" fill="#FFF6E5" />
            <circle cx="58" cy="48" r="3.5" fill="#1F1638" />
            <circle cx="82" cy="48" r="3.5" fill="#1F1638" />
            <polygon points="65,53 75,53 70,60" fill="#FFC83D" />
            <path d="M46 34 Q70 6 98 24 L92 36 Z" fill="#E62E3D" />
            <rect x="44" y="32" width="52" height="8" rx="4" fill="#FFF6E5" />
          </template>
          <template v-else-if="door.illustration === 'reindeer'">
            <path d="M48 34 L38 14 M54 32 L50 18 M92 34 L102 14 M86 32 L90 18" stroke="#FFE5B4" stroke-width="4" stroke-linecap="round" />
            <circle cx="70" cy="60" r="28" fill="#C97B48" />
            <circle cx="70" cy="66" r="8" fill="#E62E3D" />
            <circle cx="58" cy="52" r="3.5" fill="#1F1638" />
            <circle cx="82" cy="52" r="3.5" fill="#1F1638" />
            <rect x="46" y="82" width="48" height="12" rx="6" fill="#2EF2C9" />
          </template>
          <template v-else-if="door.illustration === 'gingerbread'">
            <circle cx="70" cy="44" r="22" fill="#B5653B" />
            <rect x="46" y="64" width="48" height="34" rx="14" fill="#B5653B" />
            <circle cx="62" cy="40" r="3" fill="#FFF6E5" />
            <circle cx="78" cy="40" r="3" fill="#FFF6E5" />
            <path d="M62 50 Q70 57 78 50" fill="none" stroke="#FFF6E5" stroke-width="3" stroke-linecap="round" />
            <circle cx="70" cy="76" r="4" fill="#E62E3D" />
            <circle cx="70" cy="88" r="4" fill="#2EF2C9" />
          </template>
          <template v-else-if="door.illustration === 'cocoa'">
            <rect x="42" y="42" width="52" height="48" rx="12" fill="#FFF6E5" />
            <path d="M94 52 C110 52 110 78 94 78" fill="none" stroke="#FFF6E5" stroke-width="7" />
            <ellipse cx="68" cy="42" rx="22" ry="7" fill="#6F3E28" />
            <rect x="54" y="31" width="12" height="10" rx="3" fill="#FFFFFF" />
            <rect x="70" y="33" width="11" height="9" rx="3" fill="#FFE5EC" />
          </template>
          <template v-else-if="door.illustration === 'tree'">
            <rect x="64" y="86" width="12" height="14" rx="2" fill="#6F452E" />
            <polygon points="36,88 70,42 104,88" fill="#1B4332" />
            <polygon points="44,64 70,22 96,64" fill="#2D6A4F" />
            <circle cx="70" cy="18" r="7" fill="#FFC83D" />
            <circle cx="58" cy="68" r="4" fill="#E62E3D" />
            <circle cx="80" cy="54" r="4" fill="#4CC9F0" />
          </template>
          <template v-else>
            <circle cx="70" cy="52" r="34" fill="rgba(255,255,255,0.28)" stroke="#FFF6E5" stroke-width="4" />
            <polygon points="52,72 70,40 88,72" fill="#2D6A4F" />
            <circle cx="58" cy="42" r="2.5" fill="#FFF6E5" />
            <circle cx="80" cy="36" r="2.5" fill="#FFC83D" />
            <rect x="42" y="82" width="56" height="16" rx="6" fill="#5C2E1F" />
          </template>
        </svg>
      </div>

      <div class="modal-body">
        <p class="modal-sub">{{ door.subtitle }}</p>
        <h2 id="door-modal-title" class="modal-title">{{ door.sticker }} {{ door.title }}</h2>
        <p class="modal-desc">{{ door.message }}</p>

        <div v-if="door.type === 'coupon' && door.redeemDropId" class="reward-actions">
          <button
            type="button"
            class="btn-3d"
            :class="isAlreadyClaimed ? 'btn-3d--mint' : 'btn-3d--primary'"
            @click="claimDropReward(door, $event)"
          >
            <Check v-if="isAlreadyClaimed" :size="17" />
            <Gift v-else :size="17" />
            <span>{{ isAlreadyClaimed ? 'UNLOCKED IN HOLIDAY DROPS ✓' : 'CLAIM & UNLOCK IN SHOP' }}</span>
          </button>
        </div>

        <div v-else-if="door.type === 'wallpaper'" class="reward-actions">
          <button type="button" class="btn-3d btn-3d--gold" @click="downloadKeepsakeCard(door)">
            <Download :size="17" />
            <span>SAVE KEEPSAKE CARD PNG</span>
          </button>
        </div>

        <div v-else-if="door.type === 'effect'" class="reward-actions">
          <button type="button" class="btn-3d btn-3d--primary" @click="activateEffect(door.effectAction)">
            <Sparkles :size="17" />
            <span>ACTIVATE NORTH POLE FX!</span>
          </button>
        </div>

        <div v-else class="reward-actions">
          <button type="button" class="btn-3d btn-3d--gold" @click="sendHeart($event)">
            <Heart :size="17" />
            <span>{{ liked ? 'LOVE SENT! ❤️' : 'SEND NORTH POLE LOVE ❤️' }}</span>
          </button>
        </div>
      </div>
    </div>
  </dialog>
</template>

<style scoped>
.modal-card {
  position: relative;
  width: min(92vw, 480px);
  border-radius: 28px;
  background: var(--card-cream);
  color: var(--ink-dark);
  overflow: hidden;
  border: 4px solid var(--accent-gold);
  box-shadow: 0 28px 64px rgba(0, 0, 0, 0.52);
}

.close-btn {
  position: absolute;
  top: 12px;
  right: 12px;
  z-index: 4;
  width: 36px;
  height: 36px;
  border-radius: 999px;
  border: none;
  background: rgba(0, 0, 0, 0.35);
  color: #ffffff;
  display: grid;
  place-items: center;
  cursor: pointer;
}

.close-btn:hover {
  background: rgba(0, 0, 0, 0.55);
}

.illust-banner {
  position: relative;
  padding: 1.4rem 1.25rem 1rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background-image: radial-gradient(rgba(255, 255, 255, 0.2) 2px, transparent 2px);
  background-size: 16px 16px;
}

.day-pill {
  position: absolute;
  top: 14px;
  left: 14px;
  padding: 0.25rem 0.75rem;
  border-radius: 999px;
  background: #fff6e5;
  color: #1f1638;
  font-family: var(--font-display);
  font-size: 0.82rem;
  font-weight: 800;
}

.illust-svg {
  animation: float-bob 3s ease-in-out infinite;
}

.modal-body {
  padding: 1.35rem 1.5rem 1.6rem;
  text-align: center;
}

.modal-sub {
  margin: 0 0 0.25rem;
  font-size: 0.82rem;
  font-weight: 800;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--ink-muted);
}

.modal-title {
  margin: 0 0 0.7rem;
  font-family: var(--font-display);
  font-size: 1.45rem;
  line-height: 1.2;
  color: var(--ink-dark);
}

.modal-desc {
  margin: 0 0 1.3rem;
  font-size: 0.96rem;
  line-height: 1.6;
  color: #423863;
}

.reward-actions {
  display: flex;
  justify-content: center;
}
</style>
