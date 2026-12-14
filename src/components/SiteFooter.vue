<script setup lang="ts">
import { ArrowUp, Rocket } from 'lucide-vue-next';
import { useCelebration } from '../composables/useCelebration';
import { FOOTER_LINK_GROUPS } from '../data/blogArticles';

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
        <nav class="footer-links" aria-label="ChristmasGiftBox guides and site navigation">
          <section v-for="group in FOOTER_LINK_GROUPS" :key="group.heading" class="footer-link-group">
            <h3>{{ group.heading }}</h3>
            <RouterLink v-for="link in group.links" :key="link.to" :to="link.to">
              {{ link.label }}
            </RouterLink>
          </section>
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
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 1.25rem 2rem;
  max-width: 1000px;
  margin-top: 1.1rem;
  text-align: left;
}

.footer-link-group {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.35rem;
}

.footer-link-group h3 {
  margin: 0 0 0.2rem;
  font-family: var(--font-display);
  font-size: 0.86rem;
  letter-spacing: 0.03em;
  color: var(--accent-gold);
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

@media (max-width: 640px) {
  .footer-links {
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
  }
}
</style>
