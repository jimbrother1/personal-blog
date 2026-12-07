<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { withBase } from 'vitepress'
import { galleryItems, type GalleryItem } from '../galleryItems'

const props = withDefaults(
  defineProps<{
    preview?: boolean
  }>(),
  {
    preview: false
  }
)

const activeCategory = ref<string>('全部')
const activeIndex = ref<number | null>(null)
const isClient = ref(false)
let touchStartX = 0

const categories = computed(() => {
  const counts = new Map<string, number>()
  for (const item of galleryItems) {
    counts.set(item.category, (counts.get(item.category) || 0) + 1)
  }
  return Array.from(counts.entries())
})

const visibleItems = computed<GalleryItem[]>(() => {
  if (activeCategory.value === '全部') return galleryItems
  return galleryItems.filter((item) => item.category === activeCategory.value)
})

const currentItem = computed<GalleryItem | null>(() => {
  if (activeIndex.value === null) return null
  return visibleItems.value[activeIndex.value] ?? null
})

function openLightbox(index: number) {
  activeIndex.value = index
}

function closeLightbox() {
  activeIndex.value = null
}

function prevItem() {
  if (activeIndex.value === null || visibleItems.value.length === 0) return
  activeIndex.value =
    (activeIndex.value - 1 + visibleItems.value.length) % visibleItems.value.length
}

function nextItem() {
  if (activeIndex.value === null || visibleItems.value.length === 0) return
  activeIndex.value = (activeIndex.value + 1) % visibleItems.value.length
}

function onKeydown(e: KeyboardEvent) {
  if (activeIndex.value === null) return
  if (e.key === 'Escape') closeLightbox()
  else if (e.key === 'ArrowLeft') prevItem()
  else if (e.key === 'ArrowRight') nextItem()
}

function onTouchStart(e: TouchEvent) {
  touchStartX = e.changedTouches[0]?.clientX ?? 0
}

function onTouchEnd(e: TouchEvent) {
  const endX = e.changedTouches[0]?.clientX ?? 0
  const delta = endX - touchStartX
  if (Math.abs(delta) < 42) return
  if (delta > 0) prevItem()
  else nextItem()
}

watch(activeIndex, (val) => {
  if (typeof document === 'undefined') return
  document.body.style.overflow = val !== null ? 'hidden' : ''
})

watch(activeCategory, () => {
  activeIndex.value = null
})

onMounted(() => {
  isClient.value = true
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('keydown', onKeydown)
  }
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
  }
})
</script>

