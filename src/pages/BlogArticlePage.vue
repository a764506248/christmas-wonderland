<script setup lang="ts">
import { computed } from 'vue';
import { ArrowRight, BookOpen, Gift, Sparkles } from 'lucide-vue-next';
import { BLOG_ARTICLES, type BlogSlug } from '../data/blogArticles';

const props = defineProps<{
  slug: BlogSlug;
}>();

const article = computed(() => BLOG_ARTICLES[props.slug]);
const relatedArticles = computed(() => article.value.relatedSlugs.map((s) => BLOG_ARTICLES[s]));
</script>

<template>
  <div class="blog-article-page">
    <div class="container article-wrap">
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <RouterLink to="/">Home</RouterLink>
        <span aria-hidden="true">/</span>
        <RouterLink to="/blog">Guides</RouterLink>
        <span aria-hidden="true">/</span>
        <span>{{ article.keywordBadge }}</span>
      </nav>

      <header class="article-hero">
        <span class="section-pill">
          <BookOpen :size="15" />
          <span>{{ article.keywordBadge }} · {{ article.readTime }}</span>
        </span>
        <h1 class="hero-title text-3d-extrude">{{ article.h1 }}</h1>
        <p class="article-intro">{{ article.intro }}</p>

        <div class="article-cta-row">
          <RouterLink :to="article.ctaTo" class="btn-3d btn-3d--primary">
            <Gift :size="17" />
            <span>{{ article.ctaLabel }}</span>
            <ArrowRight :size="17" />
          </RouterLink>
          <RouterLink to="/calendar" class="btn-3d btn-3d--gold">
            <Sparkles :size="17" />
            <span>OPEN 24-DAY CHALET</span>
          </RouterLink>
        </div>
      </header>

      <article class="article-body">
        <section v-for="sec in article.sections" :key="sec.heading" class="article-section">
          <h2>{{ sec.heading }}</h2>
          <p v-for="p in sec.paragraphs" :key="p">{{ p }}</p>
          <ul v-if="sec.bullets && sec.bullets.length">
            <li v-for="item in sec.bullets" :key="item">{{ item }}</li>
          </ul>
        </section>

        <section class="article-faq">
          <h2>Frequently Asked Questions</h2>
          <div v-for="faq in article.faqs" :key="faq.question" class="faq-item">
            <h3>{{ faq.question }}</h3>
            <p>{{ faq.answer }}</p>
          </div>
        </section>
      </article>

      <section class="related-block" aria-label="Related guides">
        <h2 class="related-title">More ChristmasGiftBox Guides</h2>
        <div class="related-grid">
          <RouterLink
            v-for="rel in relatedArticles"
            :key="rel.slug"
            :to="`/${rel.slug}`"
            class="related-card"
          >
            <small>{{ rel.keywordBadge }}</small>
            <strong>{{ rel.h1 }}</strong>
            <span>Read guide →</span>
          </RouterLink>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.blog-article-page {
  padding-top: 6.2rem;
  padding-bottom: 3.5rem;
}

.article-wrap {
  max-width: 860px;
}

.breadcrumb {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  font-size: 0.82rem;
  font-weight: 700;
  color: rgba(255, 246, 229, 0.72);
  margin-bottom: 1.25rem;
}

.breadcrumb a {
  color: var(--accent-gold);
  text-decoration: underline;
}

.article-hero {
  margin-bottom: 2rem;
}

.hero-title {
  margin: 0.75rem 0 0.85rem;
  font-family: var(--font-display);
  font-size: clamp(1.8rem, 4vw, 2.75rem);
  line-height: 1.12;
  color: #fff6e5;
}

.article-intro {
  margin: 0 0 1.4rem;
  font-size: 1.04rem;
  line-height: 1.65;
  color: rgba(255, 246, 229, 0.9);
}

.article-cta-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.article-body {
  display: grid;
  gap: 1.25rem;
}

.article-section,
.article-faq {
  background: var(--card-cream);
  color: var(--ink-dark);
  border: 2.5px solid var(--accent-gold);
  border-radius: 22px;
  padding: 1.5rem;
  box-shadow: 0 16px 34px rgba(4, 10, 28, 0.32);
}

.article-section h2,
.article-faq h2 {
  margin: 0 0 0.75rem;
  font-size: 1.28rem;
  color: #143a52;
}

.article-section p,
.faq-item p {
  margin: 0 0 0.75rem;
  font-size: 0.96rem;
  line-height: 1.68;
  color: #3d2c20;
}

.article-section ul {
  margin: 0.5rem 0 0;
  padding-left: 1.25rem;
  display: grid;
  gap: 0.45rem;
  color: #3d2c20;
  font-size: 0.95rem;
  line-height: 1.55;
}

.faq-item + .faq-item {
  margin-top: 1rem;
  padding-top: 0.9rem;
  border-top: 1px dashed rgba(92, 46, 31, 0.2);
}

.faq-item h3 {
  margin: 0 0 0.35rem;
  font-size: 1.02rem;
  color: var(--ink-dark);
}

.related-block {
  margin-top: 2rem;
}

.related-title {
  margin: 0 0 0.85rem;
  font-size: 1.2rem;
  color: var(--accent-gold);
}

.related-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.9rem;
}

@media (min-width: 720px) {
  .related-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

.related-card {
  display: grid;
  gap: 0.35rem;
  padding: 1.15rem;
  border-radius: 18px;
  background: rgba(14, 29, 66, 0.75);
  border: 1.5px solid rgba(255, 200, 61, 0.35);
  color: #fff6e5;
  text-decoration: none;
}

.related-card small {
  font-size: 0.72rem;
  font-weight: 800;
  color: var(--accent-gold);
}

.related-card strong {
  font-size: 1rem;
  line-height: 1.35;
}

.related-card span {
  font-size: 0.82rem;
  font-weight: 700;
  color: #2ef2c9;
}
</style>
