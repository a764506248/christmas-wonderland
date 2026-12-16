<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { ArrowRight, Check, Copy, Gift, Search, Sparkles } from 'lucide-vue-next';
import HeroStage from '../components/HeroStage.vue';
import AdventCalendar from '../components/AdventCalendar.vue';
import AdBanner from '../components/AdBanner.vue';
import AdNetworkBanner from '../components/AdNetworkBanner.vue';
import FaqSection from '../components/FaqSection.vue';
import type { CalendarDoor } from '../data/calendarDoors';
import { THEME_OPTIONS } from '../data/brandData';
import { useCelebration } from '../composables/useCelebration';
import { createKidGiftApi } from '../utils/api';
import { playWishBell } from '../utils/sound';

defineProps<{
  openedIds?: number[];
}>();

const emit = defineEmits<{
  openGiftBag: [];
  openDoor: [door: CalendarDoor];
}>();

const router = useRouter();
const { theme, setTheme, fireBurst, showToast } = useCelebration();

const quickChildName = ref('');
const quickSenderName = ref('');
const quickCreating = ref(false);
const quickGiftUrl = ref('');
const quickCopied = ref(false);

const codeInput = ref('');
const topAdSlot =
  (import.meta.env.VITE_ADSENSE_SLOT_TOP as string | undefined) || '3524709702';

async function handleQuickCreate(e: Event) {
  quickCreating.value = true;
  const child = quickChildName.value.trim() || 'Leo';
  const sender = quickSenderName.value.trim() || 'Santa & Family';
  const res = await createKidGiftApi({
    childName: child,
    senderName: sender,
    theme: theme.value,
    toys: ['snowglobe', 'musicbox', 'fireworks'],
    sticker: '🦌',
    note: `Merry Christmas, ${child}! Tap all your North Pole toys below to play!`,
    includeCalendar: true,
  });
  quickCreating.value = false;
  if (res) {
    quickGiftUrl.value = res.giftUrl;
    playWishBell();
    const rect = (e.target as HTMLElement).getBoundingClientRect();
    fireBurst(rect.left + rect.width / 2, rect.top, 'confetti');
    showToast(`Gift link ready for ${res.gift.childName}! Code: ${res.code} 🎁`);
  } else {
    showToast('Could not connect to server—try again in a moment!');
  }
}

async function copyQuickUrl() {
  if (!quickGiftUrl.value) return;
  try {
    await navigator.clipboard.writeText(quickGiftUrl.value);
    quickCopied.value = true;
    showToast('Gift link copied! Send it to open their gift 🎄');
    window.setTimeout(() => {
      quickCopied.value = false;
    }, 2000);
  } catch {
    showToast(`Copy link: ${quickGiftUrl.value}`);
  }
}

function openGiftCode() {
  const code = codeInput.value.trim().toUpperCase();
  if (!code) return;
  router.push(`/gift/${encodeURIComponent(code)}`);
}
</script>