<template>
  <div class="mg-gallery" :class="{ 'is-preview': props.preview }">
    <div v-if="categories.length > 0" class="mg-toolbar">
      <div class="mg-filters" role="tablist" aria-label="按分类筛选展品">
        <button
          type="button"
          class="mg-filter-btn"
          :class="{ 'is-active': activeCategory === '全部' }"
          @click="activeCategory = '全部'"
        >
          全部 <span>{{ galleryItems.length }}</span>
        </button>
        <button
          v-for="[cat, count] in categories"
          :key="cat"
          type="button"
          class="mg-filter-btn"
          :class="{ 'is-active': activeCategory === cat }"
          @click="activeCategory = cat"
        >
          {{ cat }} <span>{{ count }}</span>
        </button>
      </div>
      <span class="mg-tip">点击画框进入全屏灯箱（支持 ← / → / ESC）</span>
    </div>

    <div class="mg-grid">
      <article
        v-for="(item, idx) in visibleItems"
        :key="item.id"
        class="mg-frame-card"
        :class="{ 'is-wide': item.span === 'wide' && activeCategory === '全部' }"
      >
        <button
          type="button"
          class="mg-frame-btn"
          :aria-label="`查看大图：${item.title}`"
          @click="openLightbox(idx)"
        >
          <div class="mg-matte">
            <div class="mg-image-wrap">
              <img
                :src="withBase(item.src)"
                :alt="item.title"
                loading="lazy"
                class="mg-image"
              />
            </div>
          </div>
          <div class="mg-plaque">
            <div class="mg-plaque-top">
              <span class="mg-catalog">{{ item.catalog }}</span>
              <span class="mg-cat-tag">
                {{ item.category }}
                <template v-if="item.isSample"> · 样片</template>
              </span>
            </div>
            <h3 class="mg-title">{{ item.title }}</h3>
            <p class="mg-sub">{{ item.subtitle }}</p>
            <div class="mg-meta-line">
              <span>{{ item.meta }}</span>
              <span>{{ item.date }}</span>
            </div>
          </div>
        </button>
      </article>
    </div>

    <!-- Full-screen museum lightbox -->
    <Teleport v-if="isClient" to="body">
      <Transition name="mg-fade">
        <div
          v-if="currentItem"
          class="mg-lightbox"
          role="dialog"
          aria-modal="true"
          :aria-label="currentItem.title"
          @click.self="closeLightbox"
          @touchstart.passive="onTouchStart"
          @touchend.passive="onTouchEnd"
        >
          <button
            type="button"
            class="mg-lb-close"
            aria-label="关闭灯箱"
            @click="closeLightbox"
          >
            ✕
          </button>

          <button
            v-if="visibleItems.length > 1"
            type="button"
            class="mg-lb-nav is-prev"
            aria-label="上一张"
            @click="prevItem"
          >
            ‹
          </button>

          <div class="mg-lb-stage">
            <div class="mg-lb-matte">
              <img
                :src="withBase(currentItem.src)"
                :alt="currentItem.title"
                class="mg-lb-img"
              />
            </div>
            <div class="mg-lb-caption">
              <div class="mg-lb-head">
                <span class="mg-catalog">{{ currentItem.catalog }}</span>
                <span class="mg-lb-counter">
                  {{ (activeIndex ?? 0) + 1 }} / {{ visibleItems.length }}
                </span>
              </div>
              <h4>{{ currentItem.title }}</h4>
              <p class="mg-lb-sub">{{ currentItem.subtitle }} · {{ currentItem.meta }}</p>
              <p v-if="currentItem.note" class="mg-lb-note">{{ currentItem.note }}</p>
            </div>
          </div>

          <button
            v-if="visibleItems.length > 1"
            type="button"
            class="mg-lb-nav is-next"
            aria-label="下一张"
            @click="nextItem"
          >
            ›
          </button>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<style scoped>
.mg-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem 1.25rem;
  margin-bottom: 1.5rem;
}

.mg-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.mg-filter-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.34rem 0.8rem;
  border: 1px solid var(--dg-line);
  background: var(--dg-paper);
  color: var(--vp-c-text-2);
  font-family: var(--dg-font-mono);
  font-size: 0.78rem;
  cursor: pointer;
  transition: border-color 0.2s, color 0.2s, background-color 0.2s;
}

.mg-filter-btn span {
  opacity: 0.65;
  font-size: 0.72rem;
}

.mg-filter-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.mg-filter-btn.is-active {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-1);
  color: #ffffff;
}

.mg-filter-btn.is-active span {
  opacity: 0.9;
}

.mg-tip {
  font-family: var(--dg-font-mono);
  font-size: 0.74rem;
  color: var(--vp-c-text-3);
}

.mg-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.4rem;
}

.mg-frame-card.is-wide {
  grid-column: span 2;
}

.mg-frame-btn {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  padding: 0;
  border: 1px solid var(--dg-line);
  background: var(--dg-paper);
  text-align: left;
  cursor: zoom-in;
  color: inherit;
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s, box-shadow 0.28s;
}

.mg-frame-btn:hover {
  transform: translateY(-3px);
  border-color: var(--dg-line-strong);
  box-shadow: 0 18px 36px -22px rgba(0, 0, 0, 0.32);
}

.mg-matte {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.95rem;
  background: var(--dg-matte);
  border-bottom: 1px solid var(--dg-line);
  flex: 1 0 auto;
}

.mg-image-wrap {
  width: 100%;
  overflow: hidden;
  border: 1px solid var(--dg-line);
  aspect-ratio: 4 / 3;
  background: #101520;
}

.mg-frame-card.is-wide .mg-image-wrap {
  aspect-ratio: 16 / 10;
}

.mg-image {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
}

.mg-frame-btn:hover .mg-image {
  transform: scale(1.03);
}

.mg-plaque {
  padding: 0.9rem 1.05rem 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.mg-plaque-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.15rem;
}

.mg-catalog {
  font-family: var(--dg-font-mono);
  font-size: 0.7rem;
  letter-spacing: 0.12em;
  color: var(--vp-c-brand-1);
  font-weight: 700;
}

