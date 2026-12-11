# ChristmasGiftBox 目录站投递 Playbook（可复用）

> 用途：以后给 `christmasgiftbox.org` 投新目录/导航站时，照这份直接填，不用重新调研。
> 建立日期：2026-12-11　｜　关联：`docs/seo-traffic-directories.md`（渠道调研）、`docs/backlink-plan.md`（整体策略）

---

## 1. 提交资料卡（只用可核实事实）

所有站点复用这一份，**不要编造**公司、创始人、上线日期、域名邮箱。

| 字段 | 值 |
|---|---|
| 名称 | ChristmasGiftBox |
| URL | `https://christmasgiftbox.org/` |
| Tagline (≤120) | Free online Christmas gift box & 24-day virtual Advent calendar for kids; no sign-up, no app |
| Short description (50–250) | Free family-friendly browser app: pack up to three playable digital toys into a personalized gift link and open one of 24 illustrated Advent doors each day. No sign-up, no app, private gift rooms are noindex. Supported by non-personalized ads. |
| Category | Other / Communities & Events / Holidays（按站点可选分类就近选） |
| Website type | Web application / online tool |
| Pricing | Free |
| Access | No registration needed |
| Language | English |
| 联系邮箱 | `764506248@qq.com`（**站点隐私页公开邮箱**，非域名邮箱；目录若要求域名邮箱 → 记 `blocked`，不编造） |
| Owner name | ChristmasGiftBox |
| Tags | christmas, advent-calendar, gifts, kids, free |
| 落地页 | `/`、`/calendar`、`/create`、`/friends-advent-calendar`、`/christmas-countdown`、`/parents`、`/privacy` |
| 合规加分 | 无需登录、不收邮箱、礼物房 `noindex`、非个性化广告 |
| 缺失必填 | 公司主体、创始人、精确上线日期、域名邮箱 —— 表单强制就记 blocked |

**Long description（300–1000 字符，备用）**：见 `docs/seo-traffic-directories.md` 第四节资料卡，或 PromoteIndex 提交记录。

**Key features（每行一个，12–120 字符）**：
1. Pack up to 3 playable digital toys into a personalized gift link in about 30 seconds
2. Open one of 24 illustrated Advent doors each day from December 1 to 24
3. Private gift room with a family cheer board for notes from relatives
4. Full-screen Blizzard, Aurora and Fireworks winter effects
5. No sign-up, no app download, and no email collection

---

## 2. 站点状态表（2026-12-11 实测）

| 站点 | 提交入口 | 验证码 | 费用 | 状态 | 备注 |
|---|---|---|---|---|---|
| **PromoteIndex** | `https://promoteindex.com/submit` 或 `POST /api/v1/projects` | 无 | 免费 | ✅ **live** | 走免费 Normal 队列：首次 POST 返回 `submission_queue` + `X-Submission-Ticket`，等 `retryAfter` 后用**完全相同字段**重试一次。有 agent-first API、llms.txt、MCP |
| **GainWeb** | `https://gainweb.org/submit.php` | 无 | 有免费档 | ✅ **待审核** | **务必显式选 `LINK_TYPE=2`**（默认勾的是 $45 付费）；分类 625 Holidays；返回 “Link submitted and awaiting approval” |
| **Surfnetkids** | `https://www.surfnetkids.com/christmas/submit-site/` | 无（Akismet 隐藏字段） | 免费 | ✅ **待审核** | 圣诞儿童站垂类，匹配度最高。Gravity Forms，需 `state_1` / `gform_currency` 隐藏字段，必须一起提交；“是否关联站点”如实选 Yes |
| The Fresh Bake | `https://thefreshbake.com/submit` | Cloudflare Turnstile | 免费 | ⏭️ 跳过 | dofollow，但需人工过验证码；只收 product/web app，不收纯网站 |
| LaunchFree | `https://launchfree.io/submit` | Turnstile | 免费 | ⏭️ 跳过 | 承诺永久 dofollow，但需人工过验证码 |
| StillUp.to | `https://stillup.to/submit` | — | 免费 | ⏭️ 跳过 | 跳转 Google 登录 |
| SideProjectors / Cootab / MossAI | — | — | — | ⏭️ 跳过 | 需注册或无公开提交入口 |
| ChipJourney | `https://chipjourney.com/directory` | — | 免费 | ⏭️ 跳过 | 提交路径返回 406 |
| 有趣网址之家 | `https://youquhome.com/?p=5` | — | 免费 | ⏭️ 跳过 | 留言页未渲染公开表单 |
| MeWebLink | `https://meweblink.com/submit/` | 无 | 免费 | ❌ 422 | 三步表单补全后仍 422 “Please check your submission”，提示笼统；两次后按规范停止 |
| Alive Directory | `https://www.alivedirectory.com/submit.php` | 无 | 纯付费 | ⏭️ 跳过 | 最低 $49.95/年 |
| HighRankDirectory | `https://www.highrankdirectory.com/submit.php` | CAPTCHA 字段 | 免费档审核 2–3 月 | ⏭️ 跳过 | 不绕验证码 |
| BotW / idmoz / DirJournal / OpenDirectoryProject | — | — | — | ⏭️ 跳过 | 403 / 429 / 404 |
| SoMuch / Pegasus | — | — | — | ⏭️ 跳过 | 表单无可用字段 |
| **MCBBS 纪念版** | `https://www.mcbbs.co/portal.php` | 注册安全问答（secqaa）+ 邮箱验证 | 免费 | ⛔ **ineligible** | 见下节「需注册账号型站点」判定 |

