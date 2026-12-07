<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import { data as essays, type EssayItem } from '../essays.data'

const selectedTag = ref<string>('全部')

const tagStats = computed(() => {
  const counts = new Map<string, number>()
  for (const post of essays) {
    for (const tag of post.tags) {
      counts.set(tag, (counts.get(tag) || 0) + 1)
    }
  }
  return Array.from(counts.entries()).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
})

const filteredEssays = computed(() => {
  if (selectedTag.value === '全部') return essays
  return essays.filter((post) => post.tags.includes(selectedTag.value))
})

const groupedByYear = computed(() => {
  const groups: Array<{ year: string; items: EssayItem[] }> = []
  const map = new Map<string, EssayItem[]>()
  for (const post of filteredEssays.value) {
    const list = map.get(post.year)
    if (list) {
      list.push(post)
    } else {
      const next = [post]
      map.set(post.year, next)
      groups.push({ year: post.year, items: next })
    }
  }
  return groups
})
</script>

<template>
  <div class="dg-essay-list">
    <div v-if="tagStats.length > 0" class="dg-tag-bar" role="tablist" aria-label="按标签筛选随笔">
      <button
        type="button"
        class="dg-tag-pill"
        :class="{ 'is-active': selectedTag === '全部' }"
        @click="selectedTag = '全部'"
      >
        全部 <span class="dg-tag-count">{{ essays.length }}</span>
      </button>
      <button
        v-for="[tag, count] in tagStats"
        :key="tag"
        type="button"
        class="dg-tag-pill"
        :class="{ 'is-active': selectedTag === tag }"
        @click="selectedTag = tag"
      >
        # {{ tag }} <span class="dg-tag-count">{{ count }}</span>
      </button>
    </div>

    <div v-if="groupedByYear.length === 0" class="dg-empty">
      暂无符合条件的随笔。在 <code>docs/essays/</code> 下新建 <code>.md</code> 文件即可自动收录。
    </div>

    <section v-for="group in groupedByYear" :key="group.year" class="dg-year-group">
      <h2 class="dg-year-heading">
        {{ group.year }}
        <span class="dg-year-total">{{ group.items.length }} 篇</span>
      </h2>
      <div class="dg-cards">
        <a
          v-for="post in group.items"
          :key="post.url"
          :href="withBase(post.url)"
          class="dg-card"
        >
          <div class="dg-card-top">
            <h3 class="dg-card-title">{{ post.title }}</h3>
            <span class="dg-card-meta">
              {{ post.dateText }} · 约 {{ post.readingTime }} 分钟
            </span>
          </div>
          <p v-if="post.summary" class="dg-card-summary">{{ post.summary }}</p>
          <div v-if="post.tags.length > 0" class="dg-card-tags">
            <span v-for="tag in post.tags" :key="tag" class="dg-mini-tag"># {{ tag }}</span>
          </div>
        </a>
      </div>
    </section>
  </div>
</template>
