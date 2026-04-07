<template>
  <TerminalWindow title="writing">
    <h2 class="page-title">Writing</h2>

    <div class="file-list">
      <button
        v-for="entry in entries"
        :key="entry.slug"
        class="file-row"
        @click="openDoc(entry)"
      >
        <svg class="file-row-icon" viewBox="0 0 16 16" width="16" height="16" fill="currentColor">
          <path d="M3.5 1A1.5 1.5 0 002 2.5v11A1.5 1.5 0 003.5 15h9a1.5 1.5 0 001.5-1.5V5.621a1 1 0 00-.293-.707l-3.621-3.621A1 1 0 009.379 1H3.5zM4 4h4v3h3v6H4V4z"/>
        </svg>
        <div class="file-row-info">
          <span class="file-row-name">{{ entry.title }}</span>
          <span class="file-row-meta">{{ entry.slug }}.md</span>
        </div>
      </button>
    </div>

    <p v-if="entries.length === 0" class="empty-note">No writing yet.</p>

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
  font-size: 18px;
  font-weight: 600;
  color: var(--accent);
  margin-bottom: 16px;
  text-shadow: var(--glow);
}

.file-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.file-row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 12px;
  background: transparent;
  border: 1px solid transparent;
  border-radius: var(--radius-sm);
  cursor: pointer;
  text-align: left;
  color: var(--text);
  font-family: inherit;
  font-size: 13px;
  transition: background 0.12s, border-color 0.12s;
  width: 100%;
}

.file-row:hover {
  background: var(--surface-raised);
  border-color: var(--border);
  box-shadow: var(--glow);
}

.file-row-icon {
  color: var(--accent);
  flex-shrink: 0;
}

.file-row-info {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.file-row-name {
  font-weight: 500;
  color: var(--accent);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.file-row-meta {
  font-size: 11px;
  color: var(--text-dim);
  margin-top: 1px;
}

.empty-note {
  color: var(--text-dim);
  font-size: 13px;
  font-style: italic;
  padding: 20px 0;
  text-align: center;
}
</style>
