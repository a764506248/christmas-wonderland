# ChristmasGiftBox (JOLLYCO) — Free Online Christmas Gift Box & 24-Day Advent Calendar

**Live Website:** [https://christmasgiftbox.org](https://christmasgiftbox.org/)

**ChristmasGiftBox** is a free, family-friendly, no-login interactive holiday web app built for US kids, parents, and friends. Unwrap a 24-day virtual Advent calendar right on the home page, pack playable digital toys into a personalized gift link, and share holiday cheer with family anywhere in the world.

---

## Explore Features & Holiday Pages

- **Home & Two-Column Advent Chalet:** [ChristmasGiftBox — Free Online Christmas Gift Box](https://christmasgiftbox.org/)
- **Gift Box Builder:** [Send a Free Online Christmas Gift Box to Kids](https://christmasgiftbox.org/create)
- **Interactive Advent Calendar:** [24-Day Virtual Advent Calendar for Kids](https://christmasgiftbox.org/calendar)
- **Friends Edition:** [Friends Advent Calendar Online](https://christmasgiftbox.org/friends-advent-calendar)
- **Live Countdown:** [Christmas Countdown 2026](https://christmasgiftbox.org/christmas-countdown)
- **Playable Digital Toys:**
  - [Virtual Snowglobe Online](https://christmasgiftbox.org/virtual-snowglobe)
  - [Free Christmas Music Box Online](https://christmasgiftbox.org/christmas-music-box)
  - [Free Online Christmas Games for Kids](https://christmasgiftbox.org/kids-christmas-games)
- **Live Demo Gift Room:** [Open Leo's Demo Gift Box (`JOLLY-8K3P9`)](https://christmasgiftbox.org/gift/JOLLY-8K3P9)
- **Guides & Ideas:** [ChristmasGiftBox Guides & Holiday Ideas](https://christmasgiftbox.org/blog)
- **Parents & Privacy:** [Parents Guide](https://christmasgiftbox.org/parents) · [Privacy Policy](https://christmasgiftbox.org/privacy)

---

## Key Capabilities

1. **No Sign-Up, Instant Gift Links (`/create` → `/gift/:code`)**: Parents and relatives pick a wrapping theme, pack up to 3 playable toys (Crystal Snowglobe, North Pole Music Box, Sky Fireworks Cannon, Talking Polar Bear), write a postcard, and share a `JOLLY-XXXXX` link in 30 seconds.
2. **24-Day Advent Chalet & Sleigh Gift Bag**: Open daily illustrated doors from December 1 to 24 and unlock full-screen Blizzard, Aurora, and Grand Fireworks effects.
3. **Edge SSR SEO (`HTMLRewriter`)**: Public pages serve route-specific titles, descriptions, canonicals, JSON-LD (`Organization`, `WebSite`, `WebApplication`, `FAQPage`), and SSR semantic HTML, while private `/gift/:code` pages enforce `noindex, nofollow` for child privacy.

---

## Tech Stack

- **Frontend:** Vue 3 + TypeScript + Vue Router + Vite 6
- **Edge Backend & SSR:** Cloudflare Workers (`@cloudflare/vite-plugin`) + `HTMLRewriter`
- **Database:** Cloudflare D1 (SQLite)
- **Testing:** Vitest (`@cloudflare/vitest-plugin`) + Playwright E2E

---

## API Endpoints (`worker/index.ts`)

| Method | Path | Purpose |
| --- | --- | --- |
| `POST` | `/api/gifts` | Create a personalized gift box (`JOLLY-XXXXX`) |
| `GET` | `/api/gifts/:code` | Fetch a gift box and its family cheer notes |
| `POST` | `/api/gifts/:code/notes` | Post a family holiday note to a gift box |
| `GET` / `POST` | `/api/wishes` | Read or post holiday wishes |
| `POST` | `/api/wishes/:id/like` | Like a wish |
| `POST` / `GET` | `/api/calendars` | Save or load shared calendar progress |

---

## Local Development & Tests

```bash
npm install
npm run dev       # Start Vite + Cloudflare Workers local dev server
npm run build     # Run vue-tsc typecheck + production build
npm test          # Run Vitest Worker API integration tests
npm run test:e2e  # Run Playwright desktop & mobile E2E tests
npm run test:all  # Run all API + E2E tests
```
