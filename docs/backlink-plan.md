# ChristmasGiftBox 外链投放评估

- 评估日期：2026-12-11（距圣诞 13 天）
- 评估对象：<https://github.com/flaqai/backlink_skills>（main，MIT，314 个文件）
- 投放目标：<https://christmasgiftbox.org/>（本地仓库即该站源码）

## 结论

**可以用，但不能照搬清单直接群发。** 正确用法是拿它的「工作流框架 + 授权/留证机制」，重新找渠道，而不是拿 743 条名单开跑 V1。

三个硬约束：

1. **渠道错配**：清单是 Flaq AI 给自己 AI/SaaS 产品整理的，AI 工具导航 127 条、创业产品发布 102 条、SaaS 目录 41 条、综合链接目录 108 条；`Christmas`、`holiday` 命中 0 次，`kids` 1 次。本站是面向美国家庭/儿童的 B2C 节日娱乐站，绝大多数渠道受众不对。
2. **时间窗口**：目录审核普遍数天到数周，V2 又限制每批 ≤10 站且逐动作授权。等条目上线，2026 圣诞季已过。本轮目标应改成「沉淀可复核条目 + 拿推荐流量 + 为 2027 季节性收录打底」，不要按今年排名收益来算账。
3. **资料缺口**：V1/V2 都要求可核实的产品事实，本站无公司/创始人/定价页/公开联系页（隐私页里有联系邮箱，但是 QQ 邮箱，非域名邮箱）。`thefreshbake` 一类目录明确要求「域名邮箱验证」，这一条会直接卡住。

---

## 一、仓库里到底有什么

| 模块 | 入口 | 作用 | 对本站 |
|---|---|---|---|
| 候选渠道清单 | `Free-backlink-list.md` | 743 条 URL + 中文简介 + 历史备注 | 价值低，需重筛 |
| 批量提交 | `submit-product-directories-v1-batch/SKILL.md` | URL 规范化、去重、分片、验证优先、断点恢复 | 只用于已筛过的队列 |
| 精细提交 | `submit-product-directories-v2-quality/SKILL.md` | 每批 ≤10、质量门槛、逐动作授权、结构化证据、审计脚本 | **本轮主用** |
| 找渠道工作流 | `free-backlink-prospecting-workflow-for-seo/`（5 个 skill） | 竞品引荐域名反查、去重分批、工作簿交付 | **本轮最该用的部分** |
| 发文工作流 | `scalable-seo-blog-workflow/` | 大规模博客/平台发文的门禁与交付 | 暂不用，体量不匹配 |
| 写作 | `writer/`、`linkedin-writer/`、`medium-writer/`、`wechat-writer/` | 生成 SEO 文章与发布包，不自动发布 | 可用来写节日指南类内容 |
| 未文档化 | `submit-producti-directories-merged/`（目录名拼写有误）、`scripts/` | 合并版提交 Skill | README 未说明，别当主路径 |

两边都带 `SKILL.md`（frontmatter 格式与 WorkBuddy Skill 兼容，可直接读，也可复制到 skills 目录），配套 `references/`、`assets/` 模板、`scripts/audit_submission_record.py` 审计器和单元测试。`agents/openai.yaml` 是 Codex 专用，可忽略。

**硬性边界**（仓库自己写的，不是我的推断）：不群发垃圾外链、不绕验证码/2FA、不付费买链接、不强制互链、不承诺 dofollow / DA / 排名；验证码交给用户，提交后按 `submitted / awaiting verification / awaiting approval / published / outcome unknown / failed / ineligible` 分状态留证，结果不明不重试。

## 二、743 条清单体检

| 项 | 数量 |
|---|---|
| 总条目 | 743 |
| 备注含「停服 / 关闭」 | 83（停服 68） |
| 备注含「收费 / 付费」 | 209（收费 181） |
| 备注含「无法」（打不开、报错、登录失败） | 52 |
| 含「反链 / 互链」 | 37 |
| 重复条目 | 12 |

