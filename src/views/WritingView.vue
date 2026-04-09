<template>
  <TerminalWindow title="writing">
    <h2 class="page-title">WRITING</h2>

    <ContentEntries :entries="manifestEntries" @select="openDoc" />

    <DocumentViewer
      :open="viewerOpen"
      :title="activeEntry?.title ?? ''"
      :content="activeEntry?.content ?? ''"
      @close="viewerOpen = false"
    />
  </TerminalWindow>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import TerminalWindow from '../components/TerminalWindow.vue'
import DocumentViewer from '../components/DocumentViewer.vue'
import ContentEntries from '../components/ContentEntries.vue'
import { extractTitle } from '../utils/markdown'
import { writingManifest, type ContentEntry } from '../content/manifest'

interface WritingEntry {
  slug: string
  title: string
  content: string
  lastEdit: string
}

const modules = import.meta.glob('../content/writing/*.md', { eager: true, query: '?raw', import: 'default' })

const contentMap = new Map<string, string>()
const manifestEntries: ContentEntry[] = Object.entries(modules).map(([path, raw]) => {
  const slug = path.split('/').pop()!.replace(/\.md$/, '')
  const content = raw as string
  contentMap.set(slug, content)
  const manifest = writingManifest.find(m => m.slug === slug)
  return {
    slug,
    name: manifest?.name ?? extractTitle(content),
    lastEdit: manifest?.lastEdit ?? 'unknown',
  }
}).sort((a, b) => a.name.localeCompare(b.name))

const viewerOpen = ref(false)
const activeEntry = ref<WritingEntry | null>(null)

function openDoc(entry: ContentEntry) {
  activeEntry.value = {
    slug: entry.slug,
    title: entry.name,
    content: contentMap.get(entry.slug) ?? '',
    lastEdit: entry.lastEdit,
  }
  viewerOpen.value = true
}
</script>

<style scoped>
.page-title {
  font-family: var(--font-display);
  font-size: 22px;
  font-weight: 700;
  color: var(--accent);
  margin-bottom: 16px;
  text-shadow: var(--glow);
  letter-spacing: 2px;
}
</style>
