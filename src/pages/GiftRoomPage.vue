<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import { Calendar, Gift, Heart, Music, RotateCcw, Send, Sparkles } from 'lucide-vue-next';
import ToyPlayroom from '../components/toys/ToyPlayroom.vue';
import {
  fetchKidGiftApi,
  postKidGiftNoteApi,
  type KidGiftData,
  type KidGiftNote,
} from '../utils/api';
import { useCelebration } from '../composables/useCelebration';
import { startChristmasMusic } from '../utils/sound';

const route = useRoute();
const { setTheme, fireBurst, fireGrandFireworks, showToast, musicPlaying } = useCelebration();

const code = computed(() => String(route.params.code || 'JOLLY-8K3P9').toUpperCase());
const loading = ref(true);
const gift = ref<KidGiftData>({
  code: code.value,
  childName: 'Leo',
  senderName: 'Aunt Sarah & Uncle Mike',
  theme: 'aurora',
  toys: ['snowglobe', 'musicbox', 'fireworks'],
  sticker: '🦌',
  note: "Dear Leo, You made Santa's Nice List for being the kindest big brother this year! Tap all your North Pole toys below to play!",
  includeCalendar: true,
  createdAt: '',
});
const notes = ref<KidGiftNote[]>([]);

const cheerAuthor = ref('');
const cheerText = ref('');
const postingNote = ref(false);
const unboxingBurst = ref(false);

async function loadGift() {
  loading.value = true;
  const res = await fetchKidGiftApi(code.value);
  loading.value = false;
  if (res) {
    gift.value = res.gift;
    notes.value = res.notes;
    setTheme(res.gift.theme);
  } else {
    showToast(`Showing demo gift room for code ${code.value}`);
  }
}

function playJingleGreeting(e: MouseEvent) {
  musicPlaying.value = true;
  startChristmasMusic(0);
  fireBurst(e.clientX, e.clientY - 20, 'stars');
  showToast(`Playing Jingle Bells for ${gift.value.childName}! 🎶`);
}

function replayUnboxing(e: MouseEvent) {
  unboxingBurst.value = true;
  fireBurst(e.clientX, e.clientY - 20, 'confetti');
  fireGrandFireworks();
  window.setTimeout(() => {
    unboxingBurst.value = false;
  }, 850);
}

async function submitFamilyNote(e: Event) {
  const txt = cheerText.value.trim();
  if (!txt) {
    showToast(`Write a cheerful holiday note for ${gift.value.childName}! ✍️`);
    return;
  }
  postingNote.value = true;
  const created = await postKidGiftNoteApi(code.value, {
    author: cheerAuthor.value.trim() || 'North Pole Family',
    sticker: '🎄',
    text: txt,
  });
  postingNote.value = false;

  if (created) {
    notes.value = [created, ...notes.value];
    cheerText.value = '';
    const rect = (e.target as HTMLElement).getBoundingClientRect();
    fireBurst(rect.left + rect.width / 2, rect.top, 'hearts');
    showToast(`Added your holiday card for ${gift.value.childName}! 💌`);
  }
}

onMounted(loadGift);
watch(() => route.params.code, loadGift);
</script>

