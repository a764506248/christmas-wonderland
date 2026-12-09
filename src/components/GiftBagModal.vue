<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { Check, Copy, Gift, Rocket, X } from 'lucide-vue-next';
import { useCelebration } from '../composables/useCelebration';
import { attachClosedByFallback, closeTopLayer } from '../utils/dialogHelper';

const props = defineProps<{
  open: boolean;
}>();

const emit = defineEmits<{
  close: [];
}>();

const { caughtGifts, triggerTurboFlyby, fireBurst, showToast } = useCelebration();

const dialogRef = ref<HTMLDialogElement | null>(null);
const copiedUid = ref<string | null>(null);
let cleanupFallback: (() => void) | null = null;

async function requestClose() {
  await closeTopLayer(dialogRef.value);
  emit('close');
}

function handleCancel(e: Event) {
  e.preventDefault();
  requestClose();
}

async function copyPromo(uid: string, code: string, e: MouseEvent) {
  try {
    await navigator.clipboard.writeText(code);
    copiedUid.value = uid;
    fireBurst(e.clientX, e.clientY, 'stars');
    showToast(`Code ${code} copied! 🎟️`);
    window.setTimeout(() => {
      if (copiedUid.value === uid) copiedUid.value = null;
    }, 2000);
  } catch {
    showToast(`Copy code: ${code}`);
  }
}

function launchMoreGifts() {
  requestClose();
  window.scrollTo({ top: 0, behavior: 'smooth' });
  window.setTimeout(() => {
    triggerTurboFlyby();
  }, 320);
}

watch(
  () => props.open,
  (isOpen) => {
    const dlg = dialogRef.value;
    if (!dlg) return;
    if (isOpen && !dlg.open) {
      dlg.showModal();
    } else if (!isOpen && dlg.open) {
      closeTopLayer(dlg);
    }
  }
);

onMounted(() => {
  const dlg = dialogRef.value;
  if (!dlg) return;
  cleanupFallback = attachClosedByFallback(dlg, requestClose);
});

onBeforeUnmount(() => {
  cleanupFallback?.();
});
</script>

<template>
  <dialog
    ref="dialogRef"
    closedby="any"
    aria-labelledby="gift-bag-title"
    @cancel="handleCancel"
  >
    <div class="bag-modal">
      <button type="button" class="close-btn" aria-label="Close gift bag" @click="requestClose">
        <X :size="20" />
      </button>

      <div class="bag-head">
        <h2 id="gift-bag-title" class="bag-title">
          <Gift :size="22" />
          <span>MY SLEIGH GIFT BAG ({{ caughtGifts.length }})</span>
        </h2>
        <p class="bag-sub">
          Random treasures caught mid-air from Santa’s Turbo Sleigh!
        </p>
      </div>

      <div v-if="caughtGifts.length === 0" class="bag-empty">
        <span class="empty-emoji">🛷</span>
        <p>Your gift bag is empty! Launch the Turbo Sleigh and tap the falling gift boxes to collect random loot.</p>
        <button type="button" class="btn-3d btn-3d--gold" @click="launchMoreGifts">
          <Rocket :size="17" />
          <span>LAUNCH TURBO FLYBY</span>
        </button>
      </div>

      <div v-else class="bag-list">
        <article
          v-for="item in caughtGifts"
          :key="item.uid"
          class="bag-item"
          :class="`bag-item--${item.rarity}`"
        >
          <span class="item-emoji">{{ item.emoji }}</span>
          <div class="item-body">
            <div class="item-top">
              <strong>{{ item.name }}</strong>
              <span class="rarity-pill" :class="`rarity-pill--${item.rarity}`">
                {{ item.rarity.toUpperCase() }}
              </span>
            </div>
            <p>{{ item.desc }}</p>
            <div v-if="item.promoCode" class="promo-row">
              <code>{{ item.promoCode }}</code>
              <button
                type="button"
                class="promo-copy"
                @click="copyPromo(item.uid, item.promoCode, $event)"
              >
                <Check v-if="copiedUid === item.uid" :size="13" />
                <Copy v-else :size="13" />
                <span>{{ copiedUid === item.uid ? 'COPIED' : 'COPY' }}</span>
              </button>
            </div>
          </div>
        </article>
      </div>

      <div v-if="caughtGifts.length > 0" class="bag-footer">
        <button type="button" class="btn-3d btn-3d--primary bag-more-btn" @click="launchMoreGifts">
          <Rocket :size="16" />
          <span>CATCH MORE GIFTS</span>
        </button>
      </div>
    </div>
  </dialog>
