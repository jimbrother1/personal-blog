<script setup lang="ts">
import { computed } from 'vue'
import { useData, useRoute, withBase } from 'vitepress'
import { data as essays } from '../essays.data'

const { frontmatter, site } = useData()
const route = useRoute()

function stripBase(path: string, base: string): string {
  const cleanBase = base.endsWith('/') ? base.slice(0, -1) : base
  if (cleanBase && path.startsWith(cleanBase)) {
    return path.slice(cleanBase.length) || '/'
  }
  return path
}

const currentPath = computed(() =>
  stripBase(route.path, site.value.base).replace(/\.html$/, '')
)

const isEssayDetail = computed(
  () =>
    currentPath.value.startsWith('/essays/') &&
    currentPath.value !== '/essays/' &&
    currentPath.value !== '/essays/index'
)

const matchedEssay = computed(() =>
  essays.find((item) => item.url.replace(/\.html$/, '') === currentPath.value)
)

const dateText = computed(() => {
  if (matchedEssay.value?.dateText) return matchedEssay.value.dateText
  const raw = frontmatter.value.date
  if (!raw) return ''
  const d = raw instanceof Date ? raw : new Date(String(raw))
  if (Number.isNaN(d.getTime())) return String(raw)
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
})

const tags = computed<string[]>(() => {
  if (matchedEssay.value?.tags?.length) return matchedEssay.value.tags
  const raw = frontmatter.value.tags
  if (Array.isArray(raw)) return raw.map((t) => String(t).trim()).filter(Boolean)
  return []
})

const shouldShow = computed(
  () =>
    frontmatter.value.layout !== 'home' &&
    (isEssayDetail.value || Boolean(dateText.value) || tags.value.length > 0)
)
</script>

<template>
  <div v-if="shouldShow" class="dg-doc-meta">
    <a v-if="isEssayDetail" :href="withBase('/essays/')" class="dg-back-link">
      ← 返回随笔列表
    </a>
    <div v-if="dateText || matchedEssay || tags.length > 0" class="dg-meta-row">
      <span v-if="dateText" class="dg-meta-item">发布于 {{ dateText }}</span>
      <span v-if="matchedEssay" class="dg-meta-item">
        预计阅读 {{ matchedEssay.readingTime }} 分钟
      </span>
      <span v-for="tag in tags" :key="tag" class="dg-mini-tag"># {{ tag }}</span>
    </div>
  </div>
</template>
