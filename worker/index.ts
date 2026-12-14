import { CALENDAR_DOORS } from '../src/data/calendarDoors';
import { getDoorEnrichment, getRelatedDoors } from '../src/data/doorDetails';
import {
  BLOG_ARTICLES,
  BLOG_ARTICLE_LIST,
  FOOTER_LINK_GROUPS,
  type BlogSlug,
} from '../src/data/blogArticles';

interface Env {
  DB: D1Database;
  ASSETS: Fetcher;
}

interface CalendarRow {
  code: string;
  owner_name: string;
  theme: string;
  opened_ids: string;
  wish: string;
  gifts_count: number;
  created_at: string;
}

interface WishRow {
  id: string;
  calendar_code: string | null;
  author: string;
  sticker: string;
  text: string;
  wrap_style: string;
  likes: number;
  created_at: string;
}

interface GiftRow {
  code: string;
  child_name: string;
  sender_name: string;
  theme: string;
  toys: string;
  sticker: string;
  note: string;
  include_calendar: number;
  created_at: string;
}

interface GiftNoteRow {
  id: string;
  gift_code: string;
  author: string;
  sticker: string;
  text: string;
  created_at: string;
}

const VALID_THEMES = new Set(['aurora', 'gingerbread', 'candy', 'royal']);
const VALID_WRAPS = new Set(['classic', 'gold', 'frosted', 'aurora']);
const VALID_TOYS = new Set(['snowglobe', 'musicbox', 'fireworks', 'polarbear']);

const INITIAL_SEED_WISHES = [
  {
    id: 'w-seed-1',
    author: 'Maya K., Chicago',
    sticker: '🎄',
    text: 'My #1 wish for 2027 is more cozy snow days, hot cocoa, and road trips with my best friends!',
    wrapStyle: 'gold',
    likes: 24,
  },
  {
    id: 'w-seed-2',
    author: 'Liam T., Austin',
    sticker: '⛄',
    text: 'Shoutout to my favorite person, Mom, for baking 400 gingerbread cookies every December!',
    wrapStyle: 'aurora',
    likes: 19,
  },
  {
    id: 'w-seed-3',
    author: 'Chloe R., Seattle',
    sticker: '🎁',
    text: 'Sending North Pole magic to everyone working retail this holiday season. You’re the real MVPs!',
    wrapStyle: 'frosted',
    likes: 42,
  },
];

let schemaReady = false;

async function ensureSchema(db: D1Database): Promise<void> {
  if (schemaReady) return;
  await db.batch([
    db.prepare(
      `CREATE TABLE IF NOT EXISTS calendars (
        code TEXT PRIMARY KEY,
        owner_name TEXT NOT NULL,
        theme TEXT NOT NULL DEFAULT 'aurora',
        opened_ids TEXT NOT NULL DEFAULT '[1,2,3,4]',
        wish TEXT NOT NULL DEFAULT '',
        gifts_count INTEGER NOT NULL DEFAULT 0,
        created_at TEXT NOT NULL
      )`
    ),
    db.prepare(
      `CREATE TABLE IF NOT EXISTS wishes (
        id TEXT PRIMARY KEY,
        calendar_code TEXT,
        author TEXT NOT NULL,
        sticker TEXT NOT NULL,
        text TEXT NOT NULL,
        wrap_style TEXT NOT NULL DEFAULT 'gold',
        likes INTEGER NOT NULL DEFAULT 1,
        created_at TEXT NOT NULL
      )`
    ),
    db.prepare(
      `CREATE TABLE IF NOT EXISTS gifts (
        code TEXT PRIMARY KEY,
        child_name TEXT NOT NULL,
        sender_name TEXT NOT NULL,
        theme TEXT NOT NULL DEFAULT 'aurora',
        toys TEXT NOT NULL DEFAULT '["snowglobe","musicbox","fireworks"]',
        sticker TEXT NOT NULL DEFAULT '🦌',
        note TEXT NOT NULL DEFAULT '',
        include_calendar INTEGER NOT NULL DEFAULT 1,
        created_at TEXT NOT NULL
      )`
    ),
    db.prepare(
      `CREATE TABLE IF NOT EXISTS gift_notes (
        id TEXT PRIMARY KEY,
        gift_code TEXT NOT NULL,
        author TEXT NOT NULL,
        sticker TEXT NOT NULL DEFAULT '🎄',
        text TEXT NOT NULL,
        created_at TEXT NOT NULL
      )`
    ),
  ]);

  const countRow = await db.prepare('SELECT COUNT(*) AS cnt FROM wishes').first<{ cnt: number }>();
  if (!countRow || countRow.cnt === 0) {
    const baseTime = Date.now();
    const stmts = INITIAL_SEED_WISHES.map((w, idx) =>
      db
        .prepare(
          'INSERT OR IGNORE INTO wishes (id, calendar_code, author, sticker, text, wrap_style, likes, created_at) VALUES (?1, NULL, ?2, ?3, ?4, ?5, ?6, ?7)'
        )
        .bind(w.id, w.author, w.sticker, w.text, w.wrapStyle, w.likes, new Date(baseTime - idx * 3600000).toISOString())
    );
    await db.batch(stmts);
  }

  // Seed demo gift JOLLY-8K3P9 for Leo so /gift/JOLLY-8K3P9 works immediately
  await db
    .prepare(
      'INSERT OR IGNORE INTO gifts (code, child_name, sender_name, theme, toys, sticker, note, include_calendar, created_at) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, 1, ?8)'
    )
    .bind(
      'JOLLY-8K3P9',
      'Leo',
      'Aunt Sarah & Uncle Mike',
      'aurora',
      JSON.stringify(['snowglobe', 'musicbox', 'fireworks']),
      '🦌',
      "Dear Leo, You made Santa's Nice List for being the kindest big brother this year! Tap all your North Pole toys below to play!",
      new Date().toISOString()
    )
    .run();

  const noteCount = await db
    .prepare('SELECT COUNT(*) AS cnt FROM gift_notes WHERE gift_code = ?1')
    .bind('JOLLY-8K3P9')
    .first<{ cnt: number }>();
  if (!noteCount || noteCount.cnt === 0) {
    await db.batch([
      db
        .prepare(
          'INSERT OR IGNORE INTO gift_notes (id, gift_code, author, sticker, text, created_at) VALUES (?1, ?2, ?3, ?4, ?5, ?6)'
        )
        .bind('gn-1', 'JOLLY-8K3P9', 'Grandma Rose', '🍪', 'So proud of you, Leo! Save me a gingerbread cookie!', new Date().toISOString()),
      db
        .prepare(
          'INSERT OR IGNORE INTO gift_notes (id, gift_code, author, sticker, text, created_at) VALUES (?1, ?2, ?3, ?4, ?5, ?6)'
        )
        .bind('gn-2', 'JOLLY-8K3P9', 'Uncle Dan', '⭐', 'Have the best Christmas ever, buddy!', new Date().toISOString()),
      db
        .prepare(
          'INSERT OR IGNORE INTO gift_notes (id, gift_code, author, sticker, text, created_at) VALUES (?1, ?2, ?3, ?4, ?5, ?6)'
        )
        .bind('gn-3', 'JOLLY-8K3P9', 'Cousin Maya', '❄️', "Let's build a giant snowman soon!", new Date().toISOString()),
    ]);
  }

  schemaReady = true;
}

