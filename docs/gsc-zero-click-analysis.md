# GSC「有曝光零点击」诊断与近义词扩展清单

- 站点：https://christmasgiftbox.org/
- 数据快照：2026-12-14（GSC 热门查询，8 个词，展示合计 **15** 次，点击 **0**）
- 数据源：GSC 截图 + Google Autocomplete 实抓（`suggestqueries.google.com`，`hl=en&gl=us`）+ 线上 5 个 URL 的 SSR 抽检
- 相关文档：`docs/seo-traffic-directories.md`、`docs/delivery-results.md`

---

## 一、原始数据

| 查询词 | 点击 | 展示 | 站内已有承接页 |
|---|---:|---:|---|
| 24 days of christmas advent calendar | 0 | 6 | `/24-days-of-christmas-advent-calendar`、`/calendar`、24 个 `/door/N`、23~0 days 变体 |
| online advent calendar | 0 | 2 | `/online-advent-calendar`、`/calendar` |
| holiday music box | 0 | 2 | `/christmas-music-box` |
| advent calendar online kids | 0 | 1 | `/calendar`、`/online-advent-calendar` |
| christmas gift box calendar | 0 | 1 | `/christmas-gift-box-advent-calendar-guide` |
| holiday calendar gift box | 0 | 1 | 同上 |
| snow globe online | 0 | 1 | `/virtual-snowglobe` |
| interactive snowglobe | 0 | 1 | `/virtual-snowglobe` |

**8 个词站内全部已有专门页面，不存在「没内容」的缺口。**

---

## 二、问题 1：是页面内容不够好吗？

### 结论：不是主因。15 次曝光 / 0 点击在统计上完全正常，真正的问题有三个，且都不是「内容写得差」。

#### 2.1 样本量太小，0 点击是期望值

展示 15 次，即使按 5% CTR 算也只有 0.75 次期望点击，0 点击毫无异常。GSC 在这个量级不提供任何可推断「内容质量」的信号。

#### 2.2 页面刚上线，Google 还在试探期

`public/sitemap.xml` 中 `/online-advent-calendar`、`/24-days-*` 词簇、friends 词簇的 `lastmod` 全是 **2026-12-14**（就是今天）。GSC 数据本身滞后 1–3 天。1–6 次展示是新页面刚被索引、Google 在长尾位置做试探性曝光的典型形态，排名大概率在第 20 名之后。

**这个阶段改正文，几周后才可能看到效果 —— 而 12/14 距 Advent 季结束（12/24）只剩 10 天。**

#### 2.3 技术面抽检：没有硬伤

用 Googlebot UA 实测 5 个线上 URL：

| URL | HTTP | title / description | canonical | robots | SSR 正文 |
|---|---|---|---|---|---|
| `/24-days-of-christmas-advent-calendar` | 200 | ✅ | ✅ 自指 | `index, follow` | ✅ 14.9 KB |
| `/online-advent-calendar` | 200 | ✅ | ✅ 自指 | `index, follow` | ✅ 19.9 KB |
| `/virtual-snowglobe` | 200 | ✅ | ✅ 自指 | `index, follow` | ✅ 12.5 KB |
| `/christmas-music-box` | 200 | ✅ | ✅ 自指 | `index, follow` | ✅ 12.4 KB |
| `/christmas-gift-box-advent-calendar-guide` | 200 | ✅ | ✅ 自指 | `index, follow` | ✅ 14.1 KB |

收录、canonical、robots、SSR 语义正文都没问题。`index.html` 还有 `WebApplication` + `FAQPage` JSON-LD。所以不是「页面没被抓到 / 被 noindex / 是空壳」。

#### 2.4 真正的问题 A：搜索意图错配（最关键）

Google Autocomplete 实抓结果：

```
holiday music box
  → holiday music box mr christmas / skaters / brilliant music box app
    / symphonium / dior / outdoor
christmas gift box calendar
  → christmas gift box advent calendar / duck advent calendar
    / sephora / dior / mac / sostrene grene / for adults
24 days of christmas advent calendar
  → glasshouse / makeup / lego / wine / for men / for adults
gift box advent calendar
  → netflix / rituals / makeup gift sets / kinder mix
snow globe
  → snow globe town (Hallmark 电影) / movie / cookies
```

这几组词的真实意图是**买实体商品**（美妆日历、品牌礼盒、机械音乐盒、Hallmark 电影周边）。本站是「免费、免登录、浏览器里玩的互动玩具」，搜索者即便看到结果也不会点。这类曝光本来就是 Google 把边缘结果塞进长尾位置，不是内容质量能修的。

