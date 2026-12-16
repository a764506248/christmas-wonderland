<script setup lang="ts">
import { Gift, ShoppingBag } from 'lucide-vue-next';
import AdventCalendar from '../components/AdventCalendar.vue';
import AdBanner from '../components/AdBanner.vue';
import AdNetworkBanner from '../components/AdNetworkBanner.vue';
import type { CalendarDoor } from '../data/calendarDoors';
import { useCelebration } from '../composables/useCelebration';

defineProps<{
  openedIds: number[];
}>();

const emit = defineEmits<{
  openDoor: [door: CalendarDoor];
  openGiftBag: [];
}>();

const { caughtGifts } = useCelebration();
const bottomAdSlot =
  (import.meta.env.VITE_ADSENSE_SLOT_BOTTOM as string | undefined) || '3524709702';
</script>

<template>
  <div class="calendar-page">
    <div class="container">
      <h1 class="cal-h1 text-3d-extrude">24-Day Virtual Advent Calendar for Kids</h1>
    </div>
    <div class="container bag-bar">
      <button type="button" class="btn-3d btn-3d--gold" @click="emit('openGiftBag')">
        <ShoppingBag :size="17" />
        <span>MY SLEIGH GIFT BAG ({{ caughtGifts.length }})</span>
      </button>
      <RouterLink to="/create" class="btn-3d btn-3d--primary">
        <Gift :size="17" />
        <span>SEND A GIFT BOX TO A KID</span>
      </RouterLink>
    </div>

    <AdventCalendar :opened-ids="openedIds" @open-door="(d) => emit('openDoor', d)" />

    <AdBanner slot-id="bottom-banner" :ad-slot="bottomAdSlot" />

    <AdNetworkBanner />
  </div>
</template>

<style scoped>
.calendar-page {
  padding-top: 5.5rem;
}

.cal-h1 {
  margin: 0.25rem 0 0.75rem;
  text-align: center;
  font-size: clamp(1.65rem, 3.8vw, 2.55rem);
}

.bag-bar {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem;
  padding-top: 0.75rem;
}
</style>
