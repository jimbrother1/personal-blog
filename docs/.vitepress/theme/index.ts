import { h } from 'vue'
import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import EssayList from './components/EssayList.vue'
import EssayMeta from './components/EssayMeta.vue'
import GiscusComment from './components/GiscusComment.vue'
import HomeCanvas from './components/HomeCanvas.vue'
import PhotoGallery from './components/PhotoGallery.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'doc-before': () => h(EssayMeta),
      'doc-after': () => h(GiscusComment)
    })
  },
  enhanceApp({ app }) {
    app.component('EssayList', EssayList)
    app.component('HomeCanvas', HomeCanvas)
    app.component('PhotoGallery', PhotoGallery)
  }
} satisfies Theme
