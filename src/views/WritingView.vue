<template>
  <TerminalWindow title="writing">
    <h2 class="page-title">WRITING</h2>

    <div class="file-list">
      <button
        v-for="entry in entries"
        :key="entry.slug"
        class="file-row"
        @click="openDoc(entry)"
      >
        <span class="file-indicator"></span>
        <div class="file-row-info">
          <span class="file-row-name">{{ entry.title }}</span>
          <span class="file-row-meta">{{ entry.slug }}.md</span>
        </div>
      </button>
    </div>

    <p v-if="entries.length === 0" class="empty-note">// NO LOG ENTRIES FOUND</p>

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
import { extractTitle } from '../utils/markdown'

interface WritingEntry {
  slug: string
  title: string
  content: string
}

const modules = import.meta.glob('../content/writing/*.md', { eager: true, query: '?raw', import: 'default' })

const entries: WritingEntry[] = Object.entries(modules).map(([path, raw]) => {
  const slug = path.split('/').pop()!.replace(/\.md$/, '')
  const content = raw as string
  return {
    slug,
    title: extractTitle(content),
    content,
  }
}).sort((a, b) => a.title.localeCompare(b.title))

const viewerOpen = ref(false)
const activeEntry = ref<WritingEntry | null>(null)

function openDoc(entry: WritingEntry) {
  activeEntry.value = entry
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

.file-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.file-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 14px;
  background: transparent;
  border: 1px solid transparent;
  border-left: 3px solid transparent;
  cursor: pointer;
  text-align: left;
  color: var(--text);
  font-family: inherit;
  font-size: 13px;
  transition: all 0.1s;
  width: 100%;
}

.file-row:hover {
  background: var(--accent-subtle);
  border-color: var(--border);
  border-left-color: var(--accent);
  box-shadow: var(--glow);
}

.file-indicator {
  width: 6px;
  height: 6px;
  background: var(--accent-dim);
  flex-shrink: 0;
  transition: background 0.1s;
}

.file-row:hover .file-indicator {
  background: var(--accent);
  box-shadow: var(--glow);
}

.file-row-info {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.file-row-name {
  font-family: var(--font-display);
  font-weight: 600;
  color: var(--accent);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  letter-spacing: 0.5px;
}

.file-row-meta {
  font-size: 10px;
  color: var(--text-dim);
  margin-top: 2px;
  letter-spacing: 0.5px;
}

.empty-note {
  color: var(--text-dim);
  font-size: 11px;
  letter-spacing: 1px;
  padding: 24px 0;
  text-align: center;
}
</style>
