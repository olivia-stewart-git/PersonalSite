<template>
  <div class="desktop">
    <!-- Sidebar file browser -->
    <aside class="sidebar">
      <div class="sidebar-header">
        <svg class="sidebar-icon" viewBox="0 0 16 16" width="14" height="14" fill="currentColor">
          <path d="M1.5 1A1.5 1.5 0 000 2.5v11A1.5 1.5 0 001.5 15h13a1.5 1.5 0 001.5-1.5v-9A1.5 1.5 0 0014.5 4H7.71a1 1 0 01-.7-.29L5.59 2.29a1 1 0 00-.7-.29H1.5z"/>
        </svg>
        <span class="sidebar-title">arkle.me</span>
      </div>
      <nav class="file-tree">
        <router-link to="/" class="file-item" exact-active-class="active">
          <svg class="file-icon" viewBox="0 0 16 16" width="14" height="14" fill="currentColor">
            <path d="M3.5 1A1.5 1.5 0 002 2.5v11A1.5 1.5 0 003.5 15h9a1.5 1.5 0 001.5-1.5V5.621a1 1 0 00-.293-.707l-3.621-3.621A1 1 0 009.379 1H3.5zM4 4h4v3h3v6H4V4z"/>
          </svg>
          <span>home</span>
        </router-link>
        <router-link to="/projects" class="file-item" active-class="active">
          <svg class="file-icon" viewBox="0 0 16 16" width="14" height="14" fill="currentColor">
            <path d="M1.5 1A1.5 1.5 0 000 2.5v11A1.5 1.5 0 001.5 15h13a1.5 1.5 0 001.5-1.5v-9A1.5 1.5 0 0014.5 4H7.71a1 1 0 01-.7-.29L5.59 2.29a1 1 0 00-.7-.29H1.5z"/>
          </svg>
          <span>projects</span>
        </router-link>
        <router-link to="/art" class="file-item" active-class="active">
          <svg class="file-icon" viewBox="0 0 16 16" width="14" height="14" fill="currentColor">
            <path d="M1.5 1A1.5 1.5 0 000 2.5v11A1.5 1.5 0 001.5 15h13a1.5 1.5 0 001.5-1.5v-9A1.5 1.5 0 0014.5 4H7.71a1 1 0 01-.7-.29L5.59 2.29a1 1 0 00-.7-.29H1.5z"/>
          </svg>
          <span>art</span>
        </router-link>
        <router-link to="/writing" class="file-item" active-class="active">
          <svg class="file-icon" viewBox="0 0 16 16" width="14" height="14" fill="currentColor">
            <path d="M3.5 1A1.5 1.5 0 002 2.5v11A1.5 1.5 0 003.5 15h9a1.5 1.5 0 001.5-1.5V5.621a1 1 0 00-.293-.707l-3.621-3.621A1 1 0 009.379 1H3.5zM4 4h4v3h3v6H4V4z"/>
          </svg>
          <span>writing</span>
        </router-link>
      </nav>
      <div class="sidebar-footer">
        <span class="clock">{{ time }}</span>
      </div>
    </aside>

    <!-- Main content area -->
    <main class="content-area">
      <router-view />
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const time = ref('')
let timer: number

function updateTime() {
  const now = new Date()
  time.value = now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  })
}

onMounted(() => {
  updateTime()
  timer = window.setInterval(updateTime, 10000)
})

onUnmounted(() => {
  clearInterval(timer)
})
</script>

<style scoped>
.desktop {
  display: flex;
  height: 100%;
  width: 100%;
}

.sidebar {
  width: 200px;
  flex-shrink: 0;
  background: var(--sidebar-bg);
  border-right: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  user-select: none;
}

.sidebar-header {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 14px 14px 10px;
  color: var(--accent);
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.sidebar-icon {
  color: var(--accent);
}

.sidebar-title {
  color: var(--accent);
  text-shadow: var(--glow);
}

.file-tree {
  display: flex;
  flex-direction: column;
  padding: 0 6px;
  flex: 1;
}

.file-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 10px;
  border-radius: var(--radius-sm);
  color: var(--text);
  font-size: 13px;
  transition: background 0.12s, color 0.12s;
  text-decoration: none;
}

.file-item:hover {
  background: var(--sidebar-hover);
  color: var(--accent-hover);
  text-decoration: none;
  text-shadow: var(--glow);
}

.file-item.active {
  background: var(--sidebar-active);
  color: var(--accent);
  text-shadow: var(--glow);
}

.file-item.active .file-icon {
  color: var(--accent);
}

.file-icon {
  color: var(--icon-file);
  flex-shrink: 0;
}

.file-item:nth-child(n+2) .file-icon {
  color: var(--icon-folder);
}

.sidebar-footer {
  padding: 10px 14px;
  border-top: 1px solid var(--border);
  font-size: 11px;
  color: var(--accent-dim);
  font-variant-numeric: tabular-nums;
}

.content-area {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
  background: var(--desktop);
  display: flex;
  align-items: flex-start;
  justify-content: center;
}
</style>
