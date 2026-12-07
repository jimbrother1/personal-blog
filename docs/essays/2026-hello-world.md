---
title: 第一篇随笔：你好，数字花园
date: 2026-12-07
tags:
  - 随笔
  - 建站
summary: 站点搭好了，记录一下为什么想把随笔和文档资料库放在一起，以及后续怎么写文章。
---

# 第一篇随笔：你好，数字花园

欢迎来到这里！这是用来测试随笔排版、标签筛选和评论区的第一篇示例文章。

## 为什么同时做“随笔”和“资料库”？

- **随笔**按时间流动，适合记录当下还不一定成熟的想法、游记或复盘；
- **资料库**按主题沉淀，适合反复修改、长期维护的课程笔记、教程和资源清单。

放在同一个 VitePress 站点里，既能用右上角**一次搜索**全站内容，又只需要维护一个 GitHub 仓库。

## 以后怎么发新随笔？

1. 在 `docs/essays/` 下新建一个 Markdown 文件，例如 `2026-reading-notes.md`。
2. 在文件开头加上 Frontmatter：

```yaml
---
title: 文章标题
date: 2026-12-08
tags:
  - 读书
  - 思考
summary: 一两句话的摘要，会显示在随笔列表卡片里。
draft: false # 设为 true 时不会出现在列表中
comment: true # 设为 false 时本页关闭评论区
---
```

3. 写完正文后执行 `git add .`、`git commit`、`git push`，GitHub Pages 和 Cloudflare Pages 就会自动更新。
