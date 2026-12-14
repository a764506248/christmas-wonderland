<script setup lang="ts">
import { computed } from 'vue';
import { TRUST_PAGES, type TrustSlug } from '../data/trustPages';

const props = defineProps<{ slug: TrustSlug }>();
const page = computed(() => TRUST_PAGES[props.slug]);
</script>

<template>
  <div class="info-page">
    <div class="container">
      <article class="info-card">
        <span class="section-pill">
          <span>{{ page.pill }}</span>
        </span>
        <h1 class="info-h1">{{ page.h1 }}</h1>
        <p class="info-lead">{{ page.lead }}</p>

        <section v-for="section in page.sections" :key="section.heading" class="info-section">
          <h2>{{ section.heading }}</h2>
          <p v-for="(paragraph, idx) in section.paragraphs" :key="idx">{{ paragraph }}</p>
          <ul v-if="section.bullets?.length" class="info-bullets">
            <li v-for="bullet in section.bullets" :key="bullet">{{ bullet }}</li>
          </ul>
        </section>

        <section v-if="page.faqs?.length" class="info-section">
          <h2>Common Questions from Parents</h2>
          <div class="info-faq-list">
            <details v-for="faq in page.faqs" :key="faq.question" class="info-faq">
              <summary class="info-faq-q">{{ faq.question }}</summary>
              <p class="info-faq-a">{{ faq.answer }}</p>
            </details>
          </div>
        </section>

        <div class="info-links">
          <RouterLink
            v-for="link in page.links"
            :key="link.to"
            :to="link.to"
            :class="['btn-3d', `btn-3d--${link.variant ?? 'primary'}`]"
          >
            {{ link.label }}
          </RouterLink>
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

.info-section {
  margin-top: 1.75rem;
}

.info-card h2 {
  margin: 1.35rem 0 0.5rem;
  font-family: var(--font-display);
  font-size: 1.15rem;
}

.info-card p {
  margin: 0 0 0.7rem;
  line-height: 1.65;
  color: #3d2c20;
}

.info-bullets {
  margin: 0.5rem 0 0.2rem;
  padding-left: 1.25rem;
  line-height: 1.65;
  color: #3d2c20;
}

.info-bullets li {
  margin-bottom: 0.3rem;
}

.info-faq-list {
  display: grid;
  gap: 0.6rem;
}

.info-faq {
  padding: 0.65rem 0.9rem;
  border: 1px solid rgba(61, 44, 32, 0.18);
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.45);
}

.info-faq-q {
  cursor: pointer;
  font-weight: 700;
  color: #3d2c20;
}

.info-faq-a {
  margin: 0.6rem 0 0.1rem !important;
}

.info-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 2rem;
}
</style>
