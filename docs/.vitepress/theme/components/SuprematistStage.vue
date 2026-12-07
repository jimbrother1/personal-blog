<script setup lang="ts">
import { computed, ref } from 'vue'

const props = defineProps<{
  isDark: boolean
  activeString: number | null
  pulseKey: number
  lastChordLabel: string
}>()

const emit = defineEmits<{
  (e: 'strum'): void
  (e: 'toggle-mode'): void
}>()

interface MotifHint {
  code: string
  title: string
  detail: string
}

const hoveredMotif = ref<string | null>(null)

const motifMap: Record<string, MotifHint> = {
  guitar: {
    code: 'SOUND · 01',
    title: '红色 Fender · FACGCE',
    detail: '点击琴身或琴弦，拨一段中西部情绪摇滚清音分解和弦'
  },
  rocket: {
    code: 'NIGHT · 02',
    title: '苏联至上主义火箭',
    detail: '红楔、黑方与轨道弧线——仅在夜间模式升空'
  },
  lighthouse: {
    code: 'NIGHT · 03',
    title: '伍尔夫 ·《到灯塔去》',
    detail: '“时间流逝”章节的第三道暖光——仅在夜间模式亮起'
  },
  room: {
    code: 'DAY · 04',
    title: '林白 ·《说吧，房间》',
    detail: '窗棂、枝影与私密记忆的南方日光'
  },
  louvre: {
    code: 'PARIS · 05',
    title: '卢浮宫玻璃金字塔',
    detail: '白昼折射天光，入夜自内部透出琥珀馆光'
  },
  eiffel: {
    code: 'PARIS · 06',
    title: '埃菲尔铁塔',
    detail: '塞纳河畔的抛物线桁架，入夜浮现细碎星点'
  }
}

const currentHint = computed<MotifHint>(() => {
  if (hoveredMotif.value && motifMap[hoveredMotif.value]) {
    return motifMap[hoveredMotif.value]
  }
  if (props.lastChordLabel) {
    return {
      code: 'PLAYING',
      title: props.lastChordLabel,
      detail: '再次点击红色 Fender 切换下一组开放调弦和弦'
    }
  }
  return props.isDark
    ? {
        code: 'NIGHT SCENE',
        title: '灯塔已亮 · 火箭入轨',
        detail: '悬停画面任意元素查看策展注释，点击红色吉他可拨弦'
      }
    : {
        code: 'DAY SCENE',
        title: '白昼的窗 · 巴黎午后',
        detail: '点击红色吉他可拨弦；切换夜间模式将显现灯塔与至上主义火箭'
      }
})

// 6 open FACGCE guitar strings along the local Stratocaster coordinate frame (x from -9 to +9)
const guitarStrings = [
  { idx: 0, xNut: -6.2, xBridge: -11.5, width: 1.05 },
  { idx: 1, xNut: -3.7, xBridge: -6.9, width: 0.92 },
  { idx: 2, xNut: -1.2, xBridge: -2.3, width: 0.8 },
  { idx: 3, xNut: 1.2, xBridge: 2.3, width: 0.68 },
  { idx: 4, xNut: 3.7, xBridge: 6.9, width: 0.58 },
  { idx: 5, xNut: 6.2, xBridge: 11.5, width: 0.48 }
]

// Realistic tapering fret y-positions (nut at -216, body joint at -40)
const frets = [
  -203, -191, -179, -168, -157, -147, -138, -129, -121, -113,
  -106, -99, -92, -86, -80, -74, -69, -64, -59, -54
]

// Night sky stars
const stars = [
  { cx: 92, cy: 62, r: 1.3, delay: '0s' },
  { cx: 148, cy: 114, r: 1.0, delay: '1.1s' },
  { cx: 214, cy: 48, r: 1.6, delay: '0.4s' },
  { cx: 312, cy: 86, r: 1.1, delay: '1.8s' },
  { cx: 382, cy: 42, r: 1.4, delay: '0.9s' },
  { cx: 454, cy: 112, r: 1.0, delay: '2.3s' },
  { cx: 518, cy: 64, r: 1.5, delay: '0.2s' },
  { cx: 616, cy: 52, r: 1.2, delay: '1.5s' },
  { cx: 688, cy: 96, r: 1.6, delay: '0.7s' },
  { cx: 718, cy: 174, r: 1.0, delay: '2.1s' },
  { cx: 64, cy: 184, r: 1.1, delay: '1.3s' },
  { cx: 644, cy: 204, r: 1.1, delay: '2.6s' },
  { cx: 482, cy: 196, r: 0.9, delay: '1.9s' }
]

// Louvre diamond glass grid lines (clipped inside triangle (306,438)-(422,316)-(538,438))
const louvreDiagonals = [-110, -86, -62, -38, -14, 10, 34, 58, 82, 106]

// Eiffel tower night sparkles
const eiffelSparkles = [
  { x: 590, y: 188, d: '0.2s' },
  { x: 583, y: 244, d: '1.1s' },
  { x: 598, y: 278, d: '0.6s' },
  { x: 575, y: 332, d: '1.7s' },
  { x: 606, y: 344, d: '0.9s' },
  { x: 560, y: 388, d: '2.1s' },
  { x: 620, y: 392, d: '1.4s' },
  { x: 590, y: 314, d: '0.4s' }
]
</script>

