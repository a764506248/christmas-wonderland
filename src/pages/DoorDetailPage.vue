<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { ArrowLeft, ArrowRight, Calendar, Gift, Sparkles } from 'lucide-vue-next';
import { CALENDAR_DOORS } from '../data/calendarDoors';
import { getDoorActivity, getDoorEnrichment, getRelatedDoors } from '../data/doorDetails';
import { useCelebration } from '../composables/useCelebration';
import { playDoorOpenChime } from '../utils/sound';

const route = useRoute();
const { fireBurst, fireGrandFireworks, triggerBlizzard, triggerAuroraBoost, showToast } = useCelebration();

const dayNum = computed(() => {
  const n = Number(route.params.day);
  if (!Number.isFinite(n) || n < 1 || n > 24) return 1;
  return Math.floor(n);
});

const door = computed(() => CALENDAR_DOORS.find((d) => d.id === dayNum.value) ?? CALENDAR_DOORS[0]);
const enrichment = computed(() => getDoorEnrichment(door.value.id));
const activity = computed(() => getDoorActivity(door.value.id));
const relatedDoors = computed(() => getRelatedDoors(door.value));
const prevDay = computed(() => (dayNum.value > 1 ? dayNum.value - 1 : 24));
const nextDay = computed(() => (dayNum.value < 24 ? dayNum.value + 1 : 1));

function celebrateDoor(e: MouseEvent) {
  playDoorOpenChime();
  fireBurst(e.clientX, e.clientY - 20, 'confetti');
  if (door.value.effectAction === 'blizzard') triggerBlizzard(true);
  else if (door.value.effectAction === 'aurora') triggerAuroraBoost(true);
  else if (door.value.effectAction === 'fireworks') fireGrandFireworks();
  showToast(`Opened Day ${door.value.id}: ${door.value.title}! ${door.value.sticker}`);
}
</script>

<template>
  <div class="door-page">
    <div class="container">
      <div class="door-card">
        <span class="section-pill">
          <Sparkles :size="15" />
          <span>{{ door.subtitle }}</span>
        </span>

        <div class="door-emoji" aria-hidden="true">{{ door.sticker }}</div>
        <h1 class="door-h1">Day {{ door.id }} Christmas Surprise: {{ door.title }}</h1>
        <p class="door-msg">{{ door.message }}</p>

        <div class="door-details-grid">
          <section class="door-detail-box">
            <h2>How to Play Day {{ door.id }}</h2>
            <p>{{ enrichment.howToPlay }}</p>
          </section>
          <section class="door-detail-box">
            <h2>North Pole Story</h2>
            <p>{{ enrichment.storyExtra }}</p>
          </section>
          <section class="door-detail-box">
            <h2>Parent Tip</h2>
            <p>{{ enrichment.parentNote }}</p>
          </section>
        </div>

        <section v-if="relatedDoors.length" class="related-doors">
          <h2>More {{ door.type }} Doors in This Series</h2>
          <div class="related-grid">
            <RouterLink
              v-for="rd in relatedDoors"
              :key="rd.id"
              :to="`/door/${rd.id}`"
              class="related-chip"
            >
              <span>{{ rd.sticker }}</span>
              <span>Day {{ rd.id }}: {{ rd.title }}</span>
            </RouterLink>
          </div>
        </section>

        <div class="door-actions">
          <button type="button" class="btn-3d btn-3d--primary" @click="celebrateDoor">
            <Sparkles :size="17" />
            <span>UNWRAP DAY {{ door.id }} MAGIC</span>
          </button>
          <RouterLink to="/calendar" class="btn-3d btn-3d--gold">
            <Calendar :size="17" />
            <span>ALL 24 ADVENT DOORS</span>
          </RouterLink>
          <RouterLink to="/create" class="btn-3d btn-3d--mint">
            <Gift :size="17" />
            <span>SEND A FREE GIFT BOX</span>
          </RouterLink>
        </div>

        <nav class="door-pager" aria-label="Adjacent Advent days">
          <RouterLink :to="`/door/${prevDay}`" class="pager-link">
            <ArrowLeft :size="15" />
            <span>Day {{ prevDay }}</span>
          </RouterLink>
          <RouterLink to="/christmas-countdown" class="pager-link">
            <span>Christmas Countdown</span>
          </RouterLink>
          <RouterLink :to="`/door/${nextDay}`" class="pager-link">
            <span>Day {{ nextDay }}</span>
            <ArrowRight :size="15" />
          </RouterLink>
        </nav>

        <section class="door-extra">
          <h2>A Five-Minute Family Activity for Day {{ door.id }}</h2>
          <p>{{ activity.familyActivity }}</p>
        </section>
        <section class="door-extra">
          <h2>Countdown Tip for Day {{ door.id }}</h2>
          <p>{{ activity.countdownTip }}</p>
        </section>
      </div>
    </div>
  </div>
