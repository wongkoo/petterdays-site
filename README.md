# Petter Days 官网

官网提供五种语言的产品介绍、隐私政策、隐私选择、使用条款和支持页。唯一开发源码在 App 仓库的 `projects/website/`，通过 NAS Git 协作；GitHub `wongkoo/petterdays-site` 是 Cloudflare Pages 的发布镜像。

## 本地开发

官网使用猫狗角色时先读 [IP 使用规范](../../docs/policies/IP_GUIDE.md)。在仓库根目录运行 `python3 scripts/assets/ip_assets.py resolve --scene companion --channel website` 获取主用原稿；按内容选择 `diary`、`care-plan` 等场景。正式引用前将选定素材复制或导出到 `static/` 并保留来源 ID；不直接引用历史归档、本机路径或仓库外文件。此取用流程不自动发布官网。

另一台电脑拉取 NAS 的 App 仓库后，在 `projects/website/` 修改即可。需要 Node.js 22 和 npm；当前没有外部 npm 依赖，无需 `npm install`。

在 `projects/website/` 运行：

```sh
npm run build
npm run check
npm run preview
```

构建产物在 `dist/`，预览默认使用 `http://localhost:4173`（预览命令还需要 Python 3）。提交源码和资源到 NAS；`dist/`、依赖、凭据和旧站 `.git` 不入库。

首页以实际 App 画面和功能示意介绍记录、自定义类型、照护、用品与 NFC；不展示套餐和价格。五语首页文案在 `scripts/home-content.mjs`，结构在 `scripts/home-render.mjs`，样式在 `static/assets/home.css`。法律内容保留在 `scripts/build.mjs`，支持文案在 `scripts/support-content.mjs`；发布检查在 `scripts/check.mjs`。首页仅使用第一方脚本切换记录画面，支持鼠标、键盘方向键和辅助功能。

首页采用已确认的猫狗 IP 方案：双角色陪伴首屏、三种 App 画面切换、功能章节导航、记录与自定义、照护与用品、NFC、独立 iPad 展示、数据与备份，最后是饼干叼着空碗、乔治核对喂食记录的《第二顿饭》。手机端保留双角色、完整导航和语言切换；照护与用品纵向排列，主要按钮点按区域至少 44px。截图沿用现有官网素材，未表示重新采集当前 App 版本。

`static/assets/home/ip/` 的三张 PNG 是素材库原稿的逐字节副本，来源 ID、仓库路径与 SHA-256 记录在 `ip-assets.json`。更新时先用 `ip_assets.py resolve` 选稿，再复制、更新回执；`npm run check` 核对发布资源哈希。不要直接重绘或仅替换图片而遗漏来源记录。

页面实际加载两张坐姿原稿和五语截图的无损 WebP 副本，保留全部尺寸、像素与透明度。旧版写日记插图保留原地址。`web-images.json` 记录每张源图及副本的 SHA-256 和大小；更新 PNG 后，在仓库根目录运行 `.local/website-asset-tools/bin/python projects/website/scripts/prepare-web-images.py`，逐像素验证后再 build/check。完整截图准备命令也会自动执行这一步；普通构建只读已入库的副本，无需 Python 或 NAS。

构建将页面使用的图片、字体、CSS 和 JavaScript 输出到带内容摘要的 `/assets/cache/` 地址，先更新 CSS 内的字体地址再计算 CSS 摘要；HTML 的字体预加载与 CSS 引用使用相同地址。该目录采用一年浏览器缓存，文件改变即换地址；HTML、AASA、NFC 路由与旧资源地址继续沿用原缓存行为。检查程序验证实际引用、摘要、源图对应关系与缓存规则，再执行原有五语内容及安全检查。原始 PNG 和来源回执保留，避免将格式压缩误当作原稿替换。

保留 `static/.well-known/apple-app-site-association`、`_headers`、`_redirects`、链接回退页面和 NFC 解析脚本；它们支持现有 `/1/*`、`/2/*` App 打开链接。协议变更需同步 App 的外部链接规范。

