<template>
  <div class="eva-panel">
    <div class="panel-header">
      <div class="header-left">
        <span class="header-marker"></span>
        <span class="header-title">{{ title.toUpperCase() }}</span>
      </div>
      <div class="header-right">
        <span class="header-status">ACTIVE</span>
      </div>
    </div>
    <div class="panel-stripe"></div>
    <div class="panel-body">
      <slot />
    </div>
    <div class="panel-footer">
      <span class="footer-id">SEC-{{ sectionId }}</span>
      <span class="footer-dots">■ ■ ■</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  title: string
}>()

const sectionId = computed(() => {
  let hash = 0
  for (let i = 0; i < props.title.length; i++) {
    hash = ((hash << 5) - hash) + props.title.charCodeAt(i)
    hash |= 0
  }
  return String(Math.abs(hash) % 10000).padStart(4, '0')
})
</script>

<style scoped>
.eva-panel {
  background: var(--surface);
  border: 1px solid var(--border-light);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 720px;
  max-height: 100%;
  box-shadow:
    0 0 1px rgba(255, 102, 0, 0.3),
    inset 0 0 30px rgba(0, 0, 0, 0.5);
}

.panel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: var(--titlebar-bg);
  padding: 10px 16px;
  border-bottom: 1px solid var(--border);
  flex-shrink: 0;
  user-select: none;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 10px;
}

.header-marker {
  width: 8px;
  height: 8px;
  background: var(--accent);
  box-shadow: var(--glow);
}

.header-title {
  font-family: var(--font-display);
  font-size: 14px;
  font-weight: 700;
  color: var(--accent);
  letter-spacing: 2px;
  text-shadow: var(--glow);
}

.header-right {
  display: flex;
  align-items: center;
}

.header-status {
  font-family: var(--font-mono);
  font-size: 9px;
  color: var(--accent-dim);
  letter-spacing: 2px;
  padding: 2px 8px;
  border: 1px solid var(--accent-dim);
}

.panel-stripe {
  background: repeating-linear-gradient(
    -45deg,
    var(--accent) 0px,
    var(--accent) 3px,
    transparent 3px,
    transparent 7px
  );
  height: 2px;
  opacity: 0.4;
}

.panel-body {
  padding: 20px 24px;
  overflow-y: auto;
  flex: 1;
}

.panel-footer {
  display: flex;
  justify-content: space-between;
  padding: 6px 16px;
  border-top: 1px solid var(--border);
  background: var(--titlebar-bg);
  user-select: none;
}

.footer-id {
  font-family: var(--font-mono);
  font-size: 9px;
  color: var(--text-dim);
  letter-spacing: 1px;
}

.footer-dots {
  font-size: 8px;
  color: var(--accent-dim);
  letter-spacing: 4px;
}
</style>
