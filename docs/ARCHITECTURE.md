# JOLLYCO North Pole Wonderland — 全栈架构与核心逻辑说明

本项目是一个面向北美儿童及家庭的圣诞线上送礼与互动倒数日历应用，采用 **Vue 3 + TypeScript + Vite 6（前端 SPA）** 与 **Cloudflare Workers + D1 + HTMLRewriter（边缘后端）** 的前后端一体化架构（通过 `@cloudflare/vite-plugin` 统一开发与构建）。

---

## 0. 项目流程图（端到端业务与爬虫路径）

```mermaid
flowchart TD
    Home["首页 / (HomePage.vue)"] -->|"选择: 送礼物"| Create["/create 礼盒定制页: 填孩子昵称与署名 / 选数字玩具 / 写贺卡"]
    Home -->|"选择: 倒数日历"| Cal["/calendar 24天倒数日历木屋"]

    Create -->|"提交表单"| PostGift["POST /api/gifts"]
    PostGift --> D1Gifts[("D1 数据库: gifts 表")]
    D1Gifts --> ShareLink["生成专属分享短链 /gift/JOLLY-XXXXX"]
    ShareLink -->|"家长发送链接给小朋友"| OpenGift["小朋友打开 /gift/:code"]
    OpenGift --> HtmlRewriter["Worker HTMLRewriter (注入 noindex + 个性化 OG 标签)"]
    HtmlRewriter --> GetGift["GET /api/gifts/:code"]
    GetGift --> PlayRoom["拆盒、播放圣诞音乐、游玩数字玩具"]
    PlayRoom -->|"亲友留言"| PostNote["POST /api/gifts/:code/notes"]
    PostNote --> D1Notes[("D1 数据库: gift_notes 表")]

    Cal -->|"点击日历门"| DoorModal["DoorModal 惊喜弹窗"]
    DoorModal --> SleighBag["雪橇接礼背包 (My Sleigh Gift Bag)"]

    Crawler["搜索引擎爬虫"] -->|"抓取公开页面"| PublicRoutes["/, /create, /calendar"]
    PublicRoutes --> IndexSitemap["HTMLRewriter 注入 index, follow + /sitemap.xml"]
```

---

## 1. 系统整体架构（前后端请求分发）

所有请求在 `wrangler.jsonc` 中通过 `assets.run_worker_first` 优先进入边缘 Worker（`worker/index.ts`），由 Worker 按路径分流为 **JSON API 请求** 与 **SPA 页面 + 动态 SEO 渲染请求**：

```mermaid
flowchart TD
    Browser["用户浏览器 / 爬虫 / 社交分享抓取"] --> Worker["Cloudflare Worker (worker/index.ts)"]
    Worker -->|"pathname 以 /api/ 开头"| Schema["ensureSchema(env.DB)"]
    Schema -->|"POST/GET /api/gifts, /notes, /wishes, /calendars"| D1["Cloudflare D1 (SQLite)"]
    D1 --> JsonRes["JSON Response (no-store)"]

    Worker -->|"非 /api/ 路径 (/, /create, /calendar, /gift/:code, 静态资源)"| Assets["env.ASSETS.fetch(/)"]
    Assets -->|"content-type 包含 text/html"| SeoMeta["resolveSeoMeta(url, env)"]
    SeoMeta -->|"/gift/:code 查询 D1 礼盒接收人/发送人"| D1
    SeoMeta --> Rewriter["HTMLRewriter 注入 title / description / robots / canonical / OG"]
    Rewriter --> HtmlRes["动态 SEO HTML 响应"]
    Assets -->|"JS / CSS / XML 等非 HTML 资源"| StaticRes["直接返回静态资源"]
```

---

## 2. 核心送礼闭环流程（时序图）

