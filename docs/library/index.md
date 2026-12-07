---
title: 资料库总览
---

# 文档资料库

这里是按主题整理的长期知识库，适合存放会持续迭代的笔记、操作教程与公开资源索引。

## 板块划分

- [**学习笔记**](/library/notes/)：课程总结、读书笔记、公式推导与速查表。
- [**教程与指南**](/library/guides/)：环境配置、软件使用教程，以及本站的[双开部署与评论区配置指南](/library/guides/deploy)。
- [**资料与大文件索引**](/library/resources/)：PDF、PPT、安装包等大文件的外部链接索引。

## 如何新增资料页？

1. 在 `docs/library/` 对应子目录下新建 `.md` 文件（也可以新建子文件夹，如 `docs/library/math/`）。
2. 打开 `docs/.vitepress/config.mts`，在 `sidebar['/library/']` 中添加一行链接，即可出现在左侧多级目录中。

::: tip 提示
所有页面默认都支持右上角**本地全文搜索**（快捷键 `Ctrl + K` / `Cmd + K`），也支持通过 Frontmatter 设置 `comment: false` 单独关闭评论区。
:::
