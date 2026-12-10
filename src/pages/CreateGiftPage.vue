<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';
import { ArrowRight, Check, Copy, Download, Gift, Share2, ShieldCheck, Sparkles } from 'lucide-vue-next';
import { DIGITAL_TOYS, KID_GIFT_PROMPTS, type ToyId } from '../data/toys';
import { THEME_OPTIONS, WISH_STICKERS } from '../data/brandData';
import { useCelebration, type ThemeId } from '../composables/useCelebration';
import { createKidGiftApi } from '../utils/api';
import { renderPosterToDataUrl } from '../utils/posterGenerator';
import { playWishBell } from '../utils/sound';

defineProps<{
  embedded?: boolean;
}>();

const router = useRouter();
const { theme, setTheme, fireBurst, showToast } = useCelebration();

const childName = ref('Leo');
const senderName = ref('Aunt Sarah & Uncle Mike');
const wrapTheme = ref<ThemeId>(theme.value);
const selectedToys = ref<ToyId[]>(['snowglobe', 'musicbox', 'fireworks']);
const sticker = ref('🦌');
const note = ref(
  "Merry Christmas, Leo! You made Santa's Nice List because you are always so kind and curious. Tap all your North Pole toys below to play!"
);
const includeCalendar = ref(true);

const creating = ref(false);
const createdCode = ref('JOLLY-8K3P9');
const createdUrl = ref('');
const copiedCode = ref(false);
const copiedLink = ref(false);

const displayUrl = computed(() => {
  if (createdUrl.value) return createdUrl.value;
  if (typeof window !== 'undefined') return `${window.location.origin}/gift/${createdCode.value}`;
  return `https://jollyco-holiday.pages.dev/gift/${createdCode.value}`;
});

function selectTheme(id: ThemeId) {
  wrapTheme.value = id;
  setTheme(id);
}

function toggleToy(id: ToyId) {
  const idx = selectedToys.value.indexOf(id);
  if (idx >= 0) {
    if (selectedToys.value.length === 1) {
      showToast('Keep at least 1 toy packed inside the gift box! 🎁');
      return;
    }
    selectedToys.value = selectedToys.value.filter((t) => t !== id);
  } else {
    if (selectedToys.value.length >= 3) {
      selectedToys.value = [...selectedToys.value.slice(1), id];
    } else {
      selectedToys.value = [...selectedToys.value, id];
    }
  }
}

async function handleWrapAndCreate(e: Event) {
  creating.value = true;
  const res = await createKidGiftApi({
    childName: childName.value.trim() || 'Leo',
    senderName: senderName.value.trim() || 'Aunt Sarah',
    theme: wrapTheme.value,
    toys: selectedToys.value,
    sticker: sticker.value,
    note: note.value.trim(),
    includeCalendar: includeCalendar.value,
  });
  creating.value = false;

  if (res) {
    createdCode.value = res.code;
    createdUrl.value = res.giftUrl;
    playWishBell();
    const rect = (e.target as HTMLElement).getBoundingClientRect();
    fireBurst(rect.left + rect.width / 2, rect.top, 'confetti');
    showToast(`Gift Box wrapped for ${res.gift.childName}! Code: ${res.code} 🎁`);
  } else {
    showToast('Could not connect to server—try again in a moment!');
  }
}

async function copyGiftLink(e: MouseEvent) {
  try {
    await navigator.clipboard.writeText(displayUrl.value);
    copiedLink.value = true;
    fireBurst(e.clientX, e.clientY, 'stars');
    showToast(`Copied link for ${childName.value}! Send it to open their gift 🎄`);
    window.setTimeout(() => {
      copiedLink.value = false;
    }, 2200);
  } catch {
    showToast(`Copy link: ${displayUrl.value}`);
  }
}

async function copyCode(e: MouseEvent) {
  try {
    await navigator.clipboard.writeText(createdCode.value);
    copiedCode.value = true;
    fireBurst(e.clientX, e.clientY, 'stars');
    showToast(`Code ${createdCode.value} copied!`);
    window.setTimeout(() => {
      copiedCode.value = false;
    }, 2000);
  } catch {
    showToast(`Copy code: ${createdCode.value}`);
  }
}

