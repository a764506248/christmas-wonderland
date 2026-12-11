<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { Calendar, Gift, Sparkles } from 'lucide-vue-next';
import { CALENDAR_DOORS } from '../data/calendarDoors';

interface CountdownState {
  days: string;
  ceilDays: number;
  hours: string;
  mins: string;
  secs: string;
  totalHours: number;
  eveDays: number;
  newYearDays: number;
  targetYear: number;
  christmasWeekday: string;
}

function formatDays(n: number): string {
  return n === 1 ? '1 day' : `${n} days`;
}

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

function computeCountdown(): CountdownState {
  const now = new Date();
  let year = now.getFullYear();
  let xmas = new Date(year, 11, 25, 0, 0, 0);
  if (now.getTime() > xmas.getTime()) {
    year += 1;
    xmas = new Date(year, 11, 25, 0, 0, 0);
  }
  const eve = new Date(year, 11, 24, 0, 0, 0);
  const ny = new Date(year + 1, 0, 1, 0, 0, 0);

  const diff = Math.max(0, xmas.getTime() - now.getTime());
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  const pad = (n: number) => String(n).padStart(2, '0');
  return {
    days: String(d),
    ceilDays: Math.max(0, Math.ceil(diff / 86400000)),
    hours: pad(h),
    mins: pad(m),
    secs: pad(s),
    totalHours: Math.floor(diff / 3600000),
    eveDays: Math.max(0, Math.ceil((eve.getTime() - now.getTime()) / 86400000)),
    newYearDays: Math.max(0, Math.ceil((ny.getTime() - now.getTime()) / 86400000)),
    targetYear: year,
    christmasWeekday: WEEKDAYS[xmas.getDay()],
  };
}

const countdown = ref<CountdownState>(computeCountdown());
let timer: number | undefined;

const decemberRows = computed(() => {
  const yr = countdown.value.targetYear;
  return Array.from({ length: 25 }, (_, i) => {
    const day = i + 1;
    const dateObj = new Date(yr, 11, day);
    return {
      day,
      dateLabel: `December ${day}, ${yr}`,
      weekday: WEEKDAYS[dateObj.getDay()],
      daysLeft: 25 - day,
      door: CALENDAR_DOORS.find((d) => d.id === day),
    };
  });
});

const COUNTDOWN_FAQS = [
  {
    q: 'What day of the week is Christmas 2026?',
    a: 'Christmas Day in 2026 falls on Friday, December 25, 2026. Christmas Eve falls on Thursday, December 24, 2026, making it a long holiday weekend for families and schools across the United States.',
  },
  {
    q: 'How does the ChristmasGiftBox countdown clock calculate the remaining time?',
    a: 'Our countdown clock automatically compares your current local device time against midnight on December 25, updating every second so kids and parents see the exact days, hours, minutes, and seconds left until Christmas morning.',
  },
  {
    q: 'How many days are there between December 1 and Christmas Day?',
    a: 'From the start of December 1 to Christmas Day on December 25, there are 24 full days—which is why traditional Advent calendars feature 24 numbered doors from December 1 through Christmas Eve on December 24.',
  },
  {
    q: 'When is Christmas Eve and New Year’s Day after Christmas?',
    a: 'Christmas Eve is always December 24 (one sleep before Christmas Day), and New Year’s Day arrives exactly seven days later on January 1. Both milestones are tracked automatically on this page.',
  },
  {
    q: 'How can kids celebrate each day of the Christmas countdown?',
    a: 'Kids can open one illustrated door every day in our 24-Day Virtual Advent Calendar, catch falling presents from Santa’s Turbo Sleigh, listen to classic holiday music, or open a personalized digital Christmas gift box from relatives.',
  },
  {
    q: 'Is ChristmasGiftBox free and safe for children to use?',
    a: 'Yes. ChristmasGiftBox is 100% free to play in any web browser with no login, no email registration, and no app download required. Personalized gift rooms are hidden from search engines with noindex privacy protection.',
  },
  {
    q: 'Can grandparents and friends send a gift link from this countdown?',
    a: 'Yes! Visit our Gift Box Builder to pick up to three interactive web toys—such as the Crystal Snowglobe, North Pole Music Box, Fireworks Cannon, and Talking Barnaby Bear—and share a private link in 30 seconds.',
  },
];

onMounted(() => {
  timer = window.setInterval(() => {
    countdown.value = computeCountdown();
  }, 1000);
});

onUnmounted(() => {
  if (timer) window.clearInterval(timer);
});
</script>