function jsonResponse(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

function generateShortCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 5; i++) {
    suffix += chars[(Math.random() * chars.length) | 0];
  }
  return `JOLLY-${suffix}`;
}

function formatWish(row: WishRow) {
  return {
    id: row.id,
    calendarCode: row.calendar_code,
    author: row.author,
    sticker: row.sticker,
    text: row.text,
    wrapStyle: VALID_WRAPS.has(row.wrap_style) ? row.wrap_style : 'gold',
    likes: row.likes,
    createdAt: row.created_at,
  };
}

function formatGift(row: GiftRow) {
  let toys: string[] = ['snowglobe', 'musicbox', 'fireworks'];
  try {
    const arr = JSON.parse(row.toys);
    if (Array.isArray(arr) && arr.length > 0) {
      toys = arr.filter((t) => typeof t === 'string' && VALID_TOYS.has(t));
    }
  } catch {
    // fallback
  }
  return {
    code: row.code,
    childName: row.child_name,
    senderName: row.sender_name,
    theme: VALID_THEMES.has(row.theme) ? row.theme : 'aurora',
    toys,
    sticker: row.sticker,
    note: row.note,
    includeCalendar: Boolean(row.include_calendar),
    createdAt: row.created_at,
  };
}

interface SeoMeta {
  title: string;
  description: string;
  robots: string;
  canonical: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  ssrBodyHtml: string;
}

const SITE_ORIGIN = 'https://christmasgiftbox.org';
const OG_IMAGE_URL = `${SITE_ORIGIN}/hero-north-pole.png`;

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Door pages share one canonical concept — a 24 days of Christmas advent calendar.
 * Keep the phrase consistent across all 24 titles/descriptions so the cluster
 * reinforces a single search intent instead of 24 unrelated toy pages.
 */
function doorSeo(doorId: number, doorTitle: string, subtitle: string) {
  const shortTitle = doorTitle.length > 22 ? `${doorTitle.slice(0, 21).trimEnd()}…` : doorTitle;
  return {
    title: `Day ${doorId}: ${shortTitle} | 24-Day Advent Calendar`,
    description:
      `Day ${doorId} of a free 24 days of Christmas advent calendar: ${doorTitle}. ${subtitle}. ` +
      `No sign-up — open all 24 doors on ChristmasGiftBox.`,
  };
}

const SSR_FOOTER_NAV = `<nav aria-label="ChristmasGiftBox guides and site navigation">${FOOTER_LINK_GROUPS.map(
  (group) =>
    `<section><h3>${escapeHtml(group.heading)}</h3><ul>${group.links
      .map((link) => `<li><a href="${link.to}">${escapeHtml(link.label)}</a></li>`)
      .join('')}</ul></section>`
).join('')}</nav>`;

const SSR_HOME_EDITORIAL = `
  <section>
    <h2>Why Families Love ChristmasGiftBox &amp; Our 24-Day Virtual Advent Calendar</h2>
    <p><strong>ChristmasGiftBox</strong> (christmasgiftbox.org) brings together a live <a href="/christmas-countdown">Christmas countdown</a>, a 24-day interactive <a href="/calendar">virtual Advent calendar for kids</a>, and a free <a href="/create">online Christmas gift box builder</a> in one family-friendly browser experience. Grandparents, parents, and relatives can send a personalized Christmas gift box link in 30 seconds without creating an account or downloading an app.</p>
    <p>Every daily door on ChristmasGiftBox from <a href="/door/1">December 1</a> through <a href="/door/24">December 24</a> reveals an illustrated North Pole keepsake, story card, or winter effect—from swirling snowstorms and northern lights to grand fireworks. When you wrap a custom Christmas gift box, kids can unbox playable web toys including a shakeable Crystal Snowglobe, a 3-song North Pole Music Box, a Sky Fireworks Cannon, and Talking Barnaby Bear, while relatives add warm wishes to the child's private cheer board inside their Christmas gift box room.</p>
    <p>At christmasgiftbox.org, every Christmas gift box page is built with child safety in mind: personal gift rooms use strict noindex privacy protection, no login or email is ever collected, and our free Christmas gift box experience is supported only by non-personalized ads. Read our <a href="/parents">Parents Guide</a> and <a href="/privacy">Privacy Policy</a> for full details.</p>
    <p>Looking for a fuller explanation of the format? Our <a href="/online-advent-calendar">online advent calendar guide</a> compares the three kinds of countdown, explains how to choose a free and kid-safe option, and walks through setting up your own 24 doors.</p>
  </section>
  <section>
    <h2>Parents &amp; Gift-Givers FAQ</h2>
    <article><h3>How can I send a free Christmas gift box to kids on ChristmasGiftBox?</h3><p>Unwrap any of the 24 Advent Chalet doors, catch falling presents from Santa's Turbo Sleigh, write a festive wish, and generate a personalized Christmas gift box link you can send straight to kids and family.</p></article>
    <article><h3>Is ChristmasGiftBox safe for kids? Do we need to sign up or download an app?</h3><p>Yes! ChristmasGiftBox is 100% browser-based, family-safe, and uses only non-personalized ads. There is no account sign-up, no login, no app download, and no personal data collected.</p></article>
    <article><h3>How does the 24-Day Kids Advent Calendar &amp; Santa's Turbo Sleigh work?</h3><p>Kids can open a new illustrated gift door each day from December 1 to 24, and tap falling gifts dropped by Santa's flying sleigh to collect prizes in My Gift Bag.</p></article>
    <article><h3>Can kids listen to Christmas music and play on phones or tablets?</h3><p>Yes! Tap PLAY MUSIC in the top bar for built-in Christmas music box songs (Jingle Bells, We Wish You a Merry Christmas, Silent Night) on iPhone, iPad, Android, and desktop.</p></article>
  </section>
`;

function renderDoorsListHtml(): string {
  const items = CALENDAR_DOORS.map(
    (d) =>
      `<li><a href="/door/${d.id}">Day ${d.id}: ${escapeHtml(d.title)}</a> — ${escapeHtml(d.subtitle)}</li>`
  ).join('');
  return `<section><h2>24 Days of Christmas Advent Doors</h2><ul>${items}</ul></section>`;
}

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

function formatDays(n: number): string {
  return n === 1 ? '1 day' : `${n} days`;
}