反过来，`online advent calendar` 的联想词（maker / with friends / free / for kids / 2026 / ideas / game）和 `digital advent calendar`、`advent calendar online free/interactive/game/kids` 才是**真同义、意图一致**的词。

#### 2.5 真正的问题 B：title 与查询词对不上

| 页面 | 现状 | 问题 |
|---|---|---|
| `/christmas-gift-box-advent-calendar-guide` | title = `How Parents Use a Virtual Advent Calendar \| ChristmasGiftBox` | slug 像是承接 gift box calendar，但标题和描述里**完全没有 "gift box calendar"**。承接 `christmas gift box calendar` / `holiday calendar gift box` 时，SERP 里看不出相关性 |
| `/virtual-snowglobe` | title = `Virtual Snowglobe Online` | 站内全用连写 `snowglobe`，用户搜的是分写 `snow globe online` / `interactive snow globe`（含空格）。Google 会做归一，但 SERP 字面不匹配会压 CTR |
| `/christmas-music-box` | title = `Free Christmas Music Box` | 差 `holiday` 这个词形（但该词本身是购物意图，不值得为它改） |

另外 4 个 `SeoLandingPage` 的 H1 在 `src/data/seoPages.ts` 里是全大写（`VIRTUAL SNOWGLOBE ONLINE — CHRISTMASGIFTBOX`），不过 Worker SSR 已覆盖成正常大小写，线上不受影响 —— **这条不算问题**。

#### 2.6 真正的问题 C：同主题页面扎堆，互相稀释

同一天上线 24 个 `/N-days-of-christmas-advent-calendar` + 24 个 `/door/N` + 10 个 friends 词簇页，站内现有 40+ 篇文章。内容虽不是纯模板替换（每篇 N-days 有独立角度），但主题高度重叠、内链互相串联、 canonical 各自自指。Google 对这种新域名 + 批量词簇通常先给极低曝光试探，并可能整体判为 doorway/薄内容集群，导致**哪个页都没法冒头**。

这不是「某一页内容不好」，是「页面太多太像」。

---

## 三、问题 2：有没有相关近义词可以新增内容？

**有，而且拿到了真实联想词数据。但按价值分三档，结论是「改现有页」而不是「新建页」。**

### A 档｜真同义、意图一致 → 值得补进现有页（优先级高）

| 近义词（Autocomplete 实抓） | 建议落点 |
|---|---|
| `digital advent calendar` / `digital advent calendar free` / `for kids` / `2026` / `maker` / `ideas` | `/online-advent-calendar`、`/calendar` 的 H2 + FAQ |
| `advent calendar online free` / `online interactive` / `online game` / `online maker` / `online kids` / `online friends` | `/online-advent-calendar` 的 H2 小标题与 FAQ 问句 |
| `free online advent calendar for kids` / `free christmas calendar for kids` | `/calendar`、`/parents` |
| `christmas countdown calendar for kids` / `2026` | `/christmas-countdown` 的正文与 FAQ |
| `virtual snow globe maker` / `virtual snow globe shake` / `online snow globe shake` / `interactive snow globe online` | `/virtual-snowglobe` 的 H2 + FAQ |
| `advent calendar app free` / `with friends` | 谨慎：`app` 意图可能是找原生 App，只适合放进 FAQ 做「无需下载 App」的对比句 |

### B 档｜词形 / 拼写变体 → 只改现有页文案，绝不新建页

| 变体组 | 做法 |
|---|---|
| `snow globe` ↔ `snowglobe` ↔ `snow globe online` ↔ `interactive snowglobe` | `/virtual-snowglobe` 的 title、H1、正文里**两种写法各出现一次** |
| `gift box calendar` ↔ `advent calendar gift box` ↔ `christmas gift box advent calendar` ↔ `holiday calendar gift box` | 在 `/christmas-gift-box-advent-calendar-guide` 的 title / H2 里自然覆盖 |
| `24 days of christmas` ↔ `24-day advent calendar` ↔ `24 door calendar` | 现有页正文已覆盖大半，不必动 |
| `christmas music box` ↔ `online music box` ↔ `holiday music box` | 只在 FAQ 里做一句说明，别为 `holiday music box` 造页 |

### C 档｜购物 / 成人 / 影视意图 → **明确不追**

```
sephora / dior / mac / makeup / wine / for men / for adults /
glasshouse / lego / mr christmas / symphonium / brilliant music box /
snow globe town (Hallmark) / snow globe movie /
christmas countdown calendar printable / diy / felt / with chocolate
```

追这些词即使拿到曝光也不会有点击（正是截图里 0 点击的一部分来源），还会把站点主题从「免费儿童互动玩具」稀释成「圣诞礼品导购」。