<template>
  <div class="gift-room-page">
    <!-- Personalized Unboxing Hero Stage -->
    <section class="unbox-hero">
      <div class="container unbox-inner">
        <span class="section-pill">
          <Sparkles :size="15" />
          <span>NORTH POLE SPECIAL DELIVERY · CODE {{ gift.code }}</span>
        </span>

        <h1 class="hero-title text-3d-extrude">
          MERRY CHRISTMAS, {{ gift.childName.toUpperCase() }}!
        </h1>

        <span class="sender-ribbon">
          <Heart :size="15" fill="currentColor" />
          <span>Wrapped with love by {{ gift.senderName }}</span>
        </span>

        <!-- Open 3D Magical Chest + Holiday Postcard -->
        <div class="unbox-showcase">
          <div class="chest-card" :class="{ 'chest-card--pop': unboxingBurst }">
            <svg viewBox="0 0 180 150" width="166" height="140" aria-hidden="true">
              <circle cx="52" cy="28" r="5" fill="#FFC83D" />
              <circle cx="130" cy="22" r="6" fill="#2EF2C9" />
              <circle cx="94" cy="18" r="4" fill="#FF5D9E" />
              <g transform="translate(0, -10) rotate(-14 38 64)">
                <rect x="26" y="42" width="128" height="22" rx="8" fill="#E62E3D" stroke="#FFC83D" stroke-width="3" />
              </g>
              <rect x="34" y="66" width="112" height="68" rx="12" fill="#143A52" stroke="#FFC83D" stroke-width="3.5" />
              <rect x="80" y="66" width="20" height="68" fill="#FFC83D" />
            </svg>
            <span class="unboxed-tag">UNBOXED FOR {{ gift.childName.toUpperCase() }}</span>
          </div>

          <div class="postcard-card">
            <span class="stamp-badge">{{ gift.sticker }} NICE LIST</span>
            <small class="pc-label">💌 NORTH POLE POSTCARD</small>
            <p class="pc-quote">“{{ gift.note }}”</p>
            <p class="pc-from">— Love, {{ gift.senderName }}</p>

            <div class="pc-actions">
              <button type="button" class="btn-3d btn-3d--primary" @click="playJingleGreeting">
                <Music :size="16" />
                <span>PLAY JINGLE GREETING</span>
              </button>
              <button type="button" class="btn-3d btn-3d--gold" @click="replayUnboxing">
                <RotateCcw :size="16" />
                <span>REPLAY UNBOXING</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Playable Digital Toy Playroom -->
    <ToyPlayroom :child-name="gift.childName" :packed-toys="gift.toys" />

    <!-- Scoped Family Cheer Board for THIS child -->
    <section class="section-block">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">FAMILY &amp; FRIENDS CHEER FOR {{ gift.childName.toUpperCase() }}</h2>
          <p class="section-desc">
            Warm holiday wishes tucked inside {{ gift.childName }}'s gift box.
          </p>
        </div>

        <div class="cheer-grid">
          <article v-for="n in notes" :key="n.id" class="cheer-card">
            <span class="cheer-author">{{ n.sticker }} {{ n.author.toUpperCase() }}</span>
            <p class="cheer-text">“{{ n.text }}”</p>
          </article>

          <form class="cheer-form" @submit.prevent="submitFamilyNote">
            <strong>+ ADD A HOLIDAY CARD FOR {{ gift.childName.toUpperCase() }}</strong>
            <input
              v-model="cheerAuthor"
              type="text"
              maxlength="24"
              placeholder="Your Name (e.g. Grandma Rose)"
              aria-label="Your name"
              class="cheer-input"
            />
            <textarea
              v-model="cheerText"
              rows="2"
              maxlength="180"
              :placeholder="`Write a cheerful note for ${gift.childName}...`"
              aria-label="Cheerful note"
              class="cheer-input"
            ></textarea>
            <button type="submit" class="btn-3d btn-3d--mint cheer-btn" :disabled="postingNote">
              <Send :size="15" />
              <span>{{ postingNote ? 'POSTING...' : 'POST CARD' }}</span>
            </button>
          </form>
        </div>
      </div>
    </section>

    <!-- Bottom Kid Navigation CTA -->
    <section class="section-block">
      <div class="container">
        <div class="bottom-cta-card">
          <h3>Ready for More North Pole Magic?</h3>
          <p>Explore {{ gift.childName }}'s 24-Day Advent Chalet or pack a personalized gift for someone special!</p>
          <div class="bottom-cta-btns">
            <RouterLink v-if="gift.includeCalendar" to="/calendar" class="btn-3d btn-3d--primary">
              <Calendar :size="18" />
              <span>OPEN 24-DAY ADVENT CHALET</span>
            </RouterLink>
            <RouterLink to="/create" class="btn-3d btn-3d--gold">
              <Gift :size="18" />
              <span>PACK A GIFT FOR SOMEONE ELSE</span>
            </RouterLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.gift-room-page {
  padding-top: 5.5rem;
}

.unbox-hero {
  padding-block: 1.5rem 2.5rem;
  text-align: center;
}

