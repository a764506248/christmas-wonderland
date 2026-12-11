<script setup lang="ts">
import { ArrowRight, BookOpen, Sparkles } from 'lucide-vue-next';
import { BLOG_ARTICLE_LIST } from '../data/blogArticles';
</script>

<template>
  <div class="blog-index-page">
    <div class="container">
      <header class="blog-hero">
        <span class="section-pill">
          <BookOpen :size="15" />
          <span>CHRISTMASGIFTBOX GUIDES</span>
        </span>
        <h1 class="hero-title text-3d-extrude">CHRISTMASGIFTBOX GUIDES &amp; HOLIDAY IDEAS</h1>
        <p class="blog-lead">
          Tips, gift box ideas, and parent guides for sending free online Christmas gift boxes and 24-day Advent surprises to kids.
        </p>
      </header>

      <div class="blog-grid">
        <article v-for="article in BLOG_ARTICLE_LIST" :key="article.slug" class="blog-card">
          <div class="blog-meta">
            <span class="blog-badge">{{ article.keywordBadge }}</span>
            <span class="blog-time">{{ article.readTime }}</span>
          </div>
          <h2>{{ article.h1 }}</h2>
          <p>{{ article.intro }}</p>
          <RouterLink :to="`/${article.slug}`" class="btn-3d btn-3d--mint blog-read-btn">
            <span>READ GUIDE</span>
            <ArrowRight :size="16" />
          </RouterLink>
        </article>
      </div>

      <section class="blog-bottom-cta">
        <RouterLink to="/create" class="btn-3d btn-3d--primary">
          <Sparkles :size="17" />
          <span>CREATE A FREE CHRISTMAS GIFT BOX</span>
          <ArrowRight :size="17" />
        </RouterLink>
      </section>
    </div>
  </div>
</template>

<style scoped>
.blog-index-page {
  padding-top: 6.4rem;
  padding-bottom: 3.5rem;
}

.blog-hero {
  text-align: center;
  max-width: 760px;
  margin: 0 auto 2.25rem;
}

.hero-title {
  margin: 0.75rem 0 0.8rem;
  font-family: var(--font-display);
  font-size: clamp(1.85rem, 4vw, 2.85rem);
  line-height: 1.1;
  color: #fff6e5;
}

.blog-lead {
  margin: 0;
  font-size: 1.02rem;
  line-height: 1.6;
  color: rgba(255, 246, 229, 0.85);
}

.blog-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
}

@media (min-width: 820px) {
  .blog-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

.blog-card {
  background: var(--card-cream);
  color: var(--ink-dark);
  border: 2.5px solid var(--accent-gold);
  border-radius: 22px;
  padding: 1.4rem;
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
  box-shadow: 0 18px 36px rgba(4, 10, 28, 0.35);
}

.blog-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
}

.blog-badge {
  font-size: 0.72rem;
  font-weight: 800;
  padding: 0.25rem 0.6rem;
  border-radius: 999px;
  background: rgba(20, 58, 82, 0.12);
  color: #143a52;
}

.blog-time {
  font-size: 0.78rem;
  font-weight: 700;
  color: #6b4e3d;
}

.blog-card h2 {
  margin: 0;
  font-size: 1.2rem;
  line-height: 1.3;
}

.blog-card p {
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.55;
  color: #4b3526;
  flex: 1;
}

.blog-read-btn {
  align-self: flex-start;
  margin-top: 0.35rem;
}

.blog-bottom-cta {
  display: flex;
  justify-content: center;
  margin-top: 2.25rem;
}
</style>