### 为什么不建议「新增页面」而不是「新增内容」

1. 站内已有 40+ 篇博客、24 个 door 页、24 个 N-days 页、4 个 SEO 落地页，其中大批是 12/14 当天才进 sitemap、Google 还没评估完。
2. 再开新页会继续稀释抓取预算、加重同主题页面互斗（keyword cannibalization），并放大 2.6 的 doorway 风险。
3. 距 12/24 只剩 10 天，新页来不及被索引与排名；改现有页的 title / description 反而可能在一两天内影响 CTR。

**正确动作是「在已有页面里新增内容段落」，不是「新增 URL」。**

---

## 四、建议执行顺序

1. **先补一列数据（不猜）**：在 GSC「热门查询」里勾选 **平均排名** 和 **网页** 两列，导出这 8 个词。
   - 平均排名 > 20 → 纯粹是位置问题，**不要改正文**，只需等收录稳定 + 继续做外链（见 `docs/delivery-results.md`）。
   - 平均排名 5–15 且仍 0 点击 → 才是标题/描述 CTR 问题，执行第 2 步。
   - 一个词同时命中多个站内 URL → 关键词互斗，需要合并或调整 canonical。
2. **改 4 个现有页的 title / description**（不动 URL），把差异化词放进前 60 字符：`free` / `no sign-up` / `24 doors` / `play now` / `for kids`，并让查询词的字面写法出现在 title 里。
3. **修 `/christmas-gift-box-advent-calendar-guide`**：要么把 title 改成含 `Christmas Gift Box Calendar` 的真实承接标题，要么明确放弃这两个词、从内链锚文本里摘掉。
4. **`/virtual-snowglobe` 同时写 `snow globe` 与 `snowglobe`**。
5. **把 A 档词写进现有页的 H2 / FAQ**，一个页面集中 2–3 个词，别每页塞十个。
6. **暂停新增 URL**，直到 GSC 显示已有页面开始稳定拿到点击。
7. **12/26 之后**：季节性词流量会断崖，届时把这批页面作为「明年 11 月提前上线」的存量资产，而不是现在继续加码。

---

## 五、边界与注意事项

- 本分析基于 15 次曝光的极小样本，**不能据此判定内容质量**；所有结论都以「排名列补齐后复核」为前提。
- Google SERP 直接抓取不可用（返回 JS 重试页，无 `<h3>` 结果块），因此**没有真实的平均排名数据**，本文不编造排名数字。
- Google Autocomplete 是联想词，不是搜索量；它只能证明词形存在与意图方向，不能证明有量。
- 已发外链（PromoteIndex live、GainWeb/Surfnetkids 待审核）仍在建设期，新域名权重低是这些词排名靠后的合理外部原因。
- 未绕过验证码、未付费买链接；本文不涉及任何自动化提交动作。

---

## 七、改进空间（按优先级，2026-12-14 代码 + 线上复检）

复检范围：`worker/index.ts` 的 HTMLRewriter、`index.html` 的 JSON-LD、`src/data/blogArticles.ts` 全部 46 篇 metaTitle、`public/robots.txt`、dist 产物体积、4 个线上路由的可见正文与结构化数据。

### P0｜全站共用一份 JSON-LD，非首页的 FAQ 是「不可见声明」（明确的合规问题）

`applySeoRewriter()` 只替换 `title / description / robots / canonical / og:* / twitter:* / div#app`，**不碰 `<script type="application/ld+json">`**。因此首页 `index.html` 里那组 `@graph`（`Organization` / `WebSite` / `WebApplication` / `FAQPage` 含 4 条 FAQ）被原样复制到每一个路由。

实测（去掉 `<script>` 后只看可见正文）：

| 路由 | JSON-LD 声明 FAQ | 页面可见这 4 条问句 | 页面自己有没有 FAQ 段 |
|---|---:|---|---|
| `/` | 4 | ✅ 有 | ✅ `FaqSection.vue`，与 JSON-LD 一致 |
| `/virtual-snowglobe` | 4 | ❌ **一条都没有** | ❌ 无 |
| `/christmas-music-box` | 4 | ❌ | ❌ 无 |
| `/online-advent-calendar` | 4 | ❌ | ✅ **有自己的 5 条 FAQ，却声明了首页那 4 条** |
| `/calendar` | 4 | ❌ | ❌ 无 |

Google 结构化数据指南要求 `FAQPage` 的每个 Q&A 必须在页面上可见；现在属于「声明与可见内容不符」。而且 2023 年起 FAQ 富摘要基本只给政府/健康类权威站，普通站保留它的收益接近 0，风险却是实的。

