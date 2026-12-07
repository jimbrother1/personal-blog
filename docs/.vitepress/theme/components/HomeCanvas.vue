<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import { useData, withBase } from 'vitepress'
import { siteConfig } from '../../site.config'
import { data as essays } from '../essays.data'
import {
  FACGCE_STRINGS,
  playNextEmoArpeggio,
  playOpenString
} from '../utils/midwestAudio'
import SuprematistStage from './SuprematistStage.vue'
import PhotoGallery from './PhotoGallery.vue'

const { isDark } = useData()

const activeString = ref<number | null>(null)
const pulseKey = ref(0)
const lastChordLabel = ref('')
let clearStringTimer: number | null = null
let clearChordTimer: number | null = null

const recentEssays = computed(() => essays.slice(0, 4))

function toggleDayNight() {
  isDark.value = !isDark.value
}

function ensureNightMode() {
  if (!isDark.value) {
    isDark.value = true
  }
}

function highlightString(idx: number) {
  activeString.value = idx
  if (clearStringTimer !== null) window.clearTimeout(clearStringTimer)
  clearStringTimer = window.setTimeout(() => {
    activeString.value = null
  }, 420)
}

function handleStrum() {
  pulseKey.value += 1
  const phrase = playNextEmoArpeggio((stringIdx) => {
    highlightString(stringIdx)
  })
  if (phrase) {
    lastChordLabel.value = `${phrase.tuning} · ${phrase.chord} — ${phrase.name}`
    if (clearChordTimer !== null) window.clearTimeout(clearChordTimer)
    clearChordTimer = window.setTimeout(() => {
      lastChordLabel.value = ''
    }, 4500)
  }
}

function handleSingleString(idx: number) {
  playOpenString(idx)
  highlightString(idx)
  const st = FACGCE_STRINGS[idx]
  if (st) {
    lastChordLabel.value = `OPEN STRING · ${st.label} (${Math.round(st.freq)} Hz)`
  }
}

onBeforeUnmount(() => {
  if (clearStringTimer !== null) window.clearTimeout(clearStringTimer)
  if (clearChordTimer !== null) window.clearTimeout(clearChordTimer)
})
</script>

