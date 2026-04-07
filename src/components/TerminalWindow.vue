<template>
  <div class="os-window">
    <div class="title-bar">
      <div class="title-bar-buttons">
        <span class="btn btn-close"></span>
        <span class="btn btn-min"></span>
        <span class="btn btn-max"></span>
      </div>
      <div class="title-bar-text">{{ title }}</div>
      <div class="title-bar-spacer"></div>
    </div>
    <div class="window-body">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title: string
}>()
</script>

<style scoped>
.os-window {
  background: var(--surface);
  border: 1px solid var(--border-light);
  border-radius: var(--radius);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 720px;
  max-height: 100%;
  box-shadow:
    0 0 1px rgba(51, 255, 51, 0.2),
    0 0 12px rgba(51, 255, 51, 0.05);
}

.title-bar {
  display: flex;
  align-items: center;
  background: var(--titlebar-bg);
  padding: 10px 14px;
  gap: 12px;
  border-bottom: 1px solid var(--border);
  flex-shrink: 0;
  user-select: none;
}

.title-bar-buttons {
  display: flex;
  gap: 7px;
}

.btn {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  display: inline-block;
}
.btn-close { background: var(--btn-close); }
.btn-min   { background: var(--btn-min); }
.btn-max   { background: var(--btn-max); }

.title-bar-text {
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

.title-bar-spacer {
  width: 54px;
  flex-shrink: 0;
}

.window-body {
  padding: 20px 24px;
  overflow-y: auto;
  flex: 1;
}
</style>