<template>
  <figure class="sup-stage" :class="{ 'is-night': isDark }" aria-label="日夜双态艺术插画剧场">
    <svg
      class="sup-svg"
      viewBox="0 0 760 530"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="包含红色Fender吉他、埃菲尔铁塔、卢浮宫金字塔、南方窗影，以及夜间出现的苏联至上主义火箭与灯塔的几何插画"
    >
      <defs>
        <!-- Sky gradient -->
        <linearGradient id="stageSkyDay" x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stop-color="#f5efe3" />
          <stop offset="65%" stop-color="#ede4d2" />
          <stop offset="100%" stop-color="#e3d7c2" />
        </linearGradient>
        <linearGradient id="stageSkyNight" x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0%" stop-color="#0b1019" />
          <stop offset="55%" stop-color="#111a28" />
          <stop offset="100%" stop-color="#182233" />
        </linearGradient>

        <!-- Water reflection band -->
        <linearGradient id="seaDay" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#dfd3be" />
          <stop offset="100%" stop-color="#efe8da" />
        </linearGradient>
        <linearGradient id="seaNight" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0c131f" />
          <stop offset="100%" stop-color="#131e2f" />
        </linearGradient>

        <!-- Lighthouse sweeping beams -->
        <linearGradient id="beamRight" x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stop-color="#f7d586" stop-opacity="0.46" />
          <stop offset="45%" stop-color="#f5cb70" stop-opacity="0.16" />
          <stop offset="100%" stop-color="#f5cb70" stop-opacity="0" />
        </linearGradient>
        <linearGradient id="beamLeft" x1="100%" y1="50%" x2="0%" y2="50%">
          <stop offset="0%" stop-color="#f7d586" stop-opacity="0.34" />
          <stop offset="50%" stop-color="#f5cb70" stop-opacity="0.1" />
          <stop offset="100%" stop-color="#f5cb70" stop-opacity="0" />
        </linearGradient>

        <!-- Louvre interior night glow & daytime glass -->
        <linearGradient id="louvreGlassDay" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.52" />
          <stop offset="55%" stop-color="#9cb2bf" stop-opacity="0.22" />
          <stop offset="100%" stop-color="#607685" stop-opacity="0.24" />
        </linearGradient>
        <radialGradient id="louvreGlowNight" cx="50%" cy="78%" r="68%">
          <stop offset="0%" stop-color="#f6ce78" stop-opacity="0.72" />
          <stop offset="55%" stop-color="#d9973b" stop-opacity="0.3" />
          <stop offset="100%" stop-color="#f2c670" stop-opacity="0.06" />
        </radialGradient>
        <linearGradient id="louvreReflectNight" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f2c670" stop-opacity="0.28" />
          <stop offset="100%" stop-color="#f2c670" stop-opacity="0" />
        </linearGradient>

        <!-- Fiesta Red Fender Strat body gradient -->
        <linearGradient id="fenderRed" x1="0.1" y1="0" x2="0.95" y2="1">
          <stop offset="0%" stop-color="#ea5545" />
          <stop offset="48%" stop-color="#cf3629" />
          <stop offset="100%" stop-color="#9e2319" />
        </linearGradient>
        <linearGradient id="mapleNeck" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#dfb881" />
          <stop offset="50%" stop-color="#ecd0a4" />
          <stop offset="100%" stop-color="#cca268" />
        </linearGradient>

        <!-- Soft glow for lighthouse lantern & guitar rim -->
        <radialGradient id="lanternGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fff4cc" stop-opacity="0.95" />
          <stop offset="35%" stop-color="#f5c96b" stop-opacity="0.55" />
          <stop offset="100%" stop-color="#f5c96b" stop-opacity="0" />
        </radialGradient>

        <!-- Clip paths -->
        <clipPath id="stageFrameClip">
          <rect x="0" y="0" width="760" height="530" />
        </clipPath>
        <clipPath id="louvreClip">
          <polygon points="314,424 426,306 538,424" />
        </clipPath>
      </defs>

      <g clip-path="url(#stageFrameClip)">
        <!-- 1. Backdrop sky (crossfade day & night) -->
        <rect x="0" y="0" width="760" height="424" fill="url(#stageSkyDay)" />
        <rect
          x="0"
          y="0"
          width="760"
          height="424"
          fill="url(#stageSkyNight)"
          class="layer-night-fade"
        />

        <!-- 2. Water / Courtyard lower reflection strip -->
        <rect x="0" y="424" width="760" height="106" fill="url(#seaDay)" />
        <rect
          x="0"
          y="424"
          width="760"
          height="106"
          fill="url(#seaNight)"
          class="layer-night-fade"
        />

        <!-- 3. Suprematist geometric construction grid & shapes -->
        <g class="sup-geometry" opacity="0.9">
          <!-- Large orbital ring -->
          <circle
            cx="408"
            cy="242"
            r="176"
            fill="none"
            class="geo-stroke"
            stroke-width="0.85"
            stroke-dasharray="3 5"
          />
          <!-- Secondary diagonal axis line (echoing guitar & rocket) -->
          <line x1="115" y1="490" x2="675" y2="28" class="geo-stroke" stroke-width="0.75" />
          <line x1="210" y1="530" x2="740" y2="115" class="geo-stroke" stroke-width="0.5" opacity="0.55" />

          <!-- Minimalist Malevich tilted structural bar -->
          <rect
            x="456"
            y="148"
            width="102"
            height="8"
            transform="rotate(-36 456 148)"
            class="geo-bar"
          />
          <rect
            x="170"
            y="386"
            width="54"
            height="5"
            transform="rotate(-12 170 386)"
            class="geo-accent-ochre"
          />

          <!-- Daytime warm afternoon sun disc -->
          <g class="layer-day-only">
            <circle cx="512" cy="128" r="46" fill="#d4a04a" opacity="0.22" />
            <circle cx="512" cy="128" r="31" fill="#cf382b" opacity="0.14" />
            <circle cx="512" cy="128" r="19" fill="#d9a44e" opacity="0.72" />
          </g>

          <!-- Nighttime ringed moon & crisp suprematist black square -->
          <g class="layer-night-fade">
            <circle cx="654" cy="108" r="24" fill="#f0e7d5" opacity="0.9" />
            <circle cx="663" cy="101" r="21" fill="#0f1724" />
            <circle cx="654" cy="108" r="35" fill="none" stroke="#f2c670" stroke-width="0.75" opacity="0.45" />
            <rect
              x="602"
              y="128"
              width="14"
              height="14"
              transform="rotate(24 609 135)"
              fill="#e24a3b"
              opacity="0.82"
            />
          </g>
        </g>

        <!-- 4. Night-ONLY stars -->
        <g class="layer-night-fade" aria-hidden="true">
          <circle
            v-for="(s, i) in stars"
            :key="i"
            :cx="s.cx"
            :cy="s.cy"
            :r="s.r"
            fill="#f4ecdc"
            class="star-twinkle"
            :style="{ animationDelay: s.delay }"
          />
          <!-- 4-point editorial compass stars -->
          <path d="M 272 52 L 274 60 L 282 62 L 274 64 L 272 72 L 270 64 L 262 62 L 270 60 Z" fill="#f2c670" opacity="0.8" />
          <path d="M 548 92 L 549.4 97.6 L 555 99 L 549.4 100.4 L 548 106 L 546.6 100.4 L 541 99 L 546.6 97.6 Z" fill="#f4ecdc" opacity="0.65" />
        </g>

        <!-- 5. Lin Bai's Room Window & Southern Botanical Branch (crisp in Day, hushed at Night) -->
        <g
          class="botanical-group interactive-motif"
          @mouseenter="hoveredMotif = 'room'"
          @mouseleave="hoveredMotif = null"
        >
          <!-- Arched window corner hairline -->
          <path
            d="M 28 424 L 28 96 A 68 68 0 0 1 96 28 L 166 28"
            fill="none"
            class="window-stroke"
            stroke-width="1.15"
          />
          <path
            d="M 38 424 L 38 102 A 58 58 0 0 1 96 44 L 148 44"
            fill="none"
            class="window-stroke"
            stroke-width="0.6"
            opacity="0.6"
          />
          <!-- Mid-window sunlit diagonal curtain shadow (day only) -->
          <polygon
            points="28,118 192,262 192,424 28,424"
            fill="#c79746"
            opacity="0.065"
            class="layer-day-only"
          />
          <!-- Graceful southern fern / bamboo stem -->
          <path
            d="M 24 188 Q 76 154 128 118 Q 148 104 166 84"
            fill="none"
            class="leaf-stroke"
            stroke-width="1.4"
            stroke-linecap="round"
          />
          <g class="leaf-fill">
            <path d="M 52 169 C 46 150 62 142 71 157 C 64 163 58 166 52 169 Z" />
            <path d="M 73 155 C 86 156 96 168 82 175 C 76 168 74 161 73 155 Z" />
            <path d="M 88 145 C 83 127 98 119 107 133 C 100 139 94 142 88 145 Z" />
            <path d="M 109 131 C 123 132 132 142 120 149 C 114 143 111 136 109 131 Z" />
            <path d="M 124 120 C 120 105 133 98 140 110 C 134 115 129 118 124 120 Z" />
            <path d="M 142 106 C 154 106 161 114 152 120 C 147 115 144 110 142 106 Z" />
            <path d="M 157 93 C 159 80 171 76 172 87 C 166 91 161 92 157 93 Z" />
          </g>
        </g>

        <!-- 6. NIGHT-ONLY: Soviet Suprematism Rocket (Malevich / El Lissitzky) -->
        <g
          class="rocket-layer interactive-motif"
          :aria-hidden="!isDark"
          @mouseenter="hoveredMotif = 'rocket'"
          @mouseleave="hoveredMotif = null"
        >
          <!-- Sweeping parabolic flight arc -->
          <path
            d="M 248 240 Q 348 134 522 68"
            fill="none"
            stroke="#e24a3b"
            stroke-width="1.2"
            stroke-dasharray="6 5"
            opacity="0.58"
          />
          <circle cx="394" cy="126" r="30" fill="none" stroke="#f0e7d5" stroke-width="0.9" opacity="0.32" />
          <!-- Solid black suprematist square hovering beside orbit -->
          <rect
            x="432"
            y="140"
            width="21"
            height="21"
            transform="rotate(-18 442 150)"
            fill="#070a10"
            stroke="#f0e7d5"
            stroke-width="0.7"
            opacity="0.92"
          />
          <circle cx="470" cy="82" r="4.8" fill="#f2c670" />

          <!-- Tilted constructivist rocket body -->
          <g class="rocket-float" transform="translate(432, 110) rotate(58) scale(0.9)">
            <!-- Geometric thrust exhaust shards -->
            <g class="rocket-thrust">
              <polygon points="0,48 -11,94 0,80 11,94" fill="#e24a3b" opacity="0.88" />
              <polygon points="0,50 -5,78 5,78" fill="#f2c670" opacity="0.95" />
              <rect x="-15" y="64" width="3" height="22" fill="#f0e7d5" opacity="0.65" />
              <rect x="12" y="68" width="2.5" height="16" fill="#f2c670" opacity="0.7" />
              <line x1="0" y1="88" x2="0" y2="122" stroke="#e24a3b" stroke-width="1.4" stroke-dasharray="4 4" />
            </g>

            <!-- Swept angular constructivist fins -->
            <polygon points="-13,18 -30,44 -13,40" fill="#070a10" stroke="#f0e7d5" stroke-width="0.8" />
            <polygon points="13,18 30,44 13,40" fill="#e24a3b" />

            <!-- Fuselage (ivory + black & ochre suprematist bands) -->
            <rect x="-13" y="-22" width="26" height="64" rx="1" fill="#f0e7d5" />
            <rect x="-13" y="14" width="26" height="11" fill="#0d1118" />
            <rect x="-13" y="29" width="26" height="4.5" fill="#f2c670" />
            <rect x="-13" y="-22" width="6.5" height="64" fill="#d9ceb8" opacity="0.55" />

            <!-- Brass circular porthole -->
            <circle cx="0" cy="-3" r="6.5" fill="#0d1118" stroke="#f2c670" stroke-width="2" />
            <circle cx="-1.5" cy="-4.5" r="1.6" fill="#f7e3b0" />

            <!-- Iconic El Lissitzky red wedge nose cone -->
            <polygon points="0,-64 -16,-22 16,-22" fill="#e24a3b" />
            <polygon points="0,-64 0,-22 16,-22" fill="#b82f23" opacity="0.55" />
            <!-- Antenna needle -->
            <line x1="0" y1="-64" x2="0" y2="-80" stroke="#f0e7d5" stroke-width="1.2" />
            <circle cx="0" cy="-82" r="2" fill="#f2c670" />
          </g>
        </g>

        <!-- 7. NIGHT-ONLY: Virginia Woolf "To the Lighthouse" -->
        <g
          class="lighthouse-layer interactive-motif"
          :aria-hidden="!isDark"
          @mouseenter="hoveredMotif = 'lighthouse'"
          @mouseleave="hoveredMotif = null"
        >
          <!-- Volumetric sweeping amber beams -->
          <g class="beam-pivot" transform="translate(108, 286)">
            <g class="beam-sweep">
              <polygon points="0,-5 420,-74 420,46 0,5" fill="url(#beamRight)" />
              <polygon points="0,-4 -240,-44 -240,28 0,4" fill="url(#beamLeft)" />
            </g>
          </g>

          <!-- Ambient lantern halo -->
          <circle cx="108" cy="286" r="36" fill="url(#lanternGlow)" class="lantern-pulse" />

          <!-- Headland rocky reef -->
          <polygon points="48,424 72,400 108,392 146,401 174,424" fill="#090d14" />
          <polygon points="72,400 108,392 128,424 58,424" fill="#141d2b" opacity="0.7" />

          <!-- Tapered ivory maritime tower -->
          <polygon points="94,398 100,298 116,298 122,398" fill="#efe7d6" />
          <polygon points="108,298 116,298 122,398 108,398" fill="#cfc3ac" />
          <!-- Fiesta Red signature band -->
          <polygon points="97.8,334 118.2,334 119.5,356 96.5,356" fill="#e24a3b" />
          <!-- Tiny dark staircase windows -->
          <rect x="106.5" y="314" width="3" height="7" rx="1" fill="#182233" />
          <rect x="106.5" y="369" width="3" height="7" rx="1" fill="#182233" />

          <!-- Gallery balcony & lantern room -->
          <rect x="95" y="294" width="26" height="4" fill="#162030" />
          <rect x="101" y="279" width="14" height="15" fill="#fff1bd" />
          <line x1="105.5" y1="279" x2="105.5" y2="294" stroke="#162030" stroke-width="0.9" />
          <line x1="110.5" y1="279" x2="110.5" y2="294" stroke="#162030" stroke-width="0.9" />
          <!-- Domed cap -->
          <path d="M 99 279 Q 108 267 117 279 Z" fill="#1a2434" />
          <line x1="108" y1="267" x2="108" y2="260" stroke="#f2c670" stroke-width="1.2" />

          <!-- Water gold light reflection ripples -->
          <g class="sea-glint" stroke="#f4c97a" stroke-linecap="round">
            <line x1="92" y1="436" x2="124" y2="436" stroke-width="1.6" opacity="0.65" />
            <line x1="82" y1="447" x2="132" y2="447" stroke-width="1.3" opacity="0.45" />
            <line x1="96" y1="459" x2="122" y2="459" stroke-width="1.1" opacity="0.32" />
            <line x1="76" y1="472" x2="138" y2="472" stroke-width="0.9" opacity="0.22" />
            <line x1="94" y1="486" x2="118" y2="486" stroke-width="0.8" opacity="0.16" />
          </g>
        </g>

        <!-- 8. PARIS HORIZON: Eiffel Tower (always visible, transforms Day <-> Night) -->
        <g
          class="eiffel-group interactive-motif"
          @mouseenter="hoveredMotif = 'eiffel'"
          @mouseleave="hoveredMotif = null"
        >
          <!-- Pinnacle beacon glow at night -->
          <circle cx="590" cy="128" r="18" fill="url(#lanternGlow)" class="layer-night-fade" opacity="0.7" />

          <!-- Spire -->
          <line x1="590" y1="120" x2="590" y2="154" class="paris-stroke" stroke-width="1.7" />
          <rect x="583" y="154" width="14" height="4" class="paris-fill" />

          <!-- Outer parabolic silhouette curves -->
          <path
            d="M 585 158 C 583 242 567 346 520 424"
            fill="none"
            class="paris-stroke"
            stroke-width="2.1"
          />
          <path
            d="M 595 158 C 597 242 613 346 660 424"
            fill="none"
            class="paris-stroke"
            stroke-width="2.1"
          />

          <!-- Inner parabolic curves -->
          <path
            d="M 588 158 C 587 245 575 344 548 424"
            fill="none"
            class="paris-stroke"
            stroke-width="1.05"
            opacity="0.85"
          />
          <path
            d="M 592 158 C 593 245 605 344 632 424"
            fill="none"
            class="paris-stroke"
            stroke-width="1.05"
            opacity="0.85"
          />

          <!-- Base arch -->
          <path
            d="M 544 424 A 46 34 0 0 1 636 424"
            fill="none"
            class="paris-stroke"
            stroke-width="1.7"
          />
          <path
            d="M 551 424 A 39 27 0 0 1 629 424"
            fill="none"
            class="paris-stroke"
            stroke-width="0.75"
            opacity="0.65"
          />

          <!-- 1st & 2nd observation decks -->
          <rect x="546" y="362" width="88" height="7" class="paris-fill" />
          <line x1="542" y1="362" x2="638" y2="362" class="paris-stroke" stroke-width="1.4" />
          <rect x="564" y="296" width="52" height="5.5" class="paris-fill" />
          <line x1="561" y1="296" x2="619" y2="296" class="paris-stroke" stroke-width="1.2" />

          <!-- Subtle cross-lattice truss -->
          <g class="paris-stroke" stroke-width="0.75" opacity="0.65">
            <!-- Upper tier -->
            <line x1="585" y1="185" x2="595" y2="205" />
            <line x1="595" y1="185" x2="585" y2="205" />
            <line x1="583" y1="215" x2="597" y2="238" />
            <line x1="597" y1="215" x2="583" y2="238" />
            <line x1="580" y1="248" x2="600" y2="272" />
            <line x1="600" y1="248" x2="580" y2="272" />
            <line x1="576" y1="274" x2="604" y2="296" />
            <line x1="604" y1="274" x2="576" y2="296" />
            <!-- Mid tier -->
            <line x1="569" y1="302" x2="615" y2="332" />
            <line x1="611" y1="302" x2="565" y2="332" />
            <line x1="563" y1="332" x2="623" y2="362" />
            <line x1="617" y1="332" x2="557" y2="362" />
            <!-- Lower legs lattice -->
            <line x1="550" y1="369" x2="562" y2="394" />
            <line x1="569" y1="369" x2="540" y2="394" />
            <line x1="538" y1="394" x2="554" y2="422" />
            <line x1="558" y1="394" x2="525" y2="422" />
            <line x1="630" y1="369" x2="618" y2="394" />
            <line x1="611" y1="369" x2="640" y2="394" />
            <line x1="642" y1="394" x2="626" y2="422" />
            <line x1="622" y1="394" x2="655" y2="422" />
          </g>

          <!-- Night-only Eiffel sparkles -->
          <g class="layer-night-fade">
            <circle
              v-for="(sp, idx) in eiffelSparkles"
              :key="idx"
              :cx="sp.x"
              :cy="sp.y"
              r="1.5"
              fill="#fbe09c"
              class="star-twinkle"
              :style="{ animationDelay: sp.d }"
            />
          </g>
        </g>

        <!-- 9. PARIS HORIZON: Louvre Glass Pyramid (always visible, glows warm amber at night) -->
        <g
          class="louvre-group interactive-motif"
          @mouseenter="hoveredMotif = 'louvre'"
          @mouseleave="hoveredMotif = null"
        >
          <!-- Subtle distant Palais du Louvre wing cornice -->
          <g opacity="0.34" class="paris-stroke" stroke-width="0.9">
            <line x1="296" y1="396" x2="352" y2="396" />
            <line x1="500" y1="396" x2="544" y2="396" />
            <rect x="300" y="396" width="12" height="28" fill="none" />
            <rect x="318" y="396" width="12" height="28" fill="none" />
            <rect x="524" y="396" width="12" height="28" fill="none" />
          </g>

          <!-- Pyramid glass fill (Day cool prism / Night warm amber glow) -->
          <polygon points="314,424 426,306 538,424" fill="url(#louvreGlassDay)" class="layer-day-only" />
          <polygon points="314,424 426,306 538,424" fill="url(#louvreGlowNight)" class="layer-night-fade" />

          <!-- Subtle 3D ridge facet -->
          <polygon points="426,306 474,424 538,424" class="louvre-facet" />

          <!-- Clipped diamond glass-pane diagonal lattice -->
          <g clip-path="url(#louvreClip)" class="louvre-grid" stroke-width="0.72">
            <line
              v-for="d in louvreDiagonals"
              :key="'a' + d"
              :x1="426 + d - 130"
              y1="430"
              :x2="426 + d + 10"
              y2="296"
            />
            <line
              v-for="d in louvreDiagonals"
              :key="'b' + d"
              :x1="426 + d + 130"
              y1="430"
              :x2="426 + d - 10"
              y2="296"
            />
            <line x1="426" y1="306" x2="474" y2="424" stroke-width="1.05" opacity="0.85" />
          </g>

          <!-- Crisp outer triangle outline -->
          <polygon
            points="314,424 426,306 538,424"
            fill="none"
            class="louvre-outline"
            stroke-width="1.5"
          />

          <!-- Mirrored reflection in courtyard basin -->
          <polygon
            points="322,426 426,486 530,426"
            fill="#607685"
            opacity="0.09"
            class="layer-day-only"
          />
          <polygon
            points="322,426 426,492 530,426"
            fill="url(#louvreReflectNight)"
            class="layer-night-fade"
          />
          <g stroke-width="0.7" opacity="0.28" class="geo-stroke">
            <line x1="350" y1="444" x2="502" y2="444" />
            <line x1="378" y1="458" x2="474" y2="458" />
            <line x1="402" y1="471" x2="450" y2="471" />
          </g>
        </g>

        <!-- Continuous horizon datum line -->
        <line x1="0" y1="424" x2="760" y2="424" class="horizon-line" stroke-width="1.2" />

        <!-- Subtle floating editorial water dashes -->
        <g class="geo-stroke" stroke-width="0.75" opacity="0.35">
          <line x1="186" y1="448" x2="262" y2="448" />
          <line x1="560" y1="442" x2="624" y2="442" />
          <line x1="576" y1="456" x2="668" y2="456" />
          <line x1="26" y1="464" x2="68" y2="464" />
          <line x1="652" y1="482" x2="726" y2="482" />
        </g>

        <!-- 10. FOREGROUND CENTERPIECE: Fiesta Red Fender Stratocaster (clickable -> Midwest Emo synth!) -->
        <g
          class="guitar-group"
          transform="translate(222, 362) rotate(20) scale(0.84)"
          role="button"
          tabindex="0"
          aria-label="点击红色 Fender 电吉他播放中西部情绪摇滚分解和弦"
          @click="emit('strum')"
          @keydown.enter.prevent="emit('strum')"
          @keydown.space.prevent="emit('strum')"
          @mouseenter="hoveredMotif = 'guitar'"
          @mouseleave="hoveredMotif = null"
        >
          <!-- Acoustic sound ripple ring when strummed -->
          <g :key="pulseKey" v-if="pulseKey > 0" class="strum-ripples" pointer-events="none">
            <circle cx="0" cy="18" r="24" fill="none" stroke="#e24a3b" stroke-width="1.6" class="ripple r1" />
            <circle cx="0" cy="18" r="24" fill="none" stroke="#f2c670" stroke-width="1.2" class="ripple r2" />
          </g>

          <!-- Soft editorial offset drop shadow -->
          <path
            d="M -11,-42 C -17,-74 -34,-86 -43,-73 C -49,-64 -43,-42 -36,-25 C -44,-8 -54,18 -51,54 C -48,90 -24,108 1,108 C 28,108 53,90 54,52 C 55,20 43,-4 35,-18 C 43,-31 46,-49 38,-56 C 28,-64 16,-51 11,-40 Z"
            transform="translate(8, 10)"
            fill="#000000"
            :opacity="isDark ? 0.36 : 0.12"
          />

          <!-- Maple Neck & Fretboard -->
          <polygon points="-9,-216 9,-216 14,-36 -14,-36" fill="url(#mapleNeck)" stroke="#4c3820" stroke-width="0.6" />
          <!-- Fret wires -->
          <line
            v-for="(fy, fi) in frets"
            :key="fi"
            :x1="-9 - (fy + 216) * 0.027"
            :y1="fy"
            :x2="9 + (fy + 216) * 0.027"
            :y2="fy"
            stroke="#8c7557"
            stroke-width="0.7"
          />
          <!-- Fretboard position dot inlays (3, 5, 7, 9, 12 double, 15) -->
          <g fill="#2b2116" opacity="0.72">
            <circle cx="0" cy="-185" r="1.5" />
            <circle cx="0" cy="-162.5" r="1.5" />
            <circle cx="0" cy="-142.5" r="1.5" />
            <circle cx="0" cy="-125" r="1.5" />
            <circle cx="-3.6" cy="-102.5" r="1.4" />
            <circle cx="3.6" cy="-102.5" r="1.4" />
            <circle cx="0" cy="-83" r="1.5" />
          </g>
          <!-- Bone nut -->
          <rect x="-9.2" y="-218" width="18.4" height="3" fill="#faf4e8" />

          <!-- Contoured Fender-style Headstock -->
          <path
            d="M -9,-218 L -11,-244 C -15,-257 -18,-274 -8,-282 C 2,-289 15,-279 12,-266 C 9,-256 6,-244 9,-218 Z"
            fill="url(#mapleNeck)"
            stroke="#5a4326"
            stroke-width="0.7"
          />
          <!-- 6 inline chrome tuning pegs -->
          <g fill="#d8dde2" stroke="#424a52" stroke-width="0.55">
            <rect x="-18" y="-228" width="6.5" height="3.2" rx="1" />
            <rect x="-19.5" y="-237" width="6.5" height="3.2" rx="1" />
            <rect x="-21" y="-246" width="6.5" height="3.2" rx="1" />
            <rect x="-21.5" y="-255" width="6.5" height="3.2" rx="1" />
            <rect x="-20.5" y="-264" width="6.5" height="3.2" rx="1" />
            <rect x="-18" y="-273" width="6.5" height="3.2" rx="1" />
          </g>
          <!-- Tuning posts -->
          <g fill="#5c646d">
            <circle cx="-6.5" cy="-226.4" r="1.2" />
            <circle cx="-6.8" cy="-235.4" r="1.2" />
            <circle cx="-7.1" cy="-244.4" r="1.2" />
            <circle cx="-7.3" cy="-253.4" r="1.2" />
            <circle cx="-7" cy="-262.4" r="1.2" />
            <circle cx="-6" cy="-271.4" r="1.2" />
          </g>

          <!-- Iconic Fiesta Red Stratocaster Double-Cutaway Body -->
          <path
            d="M -11,-42 C -17,-74 -34,-86 -43,-73 C -49,-64 -43,-42 -36,-25 C -44,-8 -54,18 -51,54 C -48,90 -24,108 1,108 C 28,108 53,90 54,52 C 55,20 43,-4 35,-18 C 43,-31 46,-49 38,-56 C 28,-64 16,-51 11,-40 Z"
            fill="url(#fenderRed)"
            stroke="#7d1b13"
            stroke-width="1.1"
          />
          <!-- Gloss contour highlight along upper waist -->
          <path
            d="M -39,-68 C -41,-56 -35,-36 -29,-22 C -38,-4 -45,22 -42,54 C -40,74 -29,88 -15,96"
            fill="none"
            stroke="#ff9e92"
            stroke-width="2"
            stroke-linecap="round"
            opacity="0.34"
          />

          <!-- Classic 3-ply Vintage White Pickguard -->
          <path
            d="M -12,-38 C -19,-54 -30,-60 -33,-52 C -36,-42 -26,-26 -24,-10 C -22,8 -27,26 -17,39 C -8,49 2,42 12,48 C 23,55 34,68 41,54 C 46,42 40,18 30,2 C 25,-6 24,-18 28,-29 C 31,-37 28,-43 22,-40 C 17,-37 14,-32 12,-38 Z"
            fill="#f7f1e3"
            stroke="#d4cbb8"
            stroke-width="0.9"
          />

          <!-- 3 Single-coil Pickups (bridge pickup authentically angled!) -->
          <g>
            <!-- Neck pickup -->
            <rect x="-15" y="-22" width="30" height="7.5" rx="3.5" fill="#fffaf0" stroke="#c8bfa9" stroke-width="0.7" />
            <g fill="#7c848c">
              <circle cx="-10" cy="-18.2" r="0.9" /><circle cx="-6" cy="-18.2" r="0.9" />
              <circle cx="-2" cy="-18.2" r="0.9" /><circle cx="2" cy="-18.2" r="0.9" />
              <circle cx="6" cy="-18.2" r="0.9" /><circle cx="10" cy="-18.2" r="0.9" />
            </g>
            <!-- Middle pickup -->
            <rect x="-15.5" y="2" width="31" height="7.5" rx="3.5" fill="#fffaf0" stroke="#c8bfa9" stroke-width="0.7" />
            <g fill="#7c848c">
              <circle cx="-10.5" cy="5.8" r="0.9" /><circle cx="-6.3" cy="5.8" r="0.9" />
              <circle cx="-2.1" cy="5.8" r="0.9" /><circle cx="2.1" cy="5.8" r="0.9" />
              <circle cx="6.3" cy="5.8" r="0.9" /><circle cx="10.5" cy="5.8" r="0.9" />
            </g>
            <!-- Slanted Bridge pickup -->
            <g transform="translate(0, 27) rotate(-10)">
              <rect x="-16" y="-3.8" width="32" height="7.6" rx="3.5" fill="#fffaf0" stroke="#c8bfa9" stroke-width="0.7" />
              <g fill="#7c848c">
                <circle cx="-10.8" cy="0" r="0.9" /><circle cx="-6.5" cy="0" r="0.9" />
                <circle cx="-2.2" cy="0" r="0.9" /><circle cx="2.2" cy="0" r="0.9" />
                <circle cx="6.5" cy="0" r="0.9" /><circle cx="10.8" cy="0" r="0.9" />
              </g>
            </g>
          </g>

          <!-- Chrome Tremolo Bridge & Vibrato Arm -->
          <rect x="-19" y="47" width="38" height="16" rx="2" fill="#d9dee3" stroke="#6c757d" stroke-width="0.8" />
          <line x1="-15" y1="53" x2="15" y2="53" stroke="#7c858e" stroke-width="1.2" />
          <!-- Vibrato whammy bar -->
          <path d="M 14 58 L 28 79 L 25 84" fill="none" stroke="#e2e6ea" stroke-width="2" stroke-linecap="round" />
          <line x1="27" y1="80.5" x2="24.5" y2="84.5" stroke="#faf4e8" stroke-width="3.2" stroke-linecap="round" />

          <!-- 3 Stratocaster Knobs + 5-way selector switch -->
          <circle cx="23" cy="24" r="4.1" fill="#faf4e8" stroke="#b9b09c" stroke-width="0.8" />
          <circle cx="27" cy="36" r="4.1" fill="#faf4e8" stroke="#b9b09c" stroke-width="0.8" />
          <circle cx="31" cy="48" r="4.1" fill="#faf4e8" stroke="#b9b09c" stroke-width="0.8" />
          <line x1="35" y1="24" x2="38" y2="39" stroke="#2c2a27" stroke-width="1.4" stroke-linecap="round" />
          <rect x="34.2" y="29" width="4.4" height="2.8" rx="0.8" fill="#faf4e8" stroke="#999" stroke-width="0.5" />

          <!-- Output jack boat -->
          <ellipse cx="26" cy="76" rx="4.2" ry="9" transform="rotate(24 26 76)" fill="#d5dade" stroke="#6c757d" stroke-width="0.7" />
          <circle cx="26" cy="76" r="2" fill="#2c3136" />

          <!-- 6 Individual Metallic Strings (animate when played!) -->
          <line
            v-for="st in guitarStrings"
            :key="st.idx"
            :x1="st.xNut"
            y1="-218"
            :x2="st.xBridge"
            y2="53"
            :stroke="activeString === st.idx ? '#f6d280' : '#f4f1ea'"
            :stroke-width="activeString === st.idx ? st.width + 0.85 : st.width"
            :opacity="activeString === st.idx ? 1 : 0.72"
            :class="{ 'is-plucked': activeString === st.idx }"
          />

          <!-- Subtle strap buttons -->
          <circle cx="-41" cy="-76" r="2.2" fill="#d8dde2" />
          <circle cx="1" cy="109.5" r="2.4" fill="#d8dde2" />
        </g>

        <!-- Minimalist editorial corner registration marks inside SVG -->
        <g class="geo-stroke" stroke-width="0.8" opacity="0.45" pointer-events="none">
          <path d="M 14 24 L 14 14 L 24 14" fill="none" />
          <path d="M 736 14 L 746 14 L 746 24" fill="none" />
          <path d="M 14 506 L 14 516 L 24 516" fill="none" />
          <path d="M 736 516 L 746 516 L 746 506" fill="none" />
        </g>
        <text x="734" y="34" text-anchor="end" class="svg-mono-tag">
          {{ isDark ? 'NIGHT · 23:42' : 'DAY · 16:15' }}
        </text>
        <text x="26" y="504" class="svg-mono-tag">48.8584° N · 2.2945° E</text>
        <text x="734" y="504" text-anchor="end" class="svg-mono-tag">FACGCE · OPEN</text>
      </g>
    </svg>

    <!-- Quiet museum curator caption bar directly under the canvas -->
    <figcaption class="sup-caption">
      <div class="sup-caption-main">
        <span class="sup-caption-code">{{ currentHint.code }}</span>
        <strong class="sup-caption-title">{{ currentHint.title }}</strong>
        <span class="sup-caption-detail">{{ currentHint.detail }}</span>
      </div>
      <button
        type="button"
        class="sup-caption-switch"
        @click="emit('toggle-mode')"
      >
        {{ isDark ? '☀ 切回白昼' : '☾ 唤醒夜空' }}
      </button>
    </figcaption>
  </figure>
