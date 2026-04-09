<template>
  <div v-if="open" class="modal-backdrop" @click.self="$emit('close')">
    <button v-if="hasPrev" class="nav-btn nav-prev" @click="$emit('prev')" title="Previous">&lt;</button>
    <div class="image-viewer">
      <div class="viewer-header">
        <span class="header-marker"></span>
        <span class="header-title">{{ title }}</span>
        <span class="header-counter" v-if="total > 1">{{ index + 1 }} / {{ total }}</span>
        <span class="header-status">VIEWING</span>
        <EvaButton variant="danger" @click="$emit('close')">CLOSE [X]</EvaButton>
      </div>
      <div class="viewer-stripe"></div>
      <div class="viewer-body">
        <iframe
          :src="embedUrl"
          class="viewer-iframe"
          frameborder="0"
          allowfullscreen
        ></iframe>
      </div>
      <div class="viewer-footer">
        <span class="footer-id">ART://{{ title.toUpperCase().replace(/\s+/g, '-') }}</span>
        <span class="footer-deco">
          <span class="deco-sq"></span>
          <span class="deco-sq filled"></span>
        </span>
      </div>
    </div>
    <button v-if="hasNext" class="nav-btn nav-next" @click="$emit('next')" title="Next">&gt;</button>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted } from 'vue'
import EvaButton from './EvaButton.vue'

const props = defineProps<{
  open: boolean
  title: string
  driveFileId: string
  index: number
  total: number
}>()

const emit = defineEmits<{
  close: []
  prev: []
  next: []
}>()

const hasPrev = computed(() => props.index > 0)
const hasNext = computed(() => props.index < props.total - 1)

const embedUrl = computed(() =>
  `https://drive.google.com/file/d/${props.driveFileId}/preview`
)

function onKey(e: KeyboardEvent) {
  if (!props.open) return
  if (e.key === 'ArrowLeft' && hasPrev.value) emit('prev')
  else if (e.key === 'ArrowRight' && hasNext.value) emit('next')
  else if (e.key === 'Escape') emit('close')
}

onMounted(() => window.addEventListener('keydown', onKey))
onUnmounted(() => window.removeEventListener('keydown', onKey))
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
  gap: 16px;
}

.nav-btn {
  background: var(--surface-raised);
  border: 1px solid var(--accent-dim);
  color: var(--accent);
  font-family: var(--font-mono);
  font-size: 20px;
  font-weight: 700;
  width: 40px;
  height: 40px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: all 0.1s;
}

.nav-btn:hover {
  background: var(--accent);
  color: var(--bg);
  box-shadow: var(--glow);
}

.header-counter {
  font-family: var(--font-mono);
  font-size: 9px;
  color: var(--text-dim);
  letter-spacing: 1px;
  flex-shrink: 0;
}

.image-viewer {
  background: var(--surface);
  border: 1px solid var(--accent-dim);
  width: 100%;
  max-width: 800px;
  max-height: 85vh;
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
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #000;
  min-height: 400px;
}

.viewer-iframe {
  width: 100%;
  height: 100%;
  min-height: 400px;
  border: none;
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
