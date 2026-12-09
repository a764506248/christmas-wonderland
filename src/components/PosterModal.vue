<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { Check, Copy, Download, Link2, Search, Share2, Sparkles, X } from 'lucide-vue-next';
import { THEME_OPTIONS } from '../data/brandData';
import { useCelebration, type ThemeId } from '../composables/useCelebration';
import { attachClosedByFallback, closeTopLayer } from '../utils/dialogHelper';
import { renderPosterToDataUrl } from '../utils/posterGenerator';
import { encodeShareUrl } from '../utils/shareLink';
import { createSharedCalendarApi } from '../utils/api';

const props = defineProps<{
  open: boolean;
  openedIds: number[];
  latestWish?: string;
}>();

const emit = defineEmits<{
  close: [];
  openCode: [code: string];
}>();

const { theme, caughtGifts, showToast, fireBurst } = useCelebration();

const dialogRef = ref<HTMLDialogElement | null>(null);
const ownerName = ref('Snow Explorer');
const posterTheme = ref<ThemeId>(theme.value);
const calendarCode = ref('JOLLY-2026X');
const savedShareUrl = ref('');
const savingLink = ref(false);
const friendCodeInput = ref('');
const posterUrl = ref('');
const copiedCode = ref(false);
const copiedLink = ref(false);
let cleanupFallback: (() => void) | null = null;

const activeShareUrl = computed(
  () =>
    savedShareUrl.value ||
    encodeShareUrl({
      name: ownerName.value,
      theme: posterTheme.value,
      openedCount: props.openedIds.length,
      wish: props.latestWish,
      giftsCount: caughtGifts.value.length,
    })
);

function regeneratePoster() {
  posterUrl.value = renderPosterToDataUrl({
    ownerName: ownerName.value,
    openedCount: props.openedIds.length,
    calendarCode: calendarCode.value,
    theme: posterTheme.value,
    wishText: props.latestWish,
  });
}

async function requestClose() {
  await closeTopLayer(dialogRef.value);
  emit('close');
}

function handleCancel(e: Event) {
  e.preventDefault();
  requestClose();
}

async function ensureBackendShareLink(): Promise<string> {
  if (savedShareUrl.value) return savedShareUrl.value;
  savingLink.value = true;
  const created = await createSharedCalendarApi({
    ownerName: ownerName.value,
    theme: posterTheme.value,
    openedIds: props.openedIds,
    wish: props.latestWish || '',
    giftsCount: caughtGifts.value.length,
  });
  savingLink.value = false;

  if (created) {
    calendarCode.value = created.code;
    savedShareUrl.value = created.shareUrl;
    regeneratePoster();
    return created.shareUrl;
  }
  return activeShareUrl.value;
}

async function copyShareLink(e: MouseEvent) {
  const urlToCopy = await ensureBackendShareLink();
  try {
    await navigator.clipboard.writeText(urlToCopy);
    copiedLink.value = true;
    fireBurst(e.clientX, e.clientY, 'stars');
    showToast(`Share link copied! Code: ${calendarCode.value} 🎄`);
    window.setTimeout(() => {
      copiedLink.value = false;
    }, 2200);
  } catch {
    showToast(`Copy link: ${urlToCopy}`);
  }
}

async function nativeShare(e: MouseEvent) {
  const urlToShare = await ensureBackendShareLink();
  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({
        title: `${ownerName.value}'s JOLLYCO Holiday Wonderland`,
        text: `Unwrap ${props.openedIds.length}/24 North Pole surprises with me! Code: ${calendarCode.value}`,
        url: urlToShare,
      });
      return;
    } catch {
      // fall back to copy
    }
  }
  await copyShareLink(e);
}

async function copyCode(e: MouseEvent) {
  await ensureBackendShareLink();
  try {
    await navigator.clipboard.writeText(calendarCode.value);
    copiedCode.value = true;
    fireBurst(e.clientX, e.clientY, 'stars');
    showToast(`Short code ${calendarCode.value} copied!`);
    window.setTimeout(() => {
      copiedCode.value = false;
    }, 2000);
  } catch {
    showToast(`Copy code: ${calendarCode.value}`);
  }
}

