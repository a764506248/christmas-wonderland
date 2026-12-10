<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import { Calendar, Gift, Sparkles } from 'lucide-vue-next';
import { CALENDAR_DOORS } from '../data/calendarDoors';

interface CountdownState {
  days: string;
  hours: string;
  mins: string;
  secs: string;
}

function computeCountdown(): CountdownState {
  const now = new Date();
  let year = now.getFullYear();
  let target = new Date(year, 11, 25, 0, 0, 0);
  if (now.getTime() > target.getTime()) {
    year += 1;
    target = new Date(year, 11, 25, 0, 0, 0);
  }
  const diff = Math.max(0, target.getTime() - now.getTime());
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  const pad = (n: number) => String(n).padStart(2, '0');
  return { days: String(d), hours: pad(h), mins: pad(m), secs: pad(s) };
}

const countdown = ref<CountdownState>(computeCountdown());
let timer: number | undefined;

onMounted(() => {
  timer = window.setInterval(() => {
    countdown.value = computeCountdown();
  }, 1000);
});

onUnmounted(() => {
  if (timer) window.clearInterval(timer);
});
</script>

<template>
  <div class="subpage-wrap">
    <div class="container">
      <section class="hero-card">
        <span class="section-pill">
          <Sparkles :size="15" />
          <span>LIVE NORTH POLE CLOCK</span>
        </span>
        <h1 class="page-h1 text-3d-extrude">CHRISTMAS COUNTDOWN 2026</h1>
        <p class="page-lead">
          Count down every day, hour, minute, and second until Christmas morning—then open a daily door in our 24-day virtual Advent calendar or send a free online gift box!
        </p>

        <div class="countdown-board" aria-label="Live countdown to December 25">
          <div class="count-card">
            <span class="count-num">{{ countdown.days }}</span>
            <span class="count-unit">DAYS</span>
          </div>
          <span class="count-sep" aria-hidden="true">:</span>
          <div class="count-card">
            <span class="count-num">{{ countdown.hours }}</span>
            <span class="count-unit">HOURS</span>
          </div>
          <span class="count-sep" aria-hidden="true">:</span>
          <div class="count-card">
            <span class="count-num">{{ countdown.mins }}</span>
            <span class="count-unit">MINUTES</span>
          </div>
          <span class="count-sep" aria-hidden="true">:</span>
          <div class="count-card count-card--mint">
            <span class="count-num">{{ countdown.secs }}</span>
            <span class="count-unit">SECONDS</span>
          </div>
        </div>

        <div class="cta-row">
          <RouterLink to="/calendar" class="btn-3d btn-3d--gold">
            <Calendar :size="17" />
            <span>OPEN 24-DAY ADVENT CALENDAR</span>
          </RouterLink>
          <RouterLink to="/create" class="btn-3d btn-3d--primary">
            <Gift :size="17" />
            <span>SEND A FREE CHRISTMAS GIFT</span>
          </RouterLink>
        </div>
      </section>

      <section class="doors-index-card">
        <h2>Explore All 24 Days of Christmas Surprises</h2>
        <p class="doors-sub">Jump directly to any Advent day from December 1 to December 24:</p>
        <div class="doors-links-grid">
          <RouterLink
            v-for="door in CALENDAR_DOORS"
            :key="door.id"
            :to="`/door/${door.id}`"
            class="door-link-chip"
          >
            <span>{{ door.sticker }}</span>
            <span>Day {{ door.id }}: {{ door.title }}</span>
          </RouterLink>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.subpage-wrap {
  padding-top: 6rem;
  padding-bottom: 3rem;
}

.hero-card {
  text-align: center;
  max-width: 820px;
  margin-inline: auto;
  padding: 2rem 1.4rem;
  border-radius: 26px;
  background: rgba(11, 20, 48, 0.72);
  border: 2px solid rgba(255, 200, 61, 0.45);
  box-shadow: 0 22px 48px rgba(4, 10, 28, 0.48);
}

.page-h1 {
  margin: 0.75rem 0 0.6rem;
  font-size: clamp(1.9rem, 4.5vw, 3rem);
  line-height: 1.08;
}

.page-lead {
  max-width: 620px;
  margin: 0 auto 1.4rem;
  color: rgba(255, 246, 229, 0.88);
  font-size: 0.98rem;
  line-height: 1.55;
}

.countdown-board {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  flex-wrap: wrap;
  justify-content: center;
  margin-bottom: 1.5rem;
}

.count-card {
  min-width: 72px;
  padding: 0.75rem 0.9rem;
  border-radius: 16px;
  background: var(--card-cream);
  color: var(--ink-dark);
  border: 2.5px solid var(--accent-gold);
  display: grid;
  gap: 0.15rem;
}

.count-card--mint {
  border-color: var(--accent-mint);
}

.count-num {
  font-family: var(--font-display);
  font-size: 1.75rem;
  font-weight: 800;
  line-height: 1;
}

.count-unit {
  font-size: 0.68rem;
  font-weight: 800;
  letter-spacing: 0.06em;
  opacity: 0.78;
}

.count-sep {
  font-family: var(--font-display);
  font-size: 1.5rem;
  font-weight: 800;
  color: var(--accent-gold);
}

.cta-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem;
}

.doors-index-card {
  margin-top: 2rem;
  padding: 1.5rem;
  border-radius: 24px;
  background: var(--card-cream);
  color: var(--ink-dark);
  border: 2.5px solid var(--accent-gold);
}

.doors-index-card h2 {
  margin: 0 0 0.35rem;
  font-family: var(--font-display);
  font-size: 1.35rem;
}

.doors-sub {
  margin: 0 0 1rem;
  font-size: 0.9rem;
  color: #4b3526;
}

.doors-links-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 0.6rem;
}

.door-link-chip {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.6rem 0.8rem;
  border-radius: 12px;
  background: #ffffff;
  border: 1.5px solid rgba(92, 46, 31, 0.2);
  color: var(--ink-dark);
  text-decoration: none;
  font-size: 0.84rem;
  font-weight: 700;
  transition: transform 0.14s ease, border-color 0.14s ease;
}

.door-link-chip:hover {
  transform: translateY(-1px);
  border-color: var(--accent-red);
}
</style>
