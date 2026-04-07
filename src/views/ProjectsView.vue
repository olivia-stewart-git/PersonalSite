<template>
  <TerminalWindow title="projects">
    <h2 class="page-title">PROJECTS</h2>
    <div class="empty-state">
      <span class="empty-marker"></span>
      <p class="empty-text">// NO DATA IN SECTOR</p>
      <p class="empty-sub">PROJECT ARCHIVES PENDING UPLOAD</p>
    </div>
  </TerminalWindow>
</template>

<script setup lang="ts">
import TerminalWindow from '../components/TerminalWindow.vue'
</script>

<style scoped>
.page-title {
  font-family: var(--font-display);
  font-size: 22px;
  font-weight: 700;
  color: var(--accent);
  margin-bottom: 24px;
  text-shadow: var(--glow);
  letter-spacing: 2px;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 48px 0;
  gap: 10px;
}

.empty-marker {
  width: 24px;
  height: 24px;
  border: 2px solid var(--border-light);
  margin-bottom: 8px;
}

.empty-text {
  color: var(--text-dim);
  font-size: 12px;
  letter-spacing: 1px;
}

.empty-sub {
  color: var(--text-dim);
  font-size: 10px;
  letter-spacing: 1px;
  opacity: 0.6;
}
</style>