function submitFriendCode() {
  const trimmed = friendCodeInput.value.trim().toUpperCase();
  if (!trimmed) return;
  emit('openCode', trimmed);
  friendCodeInput.value = '';
  requestClose();
}

function downloadPoster() {
  if (!posterUrl.value) regeneratePoster();
  const a = document.createElement('a');
  a.href = posterUrl.value;
  a.download = `jollyco-holiday-poster-${Date.now()}.png`;
  a.click();
  showToast('Story Poster downloaded! Share it on Instagram or TikTok 📸');
}

watch(
  () => props.open,
  (isOpen) => {
    const dlg = dialogRef.value;
    if (!dlg) return;
    if (isOpen) {
      posterTheme.value = theme.value;
      savedShareUrl.value = '';
      regeneratePoster();
      if (!dlg.open) dlg.showModal();
    } else if (dlg.open) {
      closeTopLayer(dlg);
    }
  }
);

watch([ownerName, posterTheme, () => props.openedIds.length], () => {
  savedShareUrl.value = '';
  if (props.open) regeneratePoster();
});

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
    aria-labelledby="poster-modal-title"
    @cancel="handleCancel"
  >
    <div class="poster-modal">
      <button type="button" class="close-btn" aria-label="Close share modal" @click="requestClose">
        <X :size="20" />
      </button>

      <h2 id="poster-modal-title" class="poster-heading">
        <Sparkles :size="20" />
        <span>SHARE &amp; STORY POSTER</span>
      </h2>

      <div class="poster-grid">
        <div class="poster-preview">
          <img v-if="posterUrl" :src="posterUrl" alt="JollyCo Holiday Story Poster Preview" />
        </div>

        <div class="poster-controls">
          <label class="ctrl-label">
            <span>YOUR NAME (ON LINK &amp; POSTER)</span>
            <input v-model="ownerName" type="text" maxlength="16" class="ctrl-input" />
          </label>

          <div class="ctrl-label">
            <span>POSTER THEME</span>
            <div class="theme-mini-grid">
              <button
                v-for="t in THEME_OPTIONS"
                :key="t.id"
                type="button"
                class="theme-mini-btn"
                :class="{ 'theme-mini-btn--active': posterTheme === t.id }"
                @click="posterTheme = t.id"
              >
                {{ t.emoji }} {{ t.label }}
              </button>
            </div>
          </div>

          <div class="share-link-box">
            <div class="share-link-top">
              <small><Link2 :size="12" /> CLOUDFLARE SHORT SHARE LINK (NO LOGIN)</small>
            </div>
            <input
              :value="activeShareUrl"
              readonly
              aria-label="Personalized share link"
              class="share-url-input"
              @focus="($event.target as HTMLInputElement).select()"
            />
            <div class="share-btn-row">
              <button type="button" class="copy-btn copy-btn--wide" :disabled="savingLink" @click="copyShareLink">
                <Check v-if="copiedLink" :size="14" />
                <Copy v-else :size="14" />
                <span>{{ savingLink ? 'CREATING...' : copiedLink ? 'LINK COPIED!' : 'CREATE & COPY LINK' }}</span>
              </button>
              <button type="button" class="copy-btn copy-btn--crimson" :disabled="savingLink" @click="nativeShare">
                <Share2 :size="14" />
                <span>SHARE</span>
              </button>
            </div>
          </div>

          <div class="code-box">
            <div>
              <small>SHORT CALENDAR CODE</small>
              <strong>{{ calendarCode }}</strong>
            </div>
            <button type="button" class="copy-btn" @click="copyCode">
              <Check v-if="copiedCode" :size="14" />
              <Copy v-else :size="14" />
              <span>{{ copiedCode ? 'COPIED' : 'COPY' }}</span>
            </button>
          </div>

          <form class="lookup-row" @submit.prevent="submitFriendCode">
            <input
              v-model="friendCodeInput"
              type="text"
              placeholder="Enter friend's code (e.g. JOLLY-...)"
              aria-label="Enter friend calendar code"
              class="lookup-input"
            />
            <button type="submit" class="copy-btn">
              <Search :size="13" />
              <span>OPEN</span>
            </button>
          </form>

          <button type="button" class="btn-3d btn-3d--primary dl-btn" @click="downloadPoster">
            <Download :size="18" />
            <span>DOWNLOAD STORY PNG</span>
          </button>
        </div>
      </div>
    </div>
  </dialog>
