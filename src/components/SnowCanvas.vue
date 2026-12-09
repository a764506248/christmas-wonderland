<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { useCelebration, type BurstKind } from '../composables/useCelebration';

interface Flake {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  alpha: number;
  layer: number;
  phase: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  decay: number;
  gravity: number;
  kind: BurstKind | 'stardust';
  rot: number;
  vRot: number;
}

const canvasRef = ref<HTMLCanvasElement | null>(null);
const { animationsPaused, snowIntensity, registerCanvasApi } = useCelebration();

let rafId = 0;
let width = 0;
let height = 0;
let dpr = 1;
let windTarget = 0;
let windCurrent = 0;
const flakes: Flake[] = [];
const particles: Particle[] = [];
let fireworkTimers: number[] = [];

const MAX_PARTICLES = 160;
const CONFETTI_COLORS = ['#FFC83D', '#E62E3D', '#2EF2C9', '#4CC9F0', '#FFF6E5', '#FF5D9E'];
const STARDUST_COLORS = ['#FFC83D', '#FFE07D', '#2EF2C9', '#FFF6E5'];

function makeFlake(randomY = false): Flake {
  const layer = Math.random() < 0.25 ? 2 : Math.random() < 0.6 ? 1 : 0;
  const r =
    layer === 2
      ? 3.2 + Math.random() * 2.2
      : layer === 1
        ? 1.9 + Math.random() * 1.4
        : 1 + Math.random() * 1.1;
  return {
    x: Math.random() * (width || 1280),
    y: randomY ? Math.random() * (height || 800) : -10 - Math.random() * 40,
    r,
    vy: 0.48 + layer * 0.42 + Math.random() * 0.5,
    vx: (Math.random() - 0.5) * 0.35,
    alpha: layer === 2 ? 0.38 + Math.random() * 0.22 : 0.45 + Math.random() * 0.4,
    layer,
    phase: Math.random() * Math.PI * 2,
  };
}

function syncFlakeCount() {
  const target = snowIntensity.value === 'blizzard' ? 105 : 52;
  while (flakes.length < target) {
    flakes.push(makeFlake(true));
  }
  if (flakes.length > target) {
    flakes.length = target;
  }
}

function pushParticle(p: Particle) {
  if (particles.length >= MAX_PARTICLES) {
    particles.shift();
  }
  particles.push(p);
}

function spawnStardust(x: number, y: number, vx: number, vy: number, turbo = false) {
  if (animationsPaused.value) return;
  const count = turbo ? 3 : 2;
  for (let i = 0; i < count; i++) {
    pushParticle({
      x: x + (Math.random() - 0.5) * 12,
      y: y + (Math.random() - 0.5) * 12,
      vx: vx + (Math.random() - 0.5) * (turbo ? 2.2 : 1.3),
      vy: vy + (Math.random() - 0.5) * (turbo ? 2.0 : 1.1),
      size: turbo ? 3.2 + Math.random() * 3.8 : 2.4 + Math.random() * 3.0,
      color: STARDUST_COLORS[(Math.random() * STARDUST_COLORS.length) | 0],
      alpha: 1,
      decay: turbo ? 0.02 + Math.random() * 0.015 : 0.026 + Math.random() * 0.016,
      gravity: 0.025,
      kind: 'stardust',
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.14,
    });
  }
}

function burst(x: number, y: number, kind: BurstKind = 'confetti') {
  if (animationsPaused.value) return;
  const count = kind === 'firework' ? 40 : kind === 'hearts' ? 14 : 28;

  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
    const speed =
      kind === 'firework'
        ? 2.2 + Math.random() * 5.6
        : kind === 'hearts'
          ? 1.5 + Math.random() * 3.0
          : 2.0 + Math.random() * 4.6;

    pushParticle({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - (kind === 'hearts' ? 2.2 : 1.7),
      size: kind === 'hearts' ? 14 + Math.random() * 5 : 4 + Math.random() * 4.5,
      color:
        kind === 'hearts'
          ? '#FF5D9E'
          : kind === 'stars'
            ? '#FFC83D'
            : CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      alpha: 1,
      decay: kind === 'firework' ? 0.015 + Math.random() * 0.01 : 0.017 + Math.random() * 0.012,
      gravity: kind === 'hearts' ? 0.04 : 0.11,
      kind,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.15,
    });
  }
}

function grandFireworks() {
  if (animationsPaused.value) return;
  const w = width || window.innerWidth;
  const h = height || window.innerHeight;
  const spots = [
    [w * 0.24, h * 0.26],
    [w * 0.74, h * 0.22],
    [w * 0.5, h * 0.18],
    [w * 0.36, h * 0.32],
    [w * 0.66, h * 0.3],
  ];
  spots.forEach(([sx, sy], idx) => {
    const t = window.setTimeout(() => {
      burst(sx, sy, 'firework');
    }, idx * 210);
    fireworkTimers.push(t);
  });
}