</template>

<style scoped>
.sup-stage {
  margin: 0;
  border: 1px solid var(--dg-line);
  background: var(--dg-paper-alt);
  overflow: hidden;
  position: relative;
}

.sup-svg {
  display: block;
  width: 100%;
  height: auto;
  user-select: none;
}

/* Crossfade day / night layers */
.layer-night-fade {
  opacity: 0;
  transition: opacity 0.85s cubic-bezier(0.22, 1, 0.36, 1);
  pointer-events: none;
}

.sup-stage.is-night .layer-night-fade {
  opacity: 1;
}

.layer-day-only {
  opacity: 1;
  transition: opacity 0.8s cubic-bezier(0.22, 1, 0.36, 1);
}

.sup-stage.is-night .layer-day-only {
  opacity: 0;
  pointer-events: none;
}

/* Night-ONLY Suprematist rocket glides into diagonal orbit */
.rocket-layer {
  opacity: 0;
  transform: translate(-54px, 42px) scale(0.94);
  transition: opacity 0.9s ease, transform 1.05s cubic-bezier(0.22, 1, 0.36, 1);
  pointer-events: none;
}

.sup-stage.is-night .rocket-layer {
  opacity: 1;
  transform: translate(0, 0) scale(1);
  pointer-events: auto;
}

