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

## 六、复用方式

下次再看到「有曝光没点击」，按这个顺序查：

1. 展示次数是否 ≥ 100？不是 → 先看平均排名，别动内容。
2. 平均排名 > 20 → 位置问题，等收录 / 做外链。
3. 排名好但仍 0 点击 → 查搜索意图（抓一次 Autocomplete 就知道是不是购物词）。
4. 意图一致 → 改 title / description 的 CTR，补 A 档近义词到现有页。
5. 一个词命中多个站内 URL → 合并 / 调 canonical，别再新建页。