```mermaid
sequenceDiagram
    actor Parent as 家长 / 亲友
    participant CreatePage as /create (CreateGiftPage.vue)
    participant Worker as Worker API (worker/index.ts)
    participant D1 as Cloudflare D1
    actor Kid as 小朋友
    participant GiftRoom as /gift/:code (GiftRoomPage.vue)

    Parent->>CreatePage: 填写孩子昵称、署名、挑选玩具、写贺卡
    CreatePage->>Worker: POST /api/gifts
    Worker->>D1: INSERT INTO gifts (生成 JOLLY-XXXXX 短码)
    D1-->>Worker: 写入成功
    Worker-->>CreatePage: 201 { code, giftUrl, gift }
    CreatePage-->>Parent: 展示专属分享链接与金卡凭证

    Parent->>Kid: 通过短信 / WhatsApp / 复制链接发送 /gift/:code
    Kid->>Worker: GET /gift/:code
    Worker->>D1: 查询 gifts 表获取 child_name / sender_name
    Worker-->>Kid: HTMLRewriter 注入 noindex + 个性化 OG 标签的 SPA 页面

    GiftRoom->>Worker: GET /api/gifts/:code
    Worker->>D1: 查询 gifts 与 gift_notes
    Worker-->>GiftRoom: 200 { gift, notes }
    Kid->>GiftRoom: 拆开礼盒、播放圣诞音乐、玩数字玩具 (ToyPlayroom.vue)

    Parent->>GiftRoom: 在亲友祝福墙填写便签并提交
    GiftRoom->>Worker: POST /api/gifts/:code/notes
    Worker->>D1: INSERT INTO gift_notes
    Worker-->>GiftRoom: 201 { note }
```

---

## 3. 后端接口规范（`worker/index.ts`）

所有接口均由 `worker/index.ts` 提供，响应头统一设置 `Content-Type: application/json; charset=utf-8` 与 `Cache-Control: no-store`。

| Method | Path | Request Body | Response Body | 状态码 |
| --- | --- | --- | --- | --- |
| `POST` | `/api/gifts` | `{ childName?, senderName?, theme?, toys?, sticker?, note?, includeCalendar? }`（默认兜底：`childName='Leo'`, `senderName='Aunt Sarah'`, `theme='aurora'`, `toys=['snowglobe','musicbox','fireworks']`, `sticker='🦌'`, `includeCalendar=true`） | `{ code, giftUrl, gift }` | `201` / `500` |
| `GET` | `/api/gifts/:code` | —（`:code` 自动去除首尾空格并转大写） | `{ gift, notes }` 或 `{ error: "Gift code not found" }` | `200` / `404` / `500` |
| `POST` | `/api/gifts/:code/notes` | `{ text, author?, sticker? }`（`text` 必填，最多 180 字；`author` 默认 `'North Pole Family'`，`sticker` 默认 `'🎄'`） | `{ note }` 或 `{ error }` | `201` / `400`（缺 `text`） / `404`（礼盒不存在） / `500` |
| `GET` | `/api/wishes` | — | `{ wishes }`（最多返回最新 40 条） | `200` / `500` |
| `POST` | `/api/wishes` | `{ text, author?, sticker?, wrapStyle? }`（`text` 必填，最多 200 字） | `{ wish }` 或 `{ error }` | `201` / `400` / `500` |
| `POST` | `/api/wishes/:id/like` | — | `{ id, likes }` 或 `{ error: "Wish not found" }` | `200` / `404` / `500` |
| `POST` | `/api/calendars` | `{ ownerName?, theme?, openedIds?, wish?, giftsCount? }` | `{ code, shareUrl, calendar }` | `201` / `500` |
| `GET` | `/api/calendars/:code` | — | `{ calendar, notes: [] }` 或 `{ error: "Calendar not found" }` | `200` / `404` / `500` |

> **自动初始化数据**：Worker 启动时通过 `ensureSchema(env.DB)` 建表，并自动插入 3 条示例愿望与演示礼盒 `JOLLY-8K3P9`（接收人 `Leo`，附带 3 条亲友祝福），确保开箱即用。

---

## 4. 数据库表结构（`migrations/0001_init.sql`）

1. **`gifts`**：存储个性化儿童礼盒
   - 主键 `code` (`TEXT`)、`child_name`、`sender_name`、`theme`、`toys` (JSON 字符串)、`sticker`、`note`、`include_calendar` (`INTEGER`)、`created_at`
