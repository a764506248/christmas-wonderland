<script setup lang="ts">
import { ref, watch } from 'vue';
import SnowCanvas from './components/SnowCanvas.vue';
import SleighOverlay from './components/SleighOverlay.vue';
import NavBar from './components/NavBar.vue';
import DoorModal from './components/DoorModal.vue';
import GiftBagModal from './components/GiftBagModal.vue';
import SiteFooter from './components/SiteFooter.vue';
import type { CalendarDoor } from './data/calendarDoors';
import { useCelebration } from './composables/useCelebration';

const OPENED_KEY = 'jollyco_opened_doors_v1';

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

const openedIds = ref<number[]>(loadOpenedDoors());
const activeDoor = ref<CalendarDoor | null>(null);
const giftBagOpen = ref(false);

const { toastMessage } = useCelebration();

function handleOpenDoor(door: CalendarDoor) {
  if (!openedIds.value.includes(door.id)) {
    openedIds.value = [...openedIds.value, door.id];
  }
  activeDoor.value = door;
}

watch(openedIds, (next) => {
  window.localStorage.setItem(OPENED_KEY, JSON.stringify(next));
});
</script>

<template>
  <div class="app-root">
    <SnowCanvas />
    <SleighOverlay />
    <NavBar />

    <main>
      <RouterView
        :opened-ids="openedIds"
        @open-door="handleOpenDoor"
        @open-gift-bag="giftBagOpen = true"
      />
    </main>

    <SiteFooter />

    <DoorModal :door="activeDoor" @close="activeDoor = null" />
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