**改法（二选一）**：
- 省事：把 `index.html` 的 `FAQPage` 整块删掉，其余 `@graph` 保留，全站合规。
- 正确：在 `applySeoRewriter` 里加 `.on('script[type="application/ld+json"]', ...)`，按 `SeoMeta` 生成每页自己的 schema —— `/online-advent-calendar` 用它自己那 5 条 FAQ，`/virtual-snowglobe` 等没有 FAQ 的页不输出 `FAQPage`。顺手补 `mainEntityOfPage` 指向当前 canonical。

顺带：`WebApplication` 的 `url` 现在全站都写死首页 `https://christmasgiftbox.org/`，没有 `mainEntityOfPage` / `BreadcrumbList`。

> 补充核对：SSR 用 `el.setInnerContent()` 替换 `div#app`，但 `HomePage.vue` 里确实有 `Why Families Love...` 的 H2、`FaqSection.vue`，`SiteFooter.vue` 与 SSR 共用 `FOOTER_LINK_GROUPS`，**两端内容基本一致，不是 cloaking**，不用为此整改。仅 `SeoLandingPage.vue` 的 H1 来自 `seoPages.ts` 的全大写，与 SSR 的正常大小写略有差异，优先级很低。

### P1｜这 10 天内还可能见效的

| # | 问题 | 实测 | 改法 |
|---|---|---|---|
| 1 | **title 与 slug / 查询词错配** | `/christmas-gift-box-advent-calendar-guide` 线上 title = `How Parents Use a Virtual Advent Calendar`，与 slug 和两个有曝光的 gift box calendar 词毫无字面关系 | 要么改成真正承接该词的标题，要么明确放弃这两个词并清掉内链锚文本 |
| 2 | **关键词互斗** | 46 篇文章里 **35 篇**标题含 `advent calendar`、**10 篇**含 `friends`；再加 `/calendar`、`/friends-advent-calendar`、`/online-advent-calendar`、25 个 `/door/N`、25 篇 N-days | 给每页指定**唯一主词**：重叠的合并 / 改标题 / 调 canonical；GSC 勾「网页」列可看到一个词命中几个 URL |
| 3 | **title 长度与品牌后缀** | 首页 title 64 字符（会被截）；46 篇平均 56.2、4 篇 > 60；**46/46 全部**带 ` \| ChristmasGiftBox`（约 18 字符） | 核心页保留品牌；长尾页缩短或去掉后缀，把 `free / no sign-up / 24 doors / for kids` 放进前 60 字符 |
| 4 | **snowglobe 分写/连写** | 站内一律 `snowglobe`，用户搜 `snow globe online` / `interactive snow globe` | 在 `/virtual-snowglobe` 的 title、H1、正文里两种写法各出现一次 |

### P2｜Core Web Vitals（移动端影响最大）

| # | 问题 | 实测 | 改法 |
|---|---|---|---|
| 5 | **LCP 图片 0.9 MB PNG** | `public/hero-north-pole.png` = **0.9 MB**，且 `index.html` 里 `preload + fetchpriority=high`，几乎一定是 LCP 元素 | 转 WebP / AVIF（1376×768 预计可压到 100–200 KB），保留 `fetchpriority=high` |
| 6 | **图片缓存策略** | 线上 `cache-control: public, max-age=0, must-revalidate`，文件名无 hash | 改格式后带内容 hash + 长缓存（`max-age=31536000, immutable`） |
| 7 | **首屏脚本与字体** | 单 bundle **379 KB JS + 60 KB CSS**；Google Fonts 三族多字重（Bricolage / Fredoka / Plus Jakarta）；head 内 AdSense + Clarity 两个第三方脚本 | 按路由 code split；精简字重；第三方脚本延到首次交互后或 `requestIdleCallback` |

### P3｜结构性 / 长期（12/26 之后做更划算）

8. **内链权重均摊**：每页 footer 固定 33 条、首页 65 条，全站完全相同，等于把权重平均分给所有页。给 3–4 个核心页（`/calendar`、`/online-advent-calendar`、`/create`）在**正文首段**加定向锚文本 contextual 内链，比再加 footer 链接有效。
9. **层级信号缺失**：全站无 `BreadcrumbList`，`/blog` 无 `CollectionPage`，`/door/N` 24 页层级较深。补面包屑（前后端都要渲染）能改善 SERP 展现与抓取理解。
10. **sitemap lastmod 全手工**：81 个 URL 的 lastmod 是写死的日期，其中 12-14 那批是同一天批量填的。Google 会忽略它认定的不真实 lastmod，长期应改成构建时按真实内容变更生成。
11. **首页正文深度**：首页 SSR editorial 只有 3 段，竞品约 2,500 词（见 `docs/competitor-adventwithfriends-analysis.md`）。要加就**前后端一起渲染**（`HomePage.vue` 已有 `Why Families Love...` 段的先例），不要只往 SSR 里塞。
12. **季节窗口**：12/26 之后这批词流量断崖。把现有页面当作「明年 11 月提前上线」的存量资产，现在别再为今年加码。