<template>
  <div class="hdj-home" :class="{ 'is-night': isDark }">
    <!-- 1. HERO: Editorial Suprematist Poster & Interactive Day/Night Stage -->
    <section class="hdj-hero">
      <div class="hdj-hero-inner">
        <div class="hdj-meta-strip">
          <span class="hdj-mono">ISSUE 01 · {{ siteConfig.author }} ARCHIVE</span>
          <span class="hdj-mono hdj-mode-readout">
            {{ isDark ? '☾ NIGHT EDITION · 到灯塔去与红色轨道' : '☀ DAY EDITION · 窗与巴黎午后' }}
          </span>
        </div>

        <div class="hdj-hero-grid">
          <div class="hdj-hero-copy">
            <p class="hdj-eyebrow">
              <span class="hdj-red-square" aria-hidden="true" />
              {{ isDark ? 'TIME PASSES · ORBIT ACTIVE' : 'THE WINDOW · SPEAK, ROOM' }}
            </p>

            <h1 class="hdj-title">{{ siteConfig.title }}</h1>

            <p class="hdj-subtitle">{{ siteConfig.description }}</p>

            <p class="hdj-manifesto">
              <template v-if="!isDark">
                白昼停留在房间与街道之间：一把红色 Fender 靠在午后的窗边，
                林白式的南方枝影落在纸页上，窗外是埃菲尔铁塔与卢浮宫的日光棱面。
              </template>
              <template v-else>
                入夜后房间退成深蓝的海面：卢浮宫金字塔透出琥珀馆光，
                远海灯塔扫过第三道长束，一枚至上主义红色火箭沿斜轨升入夜空。
              </template>
            </p>

            <div class="hdj-actions">
              <a :href="withBase('/essays/')" class="hdj-btn is-primary">
                阅读随笔 <span>→</span>
              </a>
              <a :href="withBase('/library/')" class="hdj-btn">
                文档资料库
              </a>
              <a :href="withBase('/gallery/')" class="hdj-btn">
                私人展厅
              </a>
            </div>

            <!-- Interactive quick controls: Day/Night switch & Midwest Emo strum -->
            <div class="hdj-controls">
              <button
                type="button"
                class="hdj-ctrl-btn"
                @click="toggleDayNight"
              >
                <span class="hdj-ctrl-dot" :class="{ 'is-amber': isDark }" />
                {{ isDark ? '切换白昼（收起灯塔与火箭）' : '切换夜间（唤醒灯塔与火箭）' }}
              </button>

              <button
                type="button"
                class="hdj-ctrl-btn is-sound"
                @click="handleStrum"
              >
                <span class="hdj-sound-icon" aria-hidden="true">♪</span>
                拨响 Fender · FACGCE
              </button>
            </div>

            <!-- Live element ledger showing day vs night visibility -->
            <div class="hdj-ledger" aria-label="当前画面元素状态">
              <span class="hdj-chip is-on">● 红色 Fender</span>
              <span class="hdj-chip is-on">● 铁塔 / 卢浮宫</span>
              <span class="hdj-chip is-on">● 南方窗影</span>
              <button
                type="button"
                class="hdj-chip"
                :class="isDark ? 'is-on is-amber-chip' : 'is-dormant'"
                @click="ensureNightMode"
              >
                {{ isDark ? '● 灯塔亮灯中' : '○ 灯塔（仅夜间）' }}
              </button>
              <button
                type="button"
                class="hdj-chip"
                :class="isDark ? 'is-on is-red-chip' : 'is-dormant'"
                @click="ensureNightMode"
              >
                {{ isDark ? '● 至上主义火箭' : '○ 火箭（仅夜间）' }}
              </button>
            </div>
          </div>

          <div class="hdj-hero-stage">
            <SuprematistStage
              :is-dark="isDark"
              :active-string="activeString"
              :pulse-key="pulseKey"
              :last-chord-label="lastChordLabel"
              @strum="handleStrum"
              @toggle-mode="toggleDayNight"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- 2. MOTIFS: Museum catalog index tying all disparate passions together -->
    <section class="hdj-section">
      <div class="hdj-container">
        <header class="hdj-sec-head">
          <div>
            <span class="hdj-sec-code">INDEX / 01 · SPIRITUAL COORDINATES</span>
            <h2 class="hdj-sec-title">精神坐标与策展线索</h2>
          </div>
          <p class="hdj-sec-desc">
            看似零散的偏好，共用同一种秩序：<strong>朱红</strong>连接 Fender 与至上主义红楔，
            <strong>窗与夜光</strong>连接林白、伍尔夫与巴黎。
          </p>
        </header>

        <div class="hdj-motif-grid">
          <!-- Motif 1: Red Fender & Midwest Emo (with interactive FACGCE open strings!) -->
          <div class="hdj-motif-card is-accent">
            <div class="hdj-motif-top">
              <span class="hdj-mono">01 · SOUND</span>
              <span class="hdj-badge">昼夜常驻</span>
            </div>
            <h3>红色 Fender & 中西部情绪摇滚</h3>
            <p>
              Fiesta Red 琴身与清亮的单线圈拾音器。点下面任意一根空弦，试听 Midwest Emo 经典的
              <code>FACGCE</code> 开放调弦：
            </p>
            <div class="hdj-tab-keys" role="group" aria-label="FACGCE 六弦试听">
              <button
                v-for="(st, i) in FACGCE_STRINGS"
                :key="i"
                type="button"
                class="hdj-string-btn"
                :class="{ 'is-lit': activeString === i }"
                @click="handleSingleString(i)"
              >
                <span class="hdj-s-num">{{ 6 - i }}</span>
                <strong>{{ st.label }}</strong>
              </button>
            </div>
          </div>

          <!-- Motif 2: Soviet Suprematism Rocket (Night only) -->
          <div class="hdj-motif-card">
            <div class="hdj-motif-top">
              <span class="hdj-mono">02 · AVANT-GARDE</span>
              <button
                type="button"
                class="hdj-badge is-night-badge"
                @click="toggleDayNight"
              >
                {{ isDark ? '✦ 已升空' : '☾ 仅夜间出现' }}
              </button>
            </div>
            <h3>苏联至上主义火箭</h3>
            <p>
              红楔、黑方块、空心黄铜圆与倾斜轨道线。在绝对克制的几何构成里，保留一点向失重夜空出走的浪漫。
            </p>
          </div>

          <!-- Motif 3: Virginia Woolf - To the Lighthouse (Night only) -->
          <div class="hdj-motif-card">
            <div class="hdj-motif-top">
              <span class="hdj-mono">03 · LITERATURE I</span>
              <button
                type="button"
                class="hdj-badge is-night-badge"
                @click="toggleDayNight"
              >
                {{ isDark ? '✦ 已亮灯' : '☾ 仅夜间出现' }}
              </button>
            </div>
            <h3>伍尔夫 ·《到灯塔去》</h3>
            <p>
              页面借用了书中的三段节奏：白昼是「窗」，切换深色是「时间流逝」，随后海面上的灯塔亮起第三道缓慢的长光。
            </p>
          </div>

          <!-- Motif 4: Lin Bai -->
          <div class="hdj-motif-card">
            <div class="hdj-motif-top">
              <span class="hdj-mono">04 · LITERATURE II</span>
              <span class="hdj-badge">白昼更清晰</span>
            </div>
            <h3>林白 · 私人房间与记忆</h3>
            <p>
              从《说吧，房间》到《北流》，那种潮润的南方午后光线、摇曳枝影与向内生长的独白，构成这个博客的书写底色。
            </p>
          </div>

          <!-- Motif 5: Paris (Eiffel Tower & Louvre) -->
          <div class="hdj-motif-card is-wide-motif">
            <div class="hdj-motif-top">
              <span class="hdj-mono">05 · ARCHITECTURE</span>
              <span class="hdj-badge">日夜光影切换</span>
            </div>
            <h3>埃菲尔铁塔 & 卢浮宫玻璃金字塔</h3>
            <p>
              19 世纪的钢铁抛物线与 20 世纪的玻璃棱锥并置在一条地平线上——白天是克制的铅笔建筑线稿与日光折射，入夜后金字塔由内泛起暖金馆光，铁塔亮起细碎星点。
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. EXHIBITION: Louvre-inspired photo & art wall -->
    <section id="exhibition" class="hdj-section is-tinted">
      <div class="hdj-container">
        <header class="hdj-sec-head">
          <div>
            <span class="hdj-sec-code">ROOM / 02 · PRIVATE EXHIBITION</span>
            <h2 class="hdj-sec-title">私人图片展厅</h2>
          </div>
          <a :href="withBase('/gallery/')" class="hdj-more-link">
            进入完整展厅（含留言） →
          </a>
        </header>

        <PhotoGallery :preview="true" />

        <p class="hdj-gallery-hint">
          当前展示 5 张切题的原创矢量版画样片。想挂上自己的照片时，放进
          <code>docs/public/gallery/</code> 并在
          <code>docs/.vitepress/theme/galleryItems.ts</code> 登记即可。
        </p>
      </div>
    </section>

    <!-- 4. LIVING ARCHIVE: Recent Essays + Knowledge Library -->
    <section class="hdj-section">
      <div class="hdj-container">
        <div class="hdj-archive-grid">
          <div class="hdj-archive-col">
            <header class="hdj-col-head">
              <div>
                <span class="hdj-sec-code">LOG / 03 · ESSAYS</span>
                <h2 class="hdj-sec-title">最新随笔</h2>
              </div>
              <a :href="withBase('/essays/')" class="hdj-more-link">全部 →</a>
            </header>

            <div v-if="recentEssays.length > 0" class="hdj-essay-rows">
              <a
                v-for="post in recentEssays"
                :key="post.url"
                :href="withBase(post.url)"
                class="hdj-essay-row"
              >
                <div class="hdj-essay-row-top">
                  <span class="hdj-mono hdj-date">{{ post.dateText }}</span>
                  <span class="hdj-mono hdj-read">约 {{ post.readingTime }} 分钟</span>
                </div>
                <h3>{{ post.title }}</h3>
                <p v-if="post.summary">{{ post.summary }}</p>
              </a>
            </div>
            <p v-else class="hdj-empty-note">
              在 <code>docs/essays/</code> 下新建 Markdown 文件即可自动显示在这里。
            </p>
          </div>

          <div class="hdj-archive-col">
            <header class="hdj-col-head">
              <div>
                <span class="hdj-sec-code">STACK / 04 · LIBRARY</span>
                <h2 class="hdj-sec-title">文档资料库</h2>
              </div>
              <a :href="withBase('/library/')" class="hdj-more-link">总览 →</a>
            </header>

            <div class="hdj-lib-cards">
              <a :href="withBase('/library/notes/')" class="hdj-lib-card">
                <span class="hdj-mono">A · NOTES</span>
                <h3>学习笔记</h3>
                <p>课程整理、读书摘录、公式速查与 Markdown 写法示例。</p>
              </a>
              <a :href="withBase('/library/guides/')" class="hdj-lib-card">
                <span class="hdj-mono">B · GUIDES</span>
                <h3>教程与指南</h3>
                <p>工具配置笔记，含本站双开部署与 Giscus 评论区教程。</p>
              </a>
              <a :href="withBase('/library/resources/')" class="hdj-lib-card">
                <span class="hdj-mono">C · RESOURCES</span>
                <h3>资料与文件索引</h3>
                <p>PDF、课件与公开资源清单，有需要的可以 help yourself。</p>
              </a>
              <a :href="withBase('/about')" class="hdj-lib-card">
                <span class="hdj-mono">D · ABOUT</span>
                <h3>关于与留言板</h3>
                <p>站点说明、联系方式，以及开放评论区。</p>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.hdj-home {
  width: 100%;
  color: var(--vp-c-text-1);
}