首页首屏、页尾下载区和 NFC 链接回退页直接打开 App Store。商店地址由 `product.json` 中的 Apple ID 拼接，来源是 `AppStore/metadata.json`；网站不自行判断或宣称苹果的审核状态。

产品页面的导航、正文结尾、桌面二维码与 Safari Smart App Banner 使用 Apple 官方渠道参数，按 `web_home`（首页）、`web_features`（功能介绍）、`web_guides`（教程与故事）归因。公开的 provider token 来自 App Store Connect，配置在 `campaigns.json`，不是 API 凭据。手机端滚过开头后显示下载栏，结尾下载按钮进入视口时隐藏；逻辑在 `static/assets/download.js`，不发送事件、不保存访客标识。支持、法律、404 和 NFC 回退页不加入渠道归因或下载栏，结构化身份继续使用无渠道参数的商店地址。

二维码是随源码发布的本地 SVG，无外部二维码服务或运行时依赖；配置变化后，在 App 仓库根目录运行 `.local/website-asset-tools/bin/python -m pip install qrcode==8.2` 和 `.local/website-asset-tools/bin/python projects/website/scripts/prepare-download-qr.py`，独立解码确认三个目标后再 build/check。渠道结果在 App Store Connect「分析 → 用户获取 → 营销活动」查看；Apple 的数据延迟和隐私门槛意味着新渠道不会立刻显示，也不能用官网访问量直接推断下载量。

图标使用 `projects/iOS/project.yml` 指定的正式 AppIcon，不能从旧官网或备用图标复制。`scripts/prepare-brand.py` 导出网站图标、32px favicon 和 180px Apple Touch Icon，并为文件名加入源图摘要，避免旧缓存。页眉、页尾、分享卡片和链接回退页统一引用这些资源。根路径 `app-icon.png` 保留为兼容入口，内容也同步为当前图标。

## 宠物小镇

简中首页把「逛逛宠物小镇」和 App Store 下载并排放在首屏，随后提供招聘、同岁换算和宠物法庭三个入口。其他语言首页保留产品介绍与下载，不展示中文小镇入口。两个站完整提供首页、招聘、同岁换算、量身、法庭、花色图鉴、找猫和比价。只维护此目录的 `town/` 与 `functions/api/jury/`，工作室仓库用 `npm run sync:town` 导入同一份发布快照。两站构建都只把 `town/public/` 发布到 `dist/town/`。八个页面的 canonical 及站点地图归官网，不重复生成五语产品文档。小镇独立使用自己目录的资源、字体和授权文件，圆体由现有字体脚本同步更新。二维码使用本地 qrcode-generator 2.0.4，许可随代码提供。

中文小镇的链接与图片二维码由 `town/public/assets/links.js` 统一生成。两站正常浏览时保持原站，分享时直达 `https://wongkoo.group/town/` 下的对应页。只保留来源和玩法所需的片段，照片、姓名、生日和三围不放入网址。访问小镇时禁止第三方脚本和跨站网络请求。主动点击 App 介绍可在本站看真实示例画面，下载按钮根据来源使用 web_ 或 wk_ 系列标记。微信内点下载才去工作室 `/wx/`，保留白名单内的玩法来源。

同一台机器上验证双站需要 Node 22.13 或更高版本及两个已构建的网站。在本目录运行下列命令。传入工作室 dist 参数可替代默认的相邻仓库路径。

```sh
npm run build && npm run check && npm run test:town
(cd ../../../wongkoo-site && npm run sync:town && npm run build && npm run check)
npm run preview:town
```

双站预览将 18366 端口作为官网，18367 作为工作室。默认只监听 127.0.0.1，局域网预览可以设置 TOWN_HOST 为本机局域网 IPv4。两个端口共用内存 SQLite，重启清空。普通静态预览不支持立案。

### 首次发布

