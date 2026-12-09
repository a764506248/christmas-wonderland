<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import SnowCanvas from './components/SnowCanvas.vue';
import SleighOverlay from './components/SleighOverlay.vue';
import NavBar from './components/NavBar.vue';
import HeroStage from './components/HeroStage.vue';
import AdventCalendar from './components/AdventCalendar.vue';
import AdBanner from './components/AdBanner.vue';
import DoorModal from './components/DoorModal.vue';
import GiftShowcase from './components/GiftShowcase.vue';
import WishWallSection from './components/WishWallSection.vue';
import PosterModal from './components/PosterModal.vue';
import GiftBagModal from './components/GiftBagModal.vue';
import FaqSection from './components/FaqSection.vue';
import SiteFooter from './components/SiteFooter.vue';
import type { CalendarDoor } from './data/calendarDoors';
import { SEED_WISHES, type WishItem } from './data/brandData';
import { useCelebration } from './composables/useCelebration';
import { decodeShareFromUrl, type SharePayload } from './utils/shareLink';
import {
  fetchSharedCalendarApi,
  fetchWishesFromApi,
  likeWishInApi,
  postWishToApi,
} from './utils/api';

const OPENED_KEY = 'jollyco_opened_doors_v1';
const WISHES_KEY = 'jollyco_wishes_v1';

