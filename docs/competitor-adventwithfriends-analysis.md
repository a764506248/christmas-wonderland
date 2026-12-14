# 竞品分析：adventwithfriends.com 的 800+ 条索引从哪来

- 分析日期：2026-12-14
- 触发：用户看到 `site:adventwithfriends.com` 有 800 多条结果，要求分析
- 对象：`https://adventwithfriends.com/`（自称 2026-11-29 上线，WhaleSwing LLC）

## 结论先说

**800 多条不是靠 800 个页面堆出来的，是「27 个 SEO 落地页 + 一个超长首页 + 大量第三方镜像/目录站 + UGC 日历页 + URL 参数变体」共同作用的结果。真正值得我们抄的只有两条：首页做成巨型 SEO 文本、长尾落地页按「人群 × 场景」批量铺。其余部分有风险，不建议照搬。**

另外必须说清楚：**我拿不到 Google 原生 `site:` 结果数和真实的 800 条 URL 清单**。本次内置搜索每次只返回 5 条、且非 Google SERP；下面对 800 条的拆解是基于站点结构、sitemap、首页与可抓到的第三方页面做的**推断**，不是 Google 后台数据。要精确知道那 800 条是什么，需要 Google Search Console（只能看自己的站）或 Ahrefs/Semrush/SerpAPI。

---

## 一、这个站的实际规模（抓到的硬数据）

| 项 | 实测结果 |
|---|---|
| 上线时间 | 自称 2026-11-29（首页 changelog、Organization `foundingDate`） |
| 流量声明 | 首页称 12-02 单日 100 万人使用 —— **自述，无法独立核实** |
| `robots.txt` | `Allow: /`，声明 `Sitemap: /sitemap.xml` |
| **sitemap.xml 双版本** | 普通 UA 访问返回 404 页；带 `Googlebot` UA 返回真 sitemap，**27 个 URL** |
| 真 sitemap 内容 | 首页 + about/help/pricing/terms/privacy 等 + **17 个长尾落地页** |
| 首页可见文本 | 约 2,500 词（含超长 FAQ、对比表、note ideas、changelog） |
| 单个落地页 | 约 875 词，7 个 H2，含 FAQ 与内链 |
| 落地页 H2 模板 | How it works / Why friends love it / How to get all 24 doors filled / Who it's for / questions / Make yours now / More guides |
| 日历分享页 | 常见路径 `/c/`、`/calendar/`、`/s/` 均 404；走 `?c=` 类参数，公开页带 `noindex` |

**关键点：这个站自己提交的 URL 只有 27 个。800 条里至少 770 条不是来自 sitemap。**

## 二、800 条的四个可能来源（按可信度排序）

### 1. 第三方目录/导航站大量转载与镜像（可信度最高）

搜索里能稳定抓到的、提及 `Advent With Friends` 的页面几乎全是别人的域名：`uraitools.com`、`toolsbot.com`（简/繁两个版本）、`toolatrium.com`、`thehackstack.com`、`daily-games.org`、`ghibliia.com`、`baffox.com`、`global.v2ex.co`、`juejin.cn`、`cloud.tencent.com`。

这个产品 12 月初在 TikTok / Reddit / 产品发布站上爆过一轮，被大量工具目录和中文技术站收录。Google 对同一爆款品牌会生成大量「品牌 + 评测 / 教程 / 中文介绍」结果，其中一部分会被算进 `site:` 的相关结果展示里。

> 注意：`site:` 严格来说是查该域名的索引页，第三方站不应计入。但用户看到的「800 多条」这个数字本身来自 Google 结果页的估算，**这个估算常年不准**，且会把参数化 URL、旧缓存、跳转页算进去。别把它当成 800 个真实优质页面。

### 2. 长尾落地页 + 参数变体（可信度高）

首页和 footer 互链了 17 个长尾页：

```
advent-calendar-for-friends / -best-friend / -boyfriend / -girlfriend
-coworkers / -kids / -mom / ideas-for-friends / note-ideas
long-distance-advent-calendar / group-advent-calendar / online-advent-calendar
friends-advent-calendar-app / how-to-make-an-advent-calendar-online
digital-advent-calendar / games / flowers
```