function renderCountdownSsrHtml(): { html: string; year: number; ceilDays: number } {
  const now = new Date();
  let year = now.getUTCFullYear();
  let xmas = new Date(Date.UTC(year, 11, 25, 0, 0, 0));
  if (now.getTime() > xmas.getTime()) {
    year += 1;
    xmas = new Date(Date.UTC(year, 11, 25, 0, 0, 0));
  }
  const eve = new Date(Date.UTC(year, 11, 24, 0, 0, 0));
  const ny = new Date(Date.UTC(year + 1, 0, 1, 0, 0, 0));
  const diffMs = Math.max(0, xmas.getTime() - now.getTime());
  const wholeDays = Math.floor(diffMs / 86400000);
  const remHours = Math.floor((diffMs % 86400000) / 3600000);
  const ceilDays = Math.max(0, Math.ceil(diffMs / 86400000));
  const eveDays = Math.max(0, Math.ceil((eve.getTime() - now.getTime()) / 86400000));
  const nyDays = Math.max(0, Math.ceil((ny.getTime() - now.getTime()) / 86400000));
  const xmasWeekday = WEEKDAYS[xmas.getUTCDay()];

  const tableRows = Array.from({ length: 25 }, (_, i) => {
    const day = i + 1;
    const wd = WEEKDAYS[new Date(Date.UTC(year, 11, day)).getUTCDay()];
    const left = 25 - day;
    const door = CALENDAR_DOORS.find((d) => d.id === day);
    const doorCell = door
      ? `<a href="/door/${day}">Day ${day}: ${escapeHtml(door.title)}</a>`
      : 'Merry Christmas!';
    return `<tr><td>December ${day}, ${year}</td><td>${wd}</td><td>${left === 0 ? 'Christmas Day!' : formatDays(left)}</td><td>${doorCell}</td></tr>`;
  }).join('');

  const html = `<main>
    <h1>How Many Days Until Christmas ${year}? — Live Christmas Countdown</h1>
    <p>There are <strong>${formatDays(ceilDays)}</strong> (${wholeDays} days, ${remHours} hours remaining) until Christmas Day on <strong>${xmasWeekday}, December 25, ${year}</strong>. This clock recalculates automatically every day on our edge server and every second in your browser.</p>
    <section>
      <h2>Christmas Eve &amp; New Year's Day Countdown</h2>
      <p>Families celebrate across the whole holiday week. Right now there are <strong>${formatDays(eveDays)}</strong> until Christmas Eve (Thursday, December 24, ${year}), <strong>${formatDays(ceilDays)}</strong> until Christmas Day (${xmasWeekday}, December 25, ${year}), and <strong>${formatDays(nyDays)}</strong> until New Year's Day (January 1, ${year + 1}).</p>
    </section>
    <section>
      <h2>December 1–25 Daily Christmas Countdown Table</h2>
      <p>Every date in December ${year} with its day of the week, sleeps remaining until Christmas Day, and direct link to that day's Advent surprise:</p>
      <table><thead><tr><th>Date</th><th>Weekday</th><th>Days Left</th><th>Advent Surprise</th></tr></thead><tbody>${tableRows}</tbody></table>
    </section>
    ${renderDoorsListHtml()}
    <section>
      <h2>Fun Ways for Kids &amp; Families to Count Down to Christmas</h2>
      <p>Counting down the days until Christmas is one of the brightest parts of December for children. Instead of waiting passively for December 25, families can pair this live Christmas countdown with small daily rituals that build excitement throughout the month. Opening one digital door each morning takes less than a minute and gives kids a short festive story, collectible artwork, or a playful snowstorm animation right in the browser.</p>
      <p>For relatives who live in another city or state, sending a personalized online <a href="/create">Christmas gift box</a> on ChristmasGiftBox is an easy way to stay part of a child's holiday countdown. Parents, aunts, uncles, and grandparents can pick interactive toys—such as the Crystal Snowglobe, North Pole Music Box, Sky Fireworks Cannon, and Talking Barnaby Bear—and write a custom holiday postcard without signing up or downloading any app.</p>
      <p>Whether you are checking how many sleeps remain until Christmas Eve, playing classic carols like Jingle Bells and Silent Night, or catching falling presents from Santa's Turbo Sleigh, every feature on christmasgiftbox.org is free, mobile-friendly, and designed for shared family smiles.</p>
    </section>
    <section>
      <h2>Christmas Countdown FAQ</h2>
      <article><h3>What day of the week is Christmas ${year}?</h3><p>Christmas Day in ${year} falls on ${xmasWeekday}, December 25, ${year}. Christmas Eve falls on Thursday, December 24, ${year}, making it a long holiday weekend for families and schools across the United States.</p></article>
      <article><h3>How does the ChristmasGiftBox countdown clock calculate the remaining time?</h3><p>Our countdown clock automatically compares your current local device time against midnight on December 25, updating every second so kids and parents see the exact days, hours, minutes, and seconds left until Christmas morning.</p></article>
      <article><h3>How many days are there between December 1 and Christmas Day?</h3><p>From the start of December 1 to Christmas Day on December 25, there are 24 full days—which is why traditional Advent calendars feature 24 numbered doors from December 1 through Christmas Eve on December 24.</p></article>
      <article><h3>When is Christmas Eve and New Year's Day after Christmas?</h3><p>Christmas Eve is always December 24 (one sleep before Christmas Day), and New Year's Day arrives exactly seven days later on January 1. Both milestones are tracked automatically on this page.</p></article>
      <article><h3>How can kids celebrate each day of the Christmas countdown?</h3><p>Kids can open one illustrated door every day in our <a href="/calendar">24-Day Virtual Advent Calendar</a>, catch falling presents from Santa's Turbo Sleigh, listen to classic holiday music, or open a personalized digital Christmas gift box from relatives.</p></article>
      <article><h3>Is ChristmasGiftBox free and safe for children to use?</h3><p>Yes. ChristmasGiftBox is 100% free to play in any web browser with no login, no email registration, and no app download required. Personalized gift rooms are hidden from search engines with noindex privacy protection.</p></article>
      <article><h3>Can grandparents and friends send a gift link from this countdown?</h3><p>Yes! Visit our <a href="/create">Gift Box Builder</a> to pick up to three interactive web toys—such as the Crystal Snowglobe, North Pole Music Box, Fireworks Cannon, and Talking Barnaby Bear—and share a private link in 30 seconds.</p></article>
    </section>
    ${SSR_FOOTER_NAV}
  </main>`;

  return { html, year, ceilDays };
}

