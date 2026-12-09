# JOLLYCO — Christmas Wonderland

An interactive, kid-safe holiday site: a 24-day Advent calendar, Santa's Turbo Sleigh
present-catching mini-game, a public wish wall, a poster/gift-share generator, and
seasonal sound — built as a single-page Vue app served from Cloudflare Workers with a
small D1-backed API.

## Stack

- **Vue 3** + TypeScript, built with **Vite**
- **Cloudflare Workers** (via `@cloudflare/vite-plugin`) for the SPA + `/api/*` routes
- **D1** (SQLite) for calendars and wishes

## Getting started

```bash
npm install
npm run dev      # Vite dev server
npm run build    # vue-tsc type-check + production build
npm run preview  # preview the built output
```

## Configuration

Copy `.env.example` to `.env` and fill in the AdSense values (all optional; the ad
slots simply stay empty when unset):

```
VITE_ADSENSE_CLIENT=ca-pub-XXXXXXXXXXXXXXXX
VITE_ADSENSE_SLOT_TOP=1234567890
VITE_ADSENSE_SLOT_BOTTOM=0987654321
```

The D1 binding (`DB`) and the asset/SPA routing live in `wrangler.jsonc`. Apply the
schema before the first deploy:

```bash
npx wrangler d1 execute jollyco-holiday-db --remote --file migrations/0001_init.sql
```

## API

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/api/wishes` | List wishes (seeded with a few starter entries) |
| `POST` | `/api/wishes` | Create a wish |
| `POST` | `/api/wishes/:id/like` | Like a wish |
| `POST` | `/api/calendars` | Create a personalised calendar |
| `GET` | `/api/calendars/:code` | Load a calendar by share code |

Anything not under `/api/*` is served as a single-page app.

## Project layout

```
index.html            SEO/OG shell
src/                  Vue app (components, composables, data, utils, styles)
worker/index.ts       Worker entry: API routes + asset fallback
migrations/           D1 schema
public/               Static assets (hero art, robots.txt, sitemap, manifest)
```
