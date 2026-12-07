import { createContentLoader } from 'vitepress'

export interface EssayItem {
  title: string
  url: string
  date: number
  dateText: string
  year: string
  tags: string[]
  summary: string
  readingTime: number
}

declare const data: EssayItem[]
export { data }

function estimateReadingMinutes(markdown?: string): number {
  if (!markdown) return 1
  const body = markdown.replace(/^---[\s\S]*?---/, '').trim()
  const cjkCount = (body.match(/[\u4e00-\u9fff]/g) || []).length
  const wordCount = (body.replace(/[\u4e00-\u9fff]/g, ' ').match(/[A-Za-z0-9_]+/g) || []).length
  const total = cjkCount + wordCount * 1.2
  return Math.max(1, Math.ceil(total / 350))
}

function formatDate(raw: unknown): { timestamp: number; text: string; year: string } {
  if (!raw) {
    return { timestamp: 0, text: '未注明日期', year: '未归档' }
  }
  const d = raw instanceof Date ? raw : new Date(String(raw))
  if (Number.isNaN(d.getTime())) {
    return { timestamp: 0, text: String(raw), year: '未归档' }
  }
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return {
    timestamp: d.getTime(),
    text: `${y}-${m}-${day}`,
    year: String(y)
  }
}

export default createContentLoader('essays/*.md', {
  includeSrc: true,
  transform(rawData): EssayItem[] {
    return rawData
      .filter((page) => {
        if (page.url === '/essays/' || page.url === '/essays/index.html') return false
        if (page.frontmatter?.draft === true) return false
        return true
      })
      .map((page) => {
        const fm = page.frontmatter || {}
        const parsed = formatDate(fm.date)
        const tags = Array.isArray(fm.tags)
          ? fm.tags.map((t) => String(t).trim()).filter(Boolean)
          : typeof fm.tags === 'string'
            ? fm.tags
                .split(',')
                .map((t) => t.trim())
                .filter(Boolean)
            : []

        const fallbackTitle = page.url.split('/').filter(Boolean).pop() || '无标题'
        return {
          title: typeof fm.title === 'string' && fm.title.trim() ? fm.title.trim() : fallbackTitle,
          url: page.url,
          date: parsed.timestamp,
          dateText: parsed.text,
          year: parsed.year,
          tags,
          summary: typeof fm.summary === 'string' ? fm.summary.trim() : '',
          readingTime: estimateReadingMinutes(page.src)
        }
      })
      .sort((a, b) => b.date - a.date)
  }
})
