<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { useData, useRoute, withBase } from 'vitepress'
import { isGiscusConfigured, siteConfig } from '../../site.config'

const { frontmatter, isDark, site } = useData()
const route = useRoute()
const containerRef = ref<HTMLElement | null>(null)

const cfg = siteConfig.giscus
const configured = isGiscusConfigured()

const showComment = computed(() => {
  if (!cfg.enabled) return false
  if (frontmatter.value.layout === 'home') return false
  if (frontmatter.value.comment === false) return false
  return true
})

const currentTheme = computed(() => (isDark.value ? cfg.darkTheme : cfg.lightTheme))

/**
 * 归一化页面路径（去掉动态 base、.html 和末尾 /index），
 * 确保 GitHub Pages（如 /my-blog/essays/foo）与 Cloudflare Pages（/essays/foo）
 * 映射到同一条 GitHub Discussion 评论串。
 */
const normalizedTerm = computed(() => {
  const base = site.value.base.endsWith('/')
    ? site.value.base.slice(0, -1)
    : site.value.base
  let path = decodeURIComponent(route.path)
  if (base && path.startsWith(base)) {
    path = path.slice(base.length) || '/'
  }
  path = path.replace(/\.html$/, '').replace(/\/index$/, '/')
  if (path.length > 1 && path.endsWith('/')) {
    path = path.slice(0, -1)
  }
  return path || '/'
})

function mountGiscus() {
  if (typeof window === 'undefined' || !configured || !showComment.value) return
  const el = containerRef.value
  if (!el) return

  el.innerHTML = ''
  const script = document.createElement('script')
  script.src = 'https://giscus.app/client.js'
  script.async = true
  script.crossOrigin = 'anonymous'
  script.setAttribute('data-repo', cfg.repo)
  script.setAttribute('data-repo-id', cfg.repoId)
  script.setAttribute('data-category', cfg.category)
  script.setAttribute('data-category-id', cfg.categoryId)
  script.setAttribute('data-mapping', cfg.mapping)
  if (cfg.mapping === 'specific') {
    script.setAttribute('data-term', normalizedTerm.value)
  }
  script.setAttribute('data-strict', cfg.strict)
  script.setAttribute('data-reactions-enabled', cfg.reactionsEnabled)
  script.setAttribute('data-emit-metadata', cfg.emitMetadata)
  script.setAttribute('data-input-position', cfg.inputPosition)
  script.setAttribute('data-theme', currentTheme.value)
  script.setAttribute('data-lang', cfg.lang)
  script.setAttribute('data-loading', 'lazy')
  el.appendChild(script)
}

function syncTheme() {
  if (typeof window === 'undefined' || !configured) return
  const iframe = containerRef.value?.querySelector<HTMLIFrameElement>('iframe.giscus-frame')
  if (!iframe?.contentWindow) return
  iframe.contentWindow.postMessage(
    { giscus: { setConfig: { theme: currentTheme.value } } },
    'https://giscus.app'
  )
}

onMounted(() => {
  mountGiscus()
})

watch(
  () => [route.path, showComment.value],
  async () => {
    await nextTick()
    mountGiscus()
  }
)

watch(isDark, () => {
  syncTheme()
})
</script>

<template>
  <section v-if="showComment" class="dg-comments" aria-label="评论区">
    <div v-if="configured" ref="containerRef" class="giscus-wrapper" />
    <div v-else class="dg-comment-placeholder">
      <div class="dg-comment-placeholder-title">评论区（Giscus）待激活</div>
      <p>
        填写 <code>docs/.vitepress/site.config.ts</code> 中的
        <code>giscus</code> 参数（<code>repo</code>、<code>repoId</code>、<code>categoryId</code>）后即可启用，
        且 GitHub Pages 与 Cloudflare Pages 会自动共享同一份评论记录。
      </p>
      <p class="dg-comment-placeholder-link">
        <a :href="withBase('/library/guides/deploy#giscus')">
          查看 3 分钟配置指南 →
        </a>
        <span class="dg-muted">（单页关闭评论可在 Frontmatter 中设置 <code>comment: false</code>）</span>
      </p>
    </div>
  </section>
</template>
