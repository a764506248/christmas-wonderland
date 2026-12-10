import type { ThemeId } from '../composables/useCelebration';
import type { WishItem, WishWrapStyle } from '../data/brandData';
import type { ToyId } from '../data/toys';

export interface SharedCalendarData {
  code: string;
  ownerName: string;
  theme: ThemeId;
  openedIds: number[];
  wish: string;
  giftsCount: number;
  createdAt: string;
}

export interface KidGiftData {
  code: string;
  childName: string;
  senderName: string;
  theme: ThemeId;
  toys: ToyId[];
  sticker: string;
  note: string;
  includeCalendar: boolean;
  createdAt: string;
}

export interface KidGiftNote {
  id: string;
  giftCode: string;
  author: string;
  sticker: string;
  text: string;
  createdAt: string;
}

export async function createKidGiftApi(input: {
  childName: string;
  senderName: string;
  theme: ThemeId;
  toys: ToyId[];
  sticker: string;
  note: string;
  includeCalendar: boolean;
}): Promise<{ code: string; giftUrl: string; gift: KidGiftData } | null> {
  try {
    const res = await fetch('/api/gifts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    });
    if (!res.ok) return null;
    return (await res.json()) as { code: string; giftUrl: string; gift: KidGiftData };
  } catch {
    return null;
  }
}

export async function fetchKidGiftApi(
  code: string
): Promise<{ gift: KidGiftData; notes: KidGiftNote[] } | null> {
  try {
    const res = await fetch(`/api/gifts/${encodeURIComponent(code.trim().toUpperCase())}`);
    if (!res.ok) return null;
    return (await res.json()) as { gift: KidGiftData; notes: KidGiftNote[] };
  } catch {
    return null;
  }
}

export async function postKidGiftNoteApi(
  code: string,
  input: { author: string; sticker: string; text: string }
): Promise<KidGiftNote | null> {
  try {
    const res = await fetch(`/api/gifts/${encodeURIComponent(code.trim().toUpperCase())}/notes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { note?: KidGiftNote };
    return data.note ?? null;
  } catch {
    return null;
  }
}

export async function fetchWishesFromApi(): Promise<WishItem[] | null> {
  try {
    const res = await fetch('/api/wishes');
    if (!res.ok) return null;
    const data = (await res.json()) as { wishes?: WishItem[] };
    return Array.isArray(data.wishes) ? data.wishes : null;
  } catch {
    return null;
  }
}

export async function postWishToApi(input: {
  author: string;
  sticker: string;
  text: string;
  wrapStyle: WishWrapStyle;
  calendarCode?: string;
}): Promise<WishItem | null> {
  try {
    const res = await fetch('/api/wishes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { wish?: WishItem };
    return data.wish ?? null;
  } catch {
    return null;
  }
}

export async function likeWishInApi(id: string): Promise<number | null> {
  try {
    const res = await fetch(`/api/wishes/${encodeURIComponent(id)}/like`, {
      method: 'POST',
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { likes?: number };
    return typeof data.likes === 'number' ? data.likes : null;
  } catch {
    return null;
  }
}

export async function createSharedCalendarApi(input: {
  ownerName: string;
  theme: ThemeId;
  openedIds: number[];
  wish: string;
  giftsCount: number;
}): Promise<{ code: string; shareUrl: string; calendar: SharedCalendarData } | null> {
  try {
    const res = await fetch('/api/calendars', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    });
    if (!res.ok) return null;
    return (await res.json()) as {
      code: string;
      shareUrl: string;
      calendar: SharedCalendarData;
    };
  } catch {
    return null;
  }
}

export async function fetchSharedCalendarApi(
  code: string
): Promise<{ calendar: SharedCalendarData; notes: WishItem[] } | null> {
  try {
    const res = await fetch(`/api/calendars/${encodeURIComponent(code.trim().toUpperCase())}`);
    if (!res.ok) return null;
    return (await res.json()) as { calendar: SharedCalendarData; notes: WishItem[] };
  } catch {
    return null;
  }
}
