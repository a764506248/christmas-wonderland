<script setup lang="ts">
import { HelpCircle } from 'lucide-vue-next';

const FAQ_ITEMS = [
  {
    q: 'How can I send free online Christmas gifts to kids with JOLLYCO?',
    a: 'Unwrap any of the 24 Advent Chalet doors, catch falling presents from Santa’s Turbo Sleigh, write a festive wish on the wall, and tap SHARE to generate a personalized ?share= link or Story Poster you can send straight to kids and family.',
  },
  {
    q: 'Is JOLLYCO safe for kids? Do we need to sign up or download an app?',
    a: 'Yes! JOLLYCO is 100% browser-based, completely ad-free, and COPPA-friendly. There is no account sign-up, no login, no app download, and zero personal data sent to external servers.',
  },
  {
    q: "How does the 24-Day Kids Advent Calendar & Santa's Turbo Sleigh work?",
    a: 'Kids can open a new illustrated gift door each day from December 1 to 24 (or toggle "Preview All 24 Doors" anytime to explore early), and tap falling gifts dropped by Santa’s flying sleigh to collect Common, Rare, and Legendary prizes in My Gift Bag.',
  },
  {
    q: 'Can kids listen to Christmas music and play on phones or tablets?',
    a: 'Yes! Tap PLAY MUSIC in the top bar for built-in Christmas music box songs (Jingle Bells, We Wish You a Merry Christmas, Silent Night), and enjoy smooth touch play on iPhone, iPad, Android, and desktop with a PAUSE FX button anytime.',
  },
];
</script>

<template>
  <section id="faq" class="section-block scroll-reveal">
    <div class="container faq-container">
      <div class="section-header">
        <span class="section-pill">
          <HelpCircle :size="15" />
          <span>PARENTS &amp; GIFT-GIVERS FAQ</span>
        </span>
        <h2 class="section-title">KID-SAFE ONLINE CHRISTMAS GIFTS</h2>
        <p class="section-desc">
          Everything parents, grandparents, and families need to know about sending free digital holiday magic to kids.
        </p>
      </div>

      <div class="faq-list">
        <details v-for="(item, idx) in FAQ_ITEMS" :key="item.q" class="faq-item" :open="idx === 0">
          <summary class="faq-question">
            <span>{{ item.q }}</span>
            <span class="faq-chevron" aria-hidden="true">+</span>
          </summary>
          <p class="faq-answer">{{ item.a }}</p>
        </details>
      </div>
    </div>
  </section>
</template>

<style scoped>
.faq-container {
  max-width: 820px;
}

.faq-list {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.faq-item {
  border-radius: 20px;
  background: var(--card-cream);
  color: var(--ink-dark);
  border: 2.5px solid rgba(255, 200, 61, 0.55);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.25);
  overflow: hidden;
}

.faq-question {
  list-style: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.05rem 1.25rem;
  font-family: var(--font-display);
  font-size: 1.04rem;
  font-weight: 800;
  color: var(--ink-dark);
  cursor: pointer;
}

.faq-question::-webkit-details-marker {
  display: none;
}

.faq-chevron {
  flex-shrink: 0;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: #ffe9c7;
  color: #e62e3d;
  display: grid;
  place-items: center;
  font-size: 1.2rem;
  line-height: 1;
  transition: transform 0.2s ease;
}

.faq-item[open] .faq-chevron {
  transform: rotate(45deg);
}

.faq-answer {
  margin: 0;
  padding: 0 1.25rem 1.15rem;
  font-size: 0.94rem;
  line-height: 1.65;
  color: #4a406e;
}
</style>
