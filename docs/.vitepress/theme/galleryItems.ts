export interface GalleryItem {
  /** 唯一标识 */
  id: string
  /** 美术馆编目号 */
  catalog: string
  /** 作品 / 照片标题 */
  title: string
  /** 简短副标题或英文注脚 */
  subtitle: string
  /** 分类（会自动生成展厅筛选标签） */
  category: string
  /** 图片路径：放在 docs/public/gallery/ 下，写 "/gallery/文件名.jpg" */
  src: string
  /** 拍摄或收录时间 */
  date: string
  /** 地点 / 媒介说明 */
  meta: string
  /** 灯箱详情里的随笔短注 */
  note: string
  /** 可选："wide" 在桌面端占两列，适合横幅摄影 */
  span?: 'wide' | 'normal'
  /** 是否为初始示例展品（替换为你自己的照片后改为 false 或删除即可） */
  isSample?: boolean
}

/**
 * 私人图片展厅清单
 *
 * 新增自己的照片只需两步：
 * 1. 把图片放进 docs/public/gallery/（推荐压缩为 JPG 或 WebP，单张 500KB 以内加载最快）
 * 2. 在下面数组里新增一条对象，保存并 git push 即可自动更新首页与 /gallery/ 展厅页。
 */
export const galleryItems: GalleryItem[] = [
  {
    id: 'paris-dusk',
    catalog: 'EX-01',
    title: '蓝调时刻的玻璃与铁骨',
    subtitle: 'Louvre Pyramid & Eiffel Tower',
    category: '建筑',
    src: '/gallery/ex-04-paris.svg',
    date: '2026',
    meta: 'Paris · 48.8606° N',
    note: '白昼映着巴黎的天光，天暗之后，卢浮宫金字塔从内部亮起琥珀微光，远处的铁塔退成一枚细长的标点。',
    span: 'wide',
    isSample: true
  },
  {
    id: 'red-fender',
    catalog: 'EX-02',
    title: '午后四点的 Fiesta Red',
    subtitle: 'Open Tuning · FACGCE',
    category: '音乐',
    src: '/gallery/ex-01-fender.svg',
    date: '2026',
    meta: '35mm Tone · Midwest Emo',
    note: '靠在窗边的红色 Fender，开放调弦里带着一点迟到的秋天和没说出口的话。',
    isSample: true
  },
  {
    id: 'suprematist-orbit',
    catalog: 'EX-03',
    title: '红色楔形与失重轨道',
    subtitle: 'Suprematist Rocket Study',
    category: '几何',
    src: '/gallery/ex-02-suprematism.svg',
    date: '2026',
    meta: 'Night Edition · Lithograph',
    note: '借苏联至上主义的红三角、黑方块与细轨道线，把向夜空出走的冲动压缩成几道干净的几何。',
    isSample: true
  },
  {
    id: 'to-the-lighthouse',
    catalog: 'EX-04',
    title: '第三道光',
    subtitle: 'After Virginia Woolf',
    category: '文学',
    src: '/gallery/ex-03-lighthouse.svg',
    date: '2026',
    meta: 'Hebrides · Night Beam',
    note: '“窗”是白昼，“时间流逝”之后，海上只剩下灯塔一明一暗的金色长束。',
    isSample: true
  },
  {
    id: 'speak-room',
    catalog: 'EX-05',
    title: '说吧，房间',
    subtitle: 'Southern Window & Fern',
    category: '文学',
    src: '/gallery/ex-05-room.svg',
    date: '2026',
    meta: 'Analog Still · Daylight',
    note: '潮润的南方午后、轻晃的纱帘、玻璃瓶里的蕨叶与摊开的空白页——读林白时浮现的房间光线。',
    isSample: true
  }
]
