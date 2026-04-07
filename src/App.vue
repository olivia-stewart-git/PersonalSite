<template>
  <div class="desktop">
    <aside class="sidebar">
      <div class="sidebar-header">
        <div class="system-label">SYSTEM</div>
        <div class="system-name">ARKLE.ME</div>
        <div class="hazard-stripe"></div>
      </div>
      <div class="nav-label">NAVIGATION</div>
      <nav class="file-tree">
        <router-link to="/" class="file-item" exact-active-class="active">
          <span class="file-indicator"></span>
          <span class="file-label">HOME</span>
        </router-link>
        <router-link to="/projects" class="file-item" active-class="active">
          <span class="file-indicator"></span>
          <span class="file-label">PROJECTS</span>
        </router-link>
        <router-link to="/art" class="file-item" active-class="active">
          <span class="file-indicator"></span>
          <span class="file-label">ART</span>
        </router-link>
        <router-link to="/writing" class="file-item" active-class="active">
          <span class="file-indicator"></span>
          <span class="file-label">WRITING</span>
        </router-link>
      </nav>
      <div class="sidebar-status">
        <div class="hazard-stripe"></div>
        <div class="status-row">
          <span class="status-label">STATUS</span>
          <span class="status-value">OPERATIONAL</span>
        </div>
        <div class="status-row">
          <span class="status-label">TIME</span>
          <span class="status-value">{{ time }}</span>
        </div>
      </div>
    </aside>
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
    second: '2-digit',
    hour12: false
  })
}

onMounted(() => {
  updateTime()
  timer = window.setInterval(updateTime, 1000)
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
  width: 220px;
  flex-shrink: 0;
  background: var(--sidebar-bg);
  border-right: 2px solid var(--accent-dim);
  display: flex;
  flex-direction: column;
  user-select: none;
}

.sidebar-header {
  padding: 16px 16px 0;
}

.system-label {
  font-family: var(--font-display);
  font-size: 10px;
  font-weight: 600;
  color: var(--text-dim);
  letter-spacing: 3px;
  text-transform: uppercase;
}

.system-name {
  font-family: var(--font-display);
  font-size: 24px;
  font-weight: 700;
  color: var(--accent);
  letter-spacing: 2px;
  text-shadow: var(--glow);
  line-height: 1.1;
  margin: 4px 0 12px;
}

.hazard-stripe {
  background: repeating-linear-gradient(
    -45deg,
    var(--accent) 0px,
    var(--accent) 3px,
    transparent 3px,
    transparent 7px
  );
  height: 3px;
  opacity: 0.5;
}

.nav-label {
  font-family: var(--font-display);
  font-size: 10px;
  font-weight: 600;
  color: var(--text-dim);
  letter-spacing: 2px;
  padding: 16px 16px 6px;
}

.file-tree {
  display: flex;
  flex-direction: column;
  padding: 0 8px;
  flex: 1;
  gap: 2px;
}

.file-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 12px;
  color: var(--text);
  font-family: var(--font-display);
  font-size: 14px;
  font-weight: 500;
  letter-spacing: 1px;
  text-decoration: none;
  border-left: 3px solid transparent;
  transition: all 0.1s;
}

.file-item:hover {
  background: var(--sidebar-hover);
  color: var(--accent);
  border-left-color: var(--accent-dim);
  text-decoration: none;
}

.file-item.active {
  background: var(--sidebar-active);
  color: var(--accent);
  border-left-color: var(--accent);
  text-shadow: var(--glow);
}

.file-indicator {
  width: 6px;
  height: 6px;
  background: var(--border-light);
  flex-shrink: 0;
}

.file-item.active .file-indicator {
  background: var(--accent);
  box-shadow: var(--glow);
}

.file-item:hover .file-indicator {
  background: var(--accent-dim);
}

.sidebar-status {
  padding: 0 16px 14px;
}

.status-row {
  display: flex;
  justify-content: space-between;
  padding: 4px 0;
  font-size: 10px;
}

.status-label {
  font-family: var(--font-display);
  color: var(--text-dim);
  letter-spacing: 1px;
  font-weight: 600;
}

.status-value {
  color: var(--accent);
  font-family: var(--font-mono);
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