.hdj-mono {
  font-family: var(--dg-font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--vp-c-text-3);
}

/* HERO */
.hdj-hero {
  border-bottom: 1px solid var(--dg-line);
  padding: 1.4rem 1.5rem 3.25rem;
}

.hdj-hero-inner,
.hdj-container {
  max-width: 1240px;
  margin: 0 auto;
}

.hdj-meta-strip {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem 1rem;
  padding-bottom: 0.85rem;
  margin-bottom: 1.85rem;
  border-bottom: 1px solid var(--dg-line);
}

.hdj-mode-readout {
  color: var(--vp-c-brand-1);
  font-weight: 600;
}

.hdj-hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.32fr);
  gap: 2.5rem;
  align-items: center;
}

.hdj-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  margin: 0 0 0.85rem;
  font-family: var(--dg-font-mono);
  font-size: 0.76rem;
  letter-spacing: 0.14em;
  color: var(--vp-c-text-2);
}

.hdj-red-square {
  display: inline-block;
  width: 9px;
  height: 9px;
  background: var(--vp-c-brand-1);
  transform: rotate(15deg);
}

.hdj-title {
  margin: 0;
  font-family: var(--dg-font-serif);
  font-size: clamp(2.15rem, 4.1vw, 3.35rem);
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: -0.015em;
  color: var(--vp-c-text-1);
}