async function nativeShare(e: MouseEvent) {
  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({
        title: `A Magical Christmas Gift for ${childName.value}!`,
        text: `Open ${childName.value}'s North Pole Gift Box from ${senderName.value}! Code: ${createdCode.value}`,
        url: displayUrl.value,
      });
      return;
    } catch {
      // fallback
    }
  }
  await copyGiftLink(e);
}

function downloadTicketPng() {
  const dataUrl = renderPosterToDataUrl({
    ownerName: childName.value || 'Leo',
    openedCount: selectedToys.value.length * 8,
    calendarCode: createdCode.value,
    theme: wrapTheme.value,
    wishText: note.value,
  });
  const a = document.createElement('a');
  a.href = dataUrl;
  a.download = `jollyco-gift-ticket-${createdCode.value}.png`;
  a.click();
  showToast('Golden Gift Ticket PNG downloaded! 📸');
}

function openGiftRoomNow() {
  router.push(`/gift/${encodeURIComponent(createdCode.value)}`);
}
</script>

<template>
  <div class="create-page" :class="{ 'create-page--embedded': embedded }">
    <div class="container">
      <div class="page-head">
        <span class="section-pill">
          <ShieldCheck :size="15" />
          <span>FREE KID-SAFE DIGITAL GIFT BUILDER</span>
        </span>
        <component :is="embedded ? 'h2' : 'h1'" class="section-title text-3d-extrude">
          PACK A MAGICAL GIFT BOX
        </component>
        <p class="section-desc">
          Pick playable North Pole toys, write a holiday card, and send a custom unboxing link to your favorite kid in 30 seconds!
        </p>
      </div>

      <div class="builder-grid">
        <!-- Left Column: 3-Step Gift Builder -->
        <form class="builder-card" @submit.prevent="handleWrapAndCreate">
          <!-- Step 1 -->
          <div class="step-block">
            <h2 class="step-heading"><span class="num-dot">1</span> Who Is This Gift For?</h2>
            <div class="two-inputs">
              <label class="field-col">
                <span>Child's First Name</span>
                <input v-model="childName" type="text" maxlength="24" required class="text-input" />
              </label>
              <label class="field-col">
                <span>From</span>
                <input v-model="senderName" type="text" maxlength="32" required class="text-input" />
              </label>
            </div>
            <div class="field-col">
              <span>Wrapping Paper Theme</span>
              <div class="theme-row">
                <button
                  v-for="t in THEME_OPTIONS"
                  :key="t.id"
                  type="button"
                  class="wrap-pill"
                  :class="{ 'wrap-pill--active': wrapTheme === t.id }"
                  @click="selectTheme(t.id)"
                >
                  {{ t.emoji }} {{ t.label }}
                </button>
              </div>
            </div>
          </div>

          <!-- Step 2 -->
          <div class="step-block">
            <div class="step-heading-row">
              <h2 class="step-heading"><span class="num-dot">2</span> Pack Interactive Digital Toys</h2>
              <span class="free-chip">Pick up to 3 · 100% Free!</span>
            </div>

            <div class="toys-select-grid">
              <button
                v-for="toy in DIGITAL_TOYS"
                :key="toy.id"
                type="button"
                class="toy-option"
                :class="{ 'toy-option--packed': selectedToys.includes(toy.id) }"
                @click="toggleToy(toy.id)"
              >
                <span class="toy-emoji">{{ toy.emoji }}</span>
                <div class="toy-copy">
                  <strong>{{ toy.name }}</strong>
                  <small>{{ toy.desc }}</small>
                </div>
                <span class="pack-badge">
                  {{ selectedToys.includes(toy.id) ? 'PACKED ✓' : '+ PACK TOY' }}
                </span>
              </button>
            </div>
          </div>

          <!-- Step 3 -->
          <div class="step-block">
            <h2 class="step-heading"><span class="num-dot">3</span> Write Your Holiday Postcard</h2>

            <div class="sticker-row">
              <button
                v-for="s in WISH_STICKERS"
                :key="s"
                type="button"
                class="sticker-btn"
                :class="{ 'sticker-btn--active': sticker === s }"
                @click="sticker = s"
              >
                {{ s }}
              </button>
            </div>

            <div class="prompt-row">
              <button
                v-for="p in KID_GIFT_PROMPTS"
                :key="p"
                type="button"
                class="prompt-btn"
                @click="note = p"
              >
                {{ p }}
              </button>
            </div>

            <textarea
              v-model="note"
              rows="3"
              maxlength="260"
              class="postcard-area"
              aria-label="Holiday postcard message"
            ></textarea>

            <label class="cal-toggle">
              <input v-model="includeCalendar" type="checkbox" />
              <span>Attach 24-Day Mini Advent Calendar</span>
            </label>
          </div>

          <button type="submit" class="btn-3d btn-3d--primary wrap-submit" :disabled="creating">
            <Gift :size="18" />
            <span>{{ creating ? 'WRAPPING GIFT BOX...' : 'WRAP & CREATE GIFT LINK' }}</span>
          </button>
        </form>

        <!-- Right Column: Sticky Live Preview & Share Ticket -->
        <aside class="preview-col">
          <div class="live-box-card">
            <span class="edition-pill">
              <Sparkles :size="14" />
              <span>{{ wrapTheme.toUpperCase() }} EDITION</span>
            </span>

            <div class="packed-chips">
              <span
                v-for="tid in selectedToys"
                :key="tid"
                class="packed-chip"
              >
                {{ DIGITAL_TOYS.find((t) => t.id === tid)?.emoji }}
                {{ DIGITAL_TOYS.find((t) => t.id === tid)?.shortLabel }}
              </span>
            </div>

            <!-- Illustrated 3D Gift Box Preview -->
            <div class="box-illustration">
              <svg viewBox="0 0 180 155" width="168" height="145" aria-hidden="true">
                <ellipse cx="90" cy="142" rx="62" ry="10" fill="rgba(0,0,0,0.35)" />
                <rect x="34" y="54" width="112" height="82" rx="14" fill="#143A52" stroke="#FFC83D" stroke-width="3.5" />
                <rect x="80" y="54" width="20" height="82" fill="#FFC83D" />
                <rect x="26" y="34" width="128" height="26" rx="10" fill="#E62E3D" stroke="#FFC83D" stroke-width="3" />
                <rect x="80" y="34" width="20" height="26" fill="#FFC83D" />
                <circle cx="76" cy="24" r="12" fill="none" stroke="#FFC83D" stroke-width="6" />
                <circle cx="104" cy="24" r="12" fill="none" stroke="#FFC83D" stroke-width="6" />
                <circle cx="32" cy="24" r="4" fill="#2EF2C9" />
                <circle cx="148" cy="20" r="5" fill="#FF5D9E" />
              </svg>
            </div>

            <div class="gift-tag-bar">
              TO: {{ (childName || 'LEO').toUpperCase() }} · FROM: {{ (senderName || 'AUNT SARAH').toUpperCase() }}
            </div>
          </div>

          <div class="ticket-card">
            <div class="ticket-top">
              <strong>READY-TO-SHARE DELIVERY TICKET</strong>
              <span>🎟️</span>
            </div>

            <div class="code-row">
              <div>
                <small>Gift Code</small>
                <strong>{{ createdCode }}</strong>
              </div>
              <button type="button" class="mini-btn mini-btn--gold" @click="copyCode">
                <Check v-if="copiedCode" :size="14" />
                <Copy v-else :size="14" />
                <span>{{ copiedCode ? 'COPIED' : 'COPY CODE' }}</span>
              </button>
            </div>

            <div class="link-row">
              <small>Dedicated Kid Gift Link</small>
              <input :value="displayUrl" readonly class="url-box" aria-label="Dedicated gift link" />
              <div class="share-actions">
                <button type="button" class="btn-3d btn-3d--mint action-wide" @click="copyGiftLink">
                  <Check v-if="copiedLink" :size="15" />
                  <Copy v-else :size="15" />
                  <span>{{ copiedLink ? 'LINK COPIED!' : 'COPY GIFT LINK' }}</span>
                </button>
                <button type="button" class="mini-btn" @click="nativeShare">
                  <Share2 :size="15" />
                </button>
              </div>
            </div>

            <button type="button" class="btn-3d btn-3d--gold open-room-btn" @click="openGiftRoomNow">
              <span>OPEN KID'S GIFT ROOM NOW</span>
              <ArrowRight :size="16" />
            </button>

            <button type="button" class="ticket-dl-btn" @click="downloadTicketPng">
              <Download :size="15" />
              <span>DOWNLOAD GOLDEN GIFT TICKET PNG</span>
            </button>
          </div>
        </aside>
      </div>
    </div>
  </div>
