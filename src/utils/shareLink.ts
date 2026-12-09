import type { ThemeId } from '../composables/useCelebration';

export interface SharePayload {
  name: string;
  theme: ThemeId;
  openedCount: number;
  wish?: string;
  giftsCount?: number;
}

function toUrlSafeBase64(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromUrlSafeBase64(b64: string): string {
  const padded = b64.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((b64.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export function encodeShareUrl(payload: SharePayload): string {
  if (typeof window === 'undefined') return '';
  const compact = {
    n: payload.name.trim().slice(0, 20) || 'Snow Explorer',
    t: payload.theme,
    o: Math.min(24, Math.max(0, payload.openedCount)),
    w: (payload.wish || '').trim().slice(0, 140),
    g: Math.max(0, payload.giftsCount || 0),
  };
  const token = toUrlSafeBase64(JSON.stringify(compact));
  return `${window.location.origin}${window.location.pathname}?share=${token}`;
}

export function decodeShareFromUrl(): SharePayload | null {
  if (typeof window === 'undefined') return null;
  const params = new URLSearchParams(window.location.search);
  const token = params.get('share');
  if (!token) return null;

  try {
    const parsed = JSON.parse(fromUrlSafeBase64(token));
    if (!parsed || typeof parsed !== 'object') return null;
    const validTheme: ThemeId =
      parsed.t === 'aurora' || parsed.t === 'gingerbread' || parsed.t === 'candy' || parsed.t === 'royal'
        ? parsed.t
        : 'aurora';
    return {
      name: typeof parsed.n === 'string' && parsed.n.trim() ? parsed.n.trim().slice(0, 20) : 'A Friend',
      theme: validTheme,
      openedCount: typeof parsed.o === 'number' ? Math.min(24, Math.max(0, parsed.o)) : 0,
      wish: typeof parsed.w === 'string' ? parsed.w.slice(0, 140) : '',
      giftsCount: typeof parsed.g === 'number' ? Math.max(0, parsed.g) : 0,
    };
  } catch {
    return null;
  }
}
