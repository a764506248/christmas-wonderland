<script setup lang="ts">
import { ArrowUp, Rocket } from 'lucide-vue-next';
import { useCelebration } from '../composables/useCelebration';

const { triggerTurboFlyby } = useCelebration();

function replayTurbo() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
  window.setTimeout(() => {
    triggerTurboFlyby();
  }, 420);
}
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
</script>

<template>
  <footer class="site-footer">
    <svg class="footer-snow-hill" viewBox="0 0 1440 70" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 40 Q 360 0 720 38 T 1440 24 L 1440 70 L 0 70 Z" fill="rgba(255,246,229,0.08)" />
    </svg>
    <div class="container footer-inner">
      <div>
        <strong class="footer-brand">HAPPY HOLIDAYS FROM CHRISTMASGIFTBOX</strong>
        <p class="footer-note">2026 North Pole Wonderland · Family-Safe, Free &amp; Built for Kids 🎄✨</p>
        <nav class="footer-links" aria-label="Footer navigation">
          <RouterLink to="/">Home</RouterLink>
          <RouterLink to="/christmas-countdown">Christmas Countdown</RouterLink>
          <RouterLink to="/calendar">24-Day Calendar</RouterLink>
          <RouterLink to="/create">Send a Gift</RouterLink>
          <RouterLink to="/virtual-snowglobe">Virtual Snowglobe</RouterLink>
          <RouterLink to="/christmas-music-box">Christmas Music Box</RouterLink>
          <RouterLink to="/kids-christmas-games">Kids Christmas Games</RouterLink>
          <RouterLink to="/friends-advent-calendar">Friends Advent Calendar</RouterLink>
          <RouterLink to="/blog">Holiday Guides</RouterLink>
          <RouterLink to="/door/1">Day 1</RouterLink>
          <RouterLink to="/door/9">Day 9</RouterLink>
          <RouterLink to="/door/24">Day 24</RouterLink>
          <RouterLink to="/parents">For Parents</RouterLink>
          <RouterLink to="/privacy">Privacy Policy</RouterLink>
        </nav>
      </div>
      <div class="footer-actions">
        <button type="button" class="btn-3d btn-3d--gold" @click="replayTurbo">
          <Rocket :size="16" />
          <span>REPLAY TURBO FLYBY</span>
        </button>
        <button type="button" class="btn-3d btn-3d--ghost" @click="scrollToTop">
          <ArrowUp :size="16" />
          <span>BACK TO TOP</span>
        </button>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  position: relative;
  z-index: 5;
  margin-top: 2rem;
  background: rgba(6, 10, 28, 0.8);
  border-top: 1px solid rgba(255, 255, 255, 0.14);
}

.footer-snow-hill {
  width: 100%;
  height: 44px;
  margin-top: -44px;
  pointer-events: none;
}

.footer-inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1.25rem;
  padding-block: 2rem 2.75rem;
}

.footer-brand {
  font-family: var(--font-display);
  font-size: 1.15rem;
  letter-spacing: 0.04em;
  color: var(--accent-gold);
}

.footer-note {
  margin: 0.35rem 0 0;
  font-size: 0.88rem;
  color: rgba(255, 246, 229, 0.75);
}

.footer-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.footer-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem 1.1rem;
  margin-top: 0.75rem;
}

.footer-links a {
  color: rgba(255, 246, 229, 0.85);
  font-size: 0.82rem;
  font-weight: 700;
  text-decoration: none;
}

.footer-links a:hover {
  color: var(--accent-gold);
  text-decoration: underline;
}
</style>