.sup-stage.is-night .rocket-float {
  animation: rocket-drift 7s ease-in-out infinite;
}

.sup-stage.is-night .rocket-thrust {
  transform-origin: 0 50px;
  animation: thrust-breathe 2.1s ease-in-out infinite;
}

/* Night-ONLY Lighthouse rises & illuminates */
.lighthouse-layer {
  opacity: 0;
  transform: translateY(18px);
  transition: opacity 0.95s ease 0.1s, transform 1.05s cubic-bezier(0.22, 1, 0.36, 1) 0.06s;
  pointer-events: none;
}

.sup-stage.is-night .lighthouse-layer {
  opacity: 1;
  transform: translateY(0);
  pointer-events: auto;
}

.sup-stage.is-night .beam-sweep {
  animation: beam-sweep 11s ease-in-out infinite;
}

.sup-stage.is-night .lantern-pulse {
  animation: lantern-pulse 4.5s ease-in-out infinite;
}

.sup-stage.is-night .sea-glint {
  animation: sea-shimmer 4s ease-in-out infinite;
}

/* Stars */
.sup-stage.is-night .star-twinkle {
  animation: twinkle 3.8s ease-in-out infinite;
}

/* Semantic theme-aware SVG colors */
.geo-stroke {
  stroke: #3c3730;
  opacity: 0.22;
  transition: stroke 0.7s ease, opacity 0.7s ease;
}

