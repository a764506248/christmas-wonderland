import { describe, it, expect } from 'vitest';
import { SELF } from 'cloudflare:test';

describe('JOLLYCO Worker API', () => {
  it('returns seeded demo gift JOLLY-8K3P9 for Leo', async () => {
    const res = await SELF.fetch('http://example.com/api/gifts/JOLLY-8K3P9');
    expect(res.status).toBe(200);
    const data = (await res.json()) as {
      gift: { code: string; childName: string; senderName: string; toys: string[] };
      notes: Array<{ author: string; text: string }>;
    };
    expect(data.gift.code).toBe('JOLLY-8K3P9');
    expect(data.gift.childName).toBe('Leo');
    expect(data.gift.senderName).toBe('Aunt Sarah & Uncle Mike');
    expect(data.gift.toys).toEqual(['snowglobe', 'musicbox', 'fireworks']);
    expect(data.notes.length).toBeGreaterThanOrEqual(3);
  });

  it('creates a personalized gift box via POST /api/gifts and fetches it via GET', async () => {
    const createRes = await SELF.fetch('http://example.com/api/gifts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        childName: 'Mia',
        senderName: 'Grandma Rose',
        theme: 'candy',
        toys: ['snowglobe', 'polarbear'],
        sticker: '🍪',
        note: 'Have a magical Christmas, Mia!',
        includeCalendar: true,
      }),
    });
    expect(createRes.status).toBe(201);
    const created = (await createRes.json()) as {
      code: string;
      giftUrl: string;
      gift: {
        code: string;
        childName: string;
        senderName: string;
        theme: string;
        toys: string[];
        includeCalendar: boolean;
      };
    };
    expect(created.code).toMatch(/^JOLLY-[A-Z0-9]{5}$/);
    expect(created.giftUrl).toBe(`http://example.com/gift/${created.code}`);
    expect(created.gift.childName).toBe('Mia');
    expect(created.gift.senderName).toBe('Grandma Rose');
    expect(created.gift.theme).toBe('candy');
    expect(created.gift.toys).toEqual(['snowglobe', 'polarbear']);

    const getRes = await SELF.fetch(`http://example.com/api/gifts/${created.code}`);
    expect(getRes.status).toBe(200);
    const fetched = (await getRes.json()) as {
      gift: { code: string; childName: string; senderName: string };
      notes: unknown[];
    };
    expect(fetched.gift.code).toBe(created.code);
    expect(fetched.gift.childName).toBe('Mia');
    expect(fetched.gift.senderName).toBe('Grandma Rose');
    expect(fetched.notes).toEqual([]);
  });

  it('returns 404 for unknown gift code', async () => {
    const res = await SELF.fetch('http://example.com/api/gifts/JOLLY-NOPE1');
    expect(res.status).toBe(404);
    const data = (await res.json()) as { error: string };
    expect(data.error).toBe('Gift code not found');
  });

  it('adds a family cheer note via POST /api/gifts/:code/notes and persists it', async () => {
    const createRes = await SELF.fetch('http://example.com/api/gifts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        childName: 'Oliver',
        senderName: 'Uncle Dan',
        theme: 'royal',
        toys: ['fireworks'],
        sticker: '⭐',
        note: 'Enjoy the fireworks!',
      }),
    });
    const { code } = (await createRes.json()) as { code: string };

    const noteRes = await SELF.fetch(`http://example.com/api/gifts/${code}/notes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        author: 'Auntie May',
        sticker: '🎄',
        text: 'Merry Christmas Oliver!',
      }),
    });
    expect(noteRes.status).toBe(201);
    const noteBody = (await noteRes.json()) as {
      note: { giftCode: string; author: string; text: string };
    };
    expect(noteBody.note.giftCode).toBe(code);
    expect(noteBody.note.author).toBe('Auntie May');
    expect(noteBody.note.text).toBe('Merry Christmas Oliver!');

    const getRes = await SELF.fetch(`http://example.com/api/gifts/${code}`);
    expect(getRes.status).toBe(200);
    const fetched = (await getRes.json()) as {
      notes: Array<{ author: string; text: string }>;
    };
    expect(fetched.notes.some((n) => n.author === 'Auntie May' && n.text === 'Merry Christmas Oliver!')).toBe(
      true
    );
  });

  it('validates note and wish payloads (returns 400 on missing text, sanitizes gift fields)', async () => {
    const emptyNoteRes = await SELF.fetch('http://example.com/api/gifts/JOLLY-8K3P9/notes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ author: 'Tester', text: '   ' }),
    });
    expect(emptyNoteRes.status).toBe(400);

    const missingGiftNoteRes = await SELF.fetch('http://example.com/api/gifts/JOLLY-NOPE2/notes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ author: 'Tester', text: 'Hello' }),
    });
    expect(missingGiftNoteRes.status).toBe(404);

    const emptyWishRes = await SELF.fetch('http://example.com/api/wishes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ author: 'Tester', text: '' }),
    });
    expect(emptyWishRes.status).toBe(400);

    const longName = 'A'.repeat(40);
    const longNote = 'B'.repeat(300);
    const giftRes = await SELF.fetch('http://example.com/api/gifts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        childName: longName,
        note: longNote,
        theme: 'invalid-theme',
        toys: ['invalid-toy'],
      }),
    });
    expect(giftRes.status).toBe(201);
    const sanitized = (await giftRes.json()) as {
      gift: { childName: string; note: string; theme: string; toys: string[] };
    };
    expect(sanitized.gift.childName.length).toBe(24);
    expect(sanitized.gift.note.length).toBe(260);
    expect(sanitized.gift.theme).toBe('aurora');
    expect(sanitized.gift.toys).toEqual(['snowglobe', 'musicbox', 'fireworks']);
  });

  it('supports /api/wishes GET, POST, and like', async () => {
    const listRes = await SELF.fetch('http://example.com/api/wishes');
    expect(listRes.status).toBe(200);
    const listData = (await listRes.json()) as { wishes: Array<{ id: string }> };
    expect(listData.wishes.length).toBeGreaterThanOrEqual(3);

    const postRes = await SELF.fetch('http://example.com/api/wishes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        author: 'Emma, NYC',
        sticker: '❄️',
        text: 'Wishing for snow on Christmas Eve!',
        wrapStyle: 'frosted',
      }),
    });
    expect(postRes.status).toBe(201);
    const postData = (await postRes.json()) as { wish: { id: string; likes: number } };
    expect(postData.wish.likes).toBe(1);

    const likeRes = await SELF.fetch(`http://example.com/api/wishes/${postData.wish.id}/like`, {
      method: 'POST',
    });
    expect(likeRes.status).toBe(200);
    const likeData = (await likeRes.json()) as { id: string; likes: number };
    expect(likeData.likes).toBe(2);
  });

  it('supports /api/calendars POST and GET', async () => {
    const createRes = await SELF.fetch('http://example.com/api/calendars', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ownerName: 'Lucas',
        theme: 'gingerbread',
        openedIds: [1, 2, 3, 4, 9],
        wish: 'Hot cocoa every morning!',
        giftsCount: 5,
      }),
    });
    expect(createRes.status).toBe(201);
    const created = (await createRes.json()) as {
      code: string;
      calendar: { code: string; ownerName: string; openedIds: number[]; giftsCount: number };
    };
    expect(created.code).toMatch(/^JOLLY-[A-Z0-9]{5}$/);

    const getRes = await SELF.fetch(`http://example.com/api/calendars/${created.code}`);
    expect(getRes.status).toBe(200);
    const fetched = (await getRes.json()) as {
      calendar: { code: string; ownerName: string; openedIds: number[]; giftsCount: number };
    };
    expect(fetched.calendar.ownerName).toBe('Lucas');
    expect(fetched.calendar.openedIds).toEqual([1, 2, 3, 4, 9]);
    expect(fetched.calendar.giftsCount).toBe(5);

    const missingRes = await SELF.fetch('http://example.com/api/calendars/JOLLY-MISS1');
    expect(missingRes.status).toBe(404);
  });
});
