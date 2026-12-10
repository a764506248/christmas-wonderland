<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { ArrowRight, Gift, Search, Sparkles } from 'lucide-vue-next';
import HeroStage from '../components/HeroStage.vue';
import AdventCalendar from '../components/AdventCalendar.vue';
import CreateGiftPage from './CreateGiftPage.vue';
import AdBanner from '../components/AdBanner.vue';
import FaqSection from '../components/FaqSection.vue';
import type { CalendarDoor } from '../data/calendarDoors';

defineProps<{
  openedIds?: number[];
}>();

const emit = defineEmits<{
  openGiftBag: [];
  openDoor: [door: CalendarDoor];
}>();

const router = useRouter();
const codeInput = ref('');
const topAdSlot = (import.meta.env.VITE_ADSENSE_SLOT_TOP as string | undefined) || '';

function openGiftCode() {
  const code = codeInput.value.trim().toUpperCase();
  if (!code) return;
  router.push(`/gift/${encodeURIComponent(code)}`);
}
</script>

<template>
  <div>
    <!-- First Screen: 24-Day Advent Chalet -->
    <div class="home-chalet-top">
      <AdventCalendar
        compact
        :opened-ids="openedIds ?? [1, 2, 3, 4]"
        @open-door="(d) => emit('openDoor', d)"
      />
    </div>

    <HeroStage @open-gift-bag="emit('openGiftBag')" />

    <!-- Direct Gift Builder right on Home Page -->
    <CreateGiftPage embedded />

    <!-- Quick Open Existing Gift Code -->
    <section class="section-block scroll-reveal">
      <div class="container">
        <div class="section-header">
          <span class="section-pill">
            <Sparkles :size="15" />
            <span>HOW JOLLYCO WORKS</span>
          </span>
          <h2 class="section-title">SEND AN ONLINE GIFT IN 30 SECONDS</h2>
          <p class="section-desc">
            No sign-up, no shipping wait, and 100% free—pack interactive North Pole toys for your favorite kid!
          </p>
        </div>

        <div class="steps-grid">
          <article class="step-card">
            <span class="step-num">1</span>
            <h3>Pack Free Digital Toys</h3>
            <p>Choose up to 3 playable toys—Crystal Snowglobe, Music Box, Fireworks Cannon &amp; Talking Bear.</p>
          </article>
          <article class="step-card">
            <span class="step-num">2</span>
            <h3>Send Kid’s Private Link</h3>
            <p>Get a dedicated gift room link &amp; code (<code>JOLLY-XXXXX</code>) or download a Golden Gift Ticket.</p>
          </article>
          <article class="step-card">
            <span class="step-num">3</span>
            <h3>Unwrap &amp; Play Together</h3>
            <p>Kids open their custom page, play with every toy, read family cheer, and open the 24-Day Chalet.</p>
          </article>
        </div>

        <div class="home-cta-box">
          <RouterLink to="/create" class="btn-3d btn-3d--primary">
            <Gift :size="18" />
            <span>PACK A FREE GIFT NOW</span>
            <ArrowRight :size="18" />
          </RouterLink>

          <RouterLink to="/gift/JOLLY-8K3P9" class="btn-3d btn-3d--gold">
            <Sparkles :size="18" />
            <span>TRY DEMO GIFT ROOM (LEO)</span>
          </RouterLink>

          <form class="code-lookup" @submit.prevent="openGiftCode">
            <input
              v-model="codeInput"
              type="text"
              placeholder="Have a gift code? e.g. JOLLY-8K3P9"
              aria-label="Enter gift code"
              class="code-input"
            />
            <button type="submit" class="btn-3d btn-3d--mint code-go-btn">
              <Search :size="16" />
              <span>OPEN</span>
            </button>
          </form>
        </div>
      </div>
    </section>

    <AdBanner slot-id="top-banner" :ad-slot="topAdSlot" />

    <FaqSection />
  </div>
</template>

<style scoped>
.steps-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.15rem;
  margin-bottom: 1.75rem;
}

@media (min-width: 780px) {
  .steps-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.step-card {
  padding: 1.35rem;
  border-radius: 24px;
  background: var(--card-cream);
  color: var(--ink-dark);
  border: 3px solid rgba(255, 200, 61, 0.6);
  box-shadow: 0 14px 32px rgba(0, 0, 0, 0.28);
}

.step-num {
  display: inline-grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: #e62e3d;
  color: #fff6e5;
  font-family: var(--font-display);
  font-weight: 800;
  margin-bottom: 0.65rem;
}

.step-card h3 {
  margin: 0 0 0.45rem;
  font-family: var(--font-display);
  font-size: 1.16rem;
}

.step-card p {
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.55;
  color: #4a406e;
}

.step-card code {
  background: #ffe9c7;
  padding: 0.1rem 0.35rem;
  border-radius: 6px;
  color: #c1121f;
  font-weight: 800;
}

.home-cta-box {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.85rem;
  padding: 1.25rem;
  border-radius: 24px;
  background: rgba(20, 58, 82, 0.55);
  border: 2px solid rgba(46, 242, 201, 0.35);
}

.code-lookup {
  display: flex;
  gap: 0.45rem;
  flex: 1 1 280px;
  max-width: 380px;
}

.code-input {
  flex: 1;
  min-width: 0;
  padding: 0.68rem 1rem;
  border-radius: 999px;
  border: 2px solid rgba(255, 200, 61, 0.5);
  background: #fff6e5;
  color: var(--ink-dark);
  font-size: 0.86rem;
  font-weight: 700;
}

.code-go-btn {
  padding: 0.68rem 1.15rem;
}

.home-chalet-top {
  padding-top: 5.5rem;
}
</style>
