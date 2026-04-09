<template>
  <div class="content-entries">
    <button
      v-for="entry in entries"
      :key="entry.slug"
      class="entry-row"
      @click="$emit('select', entry)"
    >
      <span class="entry-indicator"></span>
      <div class="entry-info">
        <span class="entry-name">{{ entry.name }}</span>
        <span class="entry-meta">
          <span>{{ entry.slug }}.md</span>
          <span class="entry-date">{{ entry.lastEdit }}</span>
        </span>
      </div>
    </button>
    <p v-if="entries.length === 0" class="empty-note">// NO ENTRIES FOUND</p>
  </div>
</template>

<script setup lang="ts">
import type { ContentEntry } from '../content/manifest'

defineProps<{
  entries: ContentEntry[]
}>()

defineEmits<{
  select: [entry: ContentEntry]
}>()
</script>

<style scoped>
.content-entries {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.entry-row {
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

.entry-row:hover {
  background: var(--accent-subtle);
  border-color: var(--border);
  border-left-color: var(--accent);
  box-shadow: var(--glow);
}

.entry-indicator {
  width: 6px;
  height: 6px;
  background: var(--accent-dim);
  flex-shrink: 0;
  transition: background 0.1s;
}

.entry-row:hover .entry-indicator {
  background: var(--accent);
  box-shadow: var(--glow);
}

.entry-info {
  display: flex;
  flex-direction: column;
  min-width: 0;
  flex: 1;
}

.entry-name {
  font-family: var(--font-display);
  font-weight: 600;
  color: var(--accent);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  letter-spacing: 0.5px;
}

.entry-meta {
  display: flex;
  justify-content: space-between;
  font-size: 10px;
  color: var(--text-dim);
  margin-top: 2px;
  letter-spacing: 0.5px;
}

.entry-date {
  font-family: var(--font-mono);
  color: var(--text-dim);
  font-size: 10px;
}

.empty-note {
  color: var(--text-dim);
  font-size: 11px;
  letter-spacing: 1px;
  padding: 24px 0;
  text-align: center;
}
</style>