</template>

<style scoped>
.create-page {
  padding-top: 6.2rem;
  padding-bottom: 3rem;
}

.create-page--embedded {
  padding-top: 2.5rem;
}

.page-head {
  text-align: center;
  max-width: 700px;
  margin-inline: auto;
  margin-bottom: 2rem;
}

.builder-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
  align-items: start;
}

@media (min-width: 960px) {
  .builder-grid {
    grid-template-columns: 1.28fr 0.9fr;
  }
}

.builder-card {
  padding: 1.5rem;
  border-radius: 28px;
  background: var(--card-cream);
  color: var(--ink-dark);
  border: 4px solid var(--accent-gold);
  box-shadow: 0 22px 48px rgba(0, 0, 0, 0.4);
  display: flex;
  flex-direction: column;
  gap: 1.4rem;
}

.step-block {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.step-heading-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.step-heading {
  margin: 0;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-display);
  font-size: 1.2rem;
}

.num-dot {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: #e62e3d;
  color: #fff6e5;
  display: inline-grid;
  place-items: center;
  font-size: 0.9rem;
}

.free-chip {
  padding: 0.22rem 0.65rem;
  border-radius: 999px;
  background: #d8f3dc;
  color: #0d7a64;
  font-size: 0.76rem;
  font-weight: 800;
}