async function resolveSeoMeta(url: URL, env: Env): Promise<SeoMeta> {
  const { pathname, origin } = url;
  const canonicalOrigin = origin.includes('127.0.0.1') || origin.includes('localhost') ? origin : SITE_ORIGIN;

  if (pathname === '/christmas-countdown') {
    const cd = renderCountdownSsrHtml();
    return {
      title: `How Many Days Until Christmas ${cd.year}? | ChristmasGiftBox`,
      description: `There are ${formatDays(cd.ceilDays)} until Christmas ${cd.year} (Dec 25). Track the live Christmas countdown, December daily table, and 24 Advent doors.`,
      robots: 'index, follow, max-image-preview:large',
      canonical: `${canonicalOrigin}/christmas-countdown`,
      ogTitle: `How Many Days Until Christmas ${cd.year}? | ChristmasGiftBox`,
      ogDescription: `Live Christmas countdown (${formatDays(cd.ceilDays)} left), December daily table, and 24-day virtual Advent calendar.`,
      ogImage: OG_IMAGE_URL,
      ssrBodyHtml: cd.html,
    };
  }

  if (pathname === '/create') {
    return {
      title: 'Send a Free Online Christmas Gift Box | ChristmasGiftBox',
      description:
        'Pack playable North Pole toys, write a holiday postcard, and send a free online Christmas gift box link in 30 seconds. No login required.',
      robots: 'index, follow, max-image-preview:large',
      canonical: `${canonicalOrigin}/create`,
      ogTitle: 'Send a Free Online Christmas Gift Box | ChristmasGiftBox',
      ogDescription:
        'Pick playable North Pole toys, write a holiday card, and send a custom unboxing link to your favorite kid in 30 seconds!',
      ogImage: OG_IMAGE_URL,
      ssrBodyHtml: `<main><h1>PACK A MAGICAL GIFT BOX</h1><p>Pick playable North Pole toys, write a holiday card, and send a custom unboxing link to your favorite kid in 30 seconds!</p><section><h2>1. Who Is This Gift For?</h2><p>Enter the child's first name, sender name, and choose a wrapping paper theme: Northern Lights, Gingerbread, Candy Cane, or Velvet Gold.</p></section><section><h2>2. Pack Interactive Digital Toys (100% Free)</h2><ul><li><strong>Crystal Snowglobe</strong>: Shake the crystal dome to swirl enchanted snowflakes.</li><li><strong>North Pole Music Box</strong>: Plays classic Christmas melodies including Jingle Bells and Silent Night.</li><li><strong>Sky Fireworks Cannon</strong>: Blast colorful peppermint and gold fireworks into the night sky.</li><li><strong>Talking Polar Bear Plush</strong>: Tells silly North Pole jokes and sends snowy hugs.</li></ul></section><section><h2>3. Write Your Holiday Postcard &amp; Share</h2><p>Write a personal holiday message, optionally attach the 24-Day Mini Advent Calendar, and generate a dedicated Christmas gift box link (/gift/JOLLY-XXXXX) or Golden Gift Ticket PNG.</p></section>${SSR_FOOTER_NAV}</main>`,
    };
  }

  if (pathname === '/calendar') {
    return {
      title: '24-Day Christmas Gift Box Advent Calendar | ChristmasGiftBox',
      description:
        'Open 24 illustrated Christmas gift box Advent doors, unlock free digital keepsakes, and explore daily holiday surprises from Dec 1 to 24.',
      robots: 'index, follow, max-image-preview:large',
      canonical: `${canonicalOrigin}/calendar`,
      ogTitle: '24-Day Christmas Gift Box Advent Calendar | ChristmasGiftBox',
      ogDescription:
        'Open 24 illustrated Advent calendar doors and collect free digital North Pole keepsakes from December 1 to 24.',
      ogImage: OG_IMAGE_URL,
      ssrBodyHtml: `<main><h1>24-Day Virtual Advent Calendar for Kids</h1><p>Open a new illustrated North Pole door every day from December 1 to December 24, collect digital keepsakes, and trigger snowstorms or fireworks.</p>${renderDoorsListHtml()}${SSR_FOOTER_NAV}</main>`,
    };
  }

  const doorMatch = pathname.match(/^\/door\/([0-9]+)$/);
  if (doorMatch) {
    const id = Number(doorMatch[1]);
    const door = CALENDAR_DOORS.find((d) => d.id === id) ?? CALENDAR_DOORS[0];
    const enrichment = getDoorEnrichment(door.id);
    const related = getRelatedDoors(door)
      .map((rd) => `<li><a href="/door/${rd.id}">Day ${rd.id}: ${escapeHtml(rd.title)}</a></li>`)
      .join('');
    const prev = door.id > 1 ? door.id - 1 : 24;
    const next = door.id < 24 ? door.id + 1 : 1;
    const { title, description: desc } = doorSeo(door.id, door.title, door.subtitle);
    return {
      title,
      description: desc,
      robots: 'index, follow, max-image-preview:large',
      canonical: `${canonicalOrigin}/door/${door.id}`,
      ogTitle: title,
      ogDescription: desc,
      ogImage: OG_IMAGE_URL,
      ssrBodyHtml: `<main><h1>Day ${door.id} Christmas Surprise: ${escapeHtml(door.title)}</h1><p><strong>${escapeHtml(door.subtitle)}</strong> — Part of the ChristmasGiftBox <a href="/calendar">24 days of Christmas advent calendar</a> &amp; <a href="/christmas-countdown">Christmas Countdown</a>. Open one door a day from December 1 to 24 — free, no sign-up, no app.</p><p>${escapeHtml(door.message)}</p><section><h2>How to Play Day ${door.id} of the 24-Day Advent Calendar</h2><p>${escapeHtml(enrichment.howToPlay)}</p></section><section><h2>North Pole Story Behind Door ${door.id}</h2><p>${escapeHtml(enrichment.storyExtra)}</p></section><section><h2>Parent Tip for Day ${door.id}</h2><p>${escapeHtml(enrichment.parentNote)}</p></section><section><h2>More ${escapeHtml(door.type)} Doors in the Calendar</h2><ul>${related}</ul></section><section><h2>Explore All 24 Days</h2><p><a href="/door/${prev}">Previous Day (${prev})</a> | <a href="/door/${next}">Next Day (${next})</a> | <a href="/calendar">See all 24 doors</a> | <a href="/online-advent-calendar">Online advent calendar guide</a></p></section>${SSR_FOOTER_NAV}</main>`,
    };
  }

  if (pathname === '/virtual-snowglobe') {
    return {
      title: 'Snow Globe Online: Free Virtual Snowglobe | ChristmasGiftBox',
      description:
        'Shake a free virtual snow globe (snowglobe) online — swirling snowflakes, North Pole cabin lights and festive chimes. No app download, no sign-up.',
      robots: 'index, follow, max-image-preview:large',
      canonical: `${canonicalOrigin}/virtual-snowglobe`,
      ogTitle: 'Snow Globe Online: Free Virtual Snowglobe | ChristmasGiftBox',
      ogDescription:
        'Shake an enchanted North Pole crystal snow globe inside your ChristmasGiftBox — 100% free, no app download.',
      ogImage: OG_IMAGE_URL,
      ssrBodyHtml: `<main><h1>Snow Globe Online — Free Virtual Snowglobe</h1><p>Shake an enchanted North Pole crystal snow globe (also called a virtual snowglobe) inside your ChristmasGiftBox—swirling snow, cozy cabin lights, and festive chimes, 100% free with no app download.</p><section><h2>How to Play the Snow Globe / Snowglobe Online</h2><p>Open any gift room on ChristmasGiftBox or try Leo's demo gift box, then tap Shake Snowglobe to swirl animated snow and trigger festive bell chimes. An interactive snow globe works directly in the browser on phones, tablets and desktop.</p></section>${SSR_FOOTER_NAV}</main>`,
    };
  }

  if (pathname === '/christmas-music-box') {
    return {
      title: 'Free Christmas Music Box | ChristmasGiftBox',
      description:
        'Play Jingle Bells, We Wish You a Merry Christmas & Deck the Halls inside your ChristmasGiftBox music box—kid-safe with no sign-up required.',
      robots: 'index, follow, max-image-preview:large',
      canonical: `${canonicalOrigin}/christmas-music-box`,
      ogTitle: 'Free Christmas Music Box | ChristmasGiftBox',
      ogDescription:
        'Play classic holiday melodies inside your ChristmasGiftBox North Pole music box—free and kid-safe.',
      ogImage: OG_IMAGE_URL,
      ssrBodyHtml: `<main><h1>Free Christmas Music Box — ChristmasGiftBox</h1><p>Play classic holiday melodies including Jingle Bells, We Wish You a Merry Christmas, and Deck the Halls inside your ChristmasGiftBox North Pole music box.</p><section><h2>Why Families Love an Online Christmas Music Box</h2><p>Instant browser audio makes it easy for parents, teachers, and grandparents to bring holiday cheer to any tablet or laptop.</p></section>${SSR_FOOTER_NAV}</main>`,
    };
  }

  if (pathname === '/kids-christmas-games') {
    return {
      title: 'Free Kids Christmas Games | ChristmasGiftBox',
      description:
        'Play free online kids Christmas games on ChristmasGiftBox: catch gifts from Santa’s Turbo Sleigh, launch fireworks, boop Barnaby Bear & open 24 Advent doors.',
      robots: 'index, follow, max-image-preview:large',
      canonical: `${canonicalOrigin}/kids-christmas-games`,
      ogTitle: 'Free Kids Christmas Games | ChristmasGiftBox',
      ogDescription:
        'Catch falling gifts from Santa’s Turbo Sleigh, launch North Pole fireworks, and unwrap 24 Advent doors on ChristmasGiftBox.',
      ogImage: OG_IMAGE_URL,
      ssrBodyHtml: `<main><h1>Kids Christmas Games — ChristmasGiftBox</h1><p>Catch falling gifts from Santa’s Turbo Sleigh, launch North Pole fireworks, boop Barnaby the Talking Bear, and unwrap 24 Advent doors on ChristmasGiftBox.</p><section><h2>Safe Browser Christmas Games With No Account Required</h2><p>Every activity on ChristmasGiftBox is designed for families and kids with no login walls and no app downloads.</p></section>${SSR_FOOTER_NAV}</main>`,
    };
  }

  if (pathname === '/friends-advent-calendar') {
    return {
      title: 'Friends Advent Calendar Online | ChristmasGiftBox',
      description:
        'Create a free friends advent calendar & personalized ChristmasGiftBox link—unwrap 24 illustrated doors together, leave cheer notes & play festive web toys.',
      robots: 'index, follow, max-image-preview:large',
      canonical: `${canonicalOrigin}/friends-advent-calendar`,
      ogTitle: 'Friends Advent Calendar Online | ChristmasGiftBox',
      ogDescription:
        'Share a free 24-day friends advent calendar and interactive ChristmasGiftBox link with friends and family.',
      ogImage: OG_IMAGE_URL,
      ssrBodyHtml: `<main><h1>Friends Advent Calendar Online — ChristmasGiftBox</h1><p>Create a free friends advent calendar and personalized ChristmasGiftBox link—unwrap 24 illustrated doors together, leave cheer notes, and play festive web toys.</p><section><h2>How to Share a Friends Advent Calendar on ChristmasGiftBox</h2><p>Pick a chalet theme, pack up to 3 playable toys, and copy your JOLLY-XXXXX link so friends can open daily doors and add cheer notes.</p></section>${SSR_FOOTER_NAV}</main>`,
    };
  }

  if (pathname === '/blog') {
    const listHtml = BLOG_ARTICLE_LIST.map(
      (a) =>
        `<article><h2><a href="/${a.slug}">${escapeHtml(a.h1)}</a></h2><p>${escapeHtml(a.intro)}</p></article>`
    ).join('');
    return {
      title: 'ChristmasGiftBox Guides & Holiday Ideas | ChristmasGiftBox',
      description:
        'Explore free ChristmasGiftBox guides: how to send an online Christmas gift box for kids, virtual gift ideas, Advent calendar tips & DIY postcards.',
      robots: 'index, follow, max-image-preview:large',
      canonical: `${canonicalOrigin}/blog`,
      ogTitle: 'ChristmasGiftBox Guides & Holiday Ideas | ChristmasGiftBox',
      ogDescription:
        'Guides and ideas for sending free online Christmas gift boxes and 24-day Advent surprises to kids.',
      ogImage: OG_IMAGE_URL,
      ssrBodyHtml: `<main><h1>ChristmasGiftBox Guides &amp; Holiday Ideas</h1><p>Explore free guides for sending personalized online Christmas gift boxes and 24-day Advent surprises to kids.</p>${listHtml}${SSR_FOOTER_NAV}</main>`,
    };
  }

  const blogSlug = pathname.slice(1) as BlogSlug;
  if (Object.prototype.hasOwnProperty.call(BLOG_ARTICLES, blogSlug)) {
    const art = BLOG_ARTICLES[blogSlug];
    const sectionsHtml = art.sections
      .map((s) => {
        const ps = s.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('');
        const lis = s.bullets?.length
          ? `<ul>${s.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>`
          : '';
        return `<section><h2>${escapeHtml(s.heading)}</h2>${ps}${lis}</section>`;
      })
      .join('');
    const faqsHtml = art.faqs
      .map((f) => `<article><h3>${escapeHtml(f.question)}</h3><p>${escapeHtml(f.answer)}</p></article>`)
      .join('');
    const relatedHtml = art.relatedSlugs
      .map((rs) => {
        const rel = BLOG_ARTICLES[rs];
        return `<li><a href="/${rel.slug}">${escapeHtml(rel.h1)}</a></li>`;
      })
      .join('');
    return {
      title: art.metaTitle,
      description: art.metaDescription,
      robots: 'index, follow, max-image-preview:large',
      canonical: `${canonicalOrigin}/${art.slug}`,
      ogTitle: art.metaTitle,
      ogDescription: art.metaDescription,
      ogImage: OG_IMAGE_URL,
      ssrBodyHtml: `<main><h1>${escapeHtml(art.h1)}</h1><p>${escapeHtml(art.intro)}</p>${sectionsHtml}<section><h2>Frequently Asked Questions</h2>${faqsHtml}</section><section><h2>Related ChristmasGiftBox Guides</h2><ul>${relatedHtml}</ul></section><p><a href="${art.ctaTo}">${escapeHtml(art.ctaLabel)}</a></p>${SSR_FOOTER_NAV}</main>`,
    };
  }

  if (pathname === '/parents') {
    return {
      title: 'Parents Guide & Child Safety | ChristmasGiftBox',
      description:
        'Learn how ChristmasGiftBox keeps online Christmas gift boxes safe for kids: no login, private noindex gift links, and non-personalized ads.',
      robots: 'index, follow, max-image-preview:large',
      canonical: `${canonicalOrigin}/parents`,
      ogTitle: 'Parents Guide & Child Safety | ChristmasGiftBox',
      ogDescription:
        'Family-safe holiday fun: no sign-up, private kid gift links, and non-personalized advertising.',
      ogImage: OG_IMAGE_URL,
      ssrBodyHtml: `<main><h1>Parents Guide &amp; Child Safety — ChristmasGiftBox</h1><p>ChristmasGiftBox (christmasgiftbox.org) is built so parents, grandparents, and relatives can share holiday cheer with kids safely and for free.</p><section><h2>1. No Accounts, No Login, No App Download</h2><p>Neither parents nor children need to create an account, enter an email address, or install an app. Gift boxes open right inside any phone, tablet, or desktop browser.</p></section><section><h2>2. Private Gift Links Are Hidden from Search Engines</h2><p>Every personalized gift room (/gift/JOLLY-XXXXX) is served with noindex, nofollow so search engines never index a child's gift page or family cheer notes.</p></section><section><h2>3. Family-Safe &amp; Non-Personalized Advertising</h2><p>To keep the site 100% free, pages may display Google AdSense slots configured for non-personalized, family-safe ads without interest-based behavioral tracking.</p></section>${SSR_FOOTER_NAV}</main>`,
    };
  }

  if (pathname === '/privacy') {
    return {
      title: 'Privacy Policy | ChristmasGiftBox',
      description:
        'Read the ChristmasGiftBox privacy policy for christmasgiftbox.org: minimal gift data storage, private kid links, and non-personalized AdSense ads.',
      robots: 'index, follow, max-image-preview:large',
      canonical: `${canonicalOrigin}/privacy`,
      ogTitle: 'Privacy Policy | ChristmasGiftBox',
      ogDescription:
        'Privacy policy and non-personalized ad disclosure for christmasgiftbox.org.',
      ogImage: OG_IMAGE_URL,
      ssrBodyHtml: `<main><h1>Privacy Policy — ChristmasGiftBox</h1><p>Last updated: December 10, 2026 · Domain: christmasgiftbox.org</p><section><h2>1. Information We Store</h2><p>When you create a holiday gift box or leave a family note, we store only the first name/nickname, sender label, selected toys, and holiday message you submit in Cloudflare D1 so your shareable link works. We do not require registration, passwords, or email addresses.</p></section><section><h2>2. Children's Privacy &amp; Search Indexing</h2><p>Personalized gift pages (/gift/*) send noindex, nofollow headers so they are not listed in search results. Parents should avoid entering full legal names, street addresses, or phone numbers in public notes.</p></section><section><h2>3. Advertising (Google AdSense)</h2><p>We use Google AdSense (ca-pub-7364989598245798) to keep ChristmasGiftBox free. Google may use standard cookies for frequency capping and aggregated reporting under non-personalized ad settings.</p></section><section><h2>4. Contact</h2><p>Questions or removal requests for any gift code? Email us at <a href="mailto:764506248@qq.com">764506248@qq.com</a>.</p></section>${SSR_FOOTER_NAV}</main>`,
    };
  }

  const giftMatch = pathname.match(/^\/gift\/([^/]+)$/);
  if (giftMatch) {
    const code = decodeURIComponent(giftMatch[1]).trim().toUpperCase();
    await ensureSchema(env.DB);
    const row = await env.DB.prepare('SELECT child_name, sender_name FROM gifts WHERE code = ?1')
      .bind(code)
      .first<{ child_name: string; sender_name: string }>();
    const child = row?.child_name || 'You';
    const sender = row?.sender_name || 'North Pole Friends';
    return {
      title: `Merry Christmas, ${child}! | ChristmasGiftBox`,
      description: `Unwrap your personalized North Pole toy box from ${sender}!`,
      robots: 'noindex, nofollow',
      canonical: `${canonicalOrigin}/gift/${code}`,
      ogTitle: `A Magical Christmas Gift for ${child} from ${sender}!`,
      ogDescription: `Tap to unwrap ${child}'s interactive North Pole toy box & holiday postcard.`,
      ogImage: OG_IMAGE_URL,
      ssrBodyHtml: `<main><h1>Merry Christmas, ${escapeHtml(child)}!</h1><p>Wrapped with love by ${escapeHtml(sender)}.</p></main>`,
    };
  }

  return {
    title: 'Virtual Advent Calendar & Online Gift Box | ChristmasGiftBox',
    description:
      'Open a 24-day virtual Advent calendar for kids and send a free online Christmas gift box with playable toys—no sign-up needed.',
    robots: 'index, follow, max-image-preview:large',
    canonical: `${canonicalOrigin}/`,
    ogTitle: 'Virtual Advent Calendar & Online Gift Box | ChristmasGiftBox',
    ogDescription:
      'Open a 24-day virtual Advent calendar for kids and send a free online Christmas gift box with playable toys—no sign-up needed.',
    ogImage: OG_IMAGE_URL,
    ssrBodyHtml: `<main><h1>Virtual Advent Calendar &amp; Online Gift Box</h1><p>Open 24 interactive Advent calendar doors right on the home screen, play with North Pole web toys, and send a free personalized online Christmas gift box to kids and family.</p>${SSR_HOME_EDITORIAL}${renderDoorsListHtml()}${SSR_FOOTER_NAV}</main>`,
  };
}