<template>
  <div>
    <!-- First Screen: Two-Column Advent Chalet + Quick Gift Builder -->
    <section class="home-first-screen">
      <div class="container">
        <div class="first-screen-grid">
          <div class="first-screen-left">
            <AdventCalendar
              compact
              :opened-ids="openedIds ?? [1, 2, 3, 4]"
              @open-door="(d) => emit('openDoor', d)"
            />
          </div>

          <aside class="quick-card">
            <p class="quick-lead">
              Tap any gift door on the left, switch the chalet style, or create a free personalized gift link for a child in seconds—no sign-up needed.
            </p>

            <form class="quick-form" @submit.prevent="handleQuickCreate">
              <label class="quick-label">
                <span>Child's name (shown on gift box)</span>
                <input
                  v-model="quickChildName"
                  type="text"
                  maxlength="24"
                  placeholder="e.g. Chloe or Leo"
                  aria-label="Quick child name"
                  class="quick-input"
                />
              </label>

              <label class="quick-label">
                <span>Your name (From)</span>
                <input
                  v-model="quickSenderName"
                  type="text"
                  maxlength="32"
                  placeholder="e.g. Grandpa Joe"
                  aria-label="Quick sender name"
                  class="quick-input"
                />
              </label>

              <div class="quick-style-block">
                <span class="quick-style-title">Style</span>
                <div class="quick-style-pills" role="group" aria-label="Chalet style switcher">
                  <button
                    v-for="t in THEME_OPTIONS"
                    :key="t.id"
                    type="button"
                    class="style-pill"
                    :class="{ 'style-pill--active': theme === t.id }"
                    @click="setTheme(t.id)"
                  >
                    <span>{{ t.emoji }}</span>
                    <span>{{ t.label }}</span>
                  </button>
                </div>
              </div>

              <button type="submit" class="btn-3d btn-3d--primary quick-submit" :disabled="quickCreating">
                <Gift :size="17" />
                <span>{{ quickCreating ? 'Creating...' : 'Create my gift link' }}</span>
              </button>
            </form>

            <div v-if="quickGiftUrl" class="quick-result">
              <input :value="quickGiftUrl" readonly aria-label="Quick gift link" class="quick-url" />
              <div class="quick-result-actions">
                <button type="button" class="btn-3d btn-3d--mint quick-mini-btn" @click="copyQuickUrl">
                  <Check v-if="quickCopied" :size="14" />
                  <Copy v-else :size="14" />
                  <span>{{ quickCopied ? 'Copied!' : 'Copy link' }}</span>
                </button>
                <a :href="quickGiftUrl" class="btn-3d btn-3d--gold quick-mini-btn">
                  <span>Open</span>
                  <ArrowRight :size="14" />
                </a>
              </div>
            </div>

            <RouterLink to="/create" class="quick-customize-link">
              Want to pick specific toys &amp; write a postcard? Open Full Builder →
            </RouterLink>

            <div class="quick-divider"></div>

            <div class="quick-lookup-wrap">
              <span class="quick-lookup-hint">Got a gift link or code from a friend?</span>
              <form class="code-lookup" @submit.prevent="openGiftCode">
                <input
                  v-model="codeInput"
                  type="text"
                  placeholder="Enter code (e.g. JOLLY-8K3P9)"
                  aria-label="Enter gift code"
                  class="code-input"
                />
                <button type="submit" class="btn-3d btn-3d--mint code-go-btn">
                  <Search :size="16" />
                  <span>OPEN</span>
                </button>
              </form>
            </div>
          </aside>
        </div>
      </div>
    </section>

    <HeroStage @open-gift-bag="emit('openGiftBag')" />

    <!-- How It Works in 3 Easy Steps -->
    <section class="section-block scroll-reveal">
      <div class="container">
        <div class="section-header">
          <span class="section-pill">
            <Sparkles :size="15" />
            <span>HOW JOLLYCO WORKS</span>
          </span>
          <h2 class="section-title">SEND AN ONLINE GIFT IN 30 SECONDS</h2>
          <p class="section-desc">
            No sign-up, no shipping wait, and 100% free—pack interactive North Pole toys for your favorite kid!
          </p>
        </div>

        <div class="steps-grid">
          <article class="step-card">
            <span class="step-num">1</span>
            <h3>Pack Free Digital Toys</h3>
            <p>Choose up to 3 playable toys—Crystal Snowglobe, Music Box, Fireworks Cannon &amp; Talking Bear.</p>
          </article>
          <article class="step-card">
            <span class="step-num">2</span>
            <h3>Send Kid’s Private Link</h3>
            <p>Get a dedicated gift room link &amp; code (<code>JOLLY-XXXXX</code>) or download a Golden Gift Ticket.</p>
          </article>
          <article class="step-card">
            <span class="step-num">3</span>
            <h3>Unwrap &amp; Play Together</h3>
            <p>Kids open their custom page, play with every toy, read family cheer, and open the 24-Day Chalet.</p>
          </article>
        </div>

        <div class="home-cta-box">
          <RouterLink to="/create" class="btn-3d btn-3d--primary">
            <Gift :size="18" />
            <span>PACK A FREE GIFT NOW</span>
            <ArrowRight :size="18" />
          </RouterLink>

          <RouterLink to="/gift/JOLLY-8K3P9" class="btn-3d btn-3d--gold">
            <Sparkles :size="18" />
            <span>TRY DEMO GIFT ROOM (LEO)</span>
          </RouterLink>
        </div>

        <article class="seo-editorial-card">
          <h2>Why Families Love ChristmasGiftBox &amp; Our 24-Day Virtual Advent Calendar</h2>
          <p>
            <strong>ChristmasGiftBox</strong> (<strong>christmasgiftbox.org</strong>) brings together a live
            <RouterLink to="/christmas-countdown">Christmas countdown</RouterLink>, a 24-day interactive
            <RouterLink to="/calendar">virtual Advent calendar for kids</RouterLink>, and a free online
            <RouterLink to="/create">Christmas gift box builder</RouterLink> in one family-friendly browser experience. Whether relatives live across town or across the country, grandparents, aunts, uncles, and parents can send a personalized <strong>Christmas gift box</strong> link in 30 seconds without creating an account or downloading an app.
          </p>
          <p>
            Every daily door on <strong>ChristmasGiftBox</strong> from <RouterLink to="/door/1">December 1</RouterLink> through
            <RouterLink to="/door/24">December 24</RouterLink> reveals an illustrated North Pole keepsake, story card, or winter effect—from swirling snowstorms and northern lights to grand fireworks. When you wrap a custom <strong>Christmas gift box</strong>, kids can unbox playable web toys including a shakeable Crystal Snowglobe, a 3-song North Pole Music Box, a Sky Fireworks Cannon, and Talking Barnaby Bear, while relatives add warm wishes to the child’s private cheer board inside their <strong>Christmas gift box</strong> room.
          </p>
          <p>
            At <strong>christmasgiftbox.org</strong>, we design every <strong>Christmas gift box</strong> page with child safety in mind: personal gift rooms use strict <code>noindex</code> privacy protection, no login or email is ever collected, and our free <strong>Christmas gift box</strong> experience is supported only by non-personalized ads. Read our
            <RouterLink to="/parents">Parents Guide</RouterLink> and
            <RouterLink to="/privacy">Privacy Policy</RouterLink> for full details.
          </p>
        </article>
      </div>
    </section>

    <AdBanner slot-id="top-banner" :ad-slot="topAdSlot" />

    <AdNetworkBanner />

    <FaqSection />
  </div>