</template>

<style scoped>
.door-extra {
  margin-top: 1.25rem;
  padding: 1.1rem 1.25rem;
  border: 1px solid rgba(255, 246, 229, 0.22);
  border-radius: 16px;
  background: rgba(11, 20, 48, 0.55);
}

.door-extra h2 {
  margin: 0 0 0.5rem;
  font-family: var(--font-display);
  font-size: 1.15rem;
  color: #ffc83d;
}

.door-extra p {
  margin: 0;
  line-height: 1.65;
  color: #fff6e5;
}

.door-page {
  padding-top: 6rem;
  padding-bottom: 3rem;
}

.door-card {
  max-width: 760px;
  margin-inline: auto;
  padding: 2rem 1.5rem;
  border-radius: 26px;
  background: var(--card-cream);
  color: var(--ink-dark);
  border: 3px solid var(--accent-gold);
  box-shadow: 0 22px 48px rgba(4, 10, 28, 0.45);
  text-align: center;
}

.door-emoji {
  font-size: 3.4rem;
  margin: 0.9rem 0 0.4rem;
}

.door-h1 {
  margin: 0 0 0.75rem;
  font-family: var(--font-display);
  font-size: clamp(1.55rem, 3.6vw, 2.2rem);
  line-height: 1.15;
}

.door-msg {
  max-width: 580px;
  margin: 0 auto 1.4rem;
  font-size: 1rem;
  line-height: 1.6;
  color: #4b3526;
}

.door-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
}

.door-pager {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.75rem;
  padding-top: 1rem;
  border-top: 1px solid rgba(92, 46, 31, 0.16);
}

.pager-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  color: var(--accent-red);
  font-weight: 800;
  font-size: 0.88rem;
  text-decoration: none;
}

.pager-link:hover {
  text-decoration: underline;
}

.door-details-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.85rem;
  text-align: left;
  margin-bottom: 1.4rem;
}

@media (min-width: 720px) {
  .door-details-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.door-detail-box {
  padding: 0.95rem 1rem;
  border-radius: 14px;
  background: #ffffff;
  border: 1.5px solid rgba(92, 46, 31, 0.16);
}

.door-detail-box h2 {
  margin: 0 0 0.35rem;
  font-family: var(--font-display);
  font-size: 0.96rem;
  color: var(--ink-dark);
}

.door-detail-box p {
  margin: 0;
  font-size: 0.86rem;
  line-height: 1.5;
  color: #4b3526;
}

.related-doors {
  text-align: left;
  margin-bottom: 1.25rem;
}

.related-doors h2 {
  margin: 0 0 0.6rem;
  font-family: var(--font-display);
  font-size: 1rem;
}

.related-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
  gap: 0.5rem;
}

.related-chip {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.55rem 0.75rem;
  border-radius: 10px;
  background: #ffffff;
  border: 1.5px solid rgba(92, 46, 31, 0.18);
  color: var(--ink-dark);
  text-decoration: none;
  font-size: 0.82rem;
  font-weight: 700;
}

.related-chip:hover {
  border-color: var(--accent-red);
}
</style>
