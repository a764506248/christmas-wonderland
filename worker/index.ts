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
}

async function resolveSeoMeta(url: URL, env: Env): Promise<SeoMeta> {
  const { pathname, origin } = url;
  if (pathname === '/create') {
    return {
      title: 'Send a Free Online Christmas Gift to Kids | JOLLYCO Gift Builder',
      description:
        'Pack playable North Pole toys, write a holiday postcard, and send a free kid-safe unboxing link in 30 seconds. No login or app required.',
      robots: 'index, follow, max-image-preview:large',
      canonical: `${origin}/create`,
      ogTitle: 'Pack a Magical Free Christmas Gift Box for Kids | JOLLYCO',
      ogDescription:
        'Choose interactive toys, wrap a custom holiday card, and send a private unboxing link to your favorite kid.',
    };
  }
  if (pathname === '/calendar') {
    return {
      title: 'Free 24-Day Virtual Advent Calendar for Kids | JOLLYCO',
      description:
        'Unwrap 24 illustrated North Pole doors, unlock free holiday collectibles, and open your Sleigh Gift Bag in our kid-safe Advent Chalet.',
      robots: 'index, follow, max-image-preview:large',
      canonical: `${origin}/calendar`,
      ogTitle: '24-Day Kids Virtual Advent Calendar | JOLLYCO',
      ogDescription: 'Open daily Christmas surprises and collect sleigh gifts—100% free & kid-safe.',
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
      title: `Merry Christmas, ${child}! | JOLLYCO Gift Box`,
      description: `Unwrap your personalized North Pole toy box from ${sender}!`,
      // Private kid gift page: noindex for COPPA privacy, rich OG for iMessage/WhatsApp
      robots: 'noindex, nofollow',
      canonical: `${origin}/gift/${code}`,
      ogTitle: `A Magical Christmas Gift for ${child} from ${sender}!`,
      ogDescription: `Tap to unwrap ${child}'s interactive North Pole toy box & holiday postcard.`,
    };
  }
  return {
    title: 'JOLLYCO — Free Online Christmas Gifts & 24-Day Advent Calendar for Kids (2026)',
    description:
      "Send magical free online Christmas gifts to kids! Unwrap 24 interactive Advent calendar doors, catch falling presents from Santa's Turbo Sleigh, play Christmas music, and share personalized gift links—kid-safe, ad-free & no account needed.",
    robots: 'index, follow, max-image-preview:large',
    canonical: `${origin}/`,
    ogTitle: 'JOLLYCO — Free Online Christmas Gifts & 24-Day Advent Calendar for Kids',
    ogDescription:
      'Send magical online Christmas gifts to kids—interactive North Pole toys, 24-day Advent calendar & Turbo Sleigh gift rain.',
  };
}

function applySeoRewriter(res: Response, meta: SeoMeta): Response {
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
    .transform(res);
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const { pathname } = url;

    // 1. Dynamic Server-Side SEO HTMLRewriter for SPA routes
    if (!pathname.startsWith('/api/')) {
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
