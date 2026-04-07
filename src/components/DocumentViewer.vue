<template>
  <div v-if="open" class="modal-backdrop" @click.self="$emit('close')">
    <div class="doc-viewer">
      <div class="doc-titlebar">
        <div class="doc-titlebar-buttons">
          <button class="btn btn-close" @click="$emit('close')"></button>
          <span class="btn btn-min"></span>
          <span class="btn btn-max"></span>
        </div>
        <div class="doc-titlebar-text">{{ title }}</div>
        <div class="doc-titlebar-spacer"></div>
      </div>
      <div class="doc-body" v-html="renderedContent"></div>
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
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 40px;
}

.doc-viewer {
  background: var(--surface);
  border: 1px solid var(--border-light);
  border-radius: var(--radius);
  width: 100%;
  max-width: 640px;
  max-height: 80vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-shadow:
    0 0 1px rgba(51, 255, 51, 0.2),
    0 0 20px rgba(51, 255, 51, 0.06),
    0 4px 24px rgba(0, 0, 0, 0.5);
}

.doc-titlebar {
  display: flex;
  align-items: center;
  background: var(--titlebar-bg);
  padding: 10px 14px;
  gap: 12px;
  border-bottom: 1px solid var(--border);
  flex-shrink: 0;
  user-select: none;
}

.doc-titlebar-buttons {
  display: flex;
  gap: 7px;
}

.btn {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  display: inline-block;
  border: none;
  padding: 0;
  cursor: default;
}
.btn-close {
  background: var(--btn-close);
  cursor: pointer;
}
.btn-close:hover {
  filter: brightness(1.2);
}
.btn-min {
  background: var(--btn-min);
}
.btn-max {
  background: var(--btn-max);
}

.doc-titlebar-text {
  flex: 1;
  text-align: center;
  color: var(--accent-dim);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.5px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.doc-titlebar-spacer {
  width: 54px;
  flex-shrink: 0;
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
  font-size: 20px;
  font-weight: 600;
  color: var(--accent);
  margin-bottom: 16px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--border);
  text-shadow: var(--glow);
}

.doc-body :deep(h2) {
  font-size: 16px;
  font-weight: 600;
  color: var(--accent);
  margin-top: 20px;
  margin-bottom: 8px;
}

.doc-body :deep(h3) {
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
  border-radius: 3px;
  font-family: var(--font-mono);
  font-size: 12px;
}

.doc-body :deep(strong) {
  color: var(--accent);
  font-weight: 600;
}

/* Transition — use :global so classes work inside Teleport */
:global(.modal-enter-active),
:global(.modal-leave-active) {
  transition: opacity 0.2s ease;
}
:global(.modal-enter-active) .doc-viewer,
:global(.modal-leave-active) .doc-viewer {
  transition:
    transform 0.2s ease,
    opacity 0.2s ease;
}
:global(.modal-enter-from),
:global(.modal-leave-to) {
  opacity: 0;
}
:global(.modal-enter-from) .doc-viewer,
:global(.modal-leave-to) .doc-viewer {
  transform: scale(0.95) translateY(10px);
  opacity: 0;
}
</style>
