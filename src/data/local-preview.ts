import { content, type PortfolioContent } from './portfolio'

export const previewKey = 'portfolio-local-content'
const baseline = JSON.stringify(content)

export function readLocalPreview(): PortfolioContent {
  if (!import.meta.env.DEV) return content
  try {
    const raw = localStorage.getItem(previewKey)
    if (raw) {
      const saved = JSON.parse(raw) as { baseline?: string; content?: PortfolioContent }
      if (saved.baseline === baseline && saved.content &&
        Array.isArray(saved.content.projects) && Array.isArray(saved.content.skillGroups) &&
        Array.isArray(saved.content.research)) return saved.content
    }
  } catch {
    // The project file remains available if browser storage is unavailable.
  }
  return content
}

export function writeLocalPreview(next: PortfolioContent) {
  try {
    localStorage.setItem(previewKey, JSON.stringify({ baseline, content: next }))
    return true
  } catch {
    return false
  }
}
