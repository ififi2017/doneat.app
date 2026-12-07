# 开发交接（给下一个 agent）

`doneat.app` 官网已于 2026-08-30 上线，由本仓的 Vercel 项目提供。本文件是维护规则。产品边界、路由和发布要求继续有效；2026-12-05 用户要求的 DoneAt 4.0 重设计（见文末「2026-12-05 4.0 官网」）取代此前的首页布局、色板与首屏实时卡片条款，并与 [PLAN.md](PLAN.md) 同步。先读两份文件，再写代码。

## 你在哪个仓

- **工作区**：`/Users/zhengyuxuan/doneat-site`（本机文件夹不能叫 `*.app`，否则 macOS / Cursor 会当成应用包。GitHub 仓库仍是 `ififi2017/doneat.app`）。
- **产品仓**（只读对照，不要改，除非用户明确要求）：`/Users/zhengyuxuan/Off-Work-Countdown`。产品计划是 [009](https://github.com/ififi2017/Off-Work-Countdown/blob/main/plans/iOS/009-doneat-platform-brand-domain.md)，搜索增长见 [Web 001](https://github.com/ififi2017/Off-Work-Countdown/blob/main/plans/Web/001-seo-search-growth.md)。
- 本仓只做品牌门厅、商店下载和支持站。可交互倒计时仍在 `https://off.rainif.com`。

## 已经有的（不要重做）

| 路径 | 内容 |
| --- | --- |
| `PLAN.md` | Grill 锁定与阶段。实现以它为准。 |
| `site.json` | 品牌名、双域、邮箱、商店 id、色值。 |
| `locales/hall.json` | 19 语功能行、Apple / Microsoft 徽章语言与 storefront 映射。英文功能行已是 **Work Shift Countdown**。 |
| `assets/brand/` | Open Day SVG（mark 明/暗、满幅图标、圆角图标）。不要另造 mark。 |
| `assets/icons/` | favicon、apple-touch、maskable、OG（mark + DoneAt）。 |
| `assets/badges/` | 已下载的官方 App Store / Microsoft Store SVG 与 Google Play PNG（只裁掉透明边）。用仓内文件，不要再去产品仓拿 Mac App Store 专用标。 |
| `assets/device/` | 首页机位 timer loop（`en` / `zh` × `white` / `black`）和下载页 review 录屏（`en-review` / `zh-review`，iOS 3.2.0），各一份 `.mp4` + `.png`。用法与转码命令见该目录 README。 |
| `assets/showcase/` | 下载页 iPhone 功能区用的 3.2.0 商店图，`en` / `zh-CN` 各四张（小组件、月历、Apple Watch、倒计时），720 宽 WebP。 |
| `content/source/*.content.json` | 英中长文草稿。**不能原文上线**，见下方 S2。 |

Astro 门厅、英中长文、下载页都已上线。接着改现有工程，不要当空白仓重做。

- 部署：`main` 自动发布到 `doneat.app`（Vercel 项目 `doneat-app`）；每个 PR 由 Vercel 出预览链接，写进 PR 评论。
- 域名：Cloudflare 只管 DNS 和 AI 爬虫规则。`http` → `https`、`www` → 裸域都是 308，保留 path 和 query；根路径 `/` 由本仓 middleware 按浏览器语言 302 到门厅。**不要改 DNS、Cloudflare 规则或 Vercel 域名绑定，除非用户明确要求。**

## 已经拍板（不要重开）

官网优先把人送到**客户端**，不是网页计时。

- 首页主按钮是「看看各平台的 App」（zh-CN／zh-TW；zh-HK「睇吓各平台嘅 App」；en：See the apps）→ `/{lang}/download`。不要写回「详细了解客户端」（2026-12-05 审阅：不通）。该语言已有下载页就进自己的页；还没有文件时链接直接指向 `/en/download`，不 302。不要写成「看电脑版什么样」——下载页手机和电脑都有。
- 「在浏览器里试试」用次要描边，仍去 `https://off.rainif.com/{lang}`。下载页不要再放这两颗按钮。
- 商店徽章顺序是 **App Store → Google Play → Microsoft Store**（2026-10-19 Android 上架后加入 Google Play；国内站不显示 Google Play）。顶栏「打开网页版」仍去网页计时。
- 首页整页（`.shift-page`）不可选中文字；下载 / FAQ / 关于等长文页照常可选。
- 首页结构见文末「2026-12-05 4.0 官网」。窄屏按语言起始边对齐，RTL 跟随阅读方向。可五连击的品牌 mark 在收尾章（米色圆角底）用内联 SVG；官方商店徽章在收尾章。顶栏跟随系统明暗，不要用 `backdrop-filter`（Chromium 会在栏里画出神秘方框）。
- 窄屏页脚可以折成多行，导航、社交图标、署名都居中。桌面仍左导航，右侧是社交图标 + 署名。
- 页脚是：怎么算的、隐私、联系我们；社交图标列（现为 X `@doneatapp`，渠道写在 `site.json` 的 `socials`，不要把空位画出来）；署名 `© fi_niaR Studio` 和 Powered by Astro。署名用工作室标志 `> fi_niaR Studio█`（Geist Mono Bold 子集 `public/fonts/fi_niaR-Mark.woff2`，光标闪烁，减少动态效果时不闪），链到 https://finiar.app 。GitHub **源码**在顶栏图标，不进页脚，也不进社交列。

## 实现经验（不要重踩）

- 门厅 mark 用内联 SVG（`BrandMark.astro`），不要 `<img src="/brand/….svg">`。用 img 时浏览器会先栅格化，放大后边缘虚。几何仍以 `assets/brand/off-work-countdown-mark.svg` 为准，不要另造。
- 文案层级：短标题大字，长句用导读字号（约 1.15–1.45rem）。不要把整句说明放成巨型粗体。
- 全站字体是产品 Web／Desktop 同款 Geist（`public/fonts/GeistVF.woff2`，OFL 许可在 `public/licenses/geist-ofl.txt`），中日韩、阿拉伯、印地等文字回落系统字体。Geist 缺越南语声调字形，`vi` 整页用系统字体。
- 全站外层栅格只由 `src/styles/global.css` 的 `--site-width`／`--site-gutter` 及 `.page-frame, .shift-frame` 定义。导航、首页、下载页和页脚用相同外边缘；长文阅读宽度在栅格内部约束，不能再覆盖外层 frame。色板与动效曲线同样由此文件统一管理。
- 暖光用径向渐变淡到透明。实心圆放大 + `drop-shadow` 叠在深色底上会切出一圈发闷的红褐边。
- 触摸没有 hover。点按必须自己出反馈：橙色圆点约 `scale(1.16)` + 同一套暖光。`prefers-reduced-motion: reduce` 只变亮、不缩放。
- SVG 内的可聚焦元素（如彩蛋命中圆）浏览器按 `:focus` 而非 `:focus-visible` 画默认焦点框，点一下就出现方框。要显式 `:focus { outline: none }`，只在 `:focus-visible` 画圆形焦点环。
- 五连击只打缺口里的橙色圆点（可加大透明命中圆），圆环和指针不计数。第五次指针绕 `512,512` 转一圈回到五点，角度累加，不要从 360 弹回 0。时长约 0.8s，对照 iOS `CelebratingBrandMark`。不要为它拉 React。
- 下载对照表是**手机 / iPad vs 电脑**，不是网页 vs 桌面。三种状态：`included` 实心橙点、`limited` 空心、`absent` 短横 + 「没有」/「No」。不要只靠把字调淡。iOS 独有行不要发明产品里没有的功能。各平台都一样的功能只在表格上方「每个客户端都有」一行列一次，表格只放有差别的行；格子写几个词，整句说明留给上方功能区。
- 大屏缩放：`global.css` 的 `html` 字号在 1920×1080 以上随视口宽高中较小的一边放大（最多 175%），整套 rem 栅格随之等比放大，4K 显示器看到的是 1080p 的构图而不是窄栏。≤1920×1080 时仍是浏览器默认字号。横屏（含 4:3）首屏正好填满顶栏以下一屏，不露下一章；竖屏窗口按 `75vw` 封顶，不拉成一长条。尺寸要用 rem（含 Microsoft 徽章），不要写死 px；`sizes` 里的 rem 不跟随根字号，大屏档用 vw。
- 商店图上印的标题搜索引擎读不到。下载页用商店图时，每张都要配一段页面上可见的功能说明和具体的 `alt`，只写该版本真实存在的功能（对照产品仓 `app-store-connect/ios/<版本>.json` 与 `docs/reviews/`）。
- 下载页 iPhone 功能区是一个图位轮播多张商店图，说明列在旁边、始终可见，不要摆成商店图墙。轮播用内联脚本，不拉框架；悬停、键盘焦点、不在视口时暂停，`prefers-reduced-motion: reduce` 时不自动切换；没有脚本时停在第一张。
- 新真机录屏常是别的机型尺寸（如 1284×2778）。等比缩放到 2868 高再居中裁到 1320×2868，不要拉伸；去音轨、`+faststart`。命令见 `assets/device/README.md`。
- 搜索结果 favicon 要根路径 `/favicon.ico` 和一枚 ≥48 的 PNG。Google 搜索不认 SVG；不要只挂 32px。

## 各页面规则

S0–S4 都已完成（S4 上线 2026-08-30）。以下按阶段保留仍然有效的规则。

### S0

- 初始化 Astro + TypeScript + Tailwind，静态输出。
- i18n 路由：门厅 19 语 `/{lang}/`。长文与门厅同语；路由只为 `src/content/pages/{lang}/{page}.md` 存在的语言生成。
- Content Collections 放 about / faq / how-it-works / download / privacy。
- 独立 Vercel 项目 `doneat-app`，`main` 即 production。
- 铬层文案本仓自维护薄目录（可从 `locales/hall.json` 扩），**不要**整份拷产品 `translation.json`。

### S1 首页与铬层

当前首页为 4.0 八段，见文末「2026-12-05 4.0 官网」。以下条款中与之冲突的（首屏实时卡片、第 01 章机位录屏、三条价值、梅色傍晚首屏）已被取代。

- Mark 默认定住，用内联 SVG。只有缺口里的橙色圆点接收五连击；第五次指针转一圈回到五点（与 iOS `CelebratingBrandMark` 相同）。悬停出柔和暖光；触摸点按放大并出光。`prefers-reduced-motion: reduce` 只做透明度变化。不要为它拉 React。
- 英文门厅：DoneAt + `Know when your time is yours` + Work Shift Countdown。
- 中文门厅（zh-CN / zh-TW / zh-HK）：DoneAt + 原创品牌句 + 该语功能行。简中「几点下班，心里有数」，台湾「幾點下班，心裡有數」，香港「幾點放工，心裡有數」。不要英文字面直译。
- 其他门厅：DoneAt + 各语品牌句 + `hall.json` 里的功能行。品牌句要像当地话，不要英文字面直译。功能行仍独立。
- 首页首屏文字按钮：主按钮「看看各平台的 App」进下载页；次按钮「在浏览器里试试」进 `https://off.rainif.com/{lang}`。商店徽章顺序是 **App Store → Google Play → Microsoft Store**。
  - App Store：仓内 `assets/badges/app-store/{black\|white}/{apple-locale}.svg`。浅色页用 black 标，深色页用 white 标。语言映射见 `hall.json`；`hi-IN`、`ar` 回退 `en-us`。链接用 id **`6802803318`**，storefront 跟语言走（简中 `/cn/`）。不要把 listing slug（`下班倒计时` / `off-work-countdown`）写死当品牌。若带 Apple 的 `itscg` / `itsct` / `mttnsubad` 就保留。
  - Google Play：仓内 `assets/badges/google-play/{locale}.png`（Google 官方 PNG，只有深色一版，明暗页通用；各语言透明边不一致，`scripts/fetch-badges.mjs` 只裁透明边，不改图形）。高 40px 与 App Store 标齐平。语言映射见 `hall.json` 的 `googlePlayBadgeLocale`。链接 `https://play.google.com/store/apps/details?id=com.rainif.doneat`，统计事件 `google_play_open`。国内站（`isChina`）不显示。
  - Microsoft Store：官方 badge 脚本 + 仓内 SVG 兜底，链到 `https://apps.microsoft.com/detail/9PM0HJ2PP2LJ`。脚本挂了 SVG 仍可点。不要在徽章下再叠一条重复文字链。
- 第 01 章三条短价值：本地、无账号、看清下班。不上对比表，不把 FAQ 铺在首页。
- 第 01 章机位：**先播 mp4，png 做 poster 和播不了时的兜底**。`autoplay muted loop playsinline`，无控件、无声音。中文门厅用 `zh-*`，其余用 `en-*`。`prefers-color-scheme` 选 white/black。`prefers-reduced-motion: reduce` 只出 PNG。套仓内官方 iPhone 17 Pro Max 框（浅色 Cosmic Orange，深色 Deep Blue，`assets/device/frames/`）。视频和 PNG 铺在屏洞里，框叠在上面；框自带灵动岛，不要再另造机框或岛。
- 顶栏：GitHub 源码图标、打开网页版、下载、FAQ、关于。
- 页脚：怎么算的、隐私、联系我们（`hello@doneat.app`）；社交图标列；署名 fi_niaR Studio 与 Astro。源码不在页脚重复。
- 19 语选择器：自绘零水合组件（`<details>` + 链接），不要原生 `<select>`。内容页同一套组件，选项是该页已经发布的语言。
- 亮暗只跟 `prefers-color-scheme`，不做主题开关。
- `ar` RTL 至少不撑破顶栏。
- 视觉用 4.0「水位」色（产品 `OWCPalette`）：米 `#FFF1D8` 是空、橙 `#F97316` 是装满、梅 `#2B1935` 是字与夜；深色页底 `#160D1C`、橙降一阶 `#EA6A12`、加班暮紫 `#6E4A86`。橙上的字永远是梅色。不要用纯黑或 Apple 式中性灰（用户 2026-10-01 明确否决）。布局颜色以 `src/styles/global.css` 的角色变量（`--paper`、`--ink`、`--fill`、`--overflow`…）为权威；不要建立首页／下载页各一套色板。按钮全站为胶囊形（高 52pt 对应 3.25rem）。

### S2 五页长文（与门厅相同的 19 语）

从 `content/source/` 重写成 Content Collections，之后以本仓为准。

- FAQ：保持现有问题骨架；改掉「网页工具、不用下载」；iOS / 桌面是正式用法；不写计时五态。2026-09-25 起（产品仓 `plans/Web/001` §7-3）可以写 3.2.0 已上架的小组件、实时活动 / 灵动岛、免费 Apple Watch、月历排班和节假日。
- 隐私：品牌 DoneAt；联系邮箱只写 `hello@doneat.app`（已接通）。不要展示 `offwork@rainif.com`。
- About / How it works / Download：DoneAt；无 GitHub 直装；无网页 vs 桌面对照表。下载页商店徽章 + 手机和电脑演示 + iPhone 功能区（当前为 3.2.0：小组件与实时活动、月历排班与节假日、免费 Apple Watch、倒计时）+ 手机/电脑对照（included / limited / absent）+ 「为何要用原生」。语气不贬网页版。下载页首屏手机自 2026-12-05 起两种状态都是 4.0「现在」画面（见文末 4.0 一节），review 录屏与 timer loop 不再上页。
- Chrome 扩展（`site.json` 的 `chromeWebStoreUrl`）只在下载页系统要求下方和 GitHub Releases 并列一条文字链接，不做商店徽章、不进首页和平台行。它不是主要收入来源，不要抬高权重。
- 「返回 / 打开计时」指向 `https://off.rainif.com`，不要在本域绕回。
- 没有该页文件的语言：门厅链接直接指向已有正文（现为各语自己的页；缺文件时指向 `/en/{page}`），不 302 `/{lang}/{page}`。**不要** 301 到不存在的 URL。hreflang 和 sitemap 只列磁盘上有文件的语言，`x-default` 指向英文页。
- 日文门厅点 FAQ → `/ja/faq`。繁中门厅进自己的 `/zh-TW` 或 `/zh-HK` 长文，不跳简中。

### S3

- 每页自己的 canonical（`https://doneat.app/...`）、hreflang、OG（用 `assets/icons/og-1200x630.png`，文案不写 `off.rainif.com`）。
- 首页 Organization JSON-LD；下载页 SoftwareApplication JSON-LD。
- `sitemap.xml` / `robots.txt` 只声明 `doneat.app`。
- 不要声明「全站已迁到 doneat.app」。Search Console 不做整站 Change of Address。

## 硬禁止

- 不要改产品仓；不要动 bundle id、updater、exe 名、GitHub slug。
- 不要做第二份可供使用的倒计时 / PWA / Service Worker / 可安装 manifest。4.0 首页的水位只画固定的示例时刻（不读访客时钟、不接受输入）。以下首屏卡片条款已随 2026-12-05 改版下线，留作历史（若要恢复卡片，仍按这些边界）：
  - 只用固定的周一至周五 09:00–17:00 示例班次，按访客设备的本地时间实时走；卡片上写明「示例班次」，不接受时间输入，不读写 localStorage／cookie，不上报任何时间。
  - 外观、文案和状态对照产品网页版卡片：Geist、白卡／暗色卡、`{{hours}} 小时 {{minutes}} 分钟 {{seconds}} 秒`、百分比气泡进度条、只滚动变化数字的 160ms 过渡、产品同款 canvas-confetti 参数。前九条文案逐字取自产品 `public/locales/*/translation.json`（见 `src/lib/live-card.ts`），产品改了要同步。
  - 状态：上班前「距上班还有」；班内倒计时；17:00 后「下班时间到！」+ 距下次上班，并放一次礼花；周末「今天不上班」。首屏第二行标题随进度变亮，下班后第一行退后。
  - 「预览下班」任何时候都能快进看下班时刻，「回到现在」恢复实时。「换成我的时间」去网页版（utm_content=card），真正的设置只在产品里做。
  - reduced-motion 下数字直接换、不放礼花；全局「暂停演示」时不自动放礼花；NoJS 显示示例班次起点 8 小时 00 分钟 00 秒。
- 不要放 GitHub 直装按钮。
- 不要用产品仓的 Next、Serwist、`next-i18next`、倒计时组件。
- 不要为长文生成 19 份未审译文。
- 不要把品牌句写进 19 语功能行。
- 首页不要上桌面主窗 / 迷你计时 / 产品仓旧名 demo。下载页的桌面演示只用仓内归档 `assets/desktop-demo/`，不另造截图。
- 不要改 DNS、Cloudflare 规则或 Vercel 域名绑定，除非用户明确要求。
- 尽量零水合。语言选择器不要为了它拉一个 React 运行时。

## 文案语气

对用户说话，不评判、不说教。先讲好处，再给下一步。技术/隐私句子要具体、可执行。不要把实现细节当卖点。

铬层和门厅短句以简中意思为底，但**不要逐字直译**。按当地人会搜、会说的话来写（信达雅）：功能行带上当地会搜的词（如 Feierabend、退勤、퇴근、tan ca、pulang kerja）；品牌句像当地口语，不要搬英文 “your time is yours”，也不要搬「几点下班，心里有数」。英文品牌句和中文三句锁死。导航用当地习惯（How it works / 怎么算的 / Comment ça marche），不要为了对齐中文写成 How it's counted。

## 验收

- `astro build` 通过，19 个门厅路由能打开，语言选择器落到正确 `/{lang}`。
- 英中五页长文可读；FAQ / 隐私已按上面改过。
- 三入口在浅色/深色、桌面/手机下都能点；徽章脚本失败时仍有商店链接。
- 机位：浅/深、中/英四套对得上；减少动态效果时是静帧。
- 没有第二份 PWA，没有 GitHub 直装按钮，没有指向假长文 URL 的 301。
- 下载页 iPhone 功能区：浅/深、中/英、手机/桌面宽度都能读；减少动态效果时不自动轮播、不请求视频。
- `npm run check`、`npm run build`、`npm run seo:check` 通过。PR 用 Vercel 预览链接验收；合并到 `main` 即发布到 `doneat.app`。

做完后更新 `PLAN.md` 对应 checkbox，并在 PR 里写清 Vercel 预览链接。

## 2026-10-11 国内分站（用户批准）

- 同仓使用构建变量：默认 `SITE_REGION=global` 保持海外规则；`SITE_REGION=cn` 只生成简中六页，国内 canonical 使用 `SITE_ORIGIN=https://doneat.com.cn`，隐藏语言选择器、X 和 Vercel 统计。
- 国内备案号通过 `ICP_FILING_NUMBER` 注入并链接工信部，放在页脚署名行（`© fi_niaR Studio` 之后），不单独占一栏；公安联网备案号同理用 `PSB_FILING_NUMBER`，紧跟其后，链到全国互联网安全管理服务平台。未提供时都不显示，不生成虚假号码。
- 国内站由 GitHub environment `china` 和 `.github/workflows/deploy-china.yml` 发布到专用服务器。当前仅 `codex/china-site` 分支自动发布，main/Vercel 海外生产不变。不要擅自把国内变量加入 Vercel 项目。
- 接收器与 Nginx 规则、凭证配置和回滚步骤见 `docs/china-deployment.md`；服务器密码、SSH 私钥不能入仓。
- 修改共享组件时同时验证默认海外与国内构建。国内检查：`SITE_REGION=cn npm run build`、`SITE_REGION=cn npm run seo:check`；海外使用原命令。

## 2026-12-05 4.0 官网（用户批准：风格与 4.0 App 一致，可大改，先上线）

- **开关只有一处**：`site.json` 的 `ios4Live`。`false` = 「4.0 即将到来」：首页与下载页标示即将到来，所有下载按钮仍指向现有商店页（同一个 App id，装的是现有 3.x，4.0 以更新送达）；下载页首屏仍放 4.0「现在」画面并挂「4.0 即将到来」，下面的 3.2 轮播标「目前版本 3.2」（`v4CurrentVersion`）。`true` = 上架：徽章改为「DoneAt 4.0」，下载页 iPhone 轮播与机位换成 4.0 画面。页面上永远不写日期。逻辑在 `src/lib/v4.ts`。
- **文案只取商店**：`src/lib/v4-copy.json` 由 `scripts/v4-copy.mjs` 从产品私有仓的 `app-store-connect/ios/4.0.json`（描述块）、`4.0/screenshot-copy.json` + `media-copy.json`（截图标题）和 `Localizable.xcstrings`（四个页签名）生成，19 语齐全；zh-HK 用 zh-Hant。不要手写功能描述；商店改了就重跑脚本。新增的铬层短句只有 `v4Soon`／`v4Live`／`v4SoonNote`（`locales/chrome.json`）。
- **素材只用商店假数据截图**：`assets/v4/` 由 `scripts/v4-media.mjs` 从 4.0 商店截图原始拍摄（raw4）生成，19 语 iPhone／iPad／Watch／小组件。不要放任何真实薪资或真实纪录；Watch 截图角落时钟为暂定稿，重拍后重跑脚本。
- **首页八段**：首屏（徽章 + 「一天，就是一格」+ 4.0 说明 + 两个入口；右侧一格装到 71% 的容器托着「现在」真机画面）→ 一天六种水位（固定示例时刻：空、上升、午休斜纹停住、71%、满格、加班从上方溢出）→ 四个页签（现在／专注／日子／我的）→ 不管你怎么上班（工作地点自动化、休假规划、一天时间线 + 商店条目）→ iPad／Apple Watch／小组件（深色段）→ 免费 vs Plus → 隐私承诺 → 整片橙色「满格，就下班」收尾与商店徽章。
- **字体**：标题与数字用 Archivo 宽体特粗（`--font-display`，OFL，`public/fonts/archivo/`），对应 App 的 SF Pro Expanded Heavy；正文仍是 Geist；中日韩、阿拉伯、印地、泰文回落系统字体。
- **动效**：水位加载时从约 40% 倒到 71%（不从 0 开始；手机图第一帧就在，只做位移），水面 4 秒一个起伏（`OWCWave`）、六格进入视口依次装满（等待时也已有约 45% 的水）。任何一帧停住都不能是空盒子。`prefers-reduced-motion: reduce` 时全部静止，没有脚本时直接显示终态。
- **四个页签条**（2026-12-05）：页签条只切换选中，不卷动页面、不改 hash，焦点留在被点的那一项；选中用 `aria-current="true"`，由脚本设，默认「现在」。宽屏四张卡都在：选中卡的手机上浮、其余手机降到 0.55（只降手机图，文字不降），鼠标移到卡或焦点进卡也会选中。手机宽度四张卡横向滑动、一次一张居中，点页签横向滑到那张，滑动时选中跟着居中的卡。没有脚本时四张全亮、没有任何一项是选中样式，页签照旧是跳到卡片的链接。
- **首屏手机是活的**（2026-12-05）：背景格子的水面与手机截图里的水面是同一道波（`WaveLine.astro`：同波长、同相位、同时钟，从舞台中线起算），背景水位以截图水面线（1565 行中的第 450 行）为准，用 CSS 从手机宽度算出，不读脚本。手机里的水面带、刻度圆点和 `2:18:00` 由 `V4Phone live` 叠在截图上，座标逐语言量自截图（`src/lib/v4.ts` `liveNow`）；倒数每整秒减一，到 0 停，分页在背景时暂停；减少动态效果时水面静止、数字照跳；没有脚本时整层不显示，截图照原样。只有这一个数字是活的，其他文字不动。首屏水用截图的橘 `#F87315`（深色页也一样），否则穿过手机会有色差。换截图后重量座标并重跑 PR 里的逐语像素比对。倒数数字在 Apple 装置用系统字（`system-ui`）宽度 130%、字重 860，与 App 的 SF 宽体逐字对上；只叫用系统内建字，不得把 SF 字体档放进网站或下载。要先量得到系统字确实变宽才换（脚本在截图显示时量一次），拿不到宽体时（旧系统、非 Apple）一律留在 Archivo，不退回窄的系统字；Safari 要关 `calt`（`no-contextual`），否则冒号会被换成升高的时间冒号。阿拉伯文截图数字略宽、冒号较窄，单独一条规则。
- **公告条与水位刻度**：页面最上方一条橘色公告条（即将到来：`v4Soon` + `v4SoonNote`；上架：`v4Live`），链到下载页。页面边缘一条直立刻度随捲动从 0 涨满，捲到收尾橘色段时加班色从上方压下；手机改为顶部细横条；减少动态效果或没有脚本时停在 71%。
- **六格水位的数字**：放在较大那一块的正中（空的部分用 `--ink`，水里用 `--on-fill`，加班用 `--on-overflow`），不得压到午休斜纹或水面。
- **中日韩大标**：标题经 `Phrases.astro` 在标点后切成不可断的片段，韩文 `keep-all`；桌面首屏中日文字级略小，保证最长片段不折行。新增大标一律用它。
- **不管你怎么上班**：八条商店文案做成八张小卡，粗体是该条第一句的第一个分句（冒号优先、其次逗号），后面接同一句其余部分；不改写、不新增。免费卡条列的七项是商店「免费」段落的原文片段（`src/lib/v4.ts` `FREE`，构建时校验必须是子字符串）。
- **Plus 列表的工作地点自动化**：4.0 才有。页面在该条商店原文前加上与隐私政策相同的版本限定（`src/lib/v4-plus-note.json`：英文 From version 4.0，简中从 4.0 版开始，其余各语用站内已有说法）。原文整句仍须出现在页面上，不要改 `v4-copy.json` 里的商店句子，也不要靠改 `ios4Live` 来藏这条。
- **装置区图说**：段落导读用 `surfacesSub`；iPad 卡用 glance 段落第二句（版面），小组件卡用第一句（小组件）。

