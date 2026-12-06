# 本地开发

这是 Flow Motion 官网的 Astro 静态基础工程。原始 README.md 保持原样。

## 环境与命令

使用 Node.js 24 LTS 和 npm。在项目目录运行：

- `npm ci`：根据锁定文件安装依赖。
- `npm run dev`：启动开发预览，默认 http://localhost:4321。
- `npm run build`：生成静态网站到 dist/。
- `npm run preview`：本地预览构建结果。

当前版本的开发服务在后台运行。使用 `npm run astro -- dev status` 查看状态，使用 `npm run astro -- dev stop` 停止。

## 目录

- src/pages/index.astro：首页，占位文案可随产品信息逐步完善。
- src/layouts/BaseLayout.astro：页面框架和基础元信息。
- public/：原样复制到网站的静态文件。
- astro.config.mjs：静态输出配置，site 为未来正式域名。

目前尚未配置部署或绑定域名。仅设置 site 不会发布网站。


## V1 页面与维护

共用产品信息和联系邮箱在 src/data/site.ts，样式在 src/styles/global.css。

首页与 Apps 页提供 HaloVibe 和 Video Live Wallpaper Maker 的介绍入口。HaloVibe 介绍页在 `/apps/halovibe/`，展示 Google Play 套图并链接独立隐私政策。

生产预览：`npm run preview -- --host 127.0.0.1 --port 4322`。
停止生产预览：`npm run astro -- preview stop`。

构建后可运行 `node scripts/verify-build.mjs` 检查内部链接、元信息与静态产物。
详细进度与验收结果见 TODO.md 和 VERIFICATION.md。
