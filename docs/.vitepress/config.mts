import { defineConfig } from 'vitepress'
import { isGitHubConfigured, siteConfig } from './site.config'

function normalizeBase(raw?: string): string {
  if (!raw || raw === '/') return '/'
  const withLeading = raw.startsWith('/') ? raw : `/${raw}`
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`
}

/**
 * 动态 base：
 * - Cloudflare Pages 默认根路径 "/"
 * - GitHub Pages 在 GitHub Actions 中自动注入 SITE_BASE（"/" 或 "/仓库名/"）
 */
const base = normalizeBase(process.env.SITE_BASE)
const repoUrl = `https://github.com/${siteConfig.github.owner}/${siteConfig.github.repo}`
const hasGitHub = isGitHubConfigured()

const currentYear = new Date().getFullYear()
const yearText =
  currentYear > siteConfig.footer.sinceYear
    ? `${siteConfig.footer.sinceYear}-${currentYear}`
    : `${siteConfig.footer.sinceYear}`

export default defineConfig({
  lang: 'zh-CN',
  title: siteConfig.title,
  description: siteConfig.description,
  base,
  cleanUrls: true,
  lastUpdated: true,

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}favicon.svg` }],
    ['meta', { name: 'theme-color', content: '#c9382b' }]
  ],

  markdown: {
    math: true,
    lineNumbers: true,
    image: {
      lazyLoading: true
    }
  },

  themeConfig: {
    logo: '/favicon.svg',
    siteTitle: siteConfig.title,

    nav: [
      { text: '首页', link: '/' },
      { text: '随笔', link: '/essays/', activeMatch: '^/essays/' },
      {
        text: '资料库',
        activeMatch: '^/library/',
        items: [
          { text: '资料库总览', link: '/library/' },
          { text: '学习笔记', link: '/library/notes/' },
          { text: '教程与指南', link: '/library/guides/' },
          { text: '资料索引', link: '/library/resources/' }
        ]
      },
      { text: '展厅', link: '/gallery/', activeMatch: '^/gallery/' },
      { text: '关于', link: '/about' }
    ],

    sidebar: {
      '/library/': [
        {
          text: '资料库',
          items: [{ text: '总览与说明', link: '/library/' }]
        },
        {
          text: '学习笔记',
          collapsed: false,
          items: [
            { text: '笔记目录', link: '/library/notes/' },
            { text: 'Markdown 写作速查', link: '/library/notes/markdown-cheatsheet' }
          ]
        },
        {
          text: '教程与指南',
          collapsed: false,
          items: [
            { text: '指南目录', link: '/library/guides/' },
            { text: '双开部署与评论区配置', link: '/library/guides/deploy' }
          ]
        },
        {
          text: '资料与大文件索引',
          collapsed: false,
          items: [{ text: '资源清单模板', link: '/library/resources/' }]
        }
      ]
    },

    outline: {
      level: [2, 3],
      label: '本页目录'
    },

    docFooter: {
      prev: '上一篇',
      next: '下一篇'
    },

    lastUpdated: {
      text: '最后更新于',
      formatOptions: {
        dateStyle: 'short',
        timeStyle: 'short'
      }
    },

    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索文章与资料',
            buttonAriaLabel: '搜索文章与资料'
          },
          modal: {
            displayDetails: '显示详细列表',
            resetButtonTitle: '清除查询条件',
            backButtonTitle: '关闭搜索',
            noResultsText: '没有找到相关内容',
            footer: {
              selectText: '选择',
              selectKeyAriaLabel: '回车确认',
              navigateText: '切换',
              navigateUpKeyAriaLabel: '上一项',
              navigateDownKeyAriaLabel: '下一项',
              closeText: '关闭',
              closeKeyAriaLabel: 'ESC 退出'
            }
          }
        }
      }
    },

    ...(hasGitHub
      ? {
          editLink: {
            pattern: `${repoUrl}/edit/${siteConfig.github.branch}/docs/:path`,
            text: '在 GitHub 上编辑此页'
          },
          socialLinks: [{ icon: 'github', link: repoUrl }]
        }
      : {}),

    footer: {
      message: siteConfig.footer.message,
      copyright: `Copyright © ${yearText} ${siteConfig.author}`
    },

    darkModeSwitchLabel: '外观',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
    sidebarMenuLabel: '目录',
    returnToTopLabel: '返回顶部',
    langMenuLabel: '多语言',
    externalLinkIcon: true,

    notFound: {
      title: '页面走丢了',
      quote: '你访问的地址不存在，或者已经被移动到了新的目录。',
      linkLabel: '返回首页',
      linkText: '回到首页'
    }
  }
})
