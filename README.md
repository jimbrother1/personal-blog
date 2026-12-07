# 我的数字花园（VitePress 随笔 + 文档资料库）

基于 **VitePress** 搭建的免费个人博客与公开知识库模板，已预配置：

- **随笔区**（`docs/essays/`）：自动扫描生成文章列表、按年份分组、标签筛选、预计阅读时长。
- **文档资料库**（`docs/library/`）：多级侧边栏、右侧大纲、本地中文全文搜索、LaTeX 数学公式、代码行号。
- **双线免费部署**：同时支持 **GitHub Pages**（`.github/workflows/deploy-gh-pages.yml`，自动适配 `/` 与 `/仓库名/`）与 **Cloudflare Pages**（自动读取 `.node-version`）。
- **Giscus 评论区**：基于 GitHub Discussions，自动跟随浅色/深色主题，自动归一化路径使双开站点共享同一份评论。

## 本地常用命令

```bash
# 安装依赖
npm install

# 本地开发预览（热更新）
npm run docs:dev

# 构建生产静态文件（输出到 docs/.vitepress/dist）
npm run docs:build

# 预览构建后的成品
npm run docs:preview
```

## 快速上线步骤

1. 修改 `docs/.vitepress/site.config.ts` 中的站点名称、作者、GitHub 仓库与 Giscus 参数。
2. 推送到 GitHub **公开仓库**（`main` 分支）。
3. **GitHub Pages**：仓库 `Settings -> Pages -> Source` 选择 `GitHub Actions`。
4. **Cloudflare Pages**：连接同一个 GitHub 仓库，构建命令 `npm run docs:build`，输出目录 `docs/.vitepress/dist`。
5. **Giscus 评论**：开启仓库 `Discussions`，安装 [Giscus App](https://github.com/apps/giscus)，在 [giscus.app/zh-CN](https://giscus.app/zh-CN) 获取 ID 填入 `site.config.ts`。

详细图文步骤见站内文档：`docs/library/guides/deploy.md`。