function applySeoRewriter(res: Response, meta: SeoMeta): Response {
  const styledSsrHtml = `<div style="max-width:1120px;margin:0 auto;padding:5.25rem 1.25rem 3rem;color:#fff6e5;font-family:system-ui,-apple-system,sans-serif;line-height:1.6;"><style>.ssr-shell a{color:#2ef2c9;text-decoration:none;font-weight:600}.ssr-shell h1,.ssr-shell h2{color:#ffc83d;margin:0 0 .75rem}.ssr-shell section,.ssr-shell article{background:rgba(11,20,48,.75);border:1px solid rgba(255,200,61,.3);border-radius:16px;padding:1rem 1.25rem;margin-top:1rem}.ssr-shell ul{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:.5rem;list-style:none;padding:0;margin:.75rem 0 0}.ssr-shell nav{margin-top:1.25rem;font-size:.9rem;opacity:.9}</style><div class="ssr-shell">${meta.ssrBodyHtml}</div></div>`;
  return new HTMLRewriter()
    .on('title', {
      element(el) {
        el.setInnerContent(meta.title);
      },
    })
    .on('meta[name="description"]', {
      element(el) {
        el.setAttribute('content', meta.description);
      },
    })
    .on('meta[name="robots"]', {
      element(el) {
        el.setAttribute('content', meta.robots);
      },
    })
    .on('link[rel="canonical"]', {
      element(el) {
        el.setAttribute('href', meta.canonical);
      },
    })
    .on('meta[property="og:url"]', {
      element(el) {
        el.setAttribute('content', meta.canonical);
      },
    })
    .on('meta[property="og:title"]', {
      element(el) {
        el.setAttribute('content', meta.ogTitle);
      },
    })
    .on('meta[property="og:description"]', {
      element(el) {
        el.setAttribute('content', meta.ogDescription);
      },
    })
    .on('meta[property="og:image"]', {
      element(el) {
        el.setAttribute('content', meta.ogImage);
      },
    })
    .on('meta[name="twitter:title"]', {
      element(el) {
        el.setAttribute('content', meta.ogTitle);
      },
    })
    .on('meta[name="twitter:description"]', {
      element(el) {
        el.setAttribute('content', meta.ogDescription);
      },
    })
    .on('meta[name="twitter:image"]', {
      element(el) {
        el.setAttribute('content', meta.ogImage);
      },
    })
    .on('div#app', {
      element(el) {
        el.setInnerContent(styledSsrHtml, { html: true });
      },
    })
    .transform(res);
}

