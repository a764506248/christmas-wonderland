<script setup lang="ts">
import { ShieldCheck } from 'lucide-vue-next';
</script>

<template>
  <div class="info-page">
    <div class="container">
      <article class="info-card">
        <span class="section-pill">
          <ShieldCheck :size="15" />
          <span>FOR PARENTS &amp; FAMILIES</span>
        </span>
        <h1 class="info-h1">Parents Guide &amp; Child Safety — ChristmasGiftBox</h1>
        <p class="info-lead">
          ChristmasGiftBox (christmasgiftbox.org) is built so parents, grandparents, and relatives can share holiday cheer with kids safely and for free.
        </p>

        <h2>1. No Accounts, No Login, No App Download</h2>
        <p>
          Neither parents nor children need to create an account, enter an email address, or install an app. Gift boxes open right inside any phone, tablet, or desktop browser.
        </p>

        <h2>2. Private Gift Links Are Hidden from Search Engines</h2>
        <p>
          Every personalized gift room (<code>/gift/JOLLY-XXXXX</code>) is served with <code>noindex, nofollow</code> so search engines never index a child’s gift page or family cheer notes.
        </p>

        <h2>3. Family-Safe &amp; Non-Personalized Advertising</h2>
        <p>
          To keep the site 100% free, pages may display Google AdSense slots configured for non-personalized, family-safe ads without interest-based behavioral tracking.
        </p>

        <div class="info-links">
          <RouterLink to="/privacy" class="btn-3d btn-3d--mint">Read Privacy Policy</RouterLink>
          <RouterLink to="/christmas-countdown" class="btn-3d btn-3d--gold">Christmas Countdown</RouterLink>
          <RouterLink to="/" class="btn-3d btn-3d--primary">Back to Home</RouterLink>
        </div>
      </article>
    </div>
  </div>
</template>

<style scoped>
.info-page {
  padding-top: 6rem;
  padding-bottom: 3rem;
}

.info-card {
  max-width: 820px;
  margin-inline: auto;
  padding: 2rem 1.6rem;
  border-radius: 24px;
  background: var(--card-cream);
  color: var(--ink-dark);
  border: 3px solid var(--accent-gold);
}

.info-h1 {
  margin: 0.75rem 0 0.65rem;
  font-family: var(--font-display);
  font-size: clamp(1.6rem, 3.6vw, 2.3rem);
}

.info-lead {
  font-size: 1rem;
  line-height: 1.6;
  color: #4b3526;
}

.info-card h2 {
  margin: 1.35rem 0 0.4rem;
  font-family: var(--font-display);
  font-size: 1.15rem;
}

.info-card p {
  margin: 0;
  line-height: 1.6;
  color: #3d2c20;
}

.info-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 1.6rem;
}
</style>
