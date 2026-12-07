---
title: 私人展厅
sidebar: false
aside: false
pageClass: wide-gallery-page
---

# 私人图片展厅

收集照片、画作、唱片记忆与光影片段。点击任意画框可进入全屏灯箱浏览，支持键盘 `←` / `→` 切换与 `ESC` 退出。

<PhotoGallery />

::: details 如何上传并挂上你自己的照片？
1. 将照片（推荐压缩为 `.jpg` 或 `.webp`，单张控制在 500 KB 以内，国内访问更快）放到 `docs/public/gallery/` 目录，例如 `docs/public/gallery/paris-2026.jpg`。
2. 打开 `docs/.vitepress/theme/galleryItems.ts`，往 `galleryItems` 数组里新增一条记录：

```ts
{
  id: 'paris-2026',
  catalog: 'EX-06',
  title: '雨后的塞纳河',
  subtitle: 'Seine after rain',
  category: '摄影',
  src: '/gallery/paris-2026.jpg',
  date: '2026-12',
  meta: 'Paris · 35mm',
  note: '一段写给这张照片的短注。',
  span: 'normal' // 设为 'wide' 可在桌面端横跨两列
}
```

3. 运行 `git add .`、`git commit -m "add: gallery photo"`、`git push`，首页与本页会自动同步更新。
:::