.hdj-subtitle {
  margin: 0.85rem 0 0;
  font-family: var(--dg-font-serif);
  font-size: 1.08rem;
  color: var(--vp-c-brand-1);
  line-height: 1.5;
}

.hdj-manifesto {
  margin: 1rem 0 0;
  font-size: 0.96rem;
  line-height: 1.8;
  color: var(--vp-c-text-2);
  max-width: 34rem;
}

.hdj-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.7rem;
  margin-top: 1.65rem;
}

.hdj-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.62rem 1.2rem;
  border: 1px solid var(--dg-line-strong);
  background: transparent;
  color: var(--vp-c-text-1);
  font-size: 0.9rem;
  font-weight: 500;
  text-decoration: none;
  transition: border-color 0.2s, background-color 0.2s, color 0.2s, transform 0.18s;
}

.hdj-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
  transform: translateY(-1px);
}

.hdj-btn.is-primary {
  background: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  color: #ffffff;
}

.hdj-btn.is-primary:hover {
  background: var(--vp-c-brand-2);
  border-color: var(--vp-c-brand-2);
  color: #ffffff;
}

.hdj-controls {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-top: 1.15rem;
}

.hdj-ctrl-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.42rem 0.82rem;
  border: 1px dashed var(--dg-line-strong);
  background: var(--dg-paper-alt);
  color: var(--vp-c-text-2);
  font-size: 0.8rem;
  cursor: pointer;
  transition: border-color 0.2s, color 0.2s, background-color 0.2s;
}

