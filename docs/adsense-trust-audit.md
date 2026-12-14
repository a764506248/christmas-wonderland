# AdSense 合规评估复核与修复记录

- 站点：https://christmasgiftbox.org/
- 日期：2026-12-14
- 输入：用户转来的第三方合规评估（ADS-PUB-05 / ADS-PUB-11 / ADS-PRIV-06 / ADS-CONTENT-08 等）
- 相关文档：`docs/gsc-zero-click-analysis.md`、`docs/competitor-adventwithfriends-analysis.md`

---

## 一、先纠正两处事实误判

评估工具只拿到了部分页面，以下两条不能照搬执行：

| 评估里的说法 | 复核结果 |
|---|---|
| 「首页承诺 Read our Parents Guide，但页面不存在，最该补 `/parents-guide`」 | **`/parents` 页面存在**：`src/pages/ParentsPage.vue`、`src/router.ts` 的 `/parents` 路由、worker 的 SSR meta、`public/sitemap.xml` 均已收录，footer 也有「For Parents」链接。工具只找了精确路径 `/parents-guide`。**新建 `/parents-guide` 会造重复页并自我抢词**，正确做法是扩写现有 `/parents`。 |
| 「24 个 door 页为同一结构且全站已埋广告脚本 → 低价值页挂广告」 | head 里是全站 AdSense SDK，但真正的广告单元 `<AdBanner>` **只挂在 `HomePage.vue` 和 `CalendarPage.vue`**，`DoorDetailPage.vue` 里没有任何广告位。除非 AdSense 后台开启了 Auto Ads（自动插广告），door 页并不承载广告。door 页扩写仍做了，但动机是补内容深度，不是拆广告位。 |

**额外发现，评估未提及**：`index.html` 里还有 **Microsoft Clarity** 分析脚本（`zrt7kscksw`）。在面向儿童的站点 + 欧盟流量下，它同样属于需要披露与同意考量的第三方服务。已写进新版隐私政策第 6 节。

---

## 二、红线遵守情况

评估要求在动手前先到 GSC「效果 → 网页」确认曝光，并保护有流量的页面。**本环境没有 GSC 数据访问权（也没有可用的 Google 原生 SERP）**，所以本轮只执行**不依赖 GSC 判断的纯加法**：

- ✅ 未改任何现有页面的 **Title / Description / H1**
- ✅ 未删任何现有正文段落 —— `/parents`、`/privacy` 原有段落逐字保留在 `src/data/trustPages.ts` 顶部（包括原来的直引号写法与 mailto 邮箱），新增段落一律追加在后
- ✅ 未合并、未删除、未改 canonical 任何可能有流量的页面
- ✅ 未新增同类 "N Days" 变体页（评估第 4 条要求）
- ❌ **跳过**第 4 条「把变体页首段硬塞关键词的句子改通顺」—— 该动作的前提是「GSC 确认无点击无曝光」，无法验证，改了有伤害现有流量页面的风险
- ❌ **跳过**第 2 条「广告位挪到追加内容之后」—— door 页没有广告位，无可挪动对象

---

## 三、本轮已执行（全部为新增页面 / 原文之后追加）

### 3.1 信任页（ADS-PUB-05）

新建统一数据文件 `src/data/trustPages.ts` + 通用组件 `src/pages/InfoPage.vue`，**Vue 前端与 Worker SSR 共用同一份数据**，避免爬虫和用户看到两套文案。`router.ts` 由 `TRUST_SLUGS` 自动生成路由，`worker/index.ts` 由 `renderTrustPageHtml()` 生成 SSR，两个旧的 `/parents`、`/privacy` 硬编码分支合并为一个数据驱动分支。

| 页面 | 处理 | 正文词数 | 评估要求 |
|---|---|---:|---|
| `/about` | 新增：谁运营、为什么免费、为何坚持无账号/不收邮箱/仅非个性化广告、技术透明、编辑原则 | ~877 | 400–600 |
| `/contact` | 新增：公开邮箱 `764506248@qq.com`、受理范围、3–5 工作日回复、明确不提供电话/邮寄/实时客服 | ~345 | 150–250 |
| `/terms` | 新增：使用边界、礼品链接边界、内容许可、广告、免责、第三方、儿童监督、变更 | ~895 | 400–600 |
| `/privacy` | **只追加**第 5–10 节：非个性化广告细节、cookie 与第三方（含 Clarity）、COPPA/GDPR-K、保留与删除、同意管理与区域设置、政策变更 | ~899 | 600+ |
| `/parents` | **只追加**第 4–8 节 + 10 条家长 FAQ：如何审核礼品房间、无账号原因、非个性化广告含义、屏幕时间、儿童隐私、第三方服务 | ~1359 | 1000–1300 |

原有段落（`/parents` 1–3 节、`/privacy` 1–4 节）逐字保留。原有 `og:description` 也通过 `ogDescription` 字段保留，未改动。

### 3.2 内容深度页（评估「内容深度建议」新增项）

作为 `BLOG_ARTICLES` 新条目加入，自动获得路由、SSR、footer 分组与 sitemap 收录：

| 页面 | 词数 | 定位 |
|---|---:|---|
| `/how-to-send-a-virtual-christmas-gift-box` | ~1166 | 30 秒分步教程、时区与发送时机、给祖辈的说明模板、6 条 FAQ |
| `/classroom-advent-calendar` | ~1015 | 一块屏带全班的 5 分钟流程、隐私与家长沟通、6 条 FAQ |
| `/long-distance-grandparents-christmas-countdown` | ~1026 | 异地祖辈/军属家庭的每日仪式、时区、给祖辈的白话说明、6 条 FAQ |
| `/advent-calendar-ideas` | ~939 | 聚合入口：按场景（家庭/群聊/教室/异地/晚开始/DIY）重组 24 门、friends 词簇、N-days 变体，`relatedSlugs` 收拢内链 |

