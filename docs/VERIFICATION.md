# V1 本地验收记录

日期：2026-09-05。

## 预览

- 开发预览：http://127.0.0.1:4321/
- 生产构建预览：http://127.0.0.1:4322/

## 验证

- npm run build：通过，7 个静态 HTML 页面和 sitemap.xml。
- 构建产物检查：6 个可索引页面独立元信息；90 处站内链接/资源及锚点通过；JSON-LD 可解析；图片尺寸/alt 存在；404 noindex；sitemap 正确。
- 浏览器：390/768/1440 宽度下全部 6 个正常页面 HTTP 200、一个 H1、无横向溢出、无客户端脚本、无页面异常。
- 未知 URL：HTTP 404，显示自定义错误页。
- 支持页：鼠标点击和 Tab/Enter 均可操作展开项。
- 隐私正文：与旧 Firebase 项目 main 内容逐字匹配，未更新政策日期。
- README 与 origin/main 无差异。

## Lighthouse

首页移动配置：Performance 100 / Accessibility 100 / Best Practices 100 / SEO 100。

原始报告：output/playwright/lighthouse-home-final.json。
报告无 runtimeError。Lighthouse 在生成报告后清理临时 Chrome 目录时发生 Windows EPERM，因此命令退出码为 1。性能与可访问性数字是本地单次报告结果；不代表已上线验收，也不覆盖所有人工无障碍检查。

## 证据与资料来源

- output/playwright/browser-audit.txt：浏览器尺寸与路由结果。
- output/playwright/home-desktop.png、home-mobile.png、product-mobile.png：布局截图。
- 原始素材：用户提供的桌面 videowallpaper 目录，复制至 src/assets/video-wallpaper/。
- 官方商店：https://play.google.com/store/apps/details?id=com.yiflow.videowallpaper （本轮已访问，名称、开发者、网址、邮箱核对）。
- Google Play 徽章：https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png （原样保存）。
- 徽章指南：https://partnermarketinghub.withgoogle.com/brands/google-play/google-play/lockups-icons-badges/
- 结构化数据参考：https://schema.org/SoftwareApplication
- 支持中的替代系统选择器说明来自商店的开发者回复与用户提供的截图；未添加未证实的设备修复步骤。

## 需要后续核对

商店数据安全区显示“不收集数据”，但旧政策写明 Firebase Analytics/Crashlytics。用户授权先沿用旧政策并后续核对代码；本轮未修改任何数据行为条款或商店配置。这是发布前内容复核项。

未部署、未改 DNS、未改旧 Firebase 项目、未迁移广告记录、未操作 Play Console、未提交/推送 Git。

## 后续改版：蓝紫品牌与六图轮播

已替换为用户提供的 logo.png，并调整全站色彩。轮播通过原生横向滚动及轻量脚本增强，默认无自动播放；支持按钮、圆点与键盘。
构建通过，113 处本地资源/链接检查通过；桌面与手机截图为 output/playwright/blue-desktop.png 和 blue-mobile.png。
此前“无脚本”和 Lighthouse 分数仅代表初版，不代表此次轮播改版。

隐私后续更新：按用户要求增加 Approximate location 条目，位于 General diagnostic 条目前。校验基准已同步更新；此前原文逐字匹配为迁移时历史结果。用户报告已更新 Google Console，本轮未直接读取 Console。


## 性能问题修复后的最终复测

当前版本 Lighthouse 13.4.1 移动端报告：output/playwright/lighthouse-final-fixed.json。
Performance / Accessibility / Best Practices / SEO 均为 100，LCP 0.9 秒，无 runtimeError，命令退出码 0。

关键修改：Logo 721,033 → 2,896 字节；轮播适配实际渲染尺寸；旧绿色分享图及图标已替换，原图保存在 src/assets/brand/logo.png；生成脚本已同步。

Lighthouse 正常退出方法：先启动独立 headless Chrome，使用工作区 output 下的专用用户目录和远程调试端口 9333，再执行 lighthouse@latest --port=9333。避免由 Lighthouse 创建/销毁临时 Chrome 目录。原清理错误属于测试工具流程，未修改系统权限或依赖源码。

npm run build、node scripts/verify-build.mjs 通过，62 个 HTTP 引用目标正常。桌面截图检查通过，页面设计与文案未改变。未提交、推送或部署。