<template>
  <div class="subpage-wrap">
    <div class="container">
      <section class="hero-card">
        <span class="section-pill">
          <Sparkles :size="15" />
          <span>LIVE NORTH POLE CLOCK</span>
        </span>
        <h1 class="page-h1 text-3d-extrude">
          HOW MANY DAYS UNTIL CHRISTMAS {{ countdown.targetYear }}?
        </h1>
        <p class="page-lead">
          There are <strong>{{ formatDays(countdown.ceilDays) }}</strong> ({{ countdown.days }} days, {{ countdown.hours }} hours remaining) until Christmas Day on
          <strong>{{ countdown.christmasWeekday }}, December 25, {{ countdown.targetYear }}</strong>. Watch the live clock update automatically every day and second, check our December countdown table, or unwrap a daily Advent door!
        </p>

        <div class="countdown-board" aria-label="Live countdown to December 25">
          <div class="count-card">
            <span class="count-num">{{ countdown.days }}</span>
            <span class="count-unit">DAYS</span>
          </div>
          <span class="count-sep" aria-hidden="true">:</span>
          <div class="count-card">
            <span class="count-num">{{ countdown.hours }}</span>
            <span class="count-unit">HOURS</span>
          </div>
          <span class="count-sep" aria-hidden="true">:</span>
          <div class="count-card">
            <span class="count-num">{{ countdown.mins }}</span>
            <span class="count-unit">MINUTES</span>
          </div>
          <span class="count-sep" aria-hidden="true">:</span>
          <div class="count-card count-card--mint">
            <span class="count-num">{{ countdown.secs }}</span>
            <span class="count-unit">SECONDS</span>
          </div>
        </div>

        <div class="cta-row">
          <RouterLink to="/calendar" class="btn-3d btn-3d--gold">
            <Calendar :size="17" />
            <span>OPEN 24-DAY ADVENT CALENDAR</span>
          </RouterLink>
          <RouterLink to="/create" class="btn-3d btn-3d--primary">
            <Gift :size="17" />
            <span>SEND A FREE GIFT BOX</span>
          </RouterLink>
        </div>
      </section>

      <section class="tool-card">
        <h2>Christmas Eve &amp; New Year’s Day Countdown</h2>
        <p class="card-sub">
          Families often celebrate across the whole holiday week. Here is how close we are to Christmas Eve and New Year’s Day:
        </p>
        <div class="mini-milestones">
          <div class="milestone-box">
            <strong>{{ formatDays(countdown.eveDays) }}</strong>
            <span>Until Christmas Eve (Thu, Dec 24, {{ countdown.targetYear }})</span>
          </div>
          <div class="milestone-box">
            <strong>{{ formatDays(countdown.ceilDays) }}</strong>
            <span>Until Christmas Day (Fri, Dec 25, {{ countdown.targetYear }})</span>
          </div>
          <div class="milestone-box">
            <strong>{{ formatDays(countdown.newYearDays) }}</strong>
            <span>Until New Year’s Day (Fri, Jan 1, {{ countdown.targetYear + 1 }})</span>
          </div>
        </div>
      </section>

      <section class="tool-card">
        <h2>December 1–25 Daily Christmas Countdown Table</h2>
        <p class="card-sub">
          Every date in December {{ countdown.targetYear }} with its day of the week, sleeps remaining until Christmas Day, and direct link to that day’s Advent surprise:
        </p>
        <div class="table-wrap">
          <table class="dec-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Weekday</th>
                <th>Days Left</th>
                <th>Advent Surprise</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in decemberRows" :key="row.day">
                <td>{{ row.dateLabel }}</td>
                <td>{{ row.weekday }}</td>
                <td>{{ row.daysLeft === 0 ? 'Christmas Day!' : formatDays(row.daysLeft) }}</td>
                <td>
                  <RouterLink v-if="row.door" :to="`/door/${row.day}`" class="table-door-link">
                    {{ row.door.sticker }} Day {{ row.day }}: {{ row.door.title }}
                  </RouterLink>
                  <span v-else>🎄 Merry Christmas!</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="tool-card">
        <h2>Explore All 24 Days of Christmas Surprises</h2>
        <p class="card-sub">Jump directly to any Advent day from December 1 to December 24:</p>
        <div class="doors-links-grid">
          <RouterLink
            v-for="door in CALENDAR_DOORS"
            :key="door.id"
            :to="`/door/${door.id}`"
            class="door-link-chip"
          >
            <span>{{ door.sticker }}</span>
            <span>Day {{ door.id }}: {{ door.title }}</span>
          </RouterLink>
        </div>
      </section>

      <section class="tool-card">
        <h2>Fun Ways for Kids &amp; Families to Count Down to Christmas</h2>
        <p>
          Counting down the days until Christmas is one of the brightest parts of December for children. Instead of waiting passively for December 25, families can pair this live Christmas countdown with small daily rituals that build excitement throughout the month. Opening one digital door each morning takes less than a minute and gives kids a short festive story, collectible artwork, or a playful snowstorm animation right in the browser.
        </p>
        <p>
          For relatives who live in another city or state, sending a personalized online gift box on ChristmasGiftBox is an easy way to stay part of a child’s holiday countdown. Parents, aunts, uncles, and grandparents can pick interactive toys—such as the Crystal Snowglobe, North Pole Music Box, Sky Fireworks Cannon, and Talking Barnaby Bear—and write a custom holiday postcard without signing up or downloading any app.
        </p>
        <p>
          Whether you are checking how many sleeps remain until Christmas Eve, playing classic carols like Jingle Bells and Silent Night, or catching falling presents from Santa’s Turbo Sleigh, every feature on christmasgiftbox.org is free, mobile-friendly, and designed for shared family smiles.
        </p>
      </section>

      <section class="tool-card">
        <h2>Christmas Countdown FAQ</h2>
        <div class="faq-stack">
          <article v-for="item in COUNTDOWN_FAQS" :key="item.q" class="faq-row">
            <h3>{{ item.q }}</h3>
            <p>{{ item.a }}</p>
          </article>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.subpage-wrap {
  padding-top: 6rem;
  padding-bottom: 3rem;
}