.sup-stage.is-night .geo-stroke {
  stroke: #b5c6da;
  opacity: 0.2;
}

.geo-bar {
  fill: #1c1a17;
  opacity: 0.85;
  transition: fill 0.7s ease, opacity 0.7s ease;
}

.sup-stage.is-night .geo-bar {
  fill: #efe7d6;
  opacity: 0.22;
}

.geo-accent-ochre {
  fill: #c28e3a;
  opacity: 0.72;
}

.window-stroke {
  stroke: #4c4338;
  opacity: 0.42;
  transition: stroke 0.7s ease, opacity 0.7s ease;
}

.sup-stage.is-night .window-stroke {
  stroke: #8fa6bf;
  opacity: 0.16;
}

.leaf-stroke {
  stroke: #4f6350;
  opacity: 0.78;
  transition: stroke 0.7s ease, opacity 0.7s ease;
}

.leaf-fill {
  fill: #596f59;
  opacity: 0.62;
  transition: fill 0.7s ease, opacity 0.7s ease;
}

.sup-stage.is-night .leaf-stroke,
.sup-stage.is-night .leaf-fill {
  opacity: 0.16;
}

.paris-stroke {
  stroke: #2a2621;
  transition: stroke 0.7s ease;
}

.paris-fill {
  fill: #2a2621;
  transition: fill 0.7s ease;
}