</template>

<style scoped>
.steps-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.15rem;
  margin-bottom: 1.75rem;
}

@media (min-width: 780px) {
  .steps-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.step-card {
  padding: 1.35rem;
  border-radius: 24px;
  background: var(--card-cream);
  color: var(--ink-dark);
  border: 3px solid rgba(255, 200, 61, 0.6);
  box-shadow: 0 14px 32px rgba(0, 0, 0, 0.28);
}

.step-num {
  display: inline-grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: #e62e3d;
  color: #fff6e5;
  font-family: var(--font-display);
  font-weight: 800;
  margin-bottom: 0.65rem;
}

.step-card h3 {
  margin: 0 0 0.45rem;
  font-family: var(--font-display);
  font-size: 1.16rem;
}

.step-card p {
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.55;
  color: #4a406e;
}

.step-card code {
  background: #ffe9c7;
  padding: 0.1rem 0.35rem;
  border-radius: 6px;
  color: #c1121f;
  font-weight: 800;
}

.home-cta-box {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.85rem;
  padding: 1.25rem;
  border-radius: 24px;
  background: rgba(20, 58, 82, 0.55);
  border: 2px solid rgba(46, 242, 201, 0.35);
}

.code-lookup {
  display: flex;
  gap: 0.45rem;
  flex: 1 1 280px;
  max-width: 380px;
}

.code-input {
  flex: 1;
  min-width: 0;
  padding: 0.68rem 1rem;
  border-radius: 999px;
  border: 2px solid rgba(255, 200, 61, 0.5);
  background: #fff6e5;
  color: var(--ink-dark);
  font-size: 0.86rem;
  font-weight: 700;
}

.code-go-btn {
  padding: 0.68rem 1.15rem;
}

.home-first-screen {
  min-height: 100svh;
  padding-top: 5.25rem;
  padding-bottom: 2.5rem;
}

.first-screen-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.35rem;
  align-items: start;
}