const KNOWN_STATIC_ROUTES = new Set([
  '/',
  '/christmas-countdown',
  '/create',
  '/calendar',
  '/parents',
  '/privacy',
  '/virtual-snowglobe',
  '/christmas-music-box',
  '/kids-christmas-games',
  '/friends-advent-calendar',
  '/blog',
  ...Object.keys(BLOG_ARTICLES).map((s) => `/${s}`),
]);

function isKnownSpaRoute(pathname: string): boolean {
  if (KNOWN_STATIC_ROUTES.has(pathname)) return true;
  if (/^\/door\/([1-9]|1[0-9]|2[0-4])$/.test(pathname)) return true;
  if (/^\/gift\/[^/]+$/.test(pathname)) return true;
  return false;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const { pathname } = url;

    // 0. Normalize trailing slashes on public routes (301 redirect)
    if (!pathname.startsWith('/api/') && pathname.length > 1 && pathname.endsWith('/')) {
      return Response.redirect(`${url.origin}${pathname.slice(0, -1)}${url.search}`, 301);
    }

    // 1. Static assets & Dynamic Server-Side SEO HTMLRewriter for known SPA routes
    if (!pathname.startsWith('/api/')) {
      const isStaticAsset =
        pathname.startsWith('/assets/') ||
        pathname.startsWith('/@') ||
        pathname.startsWith('/src/') ||
        pathname.startsWith('/node_modules/') ||
        /\.[a-z0-9]+$/i.test(pathname);
      if (isStaticAsset) {
        return env.ASSETS.fetch(request);
      }

      if (!isKnownSpaRoute(pathname)) {
        return new Response(
          '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex, nofollow"><title>404 Not Found | ChristmasGiftBox</title></head><body style="font-family:system-ui,sans-serif;background:#09122c;color:#fff6e5;padding:3rem;text-align:center;"><h1>404 — Page Not Found</h1><p>This ChristmasGiftBox page does not exist.</p><p><a href="/" style="color:#ffc83d;">Return Home</a></p></body></html>',
          {
            status: 404,
            headers: {
              'Content-Type': 'text/html; charset=utf-8',
              'Cache-Control': 'no-store',
            },
          }
        );
      }

      const assetReq = new Request(new URL('/', url.origin), {
        method: request.method,
        headers: request.headers,
      });
      const assetRes = await env.ASSETS.fetch(assetReq);
      const contentType = assetRes.headers.get('content-type') || '';
      if (contentType.includes('text/html')) {
        try {
          const meta = await resolveSeoMeta(url, env);
          return applySeoRewriter(assetRes, meta);
        } catch {
          return assetRes;
        }
      }
      return assetRes;
    }

    // 2. JSON API Routes
    try {
      await ensureSchema(env.DB);

      // POST /api/gifts — Create a personalized kid gift box
      if (request.method === 'POST' && pathname === '/api/gifts') {
        const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
        const childName =
          typeof body?.childName === 'string' && body.childName.trim()
            ? body.childName.trim().slice(0, 24)
            : 'Leo';
        const senderName =
          typeof body?.senderName === 'string' && body.senderName.trim()
            ? body.senderName.trim().slice(0, 32)
            : 'Aunt Sarah';
        const theme =
          typeof body?.theme === 'string' && VALID_THEMES.has(body.theme) ? body.theme : 'aurora';
        const rawToys = Array.isArray(body?.toys)
          ? body.toys.filter((t): t is string => typeof t === 'string' && VALID_TOYS.has(t)).slice(0, 4)
          : ['snowglobe', 'musicbox', 'fireworks'];
        const toys = rawToys.length > 0 ? rawToys : ['snowglobe', 'musicbox', 'fireworks'];
        const sticker =
          typeof body?.sticker === 'string' && body.sticker.trim()
            ? body.sticker.trim().slice(0, 6)
            : '🦌';
        const note =
          typeof body?.note === 'string' && body.note.trim()
            ? body.note.trim().slice(0, 260)
            : `Merry Christmas, ${childName}! Tap all your North Pole toys below to play!`;
        const includeCalendar = body?.includeCalendar === false ? 0 : 1;

        let code = generateShortCode();
        for (let attempt = 0; attempt < 4; attempt++) {
          const exists = await env.DB.prepare('SELECT code FROM gifts WHERE code = ?1').bind(code).first();
          if (!exists) break;
          code = generateShortCode();
        }

        const createdAt = new Date().toISOString();
        await env.DB.prepare(
          'INSERT INTO gifts (code, child_name, sender_name, theme, toys, sticker, note, include_calendar, created_at) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9)'
        )
          .bind(code, childName, senderName, theme, JSON.stringify(toys), sticker, note, includeCalendar, createdAt)
          .run();

        console.log(JSON.stringify({ event: 'gift_created', code, toysCount: toys.length }));
        return jsonResponse(
          {
            code,
            giftUrl: `${url.origin}/gift/${code}`,
            gift: {
              code,
              childName,
              senderName,
              theme,
              toys,
              sticker,
              note,
              includeCalendar: Boolean(includeCalendar),
              createdAt,
            },
          },
          201
        );
      }

      // GET /api/gifts/:code — Fetch kid's gift + family cheer notes
      const giftGetMatch = pathname.match(/^\/api\/gifts\/([^/]+)$/);
      if (request.method === 'GET' && giftGetMatch) {
        const code = decodeURIComponent(giftGetMatch[1]).trim().toUpperCase();
        const row = await env.DB.prepare(
          'SELECT code, child_name, sender_name, theme, toys, sticker, note, include_calendar, created_at FROM gifts WHERE code = ?1'
        )
          .bind(code)
          .first<GiftRow>();

        if (!row) {
          return jsonResponse({ error: 'Gift code not found' }, 404);
        }

        const notesRes = await env.DB.prepare(
          'SELECT id, gift_code, author, sticker, text, created_at FROM gift_notes WHERE gift_code = ?1 ORDER BY created_at DESC LIMIT 24'
        )
          .bind(code)
          .all<GiftNoteRow>();

        return jsonResponse({
          gift: formatGift(row),
          notes: (notesRes.results || []).map((n) => ({
            id: n.id,
            giftCode: n.gift_code,
            author: n.author,
            sticker: n.sticker,
            text: n.text,
            createdAt: n.created_at,
          })),
        });
      }

      // POST /api/gifts/:code/notes — Add a family cheer card for a specific kid's gift box
      const giftNoteMatch = pathname.match(/^\/api\/gifts\/([^/]+)\/notes$/);
      if (request.method === 'POST' && giftNoteMatch) {
        const code = decodeURIComponent(giftNoteMatch[1]).trim().toUpperCase();
        const exists = await env.DB.prepare('SELECT code FROM gifts WHERE code = ?1').bind(code).first();
        if (!exists) {
          return jsonResponse({ error: 'Gift code not found' }, 404);
        }

        const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
        const text = typeof body?.text === 'string' ? body.text.trim().slice(0, 180) : '';
        if (!text) {
          return jsonResponse({ error: 'Note text is required' }, 400);
        }
        const author =
          typeof body?.author === 'string' && body.author.trim()
            ? body.author.trim().slice(0, 24)
            : 'North Pole Family';
        const sticker =
          typeof body?.sticker === 'string' && body.sticker.trim()
            ? body.sticker.trim().slice(0, 6)
            : '🎄';
        const id = `gn-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
        const createdAt = new Date().toISOString();

        await env.DB.prepare(
          'INSERT INTO gift_notes (id, gift_code, author, sticker, text, created_at) VALUES (?1, ?2, ?3, ?4, ?5, ?6)'
        )
          .bind(id, code, author, sticker, text, createdAt)
          .run();

        return jsonResponse(
          {
            note: { id, giftCode: code, author, sticker, text, createdAt },
          },
          201
        );
      }

      // Legacy /calendar & /wishes API routes (kept compatible)
      if (request.method === 'GET' && pathname === '/api/wishes') {
        const res = await env.DB.prepare(
          'SELECT id, calendar_code, author, sticker, text, wrap_style, likes, created_at FROM wishes ORDER BY created_at DESC LIMIT 40'
        ).all<WishRow>();
        return jsonResponse({ wishes: (res.results || []).map(formatWish) });
      }

      if (request.method === 'POST' && pathname === '/api/wishes') {
        const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
        const text = typeof body?.text === 'string' ? body.text.trim().slice(0, 200) : '';
        if (!text) {
          return jsonResponse({ error: 'Wish text is required' }, 400);
        }
        const author =
          typeof body?.author === 'string' && body.author.trim()
            ? body.author.trim().slice(0, 24)
            : 'Snow Explorer';
        const sticker =
          typeof body?.sticker === 'string' && body.sticker.trim()
            ? body.sticker.trim().slice(0, 6)
            : '🎄';
        const wrapStyle =
          typeof body?.wrapStyle === 'string' && VALID_WRAPS.has(body.wrapStyle)
            ? body.wrapStyle
            : 'gold';
        const id = `w-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
        const createdAt = new Date().toISOString();

        await env.DB.prepare(
          'INSERT INTO wishes (id, calendar_code, author, sticker, text, wrap_style, likes, created_at) VALUES (?1, NULL, ?2, ?3, ?4, ?5, 1, ?6)'
        )
          .bind(id, author, sticker, text, wrapStyle, createdAt)
          .run();

        return jsonResponse(
          {
            wish: { id, calendarCode: null, author, sticker, text, wrapStyle, likes: 1, createdAt },
          },
          201
        );
      }

      const likeMatch = pathname.match(/^\/api\/wishes\/([^/]+)\/like$/);
      if (request.method === 'POST' && likeMatch) {
        const wishId = decodeURIComponent(likeMatch[1]);
        const updated = await env.DB.prepare(
          'UPDATE wishes SET likes = likes + 1 WHERE id = ?1 RETURNING id, likes'
        )
          .bind(wishId)
          .first<{ id: string; likes: number }>();
        if (!updated) return jsonResponse({ error: 'Wish not found' }, 404);
        return jsonResponse(updated);
      }

      if (request.method === 'POST' && pathname === '/api/calendars') {
        const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
        const ownerName =
          typeof body?.ownerName === 'string' && body.ownerName.trim()
            ? body.ownerName.trim().slice(0, 20)
            : 'Snow Explorer';
        const theme =
          typeof body?.theme === 'string' && VALID_THEMES.has(body.theme) ? body.theme : 'aurora';
        const openedIds = Array.isArray(body?.openedIds)
          ? body.openedIds.filter((n) => typeof n === 'number').slice(0, 24)
          : [1, 2, 3, 4];
        const wish = typeof body?.wish === 'string' ? body.wish.trim().slice(0, 140) : '';
        const giftsCount =
          typeof body?.giftsCount === 'number' && Number.isFinite(body.giftsCount)
            ? Math.max(0, Math.floor(body.giftsCount))
            : 0;
        const code = generateShortCode();
        const createdAt = new Date().toISOString();
        await env.DB.prepare(
          'INSERT INTO calendars (code, owner_name, theme, opened_ids, wish, gifts_count, created_at) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)'
        )
          .bind(code, ownerName, theme, JSON.stringify(openedIds), wish, giftsCount, createdAt)
          .run();
        return jsonResponse(
          {
            code,
            shareUrl: `${url.origin}/gift/${code}`,
            calendar: { code, ownerName, theme, openedIds, wish, giftsCount, createdAt },
          },
          201
        );
      }

      const calMatch = pathname.match(/^\/api\/calendars\/([^/]+)$/);
      if (request.method === 'GET' && calMatch) {
        const code = decodeURIComponent(calMatch[1]).trim().toUpperCase();
        const row = await env.DB.prepare(
          'SELECT code, owner_name, theme, opened_ids, wish, gifts_count, created_at FROM calendars WHERE code = ?1'
        )
          .bind(code)
          .first<CalendarRow>();
        if (!row) return jsonResponse({ error: 'Calendar not found' }, 404);
        return jsonResponse({
          calendar: {
            code: row.code,
            ownerName: row.owner_name,
            theme: VALID_THEMES.has(row.theme) ? row.theme : 'aurora',
            openedIds: JSON.parse(row.opened_ids || '[1,2,3,4]'),
            wish: row.wish,
            giftsCount: row.gifts_count,
            createdAt: row.created_at,
          },
          notes: [],
        });
      }

      return jsonResponse({ error: 'API route not found' }, 404);
    } catch (err) {
      console.error(
        JSON.stringify({
          event: 'worker_error',
          pathname,
          message: err instanceof Error ? err.message : String(err),
        })
      );
      return jsonResponse({ error: 'Internal server error' }, 500);
    }
  },
};