</template>

<style scoped>
.poster-modal {
  position: relative;
  width: min(94vw, 590px);
  max-height: 88dvh;
  overflow-y: auto;
  padding: 1.4rem;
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

.poster-heading {
  margin: 0 0 1rem;
  display: flex;
  align-items: center;
  gap: 0.45rem;
  font-family: var(--font-display);
  font-size: 1.25rem;
}

.poster-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.15rem;
  align-items: start;
}

@media (min-width: 560px) {
  .poster-grid {
    grid-template-columns: 195px 1fr;
  }
}

.poster-preview {
  width: 185px;
  margin-inline: auto;
  border-radius: 18px;
  overflow: hidden;
  border: 3px solid #e7d7c1;
  box-shadow: 0 12px 26px rgba(0, 0, 0, 0.22);
}

.poster-preview img {
  width: 100%;
  height: auto;
}

.poster-controls {
  display: flex;
  flex-direction: column;
  gap: 0.72rem;
}

.ctrl-label {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.06em;
  color: #5a4c78;
}

.ctrl-input {
  padding: 0.52rem 0.8rem;
  border-radius: 12px;
  border: 2px solid #e7d7c1;
  background: #ffffff;
  color: var(--ink-dark);
  font-size: 0.92rem;
}

.theme-mini-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.38rem;
}

.theme-mini-btn {
  padding: 0.4rem 0.5rem;
  border-radius: 10px;
  border: 2px solid #e7d7c1;
  background: #ffffff;
  color: var(--ink-dark);
  font-size: 0.76rem;
  font-weight: 700;
  cursor: pointer;
}

.theme-mini-btn--active {
  border-color: #e62e3d;
  background: #ffe5ec;
}

.share-link-box {
  padding: 0.6rem 0.75rem;
  border-radius: 14px;
  background: #ffffff;
  border: 2px solid #2ef2c9;
  display: flex;
  flex-direction: column;
  gap: 0.42rem;
}

.share-link-top small {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  font-size: 0.65rem;
  font-weight: 800;
  color: #0d7a64;
}

.share-url-input {
  width: 100%;
  padding: 0.35rem 0.55rem;
  border-radius: 8px;
  border: 1px solid #e7d7c1;
  background: #fff6e5;
  color: #1f1638;
  font-size: 0.75rem;
  font-family: monospace;
}

.share-btn-row {
  display: flex;
  gap: 0.4rem;
}

.code-box {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding: 0.55rem 0.75rem;
  border-radius: 14px;
  background: #ffe9c7;
  border: 1.5px dashed #c89f72;
}

.code-box small {
  display: block;
  font-size: 0.65rem;
  font-weight: 800;
  color: #7c4d2b;
}

.code-box strong {
  font-family: var(--font-display);
  color: #e62e3d;
  font-size: 0.96rem;
}

.lookup-row {
  display: flex;
  gap: 0.4rem;
}

.lookup-input {
  flex: 1;
  min-width: 0;
  padding: 0.45rem 0.65rem;
  border-radius: 10px;
  border: 1.5px solid #e7d7c1;
  background: #ffffff;
  color: var(--ink-dark);
  font-size: 0.8rem;
}

.copy-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.3rem;
  padding: 0.42rem 0.72rem;
  border-radius: 999px;
  border: none;
  background: #1f1638;
  color: #ffffff;
  font-size: 0.72rem;
  font-weight: 800;
  cursor: pointer;
}

.copy-btn:disabled {
  opacity: 0.65;
  cursor: wait;
}

.copy-btn--wide {
  flex: 1;
}

.copy-btn--crimson {
  background: #e62e3d;
}

.dl-btn {
  width: 100%;
}
</style>