.two-inputs {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.75rem;
}

@media (min-width: 560px) {
  .two-inputs {
    grid-template-columns: 1fr 1fr;
  }
}

.field-col {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  font-size: 0.82rem;
  font-weight: 800;
  color: #5a4c78;
}

.text-input {
  padding: 0.65rem 0.85rem;
  border-radius: 12px;
  border: 2px solid #e7d7c1;
  background: #ffffff;
  color: var(--ink-dark);
  font-size: 0.95rem;
  font-weight: 600;
}

.theme-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.wrap-pill {
  padding: 0.45rem 0.85rem;
  border-radius: 999px;
  border: 2px solid #e7d7c1;
  background: #ffffff;
  color: var(--ink-dark);
  font-size: 0.8rem;
  font-weight: 700;
  cursor: pointer;
}

.wrap-pill--active {
  border-color: #0d7a64;
  background: #d8f3dc;
}

.toys-select-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.65rem;
}

@media (min-width: 580px) {
  .toys-select-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

.toy-option {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.45rem;
  padding: 0.85rem;
  border-radius: 18px;
  border: 2px solid #e7d7c1;
  background: #ffffff;
  color: var(--ink-dark);
  text-align: left;
  cursor: pointer;
  transition: transform 0.14s ease, border-color 0.14s ease;
}

.toy-option:hover {
  transform: translateY(-2px);
}

.toy-option--packed {
  border-color: #ffc83d;
  background: #fff9e6;
  box-shadow: 0 0 0 2px rgba(255, 200, 61, 0.25);
}

.toy-emoji {
  font-size: 1.65rem;
}

.toy-copy strong {
  display: block;
  font-size: 0.92rem;
  margin-bottom: 0.15rem;
}

.toy-copy small {
  display: block;
  font-size: 0.78rem;
  line-height: 1.4;
  color: #5a4c78;
}

.pack-badge {
  align-self: flex-end;
  padding: 0.22rem 0.65rem;
  border-radius: 999px;
  background: #f1e6d2;
  color: #5c2e1f;
  font-size: 0.72rem;
  font-weight: 800;
}

.toy-option--packed .pack-badge {
  background: #2ef2c9;
  color: #09122c;
}

.sticker-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.sticker-btn {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 2px solid #e7d7c1;
  background: #ffffff;
  font-size: 1.1rem;
  cursor: pointer;
}

.sticker-btn--active {
  border-color: #e62e3d;
  background: #ffe5ec;
}

.prompt-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
}