.hdj-ctrl-btn:hover {
  border-style: solid;
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-text-1);
}

.hdj-ctrl-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--vp-c-brand-1);
}

.hdj-ctrl-dot.is-amber {
  background: var(--dg-amber);
  box-shadow: 0 0 8px rgba(242, 198, 112, 0.7);
}

.hdj-sound-icon {
  color: var(--vp-c-brand-1);
  font-weight: 700;
}

.hdj-ledger {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-top: 1.2rem;
  padding-top: 1rem;
  border-top: 1px solid var(--dg-line);
}

.hdj-chip {
  font-family: var(--dg-font-mono);
  font-size: 0.72rem;
  padding: 0.2rem 0.55rem;
  border: 1px solid var(--dg-line);
  background: transparent;
  color: var(--vp-c-text-2);
}

button.hdj-chip {
  cursor: pointer;
  transition: border-color 0.2s, color 0.2s, background-color 0.2s;
}

.hdj-chip.is-dormant {
  opacity: 0.66;
  border-style: dashed;
}

.hdj-chip.is-dormant:hover {
  opacity: 1;
  border-color: var(--dg-amber);
  color: var(--vp-c-text-1);
}

.hdj-chip.is-amber-chip {
  border-color: rgba(242, 198, 112, 0.55);
  color: var(--dg-amber);
}

.hdj-chip.is-red-chip {
  border-color: rgba(228, 82, 66, 0.55);
  color: var(--vp-c-brand-1);
}

/* SECTIONS */
.hdj-section {
  padding: 3.6rem 1.5rem;
  border-bottom: 1px solid var(--dg-line);
}

.hdj-section.is-tinted {
  background: var(--dg-paper-alt);
}

.hdj-sec-head,
.hdj-col-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 0.85rem 2rem;
  margin-bottom: 1.8rem;
}

.hdj-sec-code {
  display: block;
  font-family: var(--dg-font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.12em;
  color: var(--vp-c-brand-1);
  margin-bottom: 0.25rem;
}

.hdj-sec-title {
  margin: 0;
  font-family: var(--dg-font-serif);
  font-size: 1.6rem;
  font-weight: 700;
  line-height: 1.25;
  color: var(--vp-c-text-1);
}

.hdj-sec-desc {
  margin: 0;
  max-width: 30rem;
  font-size: 0.9rem;
  line-height: 1.65;
  color: var(--vp-c-text-2);
}

.hdj-more-link {
  font-family: var(--dg-font-mono);
  font-size: 0.8rem;
  color: var(--vp-c-brand-1);
  text-decoration: none;
  border-bottom: 1px solid transparent;
  padding-bottom: 0.1rem;
  transition: border-color 0.2s;
}

.hdj-more-link:hover {
  border-bottom-color: var(--vp-c-brand-1);
}

/* MOTIF GRID */
.hdj-motif-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  border-top: 1px solid var(--dg-line);
  border-left: 1px solid var(--dg-line);
}

.hdj-motif-card {
  padding: 1.35rem 1.4rem;
  border-right: 1px solid var(--dg-line);
  border-bottom: 1px solid var(--dg-line);
  background: var(--dg-paper);
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.hdj-motif-card.is-accent {
  background: linear-gradient(155deg, var(--vp-c-brand-soft) 0%, var(--dg-paper) 62%);
}

.hdj-motif-card.is-wide-motif {
  grid-column: span 2;
}

.hdj-motif-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
}

.hdj-badge {
  font-family: var(--dg-font-mono);
  font-size: 0.68rem;
  padding: 0.14rem 0.48rem;
  border: 1px solid var(--dg-line);
  color: var(--vp-c-text-3);
  background: transparent;
}

.hdj-badge.is-night-badge {
  cursor: pointer;
  border-color: rgba(212, 158, 60, 0.45);
  color: var(--dg-amber-text);
  transition: background-color 0.2s, border-color 0.2s;
}

.hdj-badge.is-night-badge:hover {
  background: rgba(242, 198, 112, 0.14);
  border-color: var(--dg-amber);
}

