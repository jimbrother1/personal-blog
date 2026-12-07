---
title: 双开部署与评论区配置
---

# 双开部署与评论区配置指南

本项目已经把 **VitePress 动态路径适配**、**GitHub Pages 工作流** 和 **Giscus 跨线路评论同步** 都预配好了，只需按下面 4 步即可 0 元上线。

## 零、先修改基础信息

打开 `docs/.vitepress/site.config.ts`，把站点标题、简介、作者与 GitHub 仓库信息改成你自己的：

```ts
title: '你的站点名称',
author: '你的名字',
github: {
  owner: '你的GitHub用户名',
  repo: 'my-blog', // 或者 你的用户名.github.io
  branch: 'main'
}
```

顺便也可以按需修改 `docs/index.md`（首页 Hero 文案）和 `docs/about.md`。

---

## 一、推送到 GitHub 并开启 GitHub Pages

1. 在 [GitHub](https://github.com/new) 新建一个 **Public（公开）** 仓库（Giscus 评论与免费版 GitHub Pages 都需要公开仓库）。
   - 推荐命名为 `你的用户名.github.io`（访问地址：`https://你的用户名.github.io/`）；
   - 也可以命名为任意名称如 `my-blog`（访问地址：`https://你的用户名.github.io/my-blog/`），本项目的 Action 会**自动识别并设置 `SITE_BASE`**。
2. 在项目根目录执行：

```bash
git init
git branch -M main
git add .
git commit -m "init: vitepress blog"
git remote add origin https://github.com/你的用户名/你的仓库名.git
git push -u origin main
```

3. 打开 GitHub 仓库的 **Settings → Pages**：
   - **Build and deployment → Source** 选择 **GitHub Actions**。
4. 切到仓库顶部的 **Actions** 页面，等待 `Deploy VitePress to GitHub Pages` 变绿后，即可访问你的 GitHub Pages 网址。

---

## 二、绑定 Cloudflare Pages（双开第二线路）

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/)（免费账号即可）。
2. 左侧进入 **Workers & Pages → Create → Pages → Connect to Git**，授权并选中刚才的 GitHub 仓库。
3. 填写构建参数：

| 配置项 | 填写内容 |
| :--- | :--- |
| **Production branch（生产分支）** | `main` |
| **Framework preset（框架预设）** | `VitePress`（或 `None`） |
| **Build command（构建命令）** | `npm run docs:build` |
| **Build output directory（输出目录）** | `docs/.vitepress/dist` |

4. 点击 **Save and Deploy**。项目根目录的 `.node-version` 会自动指定 Node 22，无需手动配置环境变量。
5. 部署完成后你会得到一个 `https://xxx.pages.dev/` 免费域名。以后每次 `git push`，**GitHub Pages 与 Cloudflare Pages 会同时自动更新**。

::: tip 关于自定义域名（可选）
如果你以后买了自己的域名：
- **绑定到 Cloudflare Pages**：在项目的 Custom domains 中添加即可，默认根路径 `/`，无需改代码。
- **绑定到 GitHub Pages**：在 `docs/public/` 下新建 `CNAME` 文件写入你的域名（例如 `blog.example.com`），GitHub Actions 会自动把 `SITE_BASE` 切回 `/`。
:::

---

## 三、配置 Giscus 评论区 {#giscus}

Giscus 基于 GitHub Discussions，**完全免费、无广告、数据留在你自己的仓库里**。

1. 确认你的 GitHub 仓库是 **Public（公开）** 的。
2. 在 GitHub 仓库中点击 **Settings → General → Features**，勾选开启 **Discussions**。
3. 安装 [Giscus GitHub App](https://github.com/apps/giscus)，授权给你这个博客仓库。
4. 打开 [https://giscus.app/zh-CN](https://giscus.app/zh-CN)：
   - 输入 `你的用户名/你的仓库名`；
   - Discussion 分类建议选择 **Announcements**（仅维护者与 Giscus 可建新帖，防止刷帖）；
   - 页面往下拉，从生成的 `<script>` 代码中复制 4 个值：`data-repo`、`data-repo-id`、`data-category`、`data-category-id`。
5. 填回 `docs/.vitepress/site.config.ts` 的 `giscus` 字段中，提交并 `git push`：

```ts
giscus: {
  enabled: true,
  repo: '你的用户名/你的仓库名',
  repoId: 'R_kgDOxxxxxx',
  category: 'Announcements',
  categoryId: 'DIC_kwDOxxxxxx',
  mapping: 'specific', // 保持默认即可实现双开共享评论
  // ...其余保持默认
}
```

::: info 为什么双开站点能共享同一份评论？
本项目的 `GiscusComment.vue` 默认使用 `mapping: 'specific'`，并会自动去掉站点前缀（例如把 GitHub Pages 的 `/my-blog/essays/2026-hello-world` 归一化为 `/essays/2026-hello-world`），因此无论读者从 `github.io` 还是 `pages.dev` 留言，都会落到同一条 Discussion 中。
:::

### 单页关闭评论

在任意 `.md` 文件的 Frontmatter 中加上一行即可：

```yaml
---
comment: false
---
```
