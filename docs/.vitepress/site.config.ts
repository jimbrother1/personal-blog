export interface GiscusConfig {
  /** 是否开启评论区总开关 */
  enabled: boolean
  /** GitHub 仓库，格式：用户名/仓库名，例如 "alice/my-blog" */
  repo: string
  /** 从 https://giscus.app/zh-CN 获取的 data-repo-id */
  repoId: string
  /** Discussions 分类名称，例如 "Announcements" 或 "General" */
  category: string
  /** 从 https://giscus.app/zh-CN 获取的 data-category-id */
  categoryId: string
  /**
   * 映射方式：
   * - 默认 "specific"：自动去掉站点 base 前缀后映射，
   *   这样 GitHub Pages（即使带 /repo/ 子路径）和 Cloudflare Pages 会共享同一条评论串。
   * - 也可改为 "pathname" / "title" / "url"。
   */
  mapping: 'specific' | 'pathname' | 'url' | 'title'
  strict: '0' | '1'
  reactionsEnabled: '0' | '1'
  emitMetadata: '0' | '1'
  inputPosition: 'top' | 'bottom'
  lang: string
  lightTheme: string
  darkTheme: string
}

export const siteConfig = {
  /** 网站标题（显示在左上角与浏览器标签页） */
  title: 'HDJ个人博客daayo',
  /** 网站简介（SEO description） */
  description: '一个存放记忆的地方（挑战两年不改版）',
  /** 作者署名（用于页脚版权） */
  author: 'HDJ',

  /** GitHub 仓库信息（填好后自动启用右上角图标与“在 GitHub 上编辑此页”） */
  github: {
    owner: 'jimbrother1',
    repo: 'personal-blog',
    branch: 'main'
  },

  /**
   * Giscus 评论区配置（完全免费，基于 GitHub Discussions）
   * 获取步骤见站内文档：/library/guides/deploy
   */
  giscus: {
    enabled: true,
    repo: 'jimbrother1/personal-blog',
    repoId: 'R_kgDOWKMDkg',
    category: 'Announcements',
    categoryId: 'DIC_kwDOWKMDks4DM43k',
    mapping: 'specific',
    strict: '0',
    reactionsEnabled: '1',
    emitMetadata: '0',
    inputPosition: 'top',
    lang: 'zh-CN',
    lightTheme: 'noborder_light',
    darkTheme: 'noborder_dark'
  } satisfies GiscusConfig,

  /** 页脚文案 */
  footer: {
    message: '基于 VitePress 构建 · 双线部署于 GitHub Pages 与 Cloudflare Pages',
    sinceYear: 2026
  }
}

export function isGitHubConfigured(): boolean {
  const { owner, repo } = siteConfig.github
  return Boolean(
    owner &&
      repo &&
      !owner.startsWith('YOUR_') &&
      !repo.startsWith('YOUR_')
  )
}

export function isGiscusConfigured(): boolean {
  const { enabled, repo, repoId, category, categoryId } = siteConfig.giscus
  if (!enabled) return false
  const values = [repo, repoId, category, categoryId]
  return values.every((v) => Boolean(v && !v.includes('YOUR_')))
}
