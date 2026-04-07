<template>
  <div v-if="open" class="modal-backdrop" @click.self="$emit('close')">
    <div class="doc-viewer">
      <div class="doc-header">
        <span class="header-marker"></span>
        <span class="header-title">{{ title }}</span>
        <span class="header-status">VIEWING</span>
        <button class="close-btn" @click="$emit('close')">CLOSE [X]</button>
      </div>
      <div class="doc-stripe"></div>
      <div class="doc-body" v-html="renderedContent"></div>
      <div class="doc-footer">
        <span class="footer-id">DOC://{{ title.toUpperCase().replace(/\s+/g, '-') }}</span>
        <span class="footer-deco">
          <span class="deco-sq"></span>
          <span class="deco-sq filled"></span>
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { renderMarkdown } from "../utils/markdown";

const props = defineProps<{
  open: boolean;
  title: string;
  content: string;
}>();

defineEmits<{
  close: [];
}>();

const renderedContent = computed(() => renderMarkdown(props.content));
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

.doc-viewer {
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

.doc-header {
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

.close-btn {
  background: none;
  border: 1px solid var(--red);
  color: var(--red);
  font-family: var(--font-mono);
  font-size: 9px;
  letter-spacing: 1px;
  padding: 3px 10px;
  cursor: pointer;
  transition: all 0.1s;
  flex-shrink: 0;
}

.close-btn:hover {
  background: var(--red);
  color: var(--bg);
}

.doc-stripe {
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

.doc-body {
  padding: 28px 32px;
  overflow-y: auto;
  flex: 1;
  line-height: 1.75;
  color: var(--text);
  font-size: 14px;
}

.doc-body :deep(h1) {
  font-family: var(--font-display);
  font-size: 22px;
  font-weight: 700;
  color: var(--accent);
  margin-bottom: 16px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--border);
  text-shadow: var(--glow);
  letter-spacing: 1px;
}

.doc-body :deep(h2) {
  font-family: var(--font-display);
  font-size: 17px;
  font-weight: 700;
  color: var(--accent);
  margin-top: 20px;
  margin-bottom: 8px;
  letter-spacing: 0.5px;
}

.doc-body :deep(h3) {
  font-family: var(--font-display);
  font-size: 14px;
  font-weight: 600;
  color: var(--accent);
  margin-top: 16px;
  margin-bottom: 6px;
}

.doc-body :deep(p) {
  margin-bottom: 12px;
}

.doc-body :deep(hr) {
  border: none;
  border-top: 1px solid var(--border);
  margin: 20px 0;
}

.doc-body :deep(code) {
  background: var(--surface-raised);
  padding: 1px 5px;
  font-family: var(--font-mono);
  font-size: 12px;
}

.doc-body :deep(strong) {
  color: var(--accent);
  font-weight: 600;
}

.doc-footer {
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

/* Transition — use :global so classes work inside Teleport */
:global(.modal-enter-active),
:global(.modal-leave-active) {
  transition: opacity 0.15s ease;
}
:global(.modal-enter-active) .doc-viewer,
:global(.modal-leave-active) .doc-viewer {
  transition:
    transform 0.15s ease,
    opacity 0.15s ease;
}
:global(.modal-enter-from),
:global(.modal-leave-to) {
  opacity: 0;
}
:global(.modal-enter-from) .doc-viewer,
:global(.modal-leave-to) .doc-viewer {
  transform: scale(0.97) translateY(8px);
  opacity: 0;
}
</style>
