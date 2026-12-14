# ChristmasGiftBox 发布帖（可直接复制使用）

- 整理日期：2026-12-11
- 适用：产品发布社区 / 独立开发者社区 / 中文趣站社区 / 目录站表单
- 事实来源：项目 README、`index.html`、`src/data/blogArticles.ts`、线上页面
- **红线**：没有用户数、流量、排名、上线天数等可核实数据，正文一律不写；不要为了「好看」补数字

---

## 一、中文主帖（推荐版）

**标题：做了个 30 秒就能送给孩子的在线圣诞礼物盒，免登录、不收邮箱**

> 备选标题见第四节。

正文：

今年想给外地的侄女准备点圣诞惊喜，但快递来不及、App 又懒得装，最后就自己做了个小网站：[ChristmasGiftBox](https://christmasgiftbox.org/)。

**它能做什么**

- **在线礼物盒**：挑一个包装主题，塞进最多 3 个能在浏览器里玩的小玩具——可以摇的水晶雪花球、会放 3 首曲子的北极音乐盒、烟花炮、会说话的 Barnaby 熊，再写一张贺卡。生成一条 `JOLLY-XXXXX` 的私密链接，或者下载一张金色礼物票，发给对方就行，整个过程不用注册。
- **24 天降临日历**：12 月 1 日到 24 日每天开一扇门，里面是插画、故事卡或者全屏的暴风雪 / 极光 / 烟花效果。
- **一起拆**：亲友可以在礼物房里的留言板写祝福，孩子打开自己的页面就能看到，适合一家人不在同一个城市的情况。
- 首页还有实时圣诞倒计时和一个接礼物的小游戏，另外做了朋友版日历、虚拟雪花球、音乐盒、儿童小游戏几个独立页面，以及几篇写给家长的指南。

**几个刻意的取舍**

1. **不做账号**：不想让家长为了送个礼物留邮箱，也不想让孩子的祝福内容挂在某个账号下面。所有礼物都是一个独立链接。
2. **礼物房默认 noindex**：`/gift/:code` 这类页面包含家人写的留言，对搜索引擎关掉，公开页面才做 SEO。
3. **不收邮箱、不收集个人信息，只放非个性化广告**：站里专门写了 [家长指南](https://christmasgiftbox.org/parents) 和 [隐私政策](https://christmasgiftbox.org/privacy)，把「孩子在这个页面上会留下什么」讲清楚。
4. **免费**：没有付费墙，也没有「解锁更多玩具」的套路。

**技术上**

Vue 3 + TypeScript + Vite，后端是 Cloudflare Workers，数据放 D1。比较花时间的是边缘 SSR：用 `HTMLRewriter` 按路由注入各自的 title / description / canonical / JSON-LD 和一份语义化 HTML，让公开页面能被正常抓取；同时又要保证私密礼物房不进索引。测试用 Vitest 跑 Worker API，Playwright 跑桌面和移动端 E2E。

**现在的状态**

刚上线，今年圣诞还剩十来天，正好是它唯一有用的两周 😄。功能和文案都还在改，最想听听的是：

- 第一次打开的人，能不能在 30 秒内搞明白「先点哪里」？
- 手机上的玩具（尤其雪花球和音乐盒）手感有没有别扭的地方？
- 家长视角，隐私那块的说明够不够清楚、有没有让你不放心的设计？

体验入口：[christmasgiftbox.org](https://christmasgiftbox.org/) ｜ 可以直接试做一盒：[点这里](https://christmasgiftbox.org/create) ｜ 这是 [一个示例礼物房](https://christmasgiftbox.org/gift/JOLLY-8K3P9)

欢迎拍砖，骂得越具体越好。

---

## 二、English version（Indie Hackers / r/SideProject / Show HN 风格）

**Title: I built a free online Christmas gift box you can send in 30 seconds — no sign-up, no email collected**

Body:

I wanted to send my niece something for Christmas, but shipping wouldn't make it in time and I didn't want to ask her parents to install another app. So I built [ChristmasGiftBox](https://christmasgiftbox.org/).

**What it does**

- **Build a gift box in the browser.** Pick a wrapping theme, pack up to 3 playable web toys — a shakable Crystal Snowglobe, a 3-song North Pole Music Box, a Sky Fireworks Cannon, and a Talking Barnaby Bear — add a postcard, and get a private `JOLLY-XXXXX` link or a downloadable Golden Gift Ticket. No account on either side.
- **A 24-day Advent calendar.** One door a day from Dec 1 to 24, each with an illustrated keepsake, a story card, or a full-screen blizzard / aurora / fireworks effect.
- **Open it together.** Relatives can leave wishes on the child's private cheer board, which is nice when family is spread across different cities.
- There's also a live Christmas countdown, a catch-the-gifts mini game, a friends edition of the calendar, and a few standalone toy pages.

**The decisions I cared about most**

1. **No accounts.** Asking a parent for an email just to send a digital present felt wrong. Every gift is a self-contained link.
2. **Private rooms are `noindex`.** `/gift/:code` pages hold family messages, so they're closed to crawlers. Only the public pages get SEO treatment.
3. **No email collection, no personalized ads.** I wrote a [Parents Guide](https://christmasgiftbox.org/parents) and a [Privacy Policy](https://christmasgiftbox.org/privacy) that spell out what does and doesn't get stored, because it's a site for kids.
4. **Free.** No paywall, no "unlock more toys" upsell.

**Stack**

Vue 3 + TypeScript + Vite on the front, Cloudflare Workers + D1 behind it. The part that took the most thought was edge SSR with `HTMLRewriter`: each public route gets its own title, description, canonical and JSON-LD plus semantic HTML, while private gift rooms stay out of the index. Vitest covers the Worker API and Playwright covers desktop/mobile E2E.

**Where it's at**

It just went live, which means it has about two useful weeks a year 🙂. I'd love feedback on three things:

- Can a first-time visitor figure out the first click in under 30 seconds?
- Do the touch interactions (especially the snowglobe and music box) feel right on a phone?
- From a parent's perspective, is the privacy story clear enough, or is there anything here that would make you hesitate?

Try it: [christmasgiftbox.org](https://christmasgiftbox.org/) · [Build a box](https://christmasgiftbox.org/create) · [Demo gift room](https://christmasgiftbox.org/gift/JOLLY-8K3P9)

Happy to answer anything about the build.

---

## 三、短版（填表单 / 一句话介绍 / 社区签名）

**Tagline（≤100 字符，最常用）**

```
Free online Christmas gift box & 24-day virtual Advent calendar for kids — no sign-up, no app.
```

**一句话（目录表单 / 评论区）**

> 30 秒做一个能在浏览器里拆的圣诞礼物盒：塞 3 个可玩的小玩具、写张贺卡，发给对方一条私密链接就行，全程免登录、不收邮箱。

**The Fresh Bake 用（≤200 字符，按「product / web app」定位，别写 website）**

```
ChristmasGiftBox — pack 3 playable web toys into a free online Christmas gift box, share a private link in 30 seconds, or open a door a day on the 24-day Advent calendar. No sign-up.
```
（字符数 196）

**PromoteIndex 风格（已发布，留档）**

```
Free online Christmas gift box & 24-day virtual Advent calendar for kids; no sign-up, no app.
```
分类 `Communities & Events`，标签 `#christmas #advent-calendar #gifts #kids #free`

**中文趣站社区（有趣网址之家 / V2EX 分享）**

> 圣诞季做了个免登录的网页小玩意：选 3 个能玩的数字玩具打包成礼物盒，生成一条 `JOLLY-XXXXX` 私密链接发给孩子，还能开 24 天降临日历。纯前端玩具 + Workers，不注册、不收邮箱、不搞个性化广告。

---

## 四、标题备选

中文：

1. 做了个 30 秒就能送给孩子的在线圣诞礼物盒，免登录、不收邮箱
2. 给外地家人做个能一起拆的网页圣诞礼物：24 天日历 + 3 个浏览器小玩具
3. 一个不收邮箱的儿童向圣诞网站：免登录、私密链接、礼物房默认 noindex
4. Vue 3 + Cloudflare Workers 做的圣诞小站，聊聊边缘 SSR 与儿童隐私的取舍

English：

1. I built a free online Christmas gift box you can send in 30 seconds — no sign-up
2. Show: a 24-day virtual Advent calendar + playable web toys, built on Workers + D1
3. A kids' Christmas site that collects no email: how I handled private rooms and SEO
4. Free, no-login digital gift boxes for families who live far apart

---

## 五、按平台微调

| 平台 | 用哪版 | 调整 |
|---|---|---|
| Indie Hackers / r/SideProject / HN | 英文主帖 | HN 用 `Show HN:` 前缀，删掉所有 emoji 和「Happy to answer」之外的营销句 |
| V2EX / 掘金 / 即刻 | 中文主帖 | 把「技术上」那段提前，社区更吃实现细节 |
| 有趣网址之家等趣站社区 | 中文短版 | 突出「免登录、纯网页、即开即玩」，别写外链/SEO |
| The Fresh Bake / PromoteIndex / StillUp.to | 第三节短版 | 按 product / web app 定位；不填公司、创始人、上线日期 |
| 公众号 / Medium / dev.to | 主帖扩写 | 走 `wechat-writer` / `medium-writer` 单独改写成文章，别直接贴 Showcase 帖 |
| MCBBS 等 Minecraft 论坛 | ⚠️ 不建议直接发 | 本站与 Minecraft 无关，硬发容易被判定为广告/无关内容；若一定要发，得换成「网页互动作品 + 技术实现」角度并先确认版规 |

---

## 六、发布前检查

- [ ] 所有链接用品牌名或裸 URL 做锚文本，不堆关键词、不要求 dofollow
- [ ] 不写「已有 N 个家庭使用」「上线 X 天」「日访问」等未核实数字
- [ ] 配图建议：首页截图、`/create` 打包界面、礼物房示例、24 天门打开效果，共 3–4 张；素材可截自线上页面，`/hero-north-pole.png` 是现成 OG 图
- [ ] 圣诞季表述随时间失效，明年复用前把「还剩十来天 / about two useful weeks」改成当年的说法
- [ ] 发帖属于外部动作，逐平台单独确认后再发；社区帖不要一稿多投同一平台
- [ ] 发完留证：URL、日期、状态（published / awaiting approval）、链接 `rel` 属性