.hero-card {
  text-align: center;
  max-width: 860px;
  margin-inline: auto;
  padding: 2rem 1.4rem;
  border-radius: 26px;
  background: rgba(11, 20, 48, 0.78);
  border: 2px solid rgba(255, 200, 61, 0.45);
  box-shadow: 0 22px 48px rgba(4, 10, 28, 0.48);
}

.page-h1 {
  margin: 0.75rem 0 0.6rem;
  font-size: clamp(1.8rem, 4.2vw, 2.85rem);
  line-height: 1.08;
}

.page-lead {
  max-width: 660px;
  margin: 0 auto 1.4rem;
  color: rgba(255, 246, 229, 0.9);
  font-size: 0.98rem;
  line-height: 1.6;
}

.countdown-board {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  flex-wrap: wrap;
  justify-content: center;
  margin-bottom: 1.5rem;
}

.count-card {
  min-width: 72px;
  padding: 0.75rem 0.9rem;
  border-radius: 16px;
  background: var(--card-cream);
  color: var(--ink-dark);
  border: 2.5px solid var(--accent-gold);
  display: grid;
  gap: 0.15rem;
}

.count-card--mint {
  border-color: var(--accent-mint);
}

.count-num {
  font-family: var(--font-display);
  font-size: 1.75rem;
  font-weight: 800;
  line-height: 1;
}

.count-unit {
  font-size: 0.68rem;
  font-weight: 800;
  letter-spacing: 0.06em;
  opacity: 0.78;
}

.count-sep {
  font-family: var(--font-display);
  font-size: 1.5rem;
  font-weight: 800;
  color: var(--accent-gold);
}

.cta-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem;
}

.tool-card {
  margin-top: 1.6rem;
  padding: 1.5rem;
  border-radius: 24px;
  background: var(--card-cream);
  color: var(--ink-dark);
  border: 2.5px solid var(--accent-gold);
}

.tool-card h2 {
  margin: 0 0 0.45rem;
  font-family: var(--font-display);
  font-size: 1.35rem;
}

.tool-card p {
  margin: 0 0 0.85rem;
  font-size: 0.94rem;
  line-height: 1.62;
  color: #3d2c20;
}

.tool-card p:last-child {
  margin-bottom: 0;
}

.card-sub {
  color: #4b3526;
}

.mini-milestones {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
  gap: 0.85rem;
}

.milestone-box {
  padding: 1rem;
  border-radius: 16px;
  background: #ffffff;
  border: 1.5px solid rgba(92, 46, 31, 0.2);
  display: grid;
  gap: 0.25rem;
}

.milestone-box strong {
  font-family: var(--font-display);
  font-size: 1.35rem;
  color: var(--accent-red);
}

.milestone-box span {
  font-size: 0.85rem;
  color: #4b3526;
  font-weight: 600;
}

.table-wrap {
  overflow-x: auto;
}

.dec-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.88rem;
}

.dec-table th,
.dec-table td {
  padding: 0.55rem 0.7rem;
  border-bottom: 1px solid rgba(92, 46, 31, 0.14);
  text-align: left;
}

.dec-table th {
  font-weight: 800;
  color: var(--ink-dark);
}

.table-door-link {
  color: var(--accent-red);
  font-weight: 700;
  text-decoration: none;
}

.table-door-link:hover {
  text-decoration: underline;
}

.doors-links-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 0.6rem;
}

.door-link-chip {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.6rem 0.8rem;
  border-radius: 12px;
  background: #ffffff;
  border: 1.5px solid rgba(92, 46, 31, 0.2);
  color: var(--ink-dark);
  text-decoration: none;
  font-size: 0.84rem;
  font-weight: 700;
}

.door-link-chip:hover {
  border-color: var(--accent-red);
}

.faq-stack {
  display: grid;
  gap: 0.85rem;
}

.faq-row {
  padding: 0.95rem 1.05rem;
  border-radius: 14px;
  background: #ffffff;
  border: 1.5px solid rgba(92, 46, 31, 0.16);
}

.faq-row h3 {
  margin: 0 0 0.35rem;
  font-size: 1rem;
  color: var(--ink-dark);
}

.faq-row p {
  margin: 0;
  font-size: 0.88rem;
  color: #4b3526;
}
</style>