再加 `?lb=1`（leaderboard）、`?paid=1`、`?c=`、`utm_*` 等参数组合。Google 对带参数的同一页面经常分别索引，`site:` 数字会因此膨胀。

### 3. UGC 日历页（可信度中）

产品本身让每个用户生成一个日历链接。首页 `data-made="4470"` 显示当时已创建约 4,470 个日历。虽然在 404/分享页看到了 `noindex`，但无法确认所有历史分享页都正确带了该标签——爆款产品常见的漏网页面会被索引。我没有拿到一个能确认被索引的公开日历页 URL，所以这条只能算可能。

### 4. sitemap 对爬虫单独开放（可信度高，但性质要说清楚）

`sitemap.xml` 对普通浏览器返回 "This door is locked" 404 页，对 `Googlebot` UA 返回正常 XML。这是按 UA 分流，技术上成立，但属于灰色做法：搜索引擎可能视为 cloaking 风险，正常人打开提交给它的 sitemap 链接却是 404 也是体验问题。**不建议学这一条。**

---

## 三、它做对的、值得抄的三件事

### 1. 首页就是一篇 2,500 词的 SEO 长文

它不是只放一个表单。首页包含了：四步流程、"What is Advent With Friends" 定义段、how to make / how friends fill / opening a door 三个操作段、note ideas、"vs 传统日历"对比表、"Is it private"、changelog、完整 FAQ。

结果是首页本身就能覆盖 `advent with friends`、`friends advent calendar`、`how to make an advent calendar online` 等大量核心词，不依赖内页。

**对本站的建议**：`christmasgiftbox.org/` 首页目前以应用展示为主，文字量偏少。可以在页面下方面板区补 3–4 段真实、可读的 SEO 文本（什么是 friends advent calendar / 怎么玩 / 隐私设计 / FAQ），但不要堆关键词、不要影响首屏。

### 2. 按「人群 × 场景」铺长尾，而不是只铺同义词

它的 17 个落地页不是 17 次重复同一个词，而是拆成明确的搜索意图：

- 人群：best friend / boyfriend / girlfriend / mom / kids / coworkers
- 场景：long distance / group / online / digital
- 意图：ideas / note ideas / how to make / app

这正是我们 12-14 刚上的 10 篇采用的思路，方向一致。差距在数量：它 17 个，我们 10 个；它每个页面 875 词，我们的文章也是 700–900 词量级，深度相当。**下一步可以再补 6–8 个「人群 × 场景」页把缺口填上**，比如 `advent-calendar-for-sister`、`-for-teachers`、`-for-best-friends-long-distance`、`group-chat-advent-calendar` 等。

### 3. 每页都有 FAQ 和强内链

落地页统一 7 个 H2，含 FAQ 段与 "More guides" 内链区块，首页 footer 又全链一遍。这让爬虫能从一个入口走到全部长尾页。

**对本站的建议**：我们已在文章里做了 relatedSlugs 内链和博客索引，但首页 footer 在 SSR 里的内链较弱。可以考虑在 SSR footer 增加一个 "Advent Calendar Guides" 区块，指向 10 篇新文章。

---

## 四、它的问题 / 不要抄的部分

1. **sitemap 对 UA 分流** —— cloaking 风险，别学。
2. **首页信息自相矛盾** —— 首屏写 "The 12 Days of Christmas" 和 "from December 13 to 24"，正文却全部写 Dec 1–24、24 doors。这种矛盾会削弱信任度，也是抓取时容易踩到的坑。我们站要保持一致。
3. **强品牌宣示 + 域名争夺** —— 反复强调 "we are the original, other sites are not us"。这暗示同名词竞争很激烈（光搜索里就出现 advent-withfriends.art、adventwith.net、adventfriends.app、adventwithfriends.app、advent-with-friends.us 等至少 6 个同类域名）。**我们在文章里用 `adventwithfriends` 时更要保持"通用短语 + 独立站点"的定位**，不能暗示我们是官方，这一点 12-14 的 3 篇已经处理好了。
4. **流量数据不可核实** —— "12-02 单日 100 万人" 是自述，不要拿它当基准做我们的 KPI。

---

