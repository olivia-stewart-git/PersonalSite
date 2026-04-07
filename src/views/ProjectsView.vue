<template>
  <TerminalWindow title="projects">
    <h2 class="page-title">Projects</h2>
    <div class="empty-state">
      <svg viewBox="0 0 16 16" width="32" height="32" fill="currentColor" class="empty-icon">
        <path d="M1.5 1A1.5 1.5 0 000 2.5v11A1.5 1.5 0 001.5 15h13a1.5 1.5 0 001.5-1.5v-9A1.5 1.5 0 0014.5 4H7.71a1 1 0 01-.7-.29L5.59 2.29a1 1 0 00-.7-.29H1.5z"/>
      </svg>
      <p class="empty-text">This folder is empty.</p>
      <p class="empty-sub">Projects coming soon.</p>
    </div>
  </TerminalWindow>
</template>

<script setup lang="ts">
import TerminalWindow from '../components/TerminalWindow.vue'
</script>

<style scoped>
.page-title {
  font-size: 18px;
  font-weight: 600;
  color: var(--accent);
  margin-bottom: 24px;
  text-shadow: var(--glow);
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px 0;
  gap: 8px;
}

.empty-icon {
  color: var(--border-light);
  margin-bottom: 8px;
}

.empty-text {
  color: var(--text-dim);
  font-size: 14px;
}

.empty-sub {
  color: var(--text-dim);
  font-size: 12px;
  opacity: 0.7;
}
</style>