备注里的「已收录 / 未收录」是 Flaq 自己产品的历史执行结果，仓库已明示**不能当当前事实**。那一批 `directory5.org`、`freeseolink.org`、`smartseolink.org`、`link-boy.org` 之类的 `submit.php` 站是典型低质目录网络，V2 质量门槛会直接判 `ineligible`。

## 三、本站适配性逐项判断

| 维度 | 情况 | 影响 |
|---|---|---|
| 受众 | 美国家长/儿童，节日娱乐 | 清单里 300+ 条 AI/SaaS 渠道无推荐价值 |
| 产品形态 | 免费、免登录、无公司实体，靠非个性化广告 | 目录常要求公司/创始人/定价/上线日期，会触发 `blocked — missing verified data` |
| 儿童合规 | 有 `/parents`、`/privacy`；礼物房 `noindex`；不收邮箱 | 是加分项，但需补一个公开联系页与域名邮箱 |
| 技术基础 | `robots.txt` / `sitemap.xml` / SSR 语义 HTML / JSON-LD 齐全，主要落地页均 200 | 可以投，落地页选 `/`、`/calendar`、`/create`、`/friends-advent-calendar` |
| Skill 路由 | V1/V2 只处理「目录条目」，明确不批量处理文章、社区帖、资源页外联 | 本站更有效的礼品指南/育儿博客/设计画廊/趣站社区，得走别的路径 |
| 运行环境 | 需要浏览器自动化 + 逐动作授权 + 人工接管验证码 | WorkBuddy 的 browser / computer-use 可用，但不是一键 |
| 已有动作 | git 历史 `9b75c62` 已在 README 铺了一轮站内链接 | GitHub README 链接不传递权重，别把它算作外链成果 |

## 四、第一批候选：清单外，从竞品反查得到的（优先）

2026 年 12 月同赛道竞品（`adventwithfriends.giving`、`myadventdoors.com`、`decomytree3d.com`、`adventwithfriends.fm`）已被以下渠道收录，相关性远高于 743 清单。入口 HTTP 状态已核，提交规则**执行前仍需逐站复核**。

| 渠道 | 入口 | 依据 / 注意 |
|---|---|---|
| The Fresh Bake | <https://thefreshbake.com/submit> (200) | 每天上百条新条目，竞品 Advent Friends 于 12-05 收录；maker 提交 + **需域名邮箱验证** |
| PromoteIndex | <https://promoteindex.com/submit> (200) | 支持 `#christmas` `#advent-calendar` 标签，有开放 API；链接 `nofollow until 3 votes`，需站内 badge/投票 |
| StillUp.to | <https://stillup.to/submit> (200) | 项目展示页（元数据 + 截图 + 时间线），竞品 My Advent Doors 已收录 |
| 有趣网址之家 | <https://youquhome.com/?p=5> | 中文趣站投稿，12 月已有人投同类圣诞免登录小站；走留言/投稿，不是目录表单 |
| Rally Takes the Train | <https://www.rallytakesthetrain.com/list-your-christmas-event> | 免费圣诞活动列表、有 Verified 机制；偏线下活动，**先确认是否收纯线上体验** |

## 五、743 清单里值得留的少量（低优先、需复核）

| 编号 | 站点 | 类型 / 备注 |
|---|---|---|
| #16 | `10words.io` | 一句话介绍产品，适合轻量展示 |
| #52 | `microlaunch.net` | 独立产品发布；清单备注「已收录」是历史状态，新品牌需重新核对 |
| #208 / #444 | `sidebar.io`、`webdesignernews.com` | 设计/网页灵感，本站视觉向，适配度尚可 |
| #581 | `webdesign-inspiration.com` | 同上，备注为空需自行核验 |
| #729 | `startups.gallery` | 产品展示画廊 |
| #40 / #70 / #194 | `dev.to`、`hashnode.com`、`hackernoon.com` | 发文平台，**走 writer，不走 V1/V2** |

明确排除：停服/收费/要求反链/重复条目，以及所有 `submit.php` 类低质目录网络。

## 六、提交资料卡（只用可核实事实）