.sup-stage.is-night .paris-stroke {
  stroke: #b9c7d8;
}

.sup-stage.is-night .paris-fill {
  fill: #b9c7d8;
}

.louvre-grid {
  stroke: #3e4c56;
  opacity: 0.56;
  transition: stroke 0.7s ease, opacity 0.7s ease;
}

.sup-stage.is-night .louvre-grid {
  stroke: #f6d48a;
  opacity: 0.62;
}

.louvre-outline {
  stroke: #26231e;
  transition: stroke 0.7s ease;
}

.sup-stage.is-night .louvre-outline {
  stroke: #f4cc78;
}

.louvre-facet {
  fill: #24313b;
  opacity: 0.08;
  transition: fill 0.7s ease, opacity 0.7s ease;
}

.sup-stage.is-night .louvre-facet {
  fill: #0b1019;
  opacity: 0.24;
}

.horizon-line {
  stroke: #2f2a24;
  opacity: 0.55;
  transition: stroke 0.7s ease, opacity 0.7s ease;
}

.sup-stage.is-night .horizon-line {
  stroke: #9ab0c7;
  opacity: 0.36;
}

.svg-mono-tag {
  font-family: var(--dg-font-mono);
  font-size: 9.5px;
  letter-spacing: 0.12em;
  fill: #5a5248;
  opacity: 0.72;
  transition: fill 0.7s ease;
}

