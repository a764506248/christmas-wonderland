<script setup lang="ts">
import { ref } from 'vue';
import { Check, Gift, Heart } from 'lucide-vue-next';
import { GIFT_PRODUCTS } from '../data/brandData';
import { useCelebration } from '../composables/useCelebration';

const { redeemedDropIds, fireBurst, showToast } = useCelebration();
const favoriteIds = ref<string[]>([]);

function isUnlocked(id: string): boolean {
  return redeemedDropIds.value.includes(id);
}

function toggleFavorite(id: string, name: string, e: MouseEvent) {
  const idx = favoriteIds.value.indexOf(id);
  if (idx >= 0) {
    favoriteIds.value.splice(idx, 1);
    showToast(`Removed "${name}" from wishlist`);
  } else {
    favoriteIds.value.push(id);
    fireBurst(e.clientX, e.clientY, 'hearts');
    showToast(`Saved "${name}" to your Holiday Wishlist! ❤️`);
  }
}
</script>

<template>
  <section id="holiday-drops" class="section-block scroll-reveal">
    <div class="container">
      <div class="section-header">
        <span class="section-pill">
          <Gift :size="15" />
          <span>NORTH POLE MERCH</span>
        </span>
        <h2 class="section-title">LIMITED HOLIDAY DROPS</h2>
        <p class="section-desc">
          Small-batch holiday collectibles crafted for cozy nights. Unlock them FREE inside the 24-Day Advent Chalet!
        </p>
      </div>

      <div class="gifts-grid">
        <article
          v-for="item in GIFT_PRODUCTS"
          :key="item.id"
          class="gift-card"
          :class="{ 'gift-card--unlocked': isUnlocked(item.id) }"
          tabindex="0"
        >
          <span v-if="isUnlocked(item.id)" class="gift-tag gift-tag--unlocked">
            <Check :size="12" /> UNLOCKED FREE
          </span>
          <span v-else class="gift-tag">{{ item.tag }}</span>

          <div class="gift-box-stage">
            <span class="gift-sparkle" aria-hidden="true">{{ item.icon }}</span>
            <svg viewBox="0 0 140 120" width="132" height="114" aria-hidden="true" class="gift-svg">
              <rect x="26" y="54" width="88" height="54" rx="10" :fill="item.boxColor" />
              <rect x="63" y="54" width="14" height="54" :fill="item.ribbonColor" />
              <g class="gift-lid">
                <rect x="20" y="36" width="100" height="22" rx="8" :fill="item.boxColor" />
                <rect x="63" y="36" width="14" height="22" :fill="item.ribbonColor" />
                <circle cx="62" cy="30" r="9" fill="none" :stroke="item.ribbonColor" stroke-width="5" />
                <circle cx="78" cy="30" r="9" fill="none" :stroke="item.ribbonColor" stroke-width="5" />
              </g>
            </svg>
          </div>

          <div class="gift-info">
            <div class="gift-title-row">
              <h3>{{ item.name }}</h3>
              <span v-if="isUnlocked(item.id)" class="gift-price gift-price--free">
                <s>{{ item.price }}</s> FREE!
              </span>
              <span v-else class="gift-price">{{ item.price }}</span>
            </div>
            <p class="gift-desc">{{ item.desc }}</p>
            <button
              type="button"
              class="fav-btn"
              :class="{ 'fav-btn--active': favoriteIds.includes(item.id) }"
              @click="toggleFavorite(item.id, item.name, $event)"
            >
              <Heart :size="15" :fill="favoriteIds.includes(item.id) ? 'currentColor' : 'none'" />
              <span>{{ favoriteIds.includes(item.id) ? 'SAVED TO WISHLIST' : 'ADD TO WISHLIST' }}</span>
            </button>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.gifts-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.2rem;
}

@media (min-width: 640px) {
  .gifts-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .gifts-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

.gift-card {
  position: relative;
  border-radius: 24px;
  padding: 1.2rem;
  background: var(--card-cream);
  color: var(--ink-dark);
  border: 3px solid rgba(255, 200, 61, 0.55);
  box-shadow: 0 16px 34px rgba(0, 0, 0, 0.34);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: transform 0.24s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.gift-card:hover,
.gift-card:focus-within {
  transform: translateY(-6px);
}

.gift-card--unlocked {
  border-color: #2ef2c9;
  box-shadow: 0 0 0 2px rgba(46, 242, 201, 0.35), 0 16px 34px rgba(0, 0, 0, 0.34);
}

.gift-tag {
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.24rem 0.7rem;
  border-radius: 999px;
  background: #e62e3d;
  color: #fff6e5;
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.06em;
}

.gift-tag--unlocked {
  background: #0d7a64;
  color: #fff6e5;
}

.gift-box-stage {
  position: relative;
  height: 132px;
  display: grid;
  place-items: center;
  margin-block: 0.35rem;
}

.gift-sparkle {
  position: absolute;
  top: 28px;
  font-size: 1.8rem;
  opacity: 0;
  transform: translateY(14px) scale(0.6);
  transition: transform 0.38s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.28s ease;
  z-index: 2;
}

.gift-lid {
  transform-origin: 24px 48px;
  transition: transform 0.38s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.gift-card:hover .gift-lid,
.gift-card:focus-within .gift-lid {
  transform: translateY(-14px) rotate(-14deg);
}

.gift-card:hover .gift-sparkle,
.gift-card:focus-within .gift-sparkle {
  opacity: 1;
  transform: translateY(-22px) scale(1.1);
}

.gift-title-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 0.35rem;
}

.gift-title-row h3 {
  margin: 0;
  font-family: var(--font-display);
  font-size: 1.04rem;
  font-weight: 800;
  color: var(--ink-dark);
}

.gift-price {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 1.02rem;
  color: #e62e3d;
  white-space: nowrap;
}

.gift-price--free {
  color: #0d7a64;
}

.gift-price--free s {
  color: #8b7e99;
  font-size: 0.82rem;
  margin-right: 0.2rem;
}

.gift-desc {
  margin: 0 0 0.95rem;
  font-size: 0.86rem;
  line-height: 1.55;
  color: #4f4470;
}

.fav-btn {
  width: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  padding: 0.6rem 0.9rem;
  border-radius: 14px;
  border: 1.5px solid #e7d7c1;
  background: #ffe9c7;
  color: #5c2e1f;
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.04em;
  cursor: pointer;
  transition: all 0.16s ease;
}

.fav-btn:hover {
  background: #ffe5ec;
  border-color: #e62e3d;
  color: #e62e3d;
}

.fav-btn--active {
  background: #e62e3d;
  border-color: #e62e3d;
  color: #fff6e5;
}
</style>
