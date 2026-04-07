import { marked } from 'marked'

export function renderMarkdown(src: string): string {
  return marked.parse(src, { async: false }) as string
}

/** Extract the first h1 from markdown source as a title */
export function extractTitle(src: string): string {
  const match = src.match(/^#\s+(.+)$/m)
  return match ? match[1].trim() : 'Untitled'
}