function loadOpenedDoors(): number[] {
  try {
    const raw = window.localStorage.getItem(OPENED_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    if (Array.isArray(parsed)) return parsed.filter((n) => typeof n === 'number');
  } catch {
    // ignore storage parse failure
  }
  return [1, 2, 3, 4];
}

function loadWishes(): WishItem[] {
  try {
    const raw = window.localStorage.getItem(WISHES_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    if (Array.isArray(parsed) && parsed.length > 0) return parsed;
  } catch {
    // ignore storage parse failure
  }
  return SEED_WISHES;
}

const openedIds = ref<number[]>(loadOpenedDoors());
const wishes = ref<WishItem[]>(loadWishes());
const activeDoor = ref<CalendarDoor | null>(null);
const posterOpen = ref(false);
const giftBagOpen = ref(false);
const sharedInvite = ref<(SharePayload & { code?: string }) | null>(null);

const { toastMessage, setTheme, showToast } = useCelebration();

const latestWishText = computed(() => wishes.value[0]?.text);
const topAdSlot = (import.meta.env.VITE_ADSENSE_SLOT_TOP as string | undefined) || '';
const bottomAdSlot = (import.meta.env.VITE_ADSENSE_SLOT_BOTTOM as string | undefined) || '';

function handleOpenDoor(door: CalendarDoor) {
  if (!openedIds.value.includes(door.id)) {
    openedIds.value = [...openedIds.value, door.id];
  }
  activeDoor.value = door;
}

async function handleAddWish(wish: WishItem) {
  wishes.value = [wish, ...wishes.value];
  const saved = await postWishToApi({
    author: wish.author,
    sticker: wish.sticker,
    text: wish.text,
    wrapStyle: wish.wrapStyle,
    calendarCode: sharedInvite.value?.code,
  });
  if (saved) {
    wishes.value = wishes.value.map((w) =>
      w.id === wish.id ? { ...saved, createdAt: 'Just now', liked: true } : w
    );
  }
}

async function handleToggleLike(id: string) {
  wishes.value = wishes.value.map((w) => {
    if (w.id !== id) return w;
    const liked = !w.liked;
    return {
      ...w,
      liked,
      likes: Math.max(0, w.likes + (liked ? 1 : -1)),
    };
  });
  const serverLikes = await likeWishInApi(id);
  if (typeof serverLikes === 'number') {
    wishes.value = wishes.value.map((w) => (w.id === id ? { ...w, likes: serverLikes } : w));
  }
}

async function loadCalendarByCode(code: string) {
  const res = await fetchSharedCalendarApi(code);
  if (!res) {
    showToast(`Calendar code "${code}" not found!`);
    return;
  }
  sharedInvite.value = {
    code: res.calendar.code,
    name: res.calendar.ownerName,
    theme: res.calendar.theme,
    openedCount: res.calendar.openedIds.length,
    wish: res.calendar.wish,
    giftsCount: res.calendar.giftsCount,
  };
  setTheme(res.calendar.theme);
  showToast(`Loaded ${res.calendar.ownerName}'s Holiday Wonderland! 🎄`);
}

function dismissSharedInvite() {
  sharedInvite.value = null;
  if (typeof window !== 'undefined') {
    const cleanUrl = `${window.location.origin}${window.location.pathname}`;
    window.history.replaceState({}, '', cleanUrl);
    showToast('Started your own Holiday Wonderland! 🎄');
  }
}

onMounted(async () => {
  // 1. Check short code ?c=JOLLY-XXXXX from Cloudflare D1
  const params = new URLSearchParams(window.location.search);
  const codeParam = params.get('c');
  if (codeParam) {
    await loadCalendarByCode(codeParam);
  } else {
    const shared = decodeShareFromUrl();
    if (shared) {
      sharedInvite.value = shared;
      setTheme(shared.theme);
    }
  }

  // 2. Hydrate Wish Wall from Cloudflare D1
  const apiWishes = await fetchWishesFromApi();
  if (apiWishes && apiWishes.length > 0) {
    wishes.value = apiWishes.map((w) => ({
      ...w,
      createdAt: w.createdAt.includes('T')
        ? new Date(w.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
        : w.createdAt,
    }));
  }
});

watch(openedIds, (next) => {
  window.localStorage.setItem(OPENED_KEY, JSON.stringify(next));
});

watch(wishes, (next) => {
  window.localStorage.setItem(WISHES_KEY, JSON.stringify(next));
});
</script>

<template>
  <div class="app-root">
    <SnowCanvas />
    <SleighOverlay />
    <NavBar @open-share="posterOpen = true" />

    <div v-if="sharedInvite" class="shared-banner" role="region" aria-label="Shared holiday invitation">
      <div class="container shared-banner-inner">
        <p class="shared-copy">
          <strong>🎄 {{ sharedInvite.name }}</strong> shared their North Pole Wonderland with you!
          ({{ sharedInvite.openedCount }}/24 unwrapped<template v-if="sharedInvite.giftsCount">, {{ sharedInvite.giftsCount }} sleigh gifts</template>)
          <span v-if="sharedInvite.wish" class="shared-wish"> — “{{ sharedInvite.wish }}”</span>
        </p>
        <button type="button" class="shared-btn" @click="dismissSharedInvite">
          Make My Own
        </button>
      </div>
    </div>

    <main>
      <HeroStage @open-gift-bag="giftBagOpen = true" />
      <AdventCalendar :opened-ids="openedIds" @open-door="handleOpenDoor" />
      <AdBanner slot-id="top-banner" :ad-slot="topAdSlot" />
      <GiftShowcase />
      <WishWallSection
        :wishes="wishes"
        @add-wish="handleAddWish"
        @toggle-like="handleToggleLike"
        @open-poster="posterOpen = true"
      />
      <AdBanner slot-id="bottom-banner" :ad-slot="bottomAdSlot" />
      <FaqSection />
    </main>

    <SiteFooter />

    <DoorModal :door="activeDoor" @close="activeDoor = null" />
    <PosterModal
      :open="posterOpen"
      :opened-ids="openedIds"
      :latest-wish="latestWishText"
      @close="posterOpen = false"
      @open-code="loadCalendarByCode"
    />
    <GiftBagModal :open="giftBagOpen" @close="giftBagOpen = false" />

    <div v-if="toastMessage" class="toast-pill" role="status" aria-live="polite">
      {{ toastMessage }}
    </div>
  </div>
</template>

<style scoped>
.app-root {
  position: relative;
  min-height: 100vh;
}

.shared-banner {
  position: relative;
  z-index: 30;
  padding: 4.8rem 0 0.85rem;
  background: linear-gradient(90deg, rgba(230, 46, 61, 0.88), rgba(20, 58, 82, 0.92));
  border-bottom: 2px solid var(--accent-gold);
}

.shared-banner-inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.shared-copy {
  margin: 0;
  font-size: 0.9rem;
  color: #fff6e5;
}

.shared-wish {
  color: var(--accent-gold);
  font-weight: 700;
}

.shared-btn {
  padding: 0.42rem 0.95rem;
  border-radius: 999px;
  border: none;
  background: var(--accent-gold);
  color: #1f1638;
  font-size: 0.8rem;
  font-weight: 800;
  cursor: pointer;
}

.toast-pill {
  position: fixed;
  left: 50%;
  bottom: 1.5rem;
  transform: translateX(-50%);
  z-index: 60;
  max-width: min(90vw, 440px);
  padding: 0.72rem 1.25rem;
  border-radius: 999px;
  background: var(--card-cream);
  color: var(--ink-dark);
  border: 2.5px solid var(--accent-gold);
  font-size: 0.88rem;
  font-weight: 800;
  text-align: center;
  box-shadow: 0 14px 32px rgba(0, 0, 0, 0.4);
}
</style>
