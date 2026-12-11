# 竞品反查：有 Google 收录能力的导航站 / 目录站清单

- 调研日期：2026-12-11
- 目标：为 `https://christmasgiftbox.org/` 找出「本身被 Google 收录、能带来推荐流量与可索引外链」的导航站 / 目录站
- 方法：用户提出的思路是「采集 1 万个提到 christmasgiftbox 的站点 → 用站名去 Google 搜前 30 → 汇总」。实际执行后做了修正，原因见下。

---

## 一、用户原思路的两处硬阻塞（实测，非推断）

1. **前提不成立**：精确搜索 `"christmasgiftbox.org"` 只返回 5 条，全是 `christmasgifts.com`、`giftsofgrace.us`、`impactwise.co` 这类泛 Christmas gift box 内容，**没有任何一条真正提及该域名**。本站 2026-12 才上线，外部提及/引荐基数几乎为零，「采集一万个提及站」没有数据源。
2. **Google SERP 拿不到**：直接抓 `google.com/search?q=...&num=30` 被环境拒绝（`WebFetch local fallback disabled`）；内置搜索每次只返回 **5 条**，且不是 Google 原生 SERP。**因此本文档不含「前 30 名排名」数据** —— 没有排名位次、搜索量、流量估算，不会编造。

### 替代方法（实际采用）

用**竞品反查**代替「提及站采集」：搜 2026-12 同赛道产品（`Advent With Friends`、`My Advent Doors`、`AdventTribe`、`DecoMyTree3D`）被哪些目录收录。竞品已被收录的目录 = 已验证「Google 能索引这类页面 + 接受本站同类产品」的渠道。收录证据来自搜索结果里可核对的 listing 页与日期。

---

## 二、清单：同赛道竞品已入驻的目录 / 导航站（高相关，优先）

| 站 | 竞品收录证据 | 提交入口 | 机制 / 要求 | 链接性质 |
|---|---|---|---|---|
| **The Fresh Bake** | `adventtribe.com` 2026-12-07 收录 | `https://thefreshbake.com/submit` | 免费、邮箱确认后即上架、200 字符描述；**只收产品，不收纯网站/博客/主页** | **dofollow** ✅ |
| **PromoteIndex** | `adventwithfriends.fm` 2026-12-01 收录 | `https://promoteindex.com/submit` | 免费；前 5 条无需徽章，之后需在每个网站部署并验证 badge；支持 AI agent 提交；有公开 API / `llms.txt` | `nofollow until 3 votes`，有 owner email 时 3 票转 follow，无则 5 票 |
| **ChipJourney** | `adventwithfriends2026.com` 已收录 | `https://chipjourney.com/directory` | 6,967 个已批准站、12 分类；提交网站 profile | 未在页面明示 |
| **StillUp.to** | `myadventdoors.com` 2026-12-02 收录 | `https://stillup.to/submit` | 项目展示页（元数据 + 截图 + 时间线快照） | 未在页面明示 |
| **LaunchFree** | `myadvent.app` 2026-12-02 收录 | `https://launchfree.io/listings/...` | 产品发布页，含 maker 信息 | 未在页面明示 |
| **SideProjectors** | `myadventwithfriends.me` 2026-12-03 收录 | `https://www.sideprojectors.com/` | Showcase 项目页，有 7 日浏览统计 | 未在页面明示 |
| **Cootab** | `adventwithfriends.com` 2026-12-04 收录 | `https://cootab.com/explore/...` | 站点探索目录，中英双语 | 未在页面明示 |
| **MossAI** | `adventwith-app.com` 繁体中文收录页 | `https://mossai.org/` | AI 工具目录，繁中/中文流量 | 未在页面明示 |
| **有趣网址之家** | `decomytree3d.com`、`myadventwithfriends.me` 2026-12-03/04 投稿已展示 | `https://youquhome.com/?p=5` / `/message/` | 留言投稿，**中文趣站**；12 月已收多个同类圣诞免登录站 | 留言区链接，未明示 |

## 三、清单：通用目录 /「提交网站」型（相关性低，备用）

这些是搜索「free directory submission」时反复出现、且自身有 Google 索引页面的目录。并非圣诞垂类，优先级低于第二节。

