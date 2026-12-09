<script setup lang="ts">
import { computed, ref } from 'vue';
import { Camera, Heart, MessageSquareHeart, Send, Sparkles } from 'lucide-vue-next';
import {
  WISH_PROMPTS,
  WISH_STICKERS,
  WISH_WRAP_STYLES,
  type WishItem,
  type WishWrapStyle,
} from '../data/brandData';
import { useCelebration } from '../composables/useCelebration';
import { playWishBell } from '../utils/sound';

const props = defineProps<{
  wishes: WishItem[];
}>();

const emit = defineEmits<{
  addWish: [wish: WishItem];
  toggleLike: [id: string];
  openPoster: [];
}>();

const { fireBurst, showToast } = useCelebration();

const sticker = ref(WISH_STICKERS[0]);
const wrapStyle = ref<WishWrapStyle>('gold');
const text = ref('');
const author = ref('');
const anonymous = ref(false);
const filterMode = ref<'all' | 'shiny'>('all');

const filteredWishes = computed(() => {
  if (filterMode.value === 'shiny') {
    return props.wishes.filter((w) => w.wrapStyle !== 'classic');
  }
  return props.wishes;
});

function applyPrompt(prompt: string) {
  text.value = prompt;
}

function submitWish(e: Event) {
  const trimmed = text.value.trim();
  if (!trimmed) {
    showToast('Write a quick holiday note first! ✍️');
    return;
  }

  const newWish: WishItem = {
    id: `w-${Date.now()}`,
    author: anonymous.value ? 'Secret Elf' : author.value.trim() || 'Snow Explorer',
    sticker: sticker.value,
    text: trimmed.slice(0, 200),
    wrapStyle: wrapStyle.value,
    likes: 1,
    liked: true,
    createdAt: 'Just now',
  };

  playWishBell();
  const rect = (e.target as HTMLElement).getBoundingClientRect();
  fireBurst(rect.left + rect.width / 2, rect.top, 'stars');
  emit('addWish', newWish);
  text.value = '';
  showToast('Your holiday wish is live on the North Pole Wall! ✨');
}

function handleLike(id: string, e: MouseEvent) {
  fireBurst(e.clientX, e.clientY, 'hearts');
  emit('toggleLike', id);
}
</script>