1. 两个 Cloudflare Pages 项目在生产环境下绑定同一 D1 数据库，变量名 `TOWN_JURY`。对该库执行一次 `town/jury-schema.sql`。预览使用隔离的测试库。没有绑定时接口返回 503。详见 [Pages 绑定说明](https://developers.cloudflare.com/pages/functions/bindings/#d1-databases)。
2. 根目录的 `functions/api/jury/` 提供立案、查看与计票。`static/_routes.json` 只匹配 `/api/jury` 和它的子路径，NFC、App Clip 与其余静态请求不走函数。案件记录只有随机案号、预设案由、三项票数和到期时间。24 小时后不可用，在下一次有效请求中清理。防重复投票只靠各自站点浏览器本地记录，用于好友娱乐。
3. 获得发布授权后先发布工作室站，确认分享图对应的页面和法庭接口可用，再按下文流程发布官网。复核两站立案与投票能互通、扫码恢复原挑战、App 下载来源以及既有 AASA 和 NFC 回退。

## 产品指南与搜索识别

五语产品介绍位于 `/guide/`、`/zh-Hant/guide/`、`/en/guide/`、`/ja/guide/` 和 `/ko/guide/`，以六个图文章节说明能力，包含三张本地化实际 App 截图、照护插画、NFC 图解、数据说明和猫狗角色，再附日常记录、NFC 和宠物贴纸教程入口。结构在 `scripts/guide-render.mjs`，补充文案在 `scripts/guide-visual-content.mjs`，独立样式为 `static/assets/guide.css`；手机端改为纵向阅读。简中、英文文案源为 `scripts/guides.mjs`，繁中、日语、韩语在 `scripts/guide-translations.mjs`；产品介绍、日常记录指南、NFC 指南、宠物贴纸指南和开发者故事均提供五语版本，并生成对应 alternate 链接。支持页内容集中在 `scripts/support-content.mjs`：四个按需展开的问题，加一个邮件入口；不重复产品介绍、法律导航和公开报障提醒。构建时自动加入 sitemap，更新正文时同步维护指南的更新日期。

顶部导航对应首页、产品介绍、开发者故事和支持四个独立页面，简体中文文案为「初次见面 / 探索功能 / 开发者故事 / 需要帮忙？」；在手机端完整显示并标识当前位置。页内锚点只放在正文和目录里；隐私与条款保留在页尾。首页维持简短的特色展示，不新增长篇指南介绍区。产品介绍、开发者故事和三篇指南的导航、相关链接、隐私与数据管理入口保持当前语言；语言菜单在相同页面之间切换，不退回英文。

开发者故事位于各语言的 `/guide/our-story/`，从全站顶部独立入口和页尾进入；产品功能正文与相关教程不再混入故事预告或工作照片，文案集中在 `scripts/story-content.mjs`。采用用户确认的「猫狗联合开发 App，给主人使用」正文，由乔治 George 以第一人称讲述，与饼干 Biscuit 共同署名 `George & Biscuit`。七个短章节配六张插画，页面按用户要求不展示虚构叙事提示；创作属性和图像来源保留在素材库回执，不改变真实开发者的结构化身份信息。

简中故事与 App 使用相同的段落标记。`George: ` 和 `Biscuit: ` 开头的段落显示为带头像的左右对白，其他段落按正文排版。除封面外，插画放在对应章节末尾。简中故事单独加载 `static/assets/story-dialogue.css`。

五语首页收尾、产品介绍和开发者故事使用 `static/assets/editorial/` 中的八张 3∶2 插画。开发者故事继续沿用原章节标识，`guide-assets.json` 中的 `editorial.storyArt` 将六个场景与新画稿对应起来。每张图的 `editorial-*` 条目记录来源 PNG 和网站 WebP 的 SHA-256。NAS `projects/website-editorial-20261225/r03/` 保留修正后的全套原画和提示词，上一版仍保存在 `r02/`。简中首页的三张小镇卡片直接取用 `/town/assets/editorial/` 下的图片，跟随小镇快照一起更新。

所有正式页面共用 `styles.css` 的浅色画布和导航尺寸、字体、图标，不在 `home.css` 单独覆盖导航。预留滚动条空间并预加载当前语言字体，减少页面切换时的水平位移和字体重排。

首页和指南包含静态 JSON-LD，关联网站、应用、开发者与 App Store。它仅提供产品事实，不添加未经证实的评分、评论、价格或医疗效果。JSON-LD 是不可执行的数据块，原有严格 CSP 不变。检查程序验证 JSON、品牌身份、站内链接、目录锚点和站点地图。

五语产品与帮助页面提供静态 JSON-LD、对应语言的 canonical/hreflang 和 `index.md` 文本副本；非首页包含面包屑。`scripts/search-content.mjs` 从同一份公开 HTML 正文生成 Markdown、`llms.txt` 五语来源目录和 `llms-full.txt` 产品指南全文，避免维护另一套产品描述。角色故事不纳入产品事实全文。文本副本可抓取，但通过响应头 `noindex` 避免与 HTML 重复出现在搜索结果。NFC 载荷路径、回退页和 404 不参与索引；不向公共文本导出用户资料。

新增或修改正文时维护原有内容日期；站点地图取正文日期与 `searchUpdatedDate`（最近一次重要搜索信号更新）较新者，不在每次构建时伪造更新时间。`llms.txt` 是补充发现入口，不代表搜索引擎或模型一定采用；索引、引用和排名仍由平台决定。`www.petterdays.app` 的访问永久跳转到规范域名并保留路径。

`robots.txt` 已允许抓取；无需重复列出每个爬虫。Cloudflare 实际访问权限、Google/Bing 站点验证、提交 sitemap 和索引状态属于部署后的独立步骤，源码检查不代表已收录。站点验证使用平台提供的文件，不凭空生成验证令牌。

Google Search Console 使用 `static/google044d9f950647aca5.html` 验证 URL 前缀属性；文件由站长平台提供，发布后仍需保留。检查程序单独核对其内容，不将验证文件加入页面数量或 sitemap。

Bing Webmaster Tools 使用平台生成的 `static/BingSiteAuth.xml` 单独验证，不需要授予 Bing 访问 Google Search Console 的权限；检查程序核对该文件内容。

只修改文字时，在 build 后运行 `.local/website-asset-tools/bin/python projects/website/scripts/prepare-assets.py --fonts-only`（从 App 仓库根目录），再重新 build/check，即可更新字体而不重导出截图。

## 更换画面和更新字体

首页引用 `static/assets/home/<语言>/` 中的 PNG 原生画面和 SVG 示意。原生截图和 NFC 构图来自显式指定的 NAS 商店版本包；`--fonts-only` 只读取 Git 字体与官网文本，不连接 NAS。更换源截图后，在 App 仓库根目录运行：

```sh
python3 -m venv .local/website-asset-tools
.local/website-asset-tools/bin/python -m pip install fonttools brotli pillow
.local/website-asset-tools/bin/python projects/website/scripts/prepare-brand.py
node projects/website/scripts/build.mjs
.local/website-asset-tools/bin/python projects/website/scripts/prepare-assets.py --version <版本> --revision <修订>
node projects/website/scripts/build.mjs
node projects/website/scripts/check.mjs
```

工具环境已存在时可跳过前两步。通常构建直接使用已入库的资源，不需要安装 Python 包。文案增加新字后也应运行资源准备脚本，重新生成四种地区字形的 WOFF2 子集。字体基于 App 已使用的 Resource Han Rounded，修改后的字体命名为 Petter Days Web Rounded，并随 `static/assets/fonts/OFL.txt` 保留 SIL Open Font License。字体由本站提供，不访问第三方字体服务。

保持原生截图完整；设备外框、排版与装饰由 CSS 实现。示意图与示例数据在页面中标注，不能写成未经验证的自动测量或诊断能力。

审核演示视频可以放在 `static/app-review/videos/`，由现有 Cloudflare Pages 提供 MP4 直链，地址为 `https://petterdays.app/app-review/videos/<文件名>.mp4`；已有旧域名视频地址继续保留。每个文件必须小于 25 MiB；先核对压缩版的完整时长、文字清晰度和法律网页跳转，原视频保留在本地产物目录。视频不加入首页或站点地图，响应带 `noindex, nofollow`；直链仍然公开可访问，只发布已获用户授权且不含私人资料的演示。文件名标明版本和模拟器来源，不把模拟器录屏用作 NFC 实机证据。

## 手动同步后自动部署

NAS 推送只共享源码。需要发布时，告诉助手“同步官网到 GitHub 并部署”，或在能访问 GitHub 的电脑上，先拉取并确认要发布的 NAS 提交，再从 App 仓库根目录运行：

```sh
# 查看差异并检查，不推送
python3 scripts/release/sync_website_to_github.py

# 明确发布：检查通过后提交并推送 GitHub main
python3 scripts/release/sync_website_to_github.py --push
```

同步入口只导出 App 已提交版本的 `projects/website/`，不会导出 App 其他目录；官网有未提交改动时会停止。脚本在临时克隆中保留原 GitHub 历史并同步新增、修改和删除，运行 build/check 后推送。旧的 `../petterdays-site` 工作区及其未提交文件不会被覆盖，以后不再在那里开发。

默认发布当前 `HEAD` 的官网；需要指定已审查版本时，可加 `--ref <App提交>`。以后新增 npm 依赖，需要将 `package-lock.json` 一起提交，同步脚本会在临时目录使用 `npm ci` 安装。

GitHub `main` 更新后，仅新 Cloudflare Pages 项目 `petterdays-web` 自动运行 `npm run build` 并发布 `dist`。确认构建成功后，再核对官网、隐私链接、AASA 和 App 打开链接；GitHub 推送成功不代表线上部署已经成功。

2026-11-04 起，新项目绑定 `petterdays.app`、`www.petterdays.app` 和 `p.petterdays.app`，DNS 指向 `petterdays-web.pages.dev`。1.9 起 NFC 已迁至 `p.petterdays.app`，不再关联或检查旧 NFC 域名。旧项目 `petterdays-site` 的自动生产部署和预览部署均已关闭，保持生产部署 `b407b862-47b3-4d2c-b853-e0fc4437e3f9` / GitHub `b66d612`。以后只更新新站，不恢复旧项目自动部署，也不把旧域名重定向到新域名。新站重新启用已披露的免费 Web Analytics，NFC 与 404 仍由页面 CSP 阻止统计执行。

`www` 到主域名的 301 跳转由 Cloudflare Single Redirect 实现并保留路径与查询参数。Pages `_redirects` 只支持路径规则，不能实现域名级跳转。

## 网站边界

公开内容页面使用 Cloudflare Web Analytics 统计访问量、页面浏览、来源和加载性能，不使用 Cookie 或跨网站个人追踪。统计由既有 Pages 项目的 Metrics → Web Analytics 启用，在部署时自动加入脚本；不要在生成器重复加入 beacon。`_headers` 仅额外允许 Cloudflare 的脚本来源及统计连接，继续禁止内联脚本与 eval。五语隐私政策说明该处理方式，页尾不再展示旧的“无分析统计”声明。

NFC 回退页和 404 页在所有脚本前设置更严格的页面 CSP（`script-src 'self'; connect-src 'none'`）及 `no-referrer`，阻止自动注入的统计脚本执行，并避免后续导航传递载荷 URL。该限制随回退 HTML 一同应用于 `/1/*`、`/2/*` 和直接 `/link/` 请求。部署验收须确认公开页可加载统计、回退页被 CSP 阻止；不能把 Functions 请求数当作静态官网访问量。

本站无广告或第三方字体。第一方语言脚本根据浏览器语言选择初始首页，仅在用户主动切换语言时保存偏好；NFC 回退解析在本机完成，不发送额外数据请求。