> 注意：`/classroom-advent-calendar` 与既有 `/classroom-christmas-countdown-activities` 主题邻近，`/advent-calendar-ideas` 与 `/friends-advent-calendar-ideas` 也有重叠。后续若 GSC 显示两页争同一词，再决定合并或调整 canonical；本轮不擅自处理。

### 3.3 door 页扩写（ADS-PUB-11 的内容侧）

`src/data/doorDetails.ts` 新增 `DoorActivity` 接口与 `getDoorActivity()`，为 **24 个门各写一段独有内容**（不是数字模板替换）：

- `familyActivity`：与该门主题绑定的 5 分钟亲子活动（如 Day 11 的无烤箱「篝火饼干」、Day 13 的自制雪球罐、Day 21 的冬至影子实验）
- `countdownTip`：与该日期在 24 天里所处位置绑定的倒计时提示（如 Day 5 防掉队、Day 12 过半、Day 22 收尾）

合计 **3746 词，平均每门 156 词追加**（评估要求 150–250）。渲染位置在 `worker/index.ts` 的 SSR 里位于原有 `Explore All 24 Days` 段**之后**，`DoorDetailPage.vue` 里位于原有 `door-pager` **之后**，两端顺序一致。原标题、description、H1、原有正文一字未动。

### 3.4 内链与 sitemap

- `FOOTER_LINK_GROUPS` 的 `Trust & Safety` 组由 2 条扩到 5 条（新增 About / Contact / Terms），并在 Explore、Gift Box Ideas、Advent & Family Guides 三组各挂上新内容页。Vue footer 与 SSR footer 共用这份数据，每页自动生效。
- `public/sitemap.xml` 新增 7 条 URL，总数 **81 → 88**。

---

## 四、我做不了、必须由你在后台完成的部分（ADS-PRIV-06）

这些是 **AdSense / 第三方后台配置**，代码改动替代不了：

1. **儿童定向内容标记**：在 AdSense 后台把这个站点（或相关 URL）标记为 child-directed / 面向儿童，并确保禁用兴趣定向与再营销。若通过代码声明，用发布商提供的 `childDirected` / `tfcd` 参数。**具体入口以你后台当前界面为准** —— 我无法访问 AdSense 后台，也不能替你确认按钮名称。
2. **保持全量非个性化广告**：站点自述、隐私政策、`parents` 页现在口径一致，但**后台设置是否一致需要你核对**。
3. **Auto Ads 是否开启**：这是「低价值页挂广告」风险的真正来源。若开了 Auto Ads，建议在补齐内容前按 URL 临时屏蔽 `/door/*` 与 `N-days-*` 变体页；若没开，door 页本来就没广告位，无需屏蔽。
4. **CMP / 欧盟与英国流量**：如果确实有 EU/UK 流量，在 AdSense 的 Privacy & messaging 里创建同意消息，或部署 Google 认证的 CMP。新版隐私政策第 9 节已预留说明位置，部署后需把实际提供的选项写进去。
   - 客观判断：站点当前是**非个性化广告**，个性化 cookie 的合规压力比一般站点低；但 Clarity 这类分析脚本在欧盟流量下仍应纳入同意考量。这一步不是「立刻必须上 CMP」，而是「有 EU/UK 流量就要补」。
5. **广告标签自查**（ADS-UX-06 / PROG-03 / PUB-10 / PUB-12 / REST-08）：需要手机 + 桌面各截一次首屏与 door 页首屏，看广告是否遮挡内容、是否模仿导航或游戏按钮、标签是否中性、是否出现在屏幕外。本地 headless 环境拿不到真实广告填充，截图自查得你来做。标签统一用 `Advertisement / Sponsored`，不要自造样式。

**已具备的有利信号继续保持**：`ads.txt` 已发布、sitemap 88 条、`/gift/:code` 私密房 `noindex, nofollow` 保护儿童隐私。

---

## 五、验证

- `npm run build`（vue-tsc 类型检查 + Vite 生产构建）通过
- `npm test` **7/7 通过**
- `public/sitemap.xml` 7 个新 URL 全部存在，总数 88
- 24 门 `familyActivity` / `countdownTip` 齐全，无模板占位符
- 前后端共用 `trustPages.ts` 与 `doorDetails.ts`，爬虫可见 SSR 文本与用户可见文本同源

**副作用记录**：新增约 1.2 万英文词后，客户端 bundle 从 **388 KB → 464 KB**（gzip 127 KB → 152 KB）。这会让之前 `docs/gsc-zero-click-analysis.md` P2 里的「bundle 拆分」更值得做，但不阻塞本轮合规修复。

---

## 六、下一批待办（按依赖排序）

1. **拉 GSC「效果 → 网页」数据**：确认哪些 URL 有点击/曝光，再决定第 4 条（改 N-days 变体首段）和关键词互斗合并，本轮没动。
2. **后台四项配置**（见第四节）：儿童定向标记、非个性化核对、Auto Ads 检查、CMP 决策。
3. **手机 + 桌面截图自查**广告版面与标签。
4. **bundle 按路由拆分**：把 `trustPages.ts` + `blogArticles.ts` 的巨型文本从主 bundle 移出，或按路由懒加载，抵消本轮 +75 KB。
5. 12/26 之后淡季再做 `docs/gsc-zero-click-analysis.md` 的 P3（面包屑、contextual 内链、lastmod 自动生成、首页正文深度）。
