<script setup lang="ts">
import { Lock } from 'lucide-vue-next';
</script>

<template>
  <div class="info-page">
    <div class="container">
      <article class="info-card">
        <span class="section-pill">
          <Lock :size="15" />
          <span>PRIVACY &amp; TERMS</span>
        </span>
        <h1 class="info-h1">Privacy Policy — ChristmasGiftBox</h1>
        <p class="info-lead">Last updated: December 10, 2026 · Domain: christmasgiftbox.org</p>

        <h2>1. Information We Store</h2>
        <p>
          When you create a holiday gift box or leave a family note, we store only the first name/nickname, sender label, selected toys, and holiday message you submit in Cloudflare D1 so your shareable link works. We do not require registration, passwords, or email addresses.
        </p>

        <h2>2. Children’s Privacy &amp; Search Indexing</h2>
        <p>
          Personalized gift pages (<code>/gift/*</code>) send <code>noindex, nofollow</code> headers so they are not listed in search results. Parents should avoid entering full legal names, street addresses, or phone numbers in public notes.
        </p>

        <h2>3. Advertising (Google AdSense)</h2>
        <p>
          We use Google AdSense (<code>ca-pub-6953560177820951</code>) to keep ChristmasGiftBox free. Google may use standard cookies for frequency capping and aggregated reporting under non-personalized ad settings.
        </p>

        <h2>4. Contact</h2>
        <p>
          Questions or removal requests for any gift code? Email us at <a href="mailto:764506248@qq.com">764506248@qq.com</a>.
        </p>

        <div class="info-links">
          <RouterLink to="/parents" class="btn-3d btn-3d--mint">Parents Guide</RouterLink>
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
  margin: 0.75rem 0 0.45rem;
  font-family: var(--font-display);
  font-size: clamp(1.6rem, 3.6vw, 2.3rem);
}

.info-lead {
  font-size: 0.9rem;
  color: #5c4536;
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