<template>
  <section id="wish-wall" class="section-block scroll-reveal">
    <div class="container">
      <div class="section-header">
        <span class="section-pill">
          <MessageSquareHeart :size="15" />
          <span>COMMUNITY POSTCARDS</span>
        </span>
        <h2 class="section-title">DECK THE WISH WALL</h2>
        <p class="section-desc">
          Pin a holiday note to the North Pole wall and generate a custom Story Poster to share with friends.
        </p>
      </div>

      <div class="wish-layout">
        <!-- Left: Holiday Postcard Composer -->
        <form class="composer-card" @submit.prevent="submitWish">
          <div class="composer-head">
            <h3>✍️ Write a Holiday Note</h3>
            <button type="button" class="poster-trigger" @click="emit('openPoster')">
              <Camera :size="15" />
              <span>Story Poster</span>
            </button>
          </div>

          <div class="field-group">
            <label class="field-label">1. PICK A STICKER STAMP</label>
            <div class="sticker-row">
              <button
                v-for="s in WISH_STICKERS"
                :key="s"
                type="button"
                class="sticker-btn"
                :class="{ 'sticker-btn--active': sticker === s }"
                @click="sticker = s"
              >
                {{ s }}
              </button>
            </div>
          </div>

          <div class="field-group">
            <label class="field-label">2. QUICK ICEBREAKERS</label>
            <div class="prompt-chips">
              <button
                v-for="p in WISH_PROMPTS"
                :key="p"
                type="button"
                class="prompt-chip"
                @click="applyPrompt(p)"
              >
                + {{ p }}
              </button>
            </div>

            <div class="lined-paper">
              <textarea
                v-model="text"
                maxlength="200"
                rows="4"
                placeholder="Write your holiday wish or shoutout (up to 200 chars)..."
                aria-label="Holiday wish message"
              ></textarea>
              <span class="char-counter">{{ text.length }} / 200</span>
            </div>
          </div>

          <div class="field-group">
            <label class="field-label">3. FREE CARD FINISH</label>
            <div class="wrap-grid">
              <button
                v-for="w in WISH_WRAP_STYLES"
                :key="w.id"
                type="button"
                class="wrap-chip"
                :class="[`wrap-chip--${w.id}`, { 'wrap-chip--active': wrapStyle === w.id }]"
                @click="wrapStyle = w.id"
              >
                <span>{{ w.label }}</span>
                <small>{{ w.badge }}</small>
              </button>
            </div>
          </div>

          <div class="author-row">
            <input
              v-model="author"
              type="text"
              maxlength="22"
              :disabled="anonymous"
              placeholder="Your name (e.g. Alex M., NYC)"
              aria-label="Your name"
              class="author-input"
            />
            <label class="anon-check">
              <input v-model="anonymous" type="checkbox" />
              <span>Anonymous</span>
            </label>
          </div>

          <button type="submit" class="btn-3d btn-3d--primary submit-btn">
            <Send :size="17" />
            <span>POST TO WALL</span>
          </button>
        </form>

        <!-- Right: Community Wish Feed -->
        <div class="wall-panel">
          <div class="wall-toolbar">
            <div class="filter-tabs" role="tablist" aria-label="Filter wish cards">
              <button
                type="button"
                role="tab"
                :aria-selected="filterMode === 'all'"
                class="filter-tab"
                :class="{ 'filter-tab--active': filterMode === 'all' }"
                @click="filterMode = 'all'"
              >
                All Wishes ({{ wishes.length }})
              </button>
              <button
                type="button"
                role="tab"
                :aria-selected="filterMode === 'shiny'"
                class="filter-tab"
                :class="{ 'filter-tab--active': filterMode === 'shiny' }"
                @click="filterMode = 'shiny'"
              >
                <Sparkles :size="14" />
                <span>Shiny Foil</span>
              </button>
            </div>

            <button type="button" class="btn-3d btn-3d--gold poster-cta" @click="emit('openPoster')">
              <Camera :size="16" />
              <span>CREATE STORY POSTER</span>
            </button>
          </div>

          <div class="wish-cards">
            <article
              v-for="item in filteredWishes"
              :key="item.id"
              class="wish-card"
              :class="`wish-card--${item.wrapStyle}`"
            >
              <div class="wish-card-top">
                <span class="wish-sticker-badge">{{ item.sticker }}</span>
                <span class="wish-author">{{ item.author }}</span>
                <span class="wish-time">{{ item.createdAt }}</span>
              </div>
              <p class="wish-text">{{ item.text }}</p>
              <div class="wish-footer">
                <button
                  type="button"
                  class="like-pill"
                  :class="{ 'like-pill--liked': item.liked }"
                  @click="handleLike(item.id, $event)"
                >
                  <Heart :size="14" :fill="item.liked ? 'currentColor' : 'none'" />
                  <span>{{ item.likes }}</span>
                </button>
              </div>
            </article>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.wish-layout {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
  align-items: start;
}

@media (min-width: 960px) {
  .wish-layout {
    grid-template-columns: 420px 1fr;
  }
}

.composer-card {
  padding: 1.4rem;
  border-radius: 26px;
  background: var(--card-cream);
  color: var(--ink-dark);
  border: 4px solid var(--accent-gold);
  box-shadow: 0 22px 44px rgba(0, 0, 0, 0.38);
}

.composer-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.composer-head h3 {
  margin: 0;
  font-family: var(--font-display);
  font-size: 1.22rem;
}

.poster-trigger {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.38rem 0.72rem;
  border-radius: 999px;
  border: 1.5px solid #e62e3d;
  background: #ffe5ec;
  color: #c9184a;
  font-size: 0.78rem;
  font-weight: 800;
  cursor: pointer;
}

.field-group {
  margin-bottom: 1rem;
}

.field-label {
  display: block;
  font-size: 0.76rem;
  font-weight: 800;
  letter-spacing: 0.06em;
  color: #5a4c78;
  margin-bottom: 0.45rem;
}

.sticker-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.sticker-btn {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: 2px solid #ecd9bf;
  background: #ffffff;
  font-size: 1.15rem;
  cursor: pointer;
  transition: transform 0.14s ease, border-color 0.14s ease;
}

.sticker-btn:hover {
  transform: scale(1.1);
}

.sticker-btn--active {
  border-color: #e62e3d;
  background: #ffe5ec;
  transform: scale(1.12);
}

.prompt-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  margin-bottom: 0.55rem;
}

.prompt-chip {
  padding: 0.25rem 0.6rem;
  border-radius: 999px;
  border: 1px solid #dfd0ba;
  background: #ffe9c7;
  color: #5c2e1f;
  font-size: 0.74rem;
  font-weight: 700;
  cursor: pointer;
}

.prompt-chip:hover {
  background: #ffdca6;
}