| 字段 | 值 |
|---|---|
| 名称 | ChristmasGiftBox（项目代号 JOLLYCO） |
| URL | `https://christmasgiftbox.org/` |
| 一句话 | Free online Christmas gift box & 24-day virtual Advent calendar for kids; no sign-up, no app |
| 分类 | Entertainment / Kids & Family / Web App |
| 价格 | Free（非个性化广告支持） |
| 主要落地页 | `/`、`/calendar`、`/create`、`/friends-advent-calendar`、`/christmas-countdown` |
| 隐私与安全 | `/parents`、`/privacy`；不收集邮箱、无需登录；`/gift/:code` 页面 `noindex, nofollow` |
| 技术栈 | Vue 3 + TypeScript + Vite / Cloudflare Workers + D1 |
| 上线时间 | 2026-12（按仓库提交时间估算，**未经核实，不要填进表单**） |
| 联系邮箱 | 站内 `PrivacyPage` 公开邮箱为非域名邮箱；建议用 Cloudflare Email Routing 配 `@christmasgiftbox.org` 再投 |
| 素材 | `public/hero-north-pole.png` 可用；Logo / OG 图 / 截图需另备 |
| 缺失必填 | 公司主体、创始人、精确上线日期 —— 目录若强制要求，按 `blocked` 记录，不要编造 |

## 七、执行顺序

1. 补一个公开联系页 + 域名邮箱（The Fresh Bake 等渠道的硬门槛）。
2. 用 `$backlink-source-prep` + `$backlink-batch-expansion` 的思路，从第四节竞品再扩一批引荐域名，工作簿按「域名 / URL / 投递条件 / 适合品牌」四列交付。
3. 用 `$submit-product-directories-v2-quality` 跑第一批 **8–10 个**高相关站点：先做只读 Pass A（相关性、编辑治理、是否卖链接、条款、重复），全部 `Quality gate: passed` 才进 Pass B 填表。
4. 授权矩阵先定：允许「只读检查 / 注册 / 填表 / 最终提交」，禁止「付费 / 互链 / 代答验证码」；CAPTCHA 与邮箱验证排成一个人工队列。
5. 每站提交后立即写记录，跑 `scripts/audit_submission_record.py` 校验；`outcome unknown` 查完后台/邮箱/公开页再决定，绝不重试。
6. 通过质量门槛的 URL 积累到一定量后，才考虑把队列交给 V1 做批量推进。

## 八、衡量口径

用「合格发布率 / 推荐访问 / 转化 / 资料准确度 / 条目存活」衡量，**不要用提交数、外链数、dofollow、DA/DR**。今年这轮的季节性流量红利大概率拿不到，按长期资产记账。

---

## 九、博客评论外链投放留证（2026-12-11 实投）

- 来源：`~/Downloads/342e2c4cd7fc435da2e1681771645397.xlsx`，sheet `bcbm-resources-analyzed-2026-03`，226 条 URL / 7 列（Type、URL、Discovered From、Has Captcha、Link Strategy、Link Format、Has URL Field），**原表无状态列**。
- 目标链接：`https://christmasgiftbox.org/`；探测口径 = 优先取 `blog_comment` + `Has URL Field=Yes` + `Has Captcha=No`，共核 101 条，其中 **42 条**返回开放 WordPress 评论表单（含 author / email / url 字段、`wp-comments-post.php`、`comment_post_ID`）。
- 表单中出现的 `captcha` 关键词实为 Akismet 反垃圾隐藏字段（`ak_js` / honeypot），**不是验证码**；本轮未绕过任何验证码或 2FA，未购买链接，未强制互链。
- 每条评论逐站手写、与文章主题相关，正文与 Website 字段均带目标 URL；署名 `Jin`，邮箱 `hello@christmasgiftbox.org`。429 / 结果不明的条目**不重试**。

### 提交结果（7 条被服务端接受，均返回 302）