## 五、已执行：footer 网状内链（2026-12-14）

用户指出竞品 footer 是网状相关链接，我们原来是单层扁平链接。**已改造完成并上线**：

- 在 `src/data/blogArticles.ts` 导出 `FOOTER_LINK_GROUPS`，作为 SSR 与前端的唯一数据源，分 5 组共 31 条链接：Explore（6）/ Friends Advent Calendar Guides（10）/ Gift Box Ideas（6）/ Advent & Family Guides（7）/ Trust & Safety（2）。
- `worker/index.ts` 的 `SSR_FOOTER_NAV` 从该数据生成分组 `<section><h3>…</h3><ul>…</ul></section>`；`src/components/SiteFooter.vue` 同步改成 5 列响应式网格。
- 效果：每页 SSR HTML 都含 31 条内链、20 篇文章 100% 可达；从任一文章可经 footer 跳到全部其他指南，加上文章自身的 relatedSlugs 深链，形成网状而非单层。
- 验证：build + 7 项测试通过；本地与线上 3 个抽查页均 `nav=1, links=31`，H1 保持唯一。
- 提交：`1116b58 feat(seo): build themed footer link mesh across all 20 guides in SSR and UI`。

## 六、后续建议

1. **已补核心词主文章（2026-12-14）**：竞品有 `/online-advent-calendar` 落地页，我们此前只有长尾变体。新增 `/online-advent-calendar` 加重版指南：7 个内容 H2 + 5 条 FAQ，覆盖「是什么 / 三种形式 / 儿童安全 / 如何搭建 / 保持习惯 / 纸质对比 / 常见错误」；title 60 字符精准匹配核心词。给它三条加权内链：首页 SSR editorial 自然链接、footer「Advent & Family Guides」置顶、sitemap priority 0.85。提交 `9800dc2`，线上验证 200 / H1 唯一 / footer 32 条 / sitemap 56 个 URL。
2. **首页 SEO 文本已扩**：SSR `home` editorial 已加一段指向核心词指南的自然内链；如继续扩写，目标词可转向 `friends advent calendar` / `advent with friends`。
3. **`24 days of christmas advent calendar` 不批量造文，改为强化 24 个 door 页（2026-12-14）**：搜索该词前 5 条全是 Amazon 商品页（购物意图，非网页工具意图），且 24→0 批量变体属 scaled content abuse / doorway pages，有整站处罚风险。用户选择强化现有页面。做法：新增 `doorSeo()`，24 个 door 的 title 统一为 `Day N: 短标题 | 24-Day Advent Calendar`（51–55 字符，避免截断），description 统一含 `24 days of Christmas advent calendar` 核心词 + 各自独特标题/副标题；SSR body 增加 `24 days of Christmas advent calendar` 语境句、全部 24 门链接、online advent calendar 指南链接，H2 带上 Day N 与 24-Day 语境。验证：24 页全通过（H1 唯一 / 描述含核心词 / 标题≤60 / 内链齐全），build + 7 测试通过。提交 `4cce77c`。
4. **再补 6–8 篇人群/场景长尾**：竞品 17 个，我们 21 篇但主题分布不同；缺口如 `advent-calendar-for-sister`、`-for-teachers`、`group-chat-advent-calendar` 可补。内容必须写我们真实有的功能（24 门、JOLLY 链接、3 个玩具、noindex 礼物房、无账号、非个性化广告）。
3. **不要追 UGC 页面索引**：我们的 `/gift/:code` 是私密礼物房，坚持 `noindex, nofollow`。这是儿童隐私底线，也是和竞品拉开信任差距的地方。
4. **若要精确数据**：Google Search Console 看自己站的真实展示/点击；竞品 800 条真实清单需要 Ahrefs/Semrush/SerpAPI，免费搜索拿不到。

## 七、数据局限声明

- 未使用 Google 原生 SERP、Ahrefs、Semrush、GSC，`site:` 的 800 条数字来自用户观察，我未独立复核。
- 本文对 800 条来源的判断是基于站点可抓取结构 + 搜索结果样本 + 第三方页面做的推断，标注了可信度，不是实测索引清单。
- 竞品流量/用户数均为其自述，未核实。