.mg-cat-tag {
  font-family: var(--dg-font-mono);
  font-size: 0.68rem;
  color: var(--vp-c-text-3);
}

.mg-title {
  margin: 0 !important;
  border: none !important;
  padding: 0 !important;
  font-family: var(--dg-font-serif);
  font-size: 1.04rem;
  font-weight: 600;
  line-height: 1.35;
  color: var(--vp-c-text-1);
}

.mg-sub {
  margin: 0 !important;
  font-size: 0.8rem;
  font-style: italic;
  color: var(--vp-c-text-2);
  line-height: 1.4;
}

.mg-meta-line {
  display: flex;
  justify-content: space-between;
  gap: 0.5rem;
  margin-top: 0.45rem;
  padding-top: 0.45rem;
  border-top: 1px dashed var(--dg-line);
  font-family: var(--dg-font-mono);
  font-size: 0.7rem;
  color: var(--vp-c-text-3);
}

/* Lightbox overlay */
.mg-lightbox {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem 4rem;
  background: rgba(9, 12, 18, 0.92);
  backdrop-filter: blur(10px);
}

.mg-lb-stage {
  max-width: min(980px, 100%);
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  align-items: center;
}

.mg-lb-matte {
  padding: 1rem;
  background: #f5f0e6;
  border: 1px solid rgba(255, 255, 255, 0.18);
  box-shadow: 0 30px 70px rgba(0, 0, 0, 0.55);
  max-height: 68vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

.mg-lb-img {
  display: block;
  max-width: 100%;
  max-height: calc(68vh - 2rem);
  object-fit: contain;
}

.mg-lb-caption {
  width: 100%;
  max-width: 680px;
  color: #efe9dc;
  text-align: left;
}

.mg-lb-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.2rem;
}

.mg-lb-counter {
  font-family: var(--dg-font-mono);
  font-size: 0.76rem;
  color: rgba(239, 233, 220, 0.65);
}

.mg-lb-caption h4 {
  margin: 0;
  font-family: var(--dg-font-serif);
  font-size: 1.25rem;
  font-weight: 600;
  color: #faf5ea;
}

.mg-lb-sub {
  margin: 0.2rem 0 0;
  font-size: 0.82rem;
  color: rgba(239, 233, 220, 0.68);
  font-family: var(--dg-font-mono);
}

.mg-lb-note {
  margin: 0.55rem 0 0;
  font-size: 0.92rem;
  line-height: 1.65;
  color: rgba(239, 233, 220, 0.88);
}

.mg-lb-close,
.mg-lb-nav {
  position: fixed;
  border: 1px solid rgba(239, 233, 220, 0.28);
  background: rgba(15, 20, 30, 0.72);
  color: #f5f0e6;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: border-color 0.2s, background-color 0.2s;
}

.mg-lb-close:hover,
.mg-lb-nav:hover {
  border-color: #e45242;
  background: rgba(228, 82, 66, 0.22);
}

.mg-lb-close {
  top: 1.25rem;
  right: 1.25rem;
  width: 2.5rem;
  height: 2.5rem;
  font-size: 1.1rem;
}

.mg-lb-nav {
  top: 50%;
  transform: translateY(-50%);
  width: 2.75rem;
  height: 3.4rem;
  font-size: 1.8rem;
  line-height: 1;
}

.mg-lb-nav.is-prev {
  left: 1.25rem;
}

.mg-lb-nav.is-next {
  right: 1.25rem;
}

.mg-fade-enter-active,
.mg-fade-leave-active {
  transition: opacity 0.22s ease;
}

.mg-fade-enter-from,
.mg-fade-leave-to {
  opacity: 0;
}

@media (max-width: 960px) {
  .mg-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .mg-frame-card.is-wide {
    grid-column: span 2;
  }
}

@media (max-width: 640px) {
  .mg-grid {
    grid-template-columns: 1fr;
  }
  .mg-frame-card.is-wide {
    grid-column: span 1;
  }
  .mg-lightbox {
    padding: 1.25rem;
  }
  .mg-lb-nav {
    top: auto;
    bottom: 1rem;
    transform: none;
    height: 2.5rem;
    width: 3.2rem;
  }
  .mg-lb-matte {
    padding: 0.55rem;
  }
}
</style>
