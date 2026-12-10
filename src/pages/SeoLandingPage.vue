<script setup lang="ts">
import { computed } from 'vue';
import { ArrowRight, Gift, Sparkles } from 'lucide-vue-next';
import { SEO_LANDING_PAGES, type SeoLandingConfig } from '../data/seoPages';

const props = defineProps<{
  slug: SeoLandingConfig['slug'];
}>();

const page = computed(() => SEO_LANDING_PAGES[props.slug]);
</script>

<template>
  <div class="seo-landing">
    <div class="container">
      <header class="seo-hero">
        <span class="section-pill">
          <Sparkles :size="15" />
          <span>{{ page.pill }}</span>
        </span>
        <h1 class="hero-title text-3d-extrude">{{ page.h1 }}</h1>
        <p class="seo-lead">{{ page.lead }}</p>

        <div class="seo-actions">
          <RouterLink :to="page.primaryCtaTo" class="btn-3d btn-3d--primary">
            <Sparkles :size="17" />
            <span>{{ page.primaryCtaLabel }}</span>
            <ArrowRight :size="17" />
          </RouterLink>
          <RouterLink :to="page.secondaryCtaTo" class="btn-3d btn-3d--gold">
            <Gift :size="17" />
            <span>{{ page.secondaryCtaLabel }}</span>
          </RouterLink>
        </div>
      </header>

      <section class="highlights-grid" aria-label="Key features">
        <article v-for="item in page.highlights" :key="item.title" class="highlight-card">
          <span class="highlight-emoji" aria-hidden="true">{{ item.emoji }}</span>
          <h2>{{ item.title }}</h2>
          <p>{{ item.body }}</p>
        </article>
      </section>

      <section class="detail-list">
        <article v-for="sec in page.sections" :key="sec.heading" class="detail-card">
          <h2>{{ sec.heading }}</h2>
          <p>{{ sec.text }}</p>
        </article>
      </section>
    </div>
  </div>
</template>

<style scoped>
.seo-landing {
  padding-top: 6.4rem;
  padding-bottom: 3.5rem;
}

.seo-hero {
  text-align: center;
  max-width: 780px;
  margin: 0 auto 2.5rem;
}

.hero-title {
  margin: 0.75rem 0 0.85rem;
  font-family: var(--font-display);
  font-size: clamp(1.9rem, 4.4vw, 3rem);
  line-height: 1.08;
  color: #fff6e5;
}

.seo-lead {
  margin: 0 auto 1.5rem;
  font-size: 1.04rem;
  line-height: 1.6;
  color: rgba(255, 246, 229, 0.86);
}

.seo-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.85rem;
}

.highlights-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.15rem;
  margin-bottom: 1.75rem;
}

@media (min-width: 780px) {
  .highlights-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.highlight-card {
  background: var(--card-cream);
  color: var(--ink-dark);
  border: 2.5px solid var(--accent-gold);
  border-radius: 20px;
  padding: 1.35rem;
  box-shadow: 0 16px 34px rgba(4, 10, 28, 0.35);
}

.highlight-emoji {
  display: inline-block;
  font-size: 2rem;
  margin-bottom: 0.45rem;
}

.highlight-card h2 {
  margin: 0 0 0.4rem;
  font-size: 1.08rem;
  font-weight: 800;
}

.highlight-card p {
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.5;
  color: #4b3526;
}

.detail-list {
  display: grid;
  gap: 1rem;
  max-width: 860px;
  margin-inline: auto;
}

.detail-card {
  background: rgba(14, 29, 66, 0.72);
  border: 1px solid rgba(255, 200, 61, 0.32);
  border-radius: 18px;
  padding: 1.35rem 1.5rem;
}

.detail-card h2 {
  margin: 0 0 0.45rem;
  font-size: 1.15rem;
  color: var(--accent-gold);
}

.detail-card p {
  margin: 0;
  font-size: 0.94rem;
  line-height: 1.65;
  color: rgba(255, 246, 229, 0.88);
}
</style>