.sup-stage.is-night .svg-mono-tag {
  fill: #a7b8cb;
}

/* Interactive guitar */
.guitar-group {
  cursor: pointer;
  outline: none;
  transition: filter 0.25s ease;
}

.guitar-group:hover,
.guitar-group:focus-visible {
  filter: drop-shadow(0 0 14px rgba(226, 74, 59, 0.32));
}

.interactive-motif {
  cursor: default;
}

.ripple {
  transform-origin: 0 18px;
  animation: ripple-out 1.15s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.ripple.r2 {
  animation-delay: 0.18s;
}

/* Caption bar */
.sup-caption {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.62rem 0.95rem;
  border-top: 1px solid var(--dg-line);
  background: var(--dg-paper);
  font-size: 0.78rem;
  line-height: 1.4;
}

.sup-caption-main {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.35rem 0.65rem;
  min-width: 0;
}

.sup-caption-code {
  font-family: var(--dg-font-mono);
  font-size: 0.7rem;
  letter-spacing: 0.08em;
  color: var(--vp-c-brand-1);
  font-weight: 600;
}

.sup-caption-title {
  color: var(--vp-c-text-1);
  font-weight: 600;
}

.sup-caption-detail {
  color: var(--vp-c-text-2);
}

.sup-caption-switch {
  flex-shrink: 0;
  font-family: var(--dg-font-mono);
  font-size: 0.72rem;
  padding: 0.28rem 0.65rem;
  border: 1px solid var(--dg-line-strong);
  background: transparent;
  color: var(--vp-c-text-1);
  cursor: pointer;
  transition: border-color 0.2s, color 0.2s, background-color 0.2s;
}

.sup-caption-switch:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}