| 站 | 入口 | 机制 / 备注 |
|---|---|---|
| **MeWebLink** | `https://meweblink.com/` | 10,276+ 站、12 分类；无账号、无费用、AutoTrust 自动审核、合格即自动上线；未承诺 dofollow |
| **Vuink / DevElif** | `https://vuink.com/post/develif-d-dcom` | 宣称 dofollow + 公开页 + 即时上架，无需账号 |
| **Where To Submit** | `https://wheretosubmit.org/c/directory` | 目录提交指南站（中文），列 15 个 dofollow 目录；页面给出 DR 值与排队/徽章/付费陷阱。**是情报源，不一定是投放目标** |
| **福步乐清单** | `https://www.fob6.com/24436` | 中文目录资源清单：BOTW、SoMuch.com、Submission Web Directory、HighRankDirectory、Alive Directory、Site Promotion Directory、GainWeb、A1WebDirectory、LinkPedia、Pegasus、DirJournal。多数为老牌免费/付费混合目录，需逐站复核是否仍开放 |
| **Surfnetkids** | `https://www.surfnetkids.com/christmas/category/sites/` | 圣诞网站栏目，明确「These Christmas sites have been submitted by readers」+ Submit a short review；垂类高度匹配 |
| **DMOZ 系 / Open Directory Project** | `https://idmoz.org/Society/Holidays/Christmas`、`http://opendirectoryproject.org/Shopping/Holidays` | DMOZ 后继目录，圣诞类目 35 站、Holidays 商业类目；老式链接目录，权重存疑 |
| **Christmas link lists** | `http://web.295.ca/cpc/bm_xmas.html`、`https://www.enplenitud.com/26-sitios-web-navidenios` | 人工维护的圣诞资源列表，可邮件申请加链；需逐站确认是否仍更新 |

## 四、可直接用的提交资料卡（只用可核实事实）

| 字段 | 值 |
|---|---|
| 名称 | ChristmasGiftBox（项目代号 JOLLYCO） |
| URL | `https://christmasgiftbox.org/` |
| Tagline | Free online Christmas gift box & 24-day virtual Advent calendar for kids; no sign-up, no app |
| 分类 | Entertainment / Kids & Family / Web App / Communities & Events |
| 价格 | Free（非个性化广告支持） |
| 标签 | `#christmas` `#advent-calendar` `#gifts` `#kids` `#free` |
| 落地页 | `/`、`/calendar`、`/create`、`/friends-advent-calendar`、`/christmas-countdown` |
| 合规加分项 | `/parents`、`/privacy`；礼物房 `noindex`；不收邮箱、无需登录 |
| 联系邮箱 | 站内公开邮箱为非域名邮箱；The Fresh Bake 只需要邮箱确认，**PromoteIndex 需 owner email 才能在 3 票后转 follow** —— 建议先配 `@christmasgiftbox.org` 域名邮箱 |
| 缺失必填 | 公司主体、创始人、精确上线日期 —— 表单强制时按 `blocked` 记录，不要编造 |

## 五、执行建议

1. **第一批只投 3 个**：The Fresh Bake（唯一确认 dofollow + 竞品 12-07 刚入驻）、PromoteIndex（有 API 和 badge 机制、竞品已入驻）、有趣网址之家（中文趣站、同类圣诞站 12 月刚收）。
2. The Fresh Bake 明确**不收纯网站**——提交时按「product / web app」定位，别按「website」写，否则大概率被拒。
3. PromoteIndex 前 5 条免 badge，先把主域名占住；owner email 换成域名邮箱以便 3 票转 follow。
4. 每站提交后按状态留证：`submitted / awaiting verification / awaiting approval / published / outcome unknown / failed / ineligible`；结果不明不重试。
5. **不要用「提交数 / 外链数」衡量**。这批渠道今年赶不上圣诞流量高峰，价值在推荐点击 + 为 2027 季节性收录打底。

## 六、数据局限声明

- 本文档的渠道来自内置搜索（每次 5 条上限、非 Google 原生 SERP），**不是「Google 前 30 名」结果**。
- 没有 Ahrefs / Semrush / GSC 数据，**无法给出任何目录的真实流量、DR/DA、排名位次**。表中「有 Google 收录能力」的判断依据是：搜索结果里出现了该目录的已索引 listing 页 + 竞品入驻日期，属于可复核的代理指标，不是流量数据。
- 要拿到真正的「前 30 名 + 流量」需要 SerpAPI / Ahrefs / Semrush 等付费数据源，或接入 Google Search Console 只能看自己站的关键词表现。

---

## 七、实际投递记录（2026-12-11 16:28–16:45）

### 已投递成功

