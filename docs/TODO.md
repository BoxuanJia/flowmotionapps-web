# Flow Motion 官网 V1 进度清单

更新：2026-09-05。当前状态：单款应用本地 V1 已实现并完成技术验证，等待用户查看与内容确认。未部署、未修改 DNS、未提交或推送 Git。

## 范围与已确认资料

- [x] V1 仅展示 Video Live Wallpaper Maker；Edge Lighting 暂缓，页面中不展示占位或宣传。
- [x] 保留深绿色、留白、fm 品牌与原 Hero 方向。
- [x] 用户确认产品功能已实现。
- [x] 支持邮箱：jufengdongman@gmail.com。
- [x] 正式图标及五张 Play 展示图已接入，原件保存在 src/assets/video-wallpaper/。
- [x] 用户授权沿用旧 Firebase 项目的 Video Wallpaper 隐私政策；原文与 June 27, 2026 日期保持不变。
- [x] 官网更新后，由用户修改 Google Play Console 地址。

## 已完成工程

- [x] Node/npm/Git 环境、仓库 main 与 origin/main 关联。
- [x] 远程 README 保持原样。
- [x] Astro 静态工程、依赖锁定、忽略规则与开发说明。
- [x] 共用页头/页脚、统一产品数据、可复用展示区与 Google Play 徽章。
- [x] 首页：品牌 Hero、应用展示、Why Flow Motion 和支持入口。
- [x] /apps/：应用总览。
- [x] /video-wallpaper/：产品介绍、五张展示图、使用流程、兼容性说明和下载入口。
- [x] /support/：有依据的设置与排障指引、键盘可用的展开项、邮箱。
- [x] /privacy/：隐私政策入口。
- [x] /apps/video-wallpaper/privacy/：原政策内容迁入共用网站布局。
- [x] /404.html：自定义错误页及返回入口。
- [x] 唯一标题、描述、canonical、Open Graph、分享图与站点图标。
- [x] Organization / SoftwareApplication JSON-LD；未添加价格、评分或评论数。
- [x] sitemap.xml 与 robots.txt；404 不进入 sitemap 并标记 noindex。
- [x] 响应式 WebP 展示图及高像素密度图标，尺寸与替代文字完整。
- [x] 生产页面不加载额外的交互 JavaScript；帮助展开使用浏览器原生功能。

## 验收结果

- [x] 完整 npm run build 成功，生成 7 个 HTML 页面（含 404）。
- [x] 6 个正常页面在 390、768、1440 像素宽度下共 18 次检查：HTTP 200、单一 H1、无横向溢出。
- [x] 90 处本地链接与资源引用通过，锚点和 JSON-LD 解析通过。
- [x] 随机不存在路径返回自定义页面与 HTTP 404。
- [x] 首页桌面/手机及产品页手机截图检查，支持展开项鼠标与键盘操作检查。
- [x] 页面无运行时异常；预期的 404 请求在控制台产生资源错误，不计作正常页面故障。
- [x] Lighthouse 首页移动基线：性能 100、可访问性 100、最佳实践 100、SEO 100。
- [x] Lighthouse 的图标清晰度与标签一致性问题已修正并复查。
- [x] 检查常见密钥格式，未发现匹配；测试输出目录不纳入 Git。
- [x] 隐私正文与旧项目 main 内容逐字匹配。
- [ ] 用户查看本地页面，确认视觉、产品文案与支持说明。

Lighthouse 限制：有效 JSON 报告已生成，且无 runtimeError；命令退出时因 Windows 临时 Chrome 目录清理 EPERM 返回非零状态。上述分数来自报告，不代表命令无异常退出，也不保证正式部署后得分相同。详见 docs/VERIFICATION.md。

## 发布前及后续待办

- [ ] 对照应用代码核对隐私数据行为。已发现当前 Google Play 数据安全区写“不收集数据”，旧政策写有 Firebase Analytics/Crashlytics；本轮按授权保留原文，不作推断或自动修改。发布前应确认哪一处需要更新。
- [ ] 用户确认本地 V1 后，创建 Git 提交并推送。
- [ ] 用户确认进入部署阶段后，再配置 Cloudflare Pages、域名、www 跳转与 HTTPS。
- [ ] 正式站点复查真实路由、404、索引设置、结构化数据和资源。
- [ ] 核对旧站 app-ads.txt 的迁移需要及发布商记录；目前未改旧 Firebase 站点。
- [ ] 新站稳定后由用户更新 Play Console 的官网/隐私链接，确保旧链接迁移不中断。
- [ ] 正式上线后配置 Search Console、提交 sitemap、检查索引状态。

## 当前不需要

- Edge Lighting 页面、素材、政策迁移或支持内容；待产品优化后加入。
- 后端、数据库、账号系统、CMS、Newsletter、Careers、为填充内容而建的 Blog。
- 多语言、大量设备 SEO 页、复杂动画或额外手机模型。
- 虚构数据、评价、团队与社交账号。
- 独立的“AI 收录工程”；清晰内容与搜索基础已随页面实现，不承诺排名或 AI 引用。

当前无需再提供截图。后续主要需要用户验收，以及应用代码中的数据处理事实核对。

## Logo 与轮播更新（当前状态，优先于上方历史记录）

- [x] 使用用户提供的 logo.png 原图作为页头、页脚及站点图标；通过页面样式处理原图留白，不修改源图。
- [x] 整体调整为冷白底、深蓝文字、蓝色按钮及蓝紫强调色。
- [x] 添加第六张实际壁纸效果图，产品页同步展示六张图片。
- [x] 首页与 Apps 页改为六图手动轮播，支持按钮、圆点、键盘箭头和原生触摸滚动；不自动播放。
- [x] 构建和 113 处本地链接/资源检查通过，隐私正文保持不变。
- [x] 桌面和手机视觉检查完成，按钮与圆点切换通过。
- 当前首页和 Apps 页包含轻量轮播脚本，原“无客户端脚本”为上一版本记录。
- 原 Lighthouse 分数属于改版前基线，本次未重新测量，不作为本版成绩。

## 隐私内容更新

- [x] 用户确认已更新 Google Console 隐私部分。
- [x] 按用户要求，在 Firebase Analytics 列表的 General diagnostic 条目前增加由 IP 地址推导的国家/地区等大致位置信息，更新校验基准。此项为明确授权的政策修改，优先于此前原文不变记录。


## 性能与品牌资源修复（最新验收）

- [x] 网站 Logo 从 721,033 字节原 PNG 改为 2,896 字节 WebP；原图移入 src/assets/brand，保留用于生成。
- [x] 轮播按实际显示尺寸生成 1x/2x/3x 图片候选。
- [x] 分享图与 Apple/浏览器图标统一使用当前蓝紫 Logo，移除旧绿色 favicon；生成脚本同步更新。
- [x] 完整构建、113 处引用校验、62 个 HTTP 资源/路由检查通过，政策校验通过。
- [x] 最新 Lighthouse 13.4.1 移动端：Performance 100、Accessibility 100、Best Practices 100、SEO 100；LCP 0.9 秒（此前 5.3 秒）。
- [x] 使用预先启动的独立无界面 Chrome，Lighthouse 通过 --port=9333 连接，避开临时目录清理故障；最终命令退出码 0。
- 最终报告：output/playwright/lighthouse-final-fixed.json。分数为本地当前版本测试结果，非正式上线保证。
