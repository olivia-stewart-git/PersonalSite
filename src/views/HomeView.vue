<template>
  <TerminalWindow title="home">
    <h2 class="greeting">Hello, World!</h2>
    <p class="intro">Welcome to <strong>arkle.me</strong> — a personal portfolio and playground.</p>

    <div class="section">
      <h3 class="section-title">Quick Links</h3>
      <div class="link-grid">
        <router-link to="/projects" class="link-card">
          <svg viewBox="0 0 16 16" width="20" height="20" fill="currentColor">
            <path d="M1.5 1A1.5 1.5 0 000 2.5v11A1.5 1.5 0 001.5 15h13a1.5 1.5 0 001.5-1.5v-9A1.5 1.5 0 0014.5 4H7.71a1 1 0 01-.7-.29L5.59 2.29a1 1 0 00-.7-.29H1.5z"/>
          </svg>
          <div>
            <span class="link-name">projects/</span>
            <span class="link-desc">Random stuff I have done</span>
          </div>
        </router-link>
        <router-link to="/art" class="link-card">
          <svg viewBox="0 0 16 16" width="20" height="20" fill="currentColor">
            <path d="M1.5 1A1.5 1.5 0 000 2.5v11A1.5 1.5 0 001.5 15h13a1.5 1.5 0 001.5-1.5v-9A1.5 1.5 0 0014.5 4H7.71a1 1 0 01-.7-.29L5.59 2.29a1 1 0 00-.7-.29H1.5z"/>
          </svg>
          <div>
            <span class="link-name">art/</span>
            <span class="link-desc">My art</span>
          </div>
        </router-link>
        <router-link to="/writing" class="link-card">
          <svg viewBox="0 0 16 16" width="20" height="20" fill="currentColor">
            <path d="M3.5 1A1.5 1.5 0 002 2.5v11A1.5 1.5 0 003.5 15h9a1.5 1.5 0 001.5-1.5V5.621a1 1 0 00-.293-.707l-3.621-3.621A1 1 0 009.379 1H3.5zM4 4h4v3h3v6H4V4z"/>
          </svg>
          <div>
            <span class="link-name">writing</span>
            <span class="link-desc">Words &amp; thoughts</span>
          </div>
        </router-link>
      </div>
    </div>

    <p class="hint">Use the sidebar to browse around.</p>
  </TerminalWindow>
</template>

<script setup lang="ts">
import TerminalWindow from '../components/TerminalWindow.vue'
</script>

<style scoped>
.greeting {
  font-size: 20px;
  font-weight: 600;
  color: var(--accent);
  margin-bottom: 6px;
  text-shadow: var(--glow);
}

.intro {
  color: var(--text);
  margin-bottom: 20px;
  line-height: 1.6;
}

.section {
  margin-bottom: 20px;
}

.section-title {
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.6px;
  color: var(--text-dim);
  margin-bottom: 10px;
  font-weight: 600;
}

.link-grid {
  display: flex;
  gap: 10px;
}

.link-card {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 16px;
  background: var(--surface-raised);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  color: var(--text);
  text-decoration: none;
  transition: background 0.12s, border-color 0.12s;
  flex: 1;
}

.link-card:hover {
  background: var(--accent-subtle);
  border-color: var(--accent-dim);
  text-decoration: none;
  box-shadow: var(--glow);
}

.link-card svg {
  color: var(--accent);
  flex-shrink: 0;
}

.link-name {
  display: block;
  font-weight: 500;
  font-size: 13px;
  color: var(--accent);
}

.link-desc {
  display: block;
  font-size: 11px;
  color: var(--text-dim);
  margin-top: 1px;
}

.hint {
  color: var(--text-dim);
  font-size: 12px;
  font-style: italic;
}
</style>