@media (min-width: 960px) {
  .home-first-screen {
    display: flex;
    align-items: center;
    padding-top: 5.5rem;
    padding-bottom: 2.5rem;
  }

  .first-screen-grid {
    grid-template-columns: 1.35fr 0.85fr;
  }
}

.first-screen-left {
  min-width: 0;
}

.quick-card {
  background: var(--card-cream);
  color: var(--ink-dark);
  border: 3px solid var(--accent-gold);
  border-radius: 24px;
  padding: 1.25rem;
  box-shadow: 0 20px 44px rgba(4, 10, 28, 0.45);
  display: grid;
  gap: 0.85rem;
}

.quick-lead {
  margin: 0;
  font-size: 0.88rem;
  line-height: 1.5;
  color: #3d2c20;
  font-weight: 600;
}

.quick-form {
  display: grid;
  gap: 0.72rem;
}

.quick-label {
  display: grid;
  gap: 0.28rem;
  font-size: 0.78rem;
  font-weight: 800;
  color: #4b3526;
}

.quick-input {
  width: 100%;
  min-width: 0;
  padding: 0.62rem 0.85rem;
  border-radius: 12px;
  border: 2px solid rgba(92, 46, 31, 0.22);
  background: #ffffff;
  color: var(--ink-dark);
  font-size: 0.88rem;
  font-weight: 700;
}

.quick-style-block {
  display: grid;
  gap: 0.35rem;
}

.quick-style-title {
  font-size: 0.78rem;
  font-weight: 800;
  color: #4b3526;
}

.quick-style-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.42rem;
}

.style-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.4rem 0.72rem;
  border-radius: 999px;
  border: 2px solid rgba(92, 46, 31, 0.2);
  background: #ffffff;
  color: var(--ink-dark);
  font-size: 0.76rem;
  font-weight: 800;
  cursor: pointer;
  transition: transform 0.14s ease, border-color 0.14s ease, background 0.14s ease;
}

.style-pill:hover {
  transform: translateY(-1px);
  border-color: var(--accent-red);
}

.style-pill--active {
  background: var(--ink-dark);
  color: #fff6e5;
  border-color: var(--accent-red);
}

.quick-submit {
  width: 100%;
  justify-content: center;
  padding: 0.78rem 1.1rem;
  font-size: 0.94rem;
}

.quick-result {
  display: grid;
  gap: 0.5rem;
  padding: 0.7rem;
  border-radius: 14px;
  background: rgba(20, 58, 82, 0.08);
  border: 1.5px dashed rgba(20, 58, 82, 0.35);
}

.quick-url {
  width: 100%;
  min-width: 0;
  padding: 0.45rem 0.65rem;
  border-radius: 8px;
  border: 1px solid rgba(20, 58, 82, 0.25);
  background: #ffffff;
  color: var(--ink-dark);
  font-size: 0.76rem;
  font-weight: 700;
}

.quick-result-actions {
  display: flex;
  gap: 0.5rem;
}

.quick-mini-btn {
  flex: 1;
  justify-content: center;
  padding: 0.48rem 0.75rem;
  font-size: 0.78rem;
}

.quick-customize-link {
  text-align: center;
  font-size: 0.78rem;
  font-weight: 800;
  color: var(--accent-red);
  text-decoration: underline;
}

.quick-divider {
  height: 1px;
  background: rgba(92, 46, 31, 0.16);
}

.quick-lookup-wrap {
  display: grid;
  gap: 0.45rem;
}

.quick-lookup-hint {
  font-size: 0.78rem;
  font-weight: 700;
  color: #4b3526;
}

.seo-editorial-card {
  margin-top: 2rem;
  padding: 1.6rem 1.8rem;
  border-radius: 24px;
  background: rgba(11, 20, 48, 0.72);
  border: 2px solid rgba(255, 200, 61, 0.35);
  color: rgba(255, 246, 229, 0.92);
  display: grid;
  gap: 0.85rem;
}

.seo-editorial-card h2 {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.2rem, 2.5vw, 1.55rem);
  color: var(--accent-gold);
}

.seo-editorial-card p {
  margin: 0;
  font-size: 0.94rem;
  line-height: 1.65;
}

.seo-editorial-card a {
  color: var(--accent-mint);
  font-weight: 700;
  text-decoration: underline;
}
</style>