.unbox-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.85rem;
}

.hero-title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(2.15rem, 5.8vw, 4rem);
  line-height: 1.06;
  color: #fff6e5;
}

.sender-ribbon {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.4rem 1.05rem;
  border-radius: 999px;
  background: #e62e3d;
  color: #fff6e5;
  font-size: 0.86rem;
  font-weight: 800;
  box-shadow: 0 8px 20px rgba(230, 46, 61, 0.35);
}

.unbox-showcase {
  margin-top: 1rem;
  width: 100%;
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
  align-items: stretch;
}

@media (min-width: 820px) {
  .unbox-showcase {
    grid-template-columns: 280px 1fr;
  }
}

.chest-card {
  padding: 1.25rem;
  border-radius: 26px;
  background: rgba(9, 18, 44, 0.78);
  border: 3px solid var(--accent-gold);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.7rem;
}

.chest-card--pop {
  animation: float-bob 0.55s ease-in-out;
}

.unboxed-tag {
  padding: 0.25rem 0.75rem;
  border-radius: 999px;
  background: #2ef2c9;
  color: #09122c;
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.06em;
}

.postcard-card {
  position: relative;
  padding: 1.5rem;
  border-radius: 26px;
  background: var(--card-cream);
  color: var(--ink-dark);
  border: 4px solid var(--accent-gold);
  text-align: left;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 0.65rem;
  box-shadow: 0 20px 44px rgba(0, 0, 0, 0.35);
}

.stamp-badge {
  position: absolute;
  top: 14px;
  right: 14px;
  padding: 0.3rem 0.7rem;
  border-radius: 999px;
  background: #e62e3d;
  color: #fff6e5;
  font-size: 0.72rem;
  font-weight: 800;
}

.pc-label {
  font-size: 0.74rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  color: #e62e3d;
}

.pc-quote {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.1rem, 2.2vw, 1.38rem);
  line-height: 1.4;
  color: var(--ink-dark);
}

.pc-from {
  margin: 0 0 0.4rem;
  font-weight: 700;
  color: #5a4c78;
}

.pc-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
}

/* Family Cheer */
.cheer-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

@media (min-width: 680px) {
  .cheer-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .cheer-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

.cheer-card {
  padding: 1.15rem;
  border-radius: 22px;
  background: var(--card-cream);
  color: var(--ink-dark);
  border: 3px solid rgba(255, 200, 61, 0.75);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.28);
}

.cheer-author {
  display: block;
  font-size: 0.76rem;
  font-weight: 800;
  letter-spacing: 0.06em;
  color: #e62e3d;
  margin-bottom: 0.45rem;
}

.cheer-text {
  margin: 0;
  font-size: 0.94rem;
  line-height: 1.55;
  color: #1f1638;
}

.cheer-form {
  padding: 1.1rem;
  border-radius: 22px;
  background: rgba(20, 58, 82, 0.45);
  border: 2px dashed rgba(46, 242, 201, 0.6);
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
}

.cheer-form strong {
  font-size: 0.76rem;
  letter-spacing: 0.06em;
  color: var(--aurora-1);
}

.cheer-input {
  padding: 0.5rem 0.75rem;
  border-radius: 12px;
  border: 1.5px solid rgba(255, 255, 255, 0.25);
  background: rgba(9, 18, 44, 0.75);
  color: #fff6e5;
  font-size: 0.85rem;
}

.cheer-btn {
  padding: 0.6rem 1rem;
  font-size: 0.82rem;
}

.bottom-cta-card {
  padding: 1.8rem 1.5rem;
  border-radius: 28px;
  background: rgba(92, 46, 31, 0.65);
  border: 3px solid rgba(255, 200, 61, 0.55);
  text-align: center;
}

.bottom-cta-card h3 {
  margin: 0 0 0.45rem;
  font-family: var(--font-display);
  font-size: 1.6rem;
  color: #fff6e5;
}

.bottom-cta-card p {
  margin: 0 0 1.25rem;
  color: rgba(255, 246, 229, 0.85);
}

.bottom-cta-btns {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.85rem;
}
</style>
