# 果_k / Guok

个人主页：<https://guok.ink/>

使用静态 HTML、CSS 和 JavaScript，沿用原有头像、表情图、游戏截图、漫展照片及联系方式。视觉参考 [Arc UI](https://uiarc.dev/) 的中性色、紫桃渐变、圆角卡片和轻量交互，以原生 CSS 实现，无构建依赖。

首屏的像素天空按北京时间变化，独立于深浅色主题。点状态换一句话，戳拍立得头像看吐槽，双击小黄脸换表情。相册默认展示三张精选图，展开后可按分类浏览，预览大图时支持方向键和 Esc。

运行 `python3 -m http.server 3000` 在本地预览。运行 `node check.mjs` 和 `node check-motion.mjs` 检查资源、相册和交互。

GitHub Pages 发布源：`main` 分支的根目录。推送到 `main` 后自动更新，`CNAME` 保持 `guok.ink`。

素材来源与版权说明见 [assets/CREDITS.md](assets/CREDITS.md)。