| 行 | 站点 | 状态 | 证据 |
| --- | --- | --- | --- |
| 78 | simonsaysstampblog.com | published（页面已可见） | `#comment-1140105`，位于 `comment-page-42` |
| 104 | craftberrybush.com | published（页面已可见） | `#comment-1058615` |
| 136 | thenerdswife.com | published（页面已可见） | `#comment-914760` |
| 88 | betterreading.com.au | published（页面已可见） | `#comment-599919` |
| 32 | beautythroughimperfection.com | awaiting approval | `?unapproved=1226149&moderation-hash=…` |
| 141 | repeatcrafterme.com | awaiting approval | `?unapproved=10212406&moderation-hash=…` |
| 131 | certifiedpastryaficionado.com | outcome unknown（疑似 spam） | 302 到 `#comment-235499`，但两次复查页面均无该评论，疑被 Akismet 拦截；不重试 |

### 失败 / 跳过

| 行 | 原因 |
| --- | --- |
| 105、227 | 同域连续评论触发 `429`（comment flood / too quickly），按规范不重试 |
| 202 | 提交被 WAF 返回 `403` |
| 194 | 页面重定向后评论表单未渲染，无法提交 |
| 其余不可评论 | 评论区关闭（yourcupofcake.com 全站、sydnestyle.com、mummyfever.co.uk）、404/410、403、SSL 握手失败、非 WP 自定义表单 |

### 剩余已验证「开放表单」但未提交（31 条，按表内行号）

- 第一轮：`22, 53, 81, 99, 122, 148, 170, 190, 193, 198, 201, 203, 208, 209`
- 第二轮：`20, 26, 44, 49, 80, 115, 134, 137, 139, 142, 164, 195, 211, 217, 219, 221, 223`
- 各站 `comment_post_ID` 与表单 action 已抓取（探测快照 `/tmp/probe_results.json`、`/tmp/probe_pass2.json`，临时文件，非长期证据）。继续投放前仍须逐站复核主题相关性，并遵守「每批 ≤10、逐动作授权、结果留证」。

### 口径提醒

博客评论链接几乎都是 `nofollow` / UGC，且受 Akismet 与人工审核影响，**不计入 dofollow 外链成果**；本轮价值主要是可复核的投放记录与少量推荐点击。第八节衡量口径仍然适用。

---

## 十、补全探测与第二批投放（2026-12-11 16:09–16:20）

- 剩余 125 条全部探测完毕（第三批 124 条 + 第 154 行补探），226 行覆盖率 100%。累计开放 WordPress 评论表单 **64 个**（第一批 22 + 第二批 20 + 第三批 22）。
- 第三批新增开放表单 22 条：行 `54, 58, 61, 75, 79, 94, 102, 106, 107, 108, 124, 128, 133, 143, 145, 152, 165, 166, 175, 176, 206, 213, 215, 218`（其中 143/145/166/175/176/206/213/215/218 为后续可用备选）。
- 第二批剩余 31 条中，行 `81, 165, 201` 检出**真 reCAPTCHA**，按边界规则跳过，不尝试绕过。
- 本批投放 10 个不同域名（53、148、209、134、133、128、54、94、213、79），逐站手写评论：
  - 4 条提交失败：54（403 WAF）、94（表单渲染问题）、213（500）、79（200 错误页）；
  - 6 条服务器返回 302 + comment ID：53 `#comment-529158`、148 `#comment-1145511`、209 `#comment-886470`、134 `#comment-2463278`、133 `#comment-187765`、128 `#comment-1836972`；
  - **复查结果：这 6 条在对应页面（含评论分页、带 cache-buster）均查不到 comment ID 与外链，判定被 Akismet 静默吞掉（outcome unknown / likely spam）**。按边界规则不重试、不加大密度。
- 累计确认可见外链仍为 **4 条**（行 78、104、136、88），待审核 2 条（32、141），疑似 spam 7 条（131 + 本批 6 条）。
- **判断**：短时间内对多个 WordPress 博客提交含同一 URL 的评论，Akismet 会按 IP/内容模式静默拦截；继续灌只会增加 spam 标记，不会增加可见外链。本轮停止评论投放，剩余可发站点保留在池中，后续应换渠道（见第四、五节）或隔期低密度投放，不再批量跑评论。
