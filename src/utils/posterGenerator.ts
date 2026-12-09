import type { ThemeId } from '../composables/useCelebration';

export interface PosterOptions {
  ownerName: string;
  openedCount: number;
  calendarCode: string;
  theme: ThemeId;
  wishText?: string;
}

const THEME_PALETTES: Record<
  ThemeId,
  { bgTop: string; bgBot: string; aurora1: string; aurora2: string; accent: string; badge: string }
> = {
  aurora: {
    bgTop: '#09122C',
    bgBot: '#143A52',
    aurora1: 'rgba(46, 242, 201, 0.36)',
    aurora2: 'rgba(255, 93, 158, 0.28)',
    accent: '#FFC83D',
    badge: '#E62E3D',
  },
  gingerbread: {
    bgTop: '#1D0E09',
    bgBot: '#4B2518',
    aurora1: 'rgba(255, 200, 61, 0.34)',
    aurora2: 'rgba(251, 133, 0, 0.26)',
    accent: '#FFC83D',
    badge: '#E62E3D',
  },
  candy: {
    bgTop: '#11183A',
    bgBot: '#253D75',
    aurora1: 'rgba(255, 93, 158, 0.36)',
    aurora2: 'rgba(46, 242, 201, 0.32)',
    accent: '#FFE066',
    badge: '#E62E3D',
  },
  royal: {
    bgTop: '#041911',
    bgBot: '#114530',
    aurora1: 'rgba(255, 200, 61, 0.34)',
    aurora2: 'rgba(46, 242, 201, 0.28)',
    accent: '#FFC83D',
    badge: '#C1121F',
  },
};

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function renderPosterToDataUrl(options: PosterOptions): string {
  const W = 720;
  const H = 1280;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const pal = THEME_PALETTES[options.theme];

  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, pal.bgTop);
  sky.addColorStop(0.65, pal.bgBot);
  sky.addColorStop(1, pal.bgTop);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  const glow1 = ctx.createRadialGradient(200, 260, 20, 200, 260, 380);
  glow1.addColorStop(0, pal.aurora1);
  glow1.addColorStop(1, 'transparent');
  ctx.fillStyle = glow1;
  ctx.fillRect(0, 0, W, 650);

  const glow2 = ctx.createRadialGradient(540, 340, 20, 540, 340, 340);
  glow2.addColorStop(0, pal.aurora2);
  glow2.addColorStop(1, 'transparent');
  ctx.fillStyle = glow2;
  ctx.fillRect(0, 0, W, 700);

  for (let i = 0; i < 65; i++) {
    const sx = ((i * 137.5) % 680) + 20;
    const sy = ((i * 97.3) % 720) + 20;
    const sr = (i % 3) + 1.2;
    ctx.fillStyle = i % 5 === 0 ? pal.accent : 'rgba(255,255,255,0.75)';
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.strokeStyle = 'rgba(255,255,255,0.35)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 48);
  ctx.quadraticCurveTo(360, 108, 720, 48);
  ctx.stroke();

  const bulbColors = ['#E62E3D', '#FFC83D', '#2EF2C9', '#4CC9F0', '#FF5D9E'];
  for (let i = 0; i < 11; i++) {
    const t = (i + 0.5) / 11;
    const bx = t * W;
    const by = 48 + 2 * t * (1 - t) * 60;
    ctx.fillStyle = bulbColors[i % bulbColors.length];
    ctx.beginPath();
    ctx.arc(bx, by + 10, 9, 0, Math.PI * 2);
    ctx.fill();
  }

  roundRect(ctx, W / 2 - 190, 118, 380, 44, 22);
  ctx.fillStyle = 'rgba(255,255,255,0.14)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.28)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = pal.accent;
  ctx.font = '800 18px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('JOLLYCO · 2026 HOLIDAY WONDERLAND', W / 2, 146);

  const safeName = (options.ownerName || 'Snow Explorer').trim().slice(0, 16);
  ctx.fillStyle = '#FFF6E5';
  ctx.font = '800 46px "Bricolage Grotesque", "Fredoka", sans-serif';
  ctx.fillText(`${safeName}'s`, W / 2, 226);
  ctx.fillStyle = pal.accent;
  ctx.font = '800 50px "Bricolage Grotesque", "Fredoka", sans-serif';
  ctx.fillText('Holiday Countdown', W / 2, 290);

  // Cute Polar Bear Captain with Ski Goggles
  const mx = W / 2;
  const my = 470;
  ctx.fillStyle = 'rgba(255, 246, 229, 0.16)';
  ctx.beginPath();
  ctx.ellipse(mx, my + 108, 150, 28, 0, 0, Math.PI * 2);
  ctx.fill();

  // Ears
  ctx.fillStyle = '#FFF6E5';
  ctx.beginPath();
  ctx.arc(mx - 54, my - 56, 20, 0, Math.PI * 2);
  ctx.arc(mx + 54, my - 56, 20, 0, Math.PI * 2);
  ctx.fill();

  // Body & Head
  ctx.beginPath();
  ctx.ellipse(mx, my + 24, 86, 92, 0, 0, Math.PI * 2);
  ctx.fill();

  // Crimson Scarf
  roundRect(ctx, mx - 68, my - 4, 136, 28, 14);
  ctx.fillStyle = pal.badge;
  ctx.fill();
  roundRect(ctx, mx + 22, my + 14, 26, 48, 10);
  ctx.fill();

  // Retro Ski Goggles
  roundRect(ctx, mx - 56, my - 54, 112, 34, 14);
  ctx.fillStyle = '#143A52';
  ctx.fill();
  ctx.strokeStyle = pal.accent;
  ctx.lineWidth = 4;
  ctx.stroke();

  ctx.fillStyle = '#2EF2C9';
  roundRect(ctx, mx - 46, my - 47, 40, 20, 8);
  ctx.fill();
  roundRect(ctx, mx + 6, my - 47, 40, 20, 8);
  ctx.fill();

  // Snout & Smile
  ctx.fillStyle = '#1F1638';
  ctx.beginPath();
  ctx.ellipse(mx, my - 18, 10, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  // Santa Hat
  ctx.fillStyle = pal.badge;
  ctx.beginPath();
  ctx.moveTo(mx - 54, my - 72);
  ctx.quadraticCurveTo(mx - 10, my - 152, mx + 62, my - 112);
  ctx.lineTo(mx + 48, my - 72);
  ctx.closePath();
  ctx.fill();

  roundRect(ctx, mx - 60, my - 82, 118, 22, 11);
  ctx.fillStyle = '#FFF6E5';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(mx + 64, my - 112, 15, 0, Math.PI * 2);
  ctx.fill();

  // Eggnog Cream Card
  roundRect(ctx, 64, 620, W - 128, 490, 32);
  ctx.fillStyle = '#FFF6E5';
  ctx.fill();
  ctx.strokeStyle = pal.accent;
  ctx.lineWidth = 5;
  ctx.stroke();

  roundRect(ctx, W / 2 - 170, 660, 340, 52, 26);
  ctx.fillStyle = pal.badge;
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 24px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`${options.openedCount} / 24 Unwrapped`, W / 2, 695);

  const cellW = 68;
  const cellH = 44;
  const gap = 10;
  const gridW = 6 * cellW + 5 * gap;
  const startX = (W - gridW) / 2;
  const startY = 740;

  for (let i = 0; i < 24; i++) {
    const col = i % 6;
    const row = Math.floor(i / 6);
    const cx = startX + col * (cellW + gap);
    const cy = startY + row * (cellH + gap);
    const active = i < options.openedCount;

    roundRect(ctx, cx, cy, cellW, cellH, 10);
    ctx.fillStyle = active ? pal.accent : '#F3E5D0';
    ctx.fill();
    ctx.fillStyle = active ? '#1F1638' : '#9B8976';
    ctx.font = '800 18px "Fredoka", sans-serif';
    ctx.fillText(String(i + 1), cx + cellW / 2, cy + 28);
  }

  const quote = (
    options.wishText || 'Wishing you snow days, hot cocoa & North Pole magic!'
  ).slice(0, 46);
  ctx.fillStyle = '#1F1638';
  ctx.font = '600 20px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`"${quote}"`, W / 2, 996);

  roundRect(ctx, 130, 1026, W - 260, 58, 16);
  ctx.fillStyle = '#F3E5D0';
  ctx.fill();
  ctx.fillStyle = '#5A4C78';
  ctx.font = '700 17px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('SHARE CODE:', W / 2 - 92, 1062);
  ctx.fillStyle = pal.badge;
  ctx.font = '800 24px "Fredoka", monospace';
  ctx.fillText(options.calendarCode, W / 2 + 56, 1063);

  ctx.fillStyle = 'rgba(255,246,229,0.78)';
  ctx.font = '600 19px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Save & share to Instagram or TikTok Stories', W / 2, 1185);

  return canvas.toDataURL('image/png');
}
