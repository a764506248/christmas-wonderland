interface Env {
  DB: D1Database;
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

const VALID_THEMES = new Set(['aurora', 'gingerbread', 'candy', 'royal']);
const VALID_WRAPS = new Set(['classic', 'gold', 'frosted', 'aurora']);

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
  {
    id: 'w-seed-4',
    author: 'Noah P., Boston',
    sticker: '✨',
    text: 'Can’t wait to unwrap Day 9 and grab that Polar Snowglobe Tumbler! Pure holiday magic.',
    wrapStyle: 'gold',
    likes: 15,
  },
  {
    id: 'w-seed-5',
    author: 'Ava M., Brooklyn',
    sticker: '❄️',
    text: 'Wishing for a white Christmas in NYC and endless peppermint hot cocoa!',
    wrapStyle: 'classic',
    likes: 31,
  },
  {
    id: 'w-seed-6',
    author: 'Ethan W., Denver',
    sticker: '🦌',
    text: 'Caught 12 falling gifts from the Turbo Sleigh already—this hero animation is wild!',
    wrapStyle: 'aurora',
    likes: 27,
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

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const { pathname } = url;

    if (!pathname.startsWith('/api/')) {
      return new Response('Not Found', { status: 404 });
    }

    try {
      await ensureSchema(env.DB);

      // GET /api/wishes
      if (request.method === 'GET' && pathname === '/api/wishes') {
        const res = await env.DB.prepare(
          'SELECT id, calendar_code, author, sticker, text, wrap_style, likes, created_at FROM wishes ORDER BY created_at DESC LIMIT 40'
        ).all<WishRow>();
        return jsonResponse({ wishes: (res.results || []).map(formatWish) });
      }

      // POST /api/wishes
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
        const calendarCode =
          typeof body?.calendarCode === 'string' && body.calendarCode.trim()
            ? body.calendarCode.trim().toUpperCase().slice(0, 16)
            : null;

        const id = `w-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
        const createdAt = new Date().toISOString();

        await env.DB.prepare(
          'INSERT INTO wishes (id, calendar_code, author, sticker, text, wrap_style, likes, created_at) VALUES (?1, ?2, ?3, ?4, ?5, ?6, 1, ?7)'
        )
          .bind(id, calendarCode, author, sticker, text, wrapStyle, createdAt)
          .run();

        console.log(JSON.stringify({ event: 'wish_created', id, calendarCode }));
        return jsonResponse(
          {
            wish: {
              id,
              calendarCode,
              author,
              sticker,
              text,
              wrapStyle,
              likes: 1,
              createdAt,
            },
          },
          201
        );
      }

      // POST /api/wishes/:id/like
      const likeMatch = pathname.match(/^\/api\/wishes\/([^/]+)\/like$/);
      if (request.method === 'POST' && likeMatch) {
        const wishId = decodeURIComponent(likeMatch[1]);
        const updated = await env.DB.prepare(
          'UPDATE wishes SET likes = likes + 1 WHERE id = ?1 RETURNING id, likes'
        )
          .bind(wishId)
          .first<{ id: string; likes: number }>();
        if (!updated) {
          return jsonResponse({ error: 'Wish not found' }, 404);
        }
        return jsonResponse(updated);
      }

      // POST /api/calendars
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

        let code = generateShortCode();
        for (let attempt = 0; attempt < 4; attempt++) {
          const exists = await env.DB.prepare('SELECT code FROM calendars WHERE code = ?1')
            .bind(code)
            .first();
          if (!exists) break;
          code = generateShortCode();
        }

        const createdAt = new Date().toISOString();
        await env.DB.prepare(
          'INSERT INTO calendars (code, owner_name, theme, opened_ids, wish, gifts_count, created_at) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)'
        )
          .bind(code, ownerName, theme, JSON.stringify(openedIds), wish, giftsCount, createdAt)
          .run();

        console.log(JSON.stringify({ event: 'calendar_created', code, theme }));
        return jsonResponse(
          {
            code,
            shareUrl: `${url.origin}/?c=${code}`,
            calendar: {
              code,
              ownerName,
              theme,
              openedIds,
              wish,
              giftsCount,
              createdAt,
            },
          },
          201
        );
      }

      // GET /api/calendars/:code
      const calMatch = pathname.match(/^\/api\/calendars\/([^/]+)$/);
      if (request.method === 'GET' && calMatch) {
        const code = decodeURIComponent(calMatch[1]).trim().toUpperCase();
        const row = await env.DB.prepare(
          'SELECT code, owner_name, theme, opened_ids, wish, gifts_count, created_at FROM calendars WHERE code = ?1'
        )
          .bind(code)
          .first<CalendarRow>();

        if (!row) {
          return jsonResponse({ error: 'Calendar code not found' }, 404);
        }

        const notesRes = await env.DB.prepare(
          'SELECT id, calendar_code, author, sticker, text, wrap_style, likes, created_at FROM wishes WHERE calendar_code = ?1 ORDER BY created_at DESC LIMIT 24'
        )
          .bind(code)
          .all<WishRow>();

        let parsedOpened: number[] = [1, 2, 3, 4];
        try {
          const arr = JSON.parse(row.opened_ids);
          if (Array.isArray(arr)) parsedOpened = arr;
        } catch {
          // fallback
        }

        return jsonResponse({
          calendar: {
            code: row.code,
            ownerName: row.owner_name,
            theme: VALID_THEMES.has(row.theme) ? row.theme : 'aurora',
            openedIds: parsedOpened,
            wish: row.wish,
            giftsCount: row.gifts_count,
            createdAt: row.created_at,
          },
          notes: (notesRes.results || []).map(formatWish),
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