---

## 3. 可复用提交方法（按站点类型）

### A. Agent-first API（PromoteIndex 型）
```bash
curl -X POST https://promoteindex.com/api/v1/projects \
  -H "Content-Type: application/json" \
  -H "X-Agent-Name: WorkBuddy" \
  -d '{"name":"ChristmasGiftBox","url":"https://christmasgiftbox.org/", ...}'
```
- 首次可能返回 429 `submission_queue` + `X-Submission-Ticket`，**等待返回的 `retryAfter`** 后带 `X-Submission-Ticket` 头重试相同 payload。
- 结果 201 + `status: live`；私人 `editKey` 存仓库外（`~/.workbuddy/credentials/`），不发布、不进 git。
- 复核用公开页 `/p/christmasgiftbox` 或免排队 `/api/v1/ask`；活跃目录 API 有 5 分钟数字队列。

### B. 普通 POST 表单（GainWeb / Surfnetkids 型）
- 先 GET 表单页，解析所有 `<input type=hidden>`（`csrf`、`state_1`、`gform_currency` 等）一起提交。
- **核对默认勾选的付费选项**：GainWeb 默认 `$45`，必须显式改成 `LINK_TYPE=2` 免费。
- curl 的 `--data-urlencode` 逐个字段传，带 `-e <表单页>` Referer 和 cookie jar。
- Python `urllib` 在本机对部分站 TLS 握手失败（`UNEXPECTED_EOF`），**优先用 curl**。

### C. 有验证码 / 需登录型
- Turnstile / reCAPTCHA / CAPTCHA 字段 / Google 登录 → 一律跳过或转人工，**不绕过**。

### 需注册账号型站点的判定（新增）

用户给过一条线索：`游戏：rd 39 https://www.mcbbs.co/portal.php 注册就可以发送`。
实测（2026-12-11 16:56）与判定：

| 检查项 | 实测结果 |
|---|---|
| 站点 | Discuz! X3.5，`MCBBS纪念版 - Minecraft(我的世界)中文社区`，门户/论坛/注册页均 200 |
| robots.txt | 有 `Disallow: /*?mod=misc*`、`/*?mod=attachment*`、`/*mobile=yes*` 及大量路径限制，**没有 `Disallow: /*`**（不是全站禁抓） |
| 注册表单 | 必填 Email（字段名随机化 `YYVwOY`）、`agreebbrule` 条款勾选、`formhash`；页面明示「注册需要验证邮箱，请务必填写正确的邮箱，提交后请及时查收邮件」 |
| 注册安全问答 | `updatesecqaa('qSkIUoFu', ...)` 动态加载，接口 `/misc.php?mod=secqaa` 直接请求返回 `Access Denied` —— **属于需人工回答的验证问答** |
| 发帖权限 | 未登录不可发帖；论坛有「广告（整活）」等板块，Discuz 社区普遍对新账号/外链有审核与权限门槛 |

**判定 `ineligible`，本轮不投**，四条理由：

1. **触发「不绕验证码」边界**：注册要邮箱激活 + 安全问答，都是需要真人接管的验证环节。按 `docs/backlink-plan.md` 的授权矩阵，CAPTCHA 与邮箱验证应排成人工队列，不代为绕过。
2. **受众完全错配**：中文 Minecraft 游戏论坛 vs 本站面向美国家庭/儿童的圣诞礼物盒，与「AI/Agent 工程岗」无关、与节日亲子站也无关。命中 `backlink-plan.md` 第一节「渠道错配」的排除项。
3. **不是导航/目录站**：这是论坛发帖，不是可索引的 listing 页；链接大概率 `nofollow` + 需版主审核，外链价值与「获取 Google SEO 流量的导航站」目标不符。
4. **该域名是纪念版/镜像站性质**，不是原 MCBBS 主域，权重与收录存疑。

**如果以后仍要投这类站**，需用户先明确授权并提供：可用的注册邮箱（能收激活邮件，站点隐私页的 QQ 邮箱不等于可用注册邮箱）、注册账号名、以及人工回答安全问答/验证码；且只能发与板块主题真实相关的回复，不能发纯外链广告。在此之前一律记为 `ineligible`。

---

## 4. 边界与留证规则

1. **不群发、不绕验证码、不付费买链接、不强制互链、不编造产品事实。**
2. 每站提交后立刻记状态：`submitted / awaiting approval / published / outcome unknown / failed / ineligible`。
3. **结果不明不重试**（MeWebLink 422 两次即停）；提交后不要反复打目录 API 复核。
4. 待审核站点：`GainWeb`、`Surfnetkids` —— 用站点搜索页或公开目录页复核，不要重复提交。
5. 已上线站点：`PromoteIndex` —— 当前 `nofollow until 5 votes`；部署并验证 badge 后 3 票即可 follow，还能解锁 Express 快速通道。

---

## 5. 下次复用清单（优先级）

1. 先复核 2 个待审核站是否上线。
2. 收集 5 个不同投票者 / 部署 PromoteIndex badge → 解锁 follow + 快速投递。
3. 新站点按第 2 节表格逐个试，**只试「无验证码 + 免费档 + 有公开表单」**的站。
4. 2027 圣诞季提前 2–3 个月投（目录审核周期长，今年 12 月中才投已赶不上当季流量）。