.prompt-btn {
  padding: 0.26rem 0.6rem;
  border-radius: 999px;
  border: 1px solid #dfd0ba;
  background: #ffe9c7;
  color: #5c2e1f;
  font-size: 0.74rem;
  font-weight: 700;
  cursor: pointer;
}

.postcard-area {
  width: 100%;
  padding: 0.75rem;
  border-radius: 14px;
  border: 2px solid #e7d7c1;
  background: #ffffff;
  color: var(--ink-dark);
  font-size: 0.92rem;
  line-height: 1.5;
  resize: vertical;
}

.cal-toggle {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.65rem 0.85rem;
  border-radius: 14px;
  background: #ffffff;
  border: 1.5px solid #e7d7c1;
  font-size: 0.86rem;
  font-weight: 700;
  cursor: pointer;
}

.wrap-submit {
  width: 100%;
}

/* Right Preview Column */
.preview-col {
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
}

@media (min-width: 960px) {
  .preview-col {
    position: sticky;
    top: 5.5rem;
  }
}

.live-box-card,
.ticket-card {
  padding: 1.25rem;
  border-radius: 26px;
  background: rgba(9, 18, 44, 0.88);
  border: 2.5px solid rgba(255, 200, 61, 0.55);
  box-shadow: 0 20px 44px rgba(0, 0, 0, 0.42);
}

.live-box-card {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.85rem;
}

.edition-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.3rem 0.8rem;
  border-radius: 999px;
  background: rgba(255, 200, 61, 0.16);
  color: var(--accent-gold);
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.08em;
}

.packed-chips {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.4rem;
}

.packed-chip {
  padding: 0.25rem 0.65rem;
  border-radius: 999px;
  background: rgba(46, 242, 201, 0.16);
  border: 1px solid rgba(46, 242, 201, 0.45);
  color: #2ef2c9;
  font-size: 0.76rem;
  font-weight: 700;
}

.box-illustration {
  animation: float-bob 3.2s ease-in-out infinite;
}

.gift-tag-bar {
  width: 100%;
  padding: 0.55rem 0.75rem;
  border-radius: 12px;
  background: #fff6e5;
  color: #1f1638;
  font-family: var(--font-display);
  font-size: 0.8rem;
  font-weight: 800;
  letter-spacing: 0.04em;
}

.ticket-card {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.ticket-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.76rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  color: var(--aurora-1);
}

.code-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.65rem 0.85rem;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.08);
}

.code-row small {
  display: block;
  font-size: 0.72rem;
  color: rgba(255, 246, 229, 0.7);
}

.code-row strong {
  font-family: var(--font-display);
  font-size: 1.25rem;
  color: var(--accent-gold);
}

.mini-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.45rem 0.85rem;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.25);
  background: rgba(255, 255, 255, 0.14);
  color: #fff6e5;
  font-size: 0.76rem;
  font-weight: 800;
  cursor: pointer;
}

.mini-btn--gold {
  background: var(--accent-gold);
  border-color: var(--accent-gold);
  color: #1f1638;
}

.link-row {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.link-row small {
  font-size: 0.72rem;
  color: rgba(255, 246, 229, 0.7);
}

.url-box {
  padding: 0.48rem 0.65rem;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  background: rgba(0, 0, 0, 0.35);
  color: #fff6e5;
  font-family: monospace;
  font-size: 0.78rem;
}

.share-actions {
  display: flex;
  gap: 0.45rem;
}

.action-wide {
  flex: 1;
  padding: 0.62rem 1rem;
  font-size: 0.82rem;
}

.open-room-btn {
  width: 100%;
}

.ticket-dl-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  padding: 0.62rem;
  border-radius: 14px;
  border: 1.5px solid rgba(255, 200, 61, 0.45);
  background: transparent;
  color: var(--accent-gold);
  font-size: 0.76rem;
  font-weight: 800;
  cursor: pointer;
}
</style>