---

## 八、明确不建议做的事

- **不要在 robots.txt 加 `Disallow: /gift/`**：私密礼盒页靠页面级 `noindex, nofollow` 保护，一旦 robots 禁止抓取，Google 就读不到 noindex，反而可能把 URL 编入索引（儿童隐私风险）。当前 `robots.txt` 只有 `Allow: /` + Sitemap，是对的。
- **不要继续新建 URL**（见第三节理由）。
- **不要为 C 档购物 / 影视意图词做页面**。
- **不要为了「加内容」只改 SSR**：前端组件必须同步，否则变成给爬虫和用户两套内容。

---

## 九、复用方式

下次再看到「有曝光没点击」，按这个顺序查：

1. 展示次数是否 ≥ 100？不是 → 先看平均排名，别动内容。
2. 平均排名 > 20 → 位置问题，等收录 / 做外链。
3. 排名好但仍 0 点击 → 查搜索意图（抓一次 Autocomplete 就知道是不是购物词）。
4. 意图一致 → 改 title / description 的 CTR，补 A 档近义词到现有页。
5. 一个词命中多个站内 URL → 合并 / 调 canonical，别再新建页。

---

## 十、执行记录（2026-12-14 16:47 起）

用户要求「加 GTM 代码 + 发布 + 结合上面的修改」，同批落地：

| 项 | 处理 | 文件 |
|---|---|---|
| GTM `GTM-TQLLFZSR` | 添加用户给的 `gtm.js` 异步脚本 + `dataLayer` / `gtag()` / `gtag('js', new Date())`；**补齐** `gtm.start` 事件（否则 GTM 的 Page View / Initialization 触发器不触发）与 `<body>` 的 noscript iframe；inline 脚本前置于 async 脚本 | `index.html` |
| P0 FAQPage | 从 `index.html` 的 `@graph` 删除整块 `FAQPage`，保留 `Organization` / `WebSite` / `WebApplication`；选择「省事版」而非按路由动态生成，全站不再有不可见 FAQ 声明 | `index.html` |
| P1 snowglobe 双写法 | `snow globe`（分写）与 `snowglobe`（连写）在 title / description / H1 / H2 / 正文各出现；SSR 与 Vue 前端同步，避免两端 H1 不一致 | `worker/index.ts`、`src/data/seoPages.ts` |
| P1 标题错配 | `/christmas-gift-box-advent-calendar-guide` 的 metaTitle 改为 `Gift Box Advent Calendar: Parent Guide \| ChristmasGiftBox`，metaDescription 自然覆盖 `christmas gift box calendar` / `holiday calendar gift box`；h1 与正文保持原有 parenting 内容不动，不做标题党 | `src/data/blogArticles.ts` |
| A 档近义词 | `/online-advent-calendar` 新增 1 条 FAQ，自然覆盖 `digital advent calendar` / `free advent calendar for kids` / `advent calendar online` / `interactive` / `maker` | `src/data/blogArticles.ts` |

**本轮有意跳过（附理由）**：

- **4 篇 61–65 字符的 title 不改**：只超 1–5 字符，Google 按像素宽度截断，通常先截尾部品牌名；缩短要丢掉 `24 Prompts` / `24 Doors` / `(Free)` 这类有效长尾词，得不偿失。首页 title 实际是 60 字符（线上抓到 64 是 `&` → `&amp;` 的 HTML 源码长度，不是显示长度），**没有问题**。
- **关键词互斗（35 篇含 advent calendar）不做批量合并**：需要删页 / 改 canonical / 重排内链，属结构性决策，先等 GSC「网页」列数据再动。
- **P2 性能（0.9 MB PNG → WebP、bundle 拆分、字体精简）本轮不动**：需要图片转码与构建配置改动，单独做一轮更安全。
- **P3（面包屑、contextual 内链、lastmod 自动生成）** 留到 12/26 之后的淡季。

验证：`npm run build`（vue-tsc + Vite）通过；`npm test` 7/7 通过；`index.html` 的 JSON-LD 仍是合法 JSON，`@graph` = `[Organization, WebSite, WebApplication]`；GTM 脚本、`gtm.start`、gtag helper、noscript iframe 四项齐全；页面已无 `FAQPage`。