</template>

<style scoped>
.bag-modal {
  position: relative;
  width: min(94vw, 520px);
  max-height: 85dvh;
  display: flex;
  flex-direction: column;
  padding: 1.35rem;
  border-radius: 28px;
  background: var(--card-cream);
  color: var(--ink-dark);
  border: 4px solid var(--accent-gold);
  box-shadow: 0 28px 64px rgba(0, 0, 0, 0.55);
}

.close-btn {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: none;
  background: #ecd9bf;
  color: var(--ink-dark);
  display: grid;
  place-items: center;
  cursor: pointer;
}

.bag-head {
  padding-right: 2rem;
  margin-bottom: 1rem;
}

.bag-title {
  margin: 0 0 0.25rem;
  display: flex;
  align-items: center;
  gap: 0.45rem;
  font-family: var(--font-display);
  font-size: 1.25rem;
}

.bag-sub {
  margin: 0;
  font-size: 0.86rem;
  color: var(--ink-muted);
}

.bag-empty {
  padding: 1.8rem 1rem;
  text-align: center;
  border-radius: 20px;
  background: #ffe9c7;
  border: 2px dashed #c89f72;
}

.empty-emoji {
  font-size: 2.6rem;
  display: block;
  margin-bottom: 0.6rem;
}

.bag-empty p {
  margin: 0 0 1.1rem;
  font-size: 0.92rem;
  line-height: 1.55;
  color: #4a406e;
}

.bag-list {
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
  overflow-y: auto;
  padding-right: 0.25rem;
  margin-bottom: 1rem;
}

.bag-item {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 0.85rem;
  border-radius: 18px;
  background: #ffffff;
  border: 2px solid #e7d7c1;
}

.bag-item--rare {
  border-color: #4cc9f0;
  background: #f2fbff;
}

.bag-item--legendary {
  border-color: #ffc83d;
  background: linear-gradient(135deg, #fff9e2 0%, #ffe69a 100%);
}

.item-emoji {
  font-size: 1.9rem;
  line-height: 1;
}

.item-body {
  flex: 1;
  min-width: 0;
}

.item-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 0.2rem;
}

.item-top strong {
  font-size: 0.95rem;
  color: var(--ink-dark);
}

.rarity-pill {
  padding: 0.14rem 0.5rem;
  border-radius: 999px;
  font-size: 0.65rem;
  font-weight: 800;
  letter-spacing: 0.05em;
}

.rarity-pill--common {
  background: #e9ecef;
  color: #495057;
}

.rarity-pill--rare {
  background: #4cc9f0;
  color: #09122c;
}

.rarity-pill--legendary {
  background: #e62e3d;
  color: #fff6e5;
}

.item-body p {
  margin: 0;
  font-size: 0.82rem;
  line-height: 1.45;
  color: #5a4c78;
}

.promo-row {
  margin-top: 0.45rem;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.25rem 0.5rem;
  border-radius: 10px;
  background: #ffe9c7;
  border: 1px dashed #e62e3d;
}

.promo-row code {
  font-family: var(--font-display);
  font-weight: 800;
  color: #c1121f;
  font-size: 0.84rem;
}

.promo-copy {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.18rem 0.5rem;
  border-radius: 999px;
  border: none;
  background: #1f1638;
  color: #ffffff;
  font-size: 0.68rem;
  font-weight: 800;
  cursor: pointer;
}

.bag-footer {
  display: flex;
  justify-content: center;
}

.bag-more-btn {
  width: 100%;
}
</style>