@keyframes beam-sweep {
  0% {
    transform: rotate(-11deg);
    opacity: 0.78;
  }
  50% {
    transform: rotate(9deg);
    opacity: 1;
  }
  100% {
    transform: rotate(-11deg);
    opacity: 0.78;
  }
}

@keyframes lantern-pulse {
  0%, 100% {
    opacity: 0.78;
  }
  50% {
    opacity: 1;
  }
}

@keyframes rocket-drift {
  0%, 100% {
    transform: translate(432px, 110px) rotate(58deg) scale(0.9);
  }
  50% {
    transform: translate(438px, 105px) rotate(58deg) scale(0.9);
  }
}

@keyframes thrust-breathe {
  0%, 100% {
    transform: scaleY(0.92);
    opacity: 0.85;
  }
  50% {
    transform: scaleY(1.1);
    opacity: 1;
  }
}

@keyframes twinkle {
  0%, 100% {
    opacity: 0.3;
  }
  50% {
    opacity: 1;
  }
}

@keyframes sea-shimmer {
  0%, 100% {
    opacity: 0.65;
  }
  50% {
    opacity: 1;
  }
}

@keyframes ripple-out {
  0% {
    transform: scale(0.5);
    opacity: 0.85;
  }
  100% {
    transform: scale(3.2);
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .rocket-float,
  .rocket-thrust,
  .beam-sweep,
  .lantern-pulse,
  .sea-glint,
  .star-twinkle,
  .ripple {
    animation: none !important;
  }
}

@media (max-width: 640px) {
  .sup-caption {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
