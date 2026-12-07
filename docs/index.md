---
layout: home

hero:
  name: 我的数字花园
  text: 随笔记录 & 文档资料库
  tagline: 用 Markdown 沉淀想法、课程笔记与实用指南，完全免费，双线托管。
  image:
    src: /favicon.svg
    alt: 站点图标
  actions:
    - theme: brand
      text: 阅读随笔
      link: /essays/
    - theme: alt
      text: 进入资料库
      link: /library/
    - theme: alt
      text: 部署与配置指南
      link: /library/guides/deploy

features:
  - icon: ✍️
    title: 自动收录的随笔区
    details: 在 docs/essays/ 下新建 Markdown 文件，首页列表按年份自动排序，并支持标签筛选与阅读时长估算。
    link: /essays/
    linkText: 查看全部随笔
  - icon: 📚
    title: 多级文档资料库
    details: 左侧树形目录 + 右侧大纲 + 全文离线搜索，支持代码高亮、LaTeX 数学公式与折叠提示块。
    link: /library/
    linkText: 浏览资料库
  - icon: 🌐
    title: 双线免费托管
    details: 一份代码同时部署到 GitHub Pages 与 Cloudflare Pages，自动适配根路径与子路径，0 元维护。
    link: /library/guides/deploy
    linkText: 查看双开指南
  - icon: 💬
    title: 跨线路同步评论区
    details: 集成基于 GitHub Discussions 的 Giscus 评论，自动跟随浅色/深色主题，两个站点共享同一条评论串。
    link: /library/guides/deploy#giscus
    linkText: 开启评论区
---