| 站 | 结果 | 证据 |
|---|---|---|
| **PromoteIndex** | ✅ **published / live** | `https://promoteindex.com/p/christmasgiftbox`，HTTP 201，status=live，Listed Dec 11 2026 3:44 AM EST；外链 `christmasgiftbox.org` 已显示在页面（当前 `nofollow until 5 votes`），分类 Communities & Events，标签 #christmas #advent-calendar #gifts #kids #free |
| The Fresh Bake | ⏭️ 跳过 | 提交页有 **Cloudflare Turnstile** 验证码，按「不绕验证码」边界跳过 |
| LaunchFree | ⏭️ 跳过 | 提交表单有 **Turnstile** 验证码，跳过（尽管它承诺 dofollow） |
| StillUp.to | ⏭️ 跳过 | `/submit` 跳到 **Google 登录**，需账号，跳过 |
| SideProjectors / Cootab / MossAI | ⏭️ 跳过 | 需注册账号 / 无公开提交入口，跳过 |
| 有趣网址之家 | ⏭️ 跳过 | 留言页未渲染出公开表单（仅搜索框），跳过 |
| ChipJourney | ⏭️ 跳过 | 提交路径返回 406，无公开入口，跳过 |

### 投递说明

- PromoteIndex 走的是**免费 Normal 队列**：首次 POST 返回 `submission_queue`（票号 003972，等 598 秒），按返回的 `X-Submission-Ticket` 在 16:44 用**完全相同的字段**重试一次即成功上线。没有并发轮询、没有重复提交。
- 提交字段全部用本地 README 可核实事实；**未填**公司主体、创始人、精确上线日期、域名邮箱（这些缺失，按 `blocked` 处理不编造）。
- 私人编辑密钥已存到仓库外 `/Users/jinxin/.workbuddy/credentials/promoteindex-christmasgiftbox.json`（权限 600），**未发布、未进 git、未嵌入页面**。丢失可用 `https://promoteindex.com/recover/christmasgiftbox` 找回。
- 当前状态：`nofollow until 5 votes`。转为可follow需 5 位不同投票者，或在自己网站部署并验证 PromoteIndex badge（验证后 3 票即可 follow，且可解锁 Express 快速提交后续站点）。
- 复核时注意：PromoteIndex 活跃目录 API 有 5 分钟数字队列（429 `digital_queue`），**用公开页面 `https://promoteindex.com/p/christmasgiftbox` 或免排队的 `/api/v1/ask` 复核**，不要反复打目录 API。

---

## 八、第二轮投递（2026-12-11 16:46–17:00，通用目录）

| 站 | 结果 | 证据 / 说明 |
|---|---|---|
| **GainWeb** | ✅ **submitted — awaiting approval** | `https://gainweb.org/submit.php`，LINK_TYPE=2（Regular 免费档，默认勾选的是 $45 付费档，已显式改选免费），分类 625 Holidays；返回 “Link submitted and awaiting approval”。无验证码 |
| **Surfnetkids** | ✅ **submitted — 人工审核中** | `https://www.surfnetkids.com/christmas/submit-site/`，Gravity Forms；返回 “Thanks for your site submission. We will review your site review, and if we accept it for publication, it will be posted…”。**圣诞儿童站垂类，相关性最高**，无验证码 |
| MeWebLink | ❌ 未成功 | `https://meweblink.com/submit/`，按三步表单补全全部字段（含项目隐私页公开的邮箱）后仍返回 HTTP 422 “Please check your submission”，提示笼统；两次尝试后按规范停止，不反复试 |
| Alive Directory | ⏭️ 跳过 | 提交页只有付费档（$49.95/年起），无免费选项 |
| HighRankDirectory | ⏭️ 跳过 | 表单含 `CAPTCHA` 必填字段 |
| BotW / idmoz / DirJournal / OpenDirectoryProject | ⏭️ 跳过 | 403 / 429 / 404，站点不可提交 |
| SoMuch / Pegasus | ⏭️ 跳过 | 表单无可用字段（仅 TOS 勾选或无 form），无法提交 |

### 今日投递累计

- **已上线**：PromoteIndex（1 个，外链已公开可见）
- **已提交待审核**：GainWeb、Surfnetkids（2 个）
- **跳过/失败**：验证码 4、付费墙 2、需登录/注册 3、表单异常 3、不可达 4

### 可复用资产

`docs/submission-playbook.md` — 上面每个站的提交入口、字段模板、验证码/付费状态、成败经验都整理成可直接照着投的格式，以后新站点或 2027 圣诞季可直接复用。
