<template>
  <div v-if="open" class="modal-backdrop" @click.self="$emit('close')">
    <div class="project-viewer">
      <div class="viewer-header">
        <span class="header-marker"></span>
        <span class="header-title">{{ project?.name ?? '' }}</span>
        <span class="header-status">VIEWING</span>
        <EvaButton variant="danger" @click="$emit('close')">CLOSE [X]</EvaButton>
      </div>
      <div class="viewer-stripe"></div>
      <div v-if="project" class="viewer-body">
        <img
          v-if="project.imageUrl"
          :src="project.imageUrl"
          :alt="project.name"
          class="viewer-image"
        />
        <div class="viewer-meta">
          <span class="meta-label">DATE</span>
          <span class="meta-value">{{ project.date }}</span>
        </div>
        <div v-if="renderedContent" class="viewer-desc" v-html="renderedContent"></div>
        <YouTubeEmbed v-if="project.videoUrl" :url="project.videoUrl" />
        <div class="viewer-links">
          <a
            v-if="project.link"
            :href="project.link"
            target="_blank"
            rel="noopener noreferrer"
            class="viewer-link"
          >
            <span class="link-dot"></span>
            PLAY / VIEW
          </a>
          <a
            v-if="project.repoUrl"
            :href="project.repoUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="viewer-link"
          >
            <span class="link-dot"></span>
            SOURCE
          </a>
        </div>
      </div>
      <div class="viewer-footer">
        <span class="footer-id">PRJ://{{ (project?.slug ?? '').toUpperCase() }}</span>
        <span class="footer-deco">
          <span class="deco-sq"></span>
          <span class="deco-sq filled"></span>
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import EvaButton from './EvaButton.vue'
import YouTubeEmbed from './YouTubeEmbed.vue'
import { renderMarkdown } from '../utils/markdown'
import type { ProjectEntry } from '../content/manifest'

const props = defineProps<{
  open: boolean
  project: ProjectEntry | null
  content: string
}>()

defineEmits<{
  close: []
}>()

const renderedContent = computed(() => props.content ? renderMarkdown(props.content) : '')
</script>

<style scoped>
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.75);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 40px;
}

.project-viewer {
  background: var(--surface);
  border: 1px solid var(--accent-dim);
  width: 100%;
  max-width: 640px;
  max-height: 80vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-shadow:
    0 0 1px rgba(255, 102, 0, 0.3),
    0 0 20px rgba(255, 102, 0, 0.08),
    0 4px 24px rgba(0, 0, 0, 0.6);
}

.viewer-header {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  background: var(--surface-raised);
  border-bottom: 1px solid var(--border);
  flex-shrink: 0;
  user-select: none;
}

.header-marker {
  width: 8px;
  height: 8px;
  background: var(--accent);
  flex-shrink: 0;
  box-shadow: var(--glow);
}

.header-title {
  flex: 1;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 14px;
  color: var(--accent);
  text-transform: uppercase;
  letter-spacing: 1px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.header-status {
  font-size: 9px;
  letter-spacing: 1px;
  color: var(--accent);
  border: 1px solid var(--accent-dim);
  padding: 2px 8px;
  font-weight: 600;
  flex-shrink: 0;
}

.viewer-stripe {
  height: 3px;
  background: repeating-linear-gradient(
    90deg,
    var(--accent) 0px,
    var(--accent) 8px,
    transparent 8px,
    transparent 12px
  );
  opacity: 0.4;
}

.viewer-body {
  padding: 24px 28px;
  overflow-y: auto;
  flex: 1;
}

.viewer-image {
  width: 100%;
  height: auto;
  display: block;
  border: 1px solid var(--border);
  margin-bottom: 16px;
}

.viewer-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 14px;
}

.meta-label {
  font-family: var(--font-display);
  font-size: 9px;
  font-weight: 700;
  color: var(--text-dim);
  letter-spacing: 2px;
  text-transform: uppercase;
}

.meta-value {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--accent);
}

.viewer-desc {
  color: var(--text);
  font-size: 13px;
  line-height: 1.75;
  margin-bottom: 16px;
}

.viewer-desc :deep(h1) {
  display: none;
}

.viewer-desc :deep(p) {
  margin-bottom: 10px;
}

.viewer-desc :deep(code) {
  font-family: var(--font-mono);
  font-size: 12px;
  background: var(--surface-raised);
  padding: 1px 5px;
  border: 1px solid var(--border);
  color: var(--accent);
}

.viewer-desc :deep(pre) {
  background: var(--surface-raised);
  border: 1px solid var(--border);
  padding: 12px 16px;
  overflow-x: auto;
  margin-bottom: 12px;
}

.viewer-desc :deep(pre code) {
  background: none;
  border: none;
  padding: 0;
}

.viewer-links {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin-top: 8px;
}

.viewer-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: var(--font-display);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 1px;
  color: var(--accent);
  text-decoration: none;
  padding: 5px 12px;
  border: 1px solid var(--accent-dim);
  transition: all 0.1s;
}

.viewer-link:hover {
  background: var(--accent);
  color: var(--bg);
  box-shadow: var(--glow);
}

.link-dot {
  width: 5px;
  height: 5px;
  background: var(--accent-dim);
  transition: background 0.1s;
}

.viewer-link:hover .link-dot {
  background: var(--bg);
}

.viewer-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 14px;
  background: var(--surface-raised);
  border-top: 1px solid var(--border);
  flex-shrink: 0;
}

.footer-id {
  font-family: var(--font-mono);
  font-size: 9px;
  color: var(--text-dim);
  letter-spacing: 1px;
}

.footer-deco {
  display: flex;
  gap: 3px;
}

.deco-sq {
  width: 6px;
  height: 6px;
  border: 1px solid var(--accent-dim);
}

.deco-sq.filled {
  background: var(--accent-dim);
}
</style>