.hdj-motif-card h3 {
  margin: 0.15rem 0 0;
  font-family: var(--dg-font-serif);
  font-size: 1.08rem;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.hdj-motif-card p {
  margin: 0;
  font-size: 0.88rem;
  line-height: 1.7;
  color: var(--vp-c-text-2);
}

.hdj-motif-card code {
  font-family: var(--dg-font-mono);
  font-size: 0.82em;
  padding: 0.08rem 0.3rem;
  background: var(--vp-c-default-soft);
}

.hdj-tab-keys {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 0.35rem;
  margin-top: 0.45rem;
}

.hdj-string-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0.38rem 0.2rem;
  border: 1px solid var(--dg-line-strong);
  background: var(--dg-paper);
  color: var(--vp-c-text-1);
  font-family: var(--dg-font-mono);
  cursor: pointer;
  transition: border-color 0.15s, background-color 0.15s, color 0.15s, transform 0.12s;
}

.hdj-string-btn:hover,
.hdj-string-btn.is-lit {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-1);
  color: #ffffff;
  transform: translateY(-2px);
}

.hdj-s-num {
  font-size: 0.62rem;
  opacity: 0.65;
  line-height: 1;
}

.hdj-string-btn strong {
  font-size: 0.84rem;
  margin-top: 0.15rem;
}

/* GALLERY FOOTNOTE */
.hdj-gallery-hint {
  margin: 1.35rem 0 0;
  font-size: 0.82rem;
  color: var(--vp-c-text-3);
  line-height: 1.6;
}

.hdj-gallery-hint code {
  font-family: var(--dg-font-mono);
  font-size: 0.88em;
  padding: 0.08rem 0.32rem;
  background: var(--vp-c-default-soft);
}

/* LIVING ARCHIVE */
.hdj-archive-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.08fr) minmax(0, 1fr);
  gap: 2.5rem;
}

.hdj-essay-rows {
  display: flex;
  flex-direction: column;
  border-top: 1px solid var(--dg-line);
}

.hdj-essay-row {
  display: block;
  padding: 1.1rem 0.4rem;
  border-bottom: 1px solid var(--dg-line);
  text-decoration: none;
  color: inherit;
  transition: padding-left 0.2s ease, border-color 0.2s;
}

.hdj-essay-row:hover {
  padding-left: 0.9rem;
  border-bottom-color: var(--vp-c-brand-1);
}

.hdj-essay-row-top {
  display: flex;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 0.25rem;
}

.hdj-essay-row h3 {
  margin: 0;
  font-family: var(--dg-font-serif);
  font-size: 1.06rem;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.hdj-essay-row:hover h3 {
  color: var(--vp-c-brand-1);
}

.hdj-essay-row p {
  margin: 0.35rem 0 0;
  font-size: 0.88rem;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}

.hdj-lib-cards {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.95rem;
}

.hdj-lib-card {
  display: flex;
  flex-direction: column;
  gap: 0.32rem;
  padding: 1.1rem 1.15rem;
  border: 1px solid var(--dg-line);
  background: var(--dg-paper-alt);
  text-decoration: none;
  color: inherit;
  transition: border-color 0.2s, transform 0.18s;
}

.hdj-lib-card:hover {
  border-color: var(--vp-c-brand-1);
  transform: translateY(-2px);
}

.hdj-lib-card h3 {
  margin: 0.1rem 0 0;
  font-family: var(--dg-font-serif);
  font-size: 1.02rem;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.hdj-lib-card:hover h3 {
  color: var(--vp-c-brand-1);
}

.hdj-lib-card p {
  margin: 0;
  font-size: 0.84rem;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}

.hdj-empty-note {
  font-size: 0.9rem;
  color: var(--vp-c-text-2);
}

@media (max-width: 1024px) {
  .hdj-hero-grid {
    grid-template-columns: 1fr;
    gap: 1.85rem;
  }
  .hdj-motif-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .hdj-motif-card.is-wide-motif {
    grid-column: span 2;
  }
  .hdj-archive-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .hdj-hero {
    padding: 1rem 1rem 2.25rem;
  }
  .hdj-section {
    padding: 2.5rem 1rem;
  }
  .hdj-motif-grid {
    grid-template-columns: 1fr;
  }
  .hdj-motif-card.is-wide-motif {
    grid-column: span 1;
  }
  .hdj-lib-cards {
    grid-template-columns: 1fr;
  }
}
</style>