function drawFrame() {
  const canvas = canvasRef.value;
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.clearRect(0, 0, width, height);

  const blizzardMult = snowIntensity.value === 'blizzard' ? 1.85 : 1;
  windCurrent += (windTarget - windCurrent) * 0.04;

  // Fast snowflakes — ZERO shadowBlur!
  ctx.fillStyle = '#FFFFFF';
  for (let i = 0; i < flakes.length; i++) {
    const f = flakes[i];
    f.phase += 0.02;
    f.y += f.vy * blizzardMult;
    f.x += (f.vx + Math.sin(f.phase) * 0.35 + windCurrent * (0.4 + f.layer * 0.35)) * blizzardMult;

    if (f.y > height + 12) {
      f.y = -12;
      f.x = Math.random() * width;
    }
    if (f.x > width + 12) f.x = -12;
    if (f.x < -12) f.x = width + 12;

    if (f.layer === 2) {
      ctx.globalAlpha = f.alpha * 0.28;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r * 1.9, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = f.alpha;
    ctx.beginPath();
    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Fast particles — 2-circle soft glow instead of shadowBlur
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += p.gravity;
    p.vx *= 0.985;
    p.rot += p.vRot;
    p.alpha -= p.decay;

    if (p.alpha <= 0) {
      particles.splice(i, 1);
      continue;
    }

    const alpha = Math.max(0, p.alpha);
    if (p.kind === 'hearts') {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.font = `${Math.round(p.size)}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('❤️', p.x, p.y);
      ctx.restore();
    } else if (p.kind === 'stars' || p.kind === 'stardust') {
      ctx.fillStyle = p.color;
      ctx.globalAlpha = alpha * 0.28;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * 1.7, 0, Math.PI * 2);
      ctx.fill();

      ctx.globalAlpha = alpha;
      ctx.beginPath();
      for (let s = 0; s < 5; s++) {
        const a = p.rot + (s * Math.PI * 2) / 5 - Math.PI / 2;
        const b = a + Math.PI / 5;
        const sx = p.x + Math.cos(a) * p.size;
        const sy = p.y + Math.sin(a) * p.size;
        const bx = p.x + Math.cos(b) * (p.size * 0.45);
        const by = p.y + Math.sin(b) * (p.size * 0.45);
        if (s === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
        ctx.lineTo(bx, by);
      }
      ctx.closePath();
      ctx.fill();
    } else if (p.kind === 'firework') {
      ctx.fillStyle = p.color;
      ctx.globalAlpha = alpha * 0.25;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * 1.25, 0, Math.PI * 2);
      ctx.fill();

      ctx.globalAlpha = alpha;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * 0.55, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size * 0.5, -p.size * 0.3, p.size, p.size * 0.6);
      ctx.restore();
    }
  }

  ctx.globalAlpha = 1;

  if (!animationsPaused.value) {
    rafId = window.requestAnimationFrame(drawFrame);
  }
}

function resizeCanvas() {
  const canvas = canvasRef.value;
  if (!canvas) return;
  dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = Math.floor(width * dpr);
  canvas.height = Math.floor(height * dpr);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
}

function handlePointerMove(e: PointerEvent) {
  if (width > 0) {
    windTarget = (e.clientX / width - 0.5) * 1.2;
  }
}

watch(snowIntensity, () => {
  syncFlakeCount();
});

watch(animationsPaused, (paused) => {
  if (paused) {
    window.cancelAnimationFrame(rafId);
    rafId = 0;
  } else if (!rafId) {
    rafId = window.requestAnimationFrame(drawFrame);
  }
});

onMounted(() => {
  resizeCanvas();
  syncFlakeCount();
  registerCanvasApi({ burst, grandFireworks, spawnStardust });
  window.addEventListener('resize', resizeCanvas, { passive: true });
  window.addEventListener('pointermove', handlePointerMove, { passive: true });

  if (!animationsPaused.value) {
    rafId = window.requestAnimationFrame(drawFrame);
  } else {
    drawFrame();
  }
});

onBeforeUnmount(() => {
  window.cancelAnimationFrame(rafId);
  fireworkTimers.forEach((t) => window.clearTimeout(t));
  fireworkTimers = [];
  registerCanvasApi(null);
  window.removeEventListener('resize', resizeCanvas);
  window.removeEventListener('pointermove', handlePointerMove);
});
</script>

<template>
  <canvas ref="canvasRef" class="snow-canvas" aria-hidden="true"></canvas>
</template>

<style scoped>
.snow-canvas {
  position: fixed;
  inset: 0;
  z-index: 40;
  pointer-events: none;
}
</style>