.lined-paper {
  position: relative;
  border-radius: 16px;
  background: #ffffff;
  border: 2px solid #e7d7c1;
  padding: 0.65rem 0.8rem 1.65rem;
}

.lined-paper textarea {
  width: 100%;
  border: none;
  outline: none;
  resize: vertical;
  background: repeating-linear-gradient(
    transparent,
    transparent 27px,
    rgba(31, 22, 56, 0.12) 28px
  );
  line-height: 28px;
  font-size: 0.92rem;
  color: var(--ink-dark);
}

.char-counter {
  position: absolute;
  right: 12px;
  bottom: 6px;
  font-size: 0.74rem;
  font-weight: 700;
  color: #8b7e99;
}

.wrap-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.45rem;
}

.wrap-chip {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.5rem 0.75rem;
  border-radius: 12px;
  border: 2px solid #e7d7c1;
  background: #ffffff;
  color: var(--ink-dark);
  font-size: 0.82rem;
  font-weight: 700;
  cursor: pointer;
}

.wrap-chip small {
  font-size: 0.68rem;
  opacity: 0.75;
}

.wrap-chip--gold {
  background: linear-gradient(135deg, #fff5cc, #ffe082);
}

.wrap-chip--frosted {
  background: linear-gradient(135deg, #e0f7fa, #d8f3dc);
}

.wrap-chip--aurora {
  background: linear-gradient(135deg, #d8f3ff, #ffd6e7);
}

.wrap-chip--active {
  border-color: #e62e3d;
  box-shadow: 0 0 0 2px rgba(230, 46, 61, 0.2);
}

.author-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.65rem;
  margin-bottom: 1rem;
}

.author-input {
  flex: 1;
  min-width: 150px;
  padding: 0.58rem 0.85rem;
  border-radius: 12px;
  border: 2px solid #e7d7c1;
  background: #ffffff;
  color: var(--ink-dark);
}

.anon-check {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.84rem;
  font-weight: 700;
  color: #4a406e;
  cursor: pointer;
}

.submit-btn {
  width: 100%;
}

.wall-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 1rem;
}

.filter-tabs {
  display: inline-flex;
  gap: 0.4rem;
  padding: 0.3rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.filter-tab {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.42rem 0.85rem;
  border-radius: 999px;
  border: none;
  background: transparent;
  color: rgba(255, 246, 229, 0.85);
  font-size: 0.84rem;
  font-weight: 700;
  cursor: pointer;
}

.filter-tab--active {
  background: var(--card-cream);
  color: var(--ink-dark);
}

.poster-cta {
  padding: 0.6rem 1.15rem;
  font-size: 0.84rem;
}

.wish-cards {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.9rem;
}

@media (min-width: 640px) {
  .wish-cards {
    grid-template-columns: repeat(2, 1fr);
  }
}

.wish-card {
  position: relative;
  padding: 1.05rem 1.1rem;
  border-radius: 20px;
  background: var(--card-cream);
  color: var(--ink-dark);
  border: 2px solid rgba(255, 255, 255, 0.8);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.28);
  overflow: hidden;
  transition: transform 0.2s ease;
}

.wish-card:hover {
  transform: translateY(-4px);
}

.wish-card--gold {
  background: linear-gradient(145deg, #fff9e2 0%, #ffe69a 100%);
  border-color: #ffc83d;
}

.wish-card--frosted {
  background: linear-gradient(145deg, #eefaff 0%, #d4f5ee 100%);
  border-color: #90e0ef;
}

.wish-card--aurora {
  background: linear-gradient(145deg, #fff5fb 0%, #dff5ff 55%, #e2fcf3 100%);
  border-color: #2ef2c9;
}

.wish-card-top {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  margin-bottom: 0.55rem;
}

.wish-sticker-badge {
  font-size: 1.25rem;
}

.wish-author {
  font-weight: 800;
  font-size: 0.88rem;
}

.wish-time {
  margin-left: auto;
  font-size: 0.74rem;
  color: #6b5e8a;
}

.wish-text {
  margin: 0 0 0.75rem;
  font-size: 0.92rem;
  line-height: 1.55;
  color: #2b224c;
}

.wish-footer {
  display: flex;
  justify-content: flex-end;
}

.like-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.28rem 0.68rem;
  border-radius: 999px;
  border: 1.5px solid rgba(230, 46, 61, 0.25);
  background: rgba(255, 255, 255, 0.75);
  color: #c9184a;
  font-size: 0.8rem;
  font-weight: 700;
  cursor: pointer;
}

.like-pill--liked {
  background: #e62e3d;
  border-color: #e62e3d;
  color: #ffffff;
}
</style>
