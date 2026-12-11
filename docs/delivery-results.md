# 投递结果总表

- 目标站：**https://christmasgiftbox.org/**
- 统计时间：2026-12-11 17:05
- 数据源：表内行号对应 `~/Downloads/342e2c4cd7fc435da2e1681771645397.xlsx`（226 条候选）

| 结论 | 数量 |
|---|---|
| ✅ 发送成功（已上线 / 已受理 / 评论已可见） | **9** |
| ❌ 未成功（含返回成功但复查不到） | **16** |
| ⏭️ 主动跳过，未尝试提交 | **20** |

---

# ✅ 一、发送成功（9）

## 1.1 已上线，外链公开可见（1）

| 站点 | 类型 | 结果 | 链接 |
|---|---|---|---|
| **PromoteIndex** | 目录 | HTTP 201，`status: live`，外链已公开显示 | https://promoteindex.com/p/christmasgiftbox |

> 当前 `nofollow until 5 votes`；部署并验证 badge 后 3 票转 follow。私有编辑密钥存于仓库外 `~/.workbuddy/credentials/promoteindex-christmasgiftbox.json`（权限 600，未进 git）。

## 1.2 博客评论已公开可见（4）

| 行 | 站点 | 评论页 / ID |
|---|---|---|
| 78 | simonsaysstampblog.com | https://www.simonsaysstampblog.com/blog/amore-laurafadora-3/comment-page-42/#comment-1140105 |
| 104 | craftberrybush.com | https://www.craftberrybush.com/2025/01/heart-shaped-flower-arrangement-for-valentines-day.html#comment-1058615 |
| 136 | thenerdswife.com | https://thenerdswife.com/happy-sisters-day-with-frozen-and-disney.html#comment-914760 |
| 88 | betterreading.com.au | https://www.betterreading.com.au/news/awards/breaking-news-announcing-the-2023-better-reading-top-100/#comment-599919 |

## 1.3 已提交，等对方审核（4）

| 行/站 | 类型 | 返回证据 |
|---|---|---|
| GainWeb（目录） | 目录 | 「Link submitted and awaiting approval」，免费档 `LINK_TYPE=2`，分类 625 Holidays |
| Surfnetkids（目录） | 目录 | 「Thanks for your site submission. We will review your site review…」，圣诞儿童站垂类 |
| 32 / beautythroughimperfection.com | 评论 | `?unapproved=1226149&moderation-hash=…#comment-1226149` |
| 141 / repeatcrafterme.com | 评论 | `?unapproved=10212406&moderation-hash=…#comment-10212406` |

---

# ❌ 二、没有发送成功（16）

## 2.1 服务器返回成功，但页面上查不到（7）

均为 HTTP 302 + comment ID，逐页复查（含评论分页、绕过缓存）后**查不到评论 ID 与外链**，判定被 Akismet 静默拦截。按「结果不明不重试」未重复提交。

| 行 | 站点 | 返回的 comment ID |
|---|---|---|
| 131 | certifiedpastryaficionado.com | `#comment-235499` |
| 53 | happyhealthymama.com | `#comment-529158` |
| 148 | happyhourprojects.com | `#comment-1145511` |
| 209 | bakersroyale.com | `#comment-886470` |
| 134 | stylelovely.com | `#comment-2463278` |
| 133 | jilliancyork.com | `#comment-187765` |
| 128 | bevcooks.com | `#comment-1836972` |

## 2.2 提交失败（8）

| 行 | 站点 | 失败原因 |
|---|---|---|
| 105 | repeatcrafterme.com | 429 同域评论频率限制 |
| 227 | betterreading.com.au | 429 同域评论频率限制 |
| 202 | fashionablefoods.com | 403 WAF 拦截 |
| 54 | stylishpetite.com | 403 |
| 213 | runningwithspoons.com | 500 |
| 79 | preview.amplethemes.com | 返回 WP 错误页 |
| 194 | sixwordstories.net | 表单未渲染 |
| 94 | reneeroaming.com | 表单未渲染 |

## 2.3 目录站提交未过（1）

| 站点 | 原因 |
|---|---|
| MeWebLink | 三步表单补全全部字段后仍返回 HTTP 422「Please check your submission」，提示笼统；两次尝试后停止 |

---

# ⏭️ 三、主动跳过，未尝试提交（20）

| 原因 | 站点 |
|---|---|
| 真验证码（不绕） | Fresh Bake、LaunchFree（Turnstile）、HighRankDirectory（CAPTCHA）、sharonsantoni、papertraildesign、exsloth |
| 需付费 | Alive Directory（最低 $49.95/年） |
| 需登录 / 注册 | StillUp.to（Google 登录）、SideProjectors、Cootab、MossAI |
| 无公开入口 / 表单异常 | 有趣网址之家、ChipJourney（406）、SoMuch、Pegasus |
| 站点不可达 | BotW / idmoz（403）、DirJournal（429）、OpenDirectoryProject（404） |
| 受众错配 + 注册需人工验证 | MCBBS 纪念版（Minecraft 中文论坛） |

---

## 说明

- 所有已发内容均为逐站定制、与文章主题相关的真实回复；**未绕验证码、未付费买链接、未编造公司/创始人/上线日期**。
- 博客评论链接基本是 `nofollow`/UGC，PromoteIndex 当前也是 `nofollow until 5 votes` —— 不要按外链条数衡量成果。
- 复用规则、字段模板、各站提交入口见 `docs/submission-playbook.md`；渠道调研见 `docs/seo-traffic-directories.md`。