2. **`gift_notes`**：存储礼盒关联的亲友祝福便签（索引 `idx_gift_notes_code (gift_code, created_at DESC)`）
   - 主键 `id` (`TEXT`)、`gift_code`、`author`、`sticker`、`text`、`created_at`
3. **`wishes`**：存储圣诞愿望墙卡片（索引 `idx_wishes_created (created_at DESC)`）
   - 主键 `id` (`TEXT`)、`calendar_code`、`author`、`sticker`、`text`、`wrap_style`、`likes`、`created_at`
4. **`calendars`**：存储可分享的 24 天日历进度
   - 主键 `code` (`TEXT`)、`owner_name`、`theme`、`opened_ids` (JSON 数组字符串)、`wish`、`gifts_count`、`created_at`

---

## 5. 前端页面与核心模块映射

- **路由配置**：`src/router.ts`（`createWebHistory()`）
  - `/` → `src/pages/HomePage.vue`：极光雪橇动画首屏（`HeroStage.vue`）、送礼引导、数字玩具预览、家长 FAQ 与愿望墙。
  - `/create` → `src/pages/CreateGiftPage.vue`：3 步礼盒定制表单、实时 3D 礼盒预览、生成 `/gift/JOLLY-XXXXX` 短链、复制/原生分享、下载金卡 PNG。
  - `/gift/:code` → `src/pages/GiftRoomPage.vue`：拆盒动画舞台、北美风格圣诞明信片、可玩数字玩具游乐场（`src/components/toys/ToyPlayroom.vue`）及该孩子专属的亲友祝福墙。
  - `/calendar` → `src/pages/CalendarPage.vue`：24 天倒数日历木屋（`AdventCalendar.vue` + `DoorModal.vue`）与雪橇接礼背包。
- **公共组件与工具**：
  - `src/components/NavBar.vue` / `src/components/SiteFooter.vue`：全局导航、背景圣诞音乐控制与页脚。
  - `src/utils/api.ts`：封装全部后端 API 的强类型请求函数。
  - `src/data/toys.ts`：4 款 100% 免费交互数字玩具配置（`snowglobe`、`musicbox`、`fireworks`、`polarbear`）。

---

## 6. SEO 与儿童隐私策略

- **公开页面可索引**：`/`、`/create`、`/calendar` 在 `worker/index.ts` 中由 `HTMLRewriter` 注入 `robots = "index, follow, max-image-preview:large"` 及各自专属的 `<title>`、`<meta name="description">`、`canonical`、OG 与 Twitter 标签，并收录于 `public/sitemap.xml`。
- **儿童礼盒私密页面防收录**：`/gift/:code` 动态注入 `robots = "noindex, nofollow"` 且**不写入** `sitemap.xml`，避免儿童姓名与祝福被搜索引擎抓取；同时保留动态 `og:title` 与 `og:description`（包含孩子与送礼人姓名），方便家长在短信/社交软件中分享时展示富媒体卡片。

---

## 7. 本地开发、自动化测试与生产部署

### 本地运行
```bash
npm install
npm run dev
```

### 自动化测试
- **后端 Worker API 集成测试**（Vitest + `@cloudflare/vitest-pool-workers`，位于 `test/api/gifts.test.ts`）：
  ```bash
  npm test
  ```
- **端到端浏览器与移动端布局测试**（Playwright，位于 `test/e2e/flow.spec.ts`，覆盖桌面端与 iPhone 13 移动端视口）：
  ```bash
  npm run test:e2e
  ```
- **一键运行全部测试**：
  ```bash
  npm run test:all
  ```

### 部署到 Cloudflare Workers + D1
1. 创建远程 D1 数据库：
   ```bash
   npx wrangler d1 create jollyco-holiday-db
   ```
2. 将命令输出的 `database_id` 填入 `wrangler.jsonc` 中的 `d1_databases[0].database_id`。
3. 执行远程数据库迁移：
   ```bash
   npx wrangler d1 migrations apply DB --remote
   ```
4. 构建前端与 Worker 并部署：
   ```bash
   npm run build && npx wrangler deploy
   ```
