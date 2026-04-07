<template>
  <TerminalWindow title="home">
    <h2 class="greeting">HELLO, WORLD.</h2>
    <p class="intro">Welcome to <strong>ARKLE.ME</strong> — personal operations terminal.</p>

    <div class="section">
      <h3 class="section-title">// DIRECTORY INDEX</h3>
      <div class="link-grid">
        <router-link to="/projects" class="link-card">
          <span class="card-indicator"></span>
          <div>
            <span class="link-name">PROJECTS</span>
            <span class="link-desc">Development archives</span>
          </div>
        </router-link>
        <router-link to="/art" class="link-card">
          <span class="card-indicator"></span>
          <div>
            <span class="link-name">ART</span>
            <span class="link-desc">Visual data output</span>
          </div>
        </router-link>
        <router-link to="/writing" class="link-card">
          <span class="card-indicator"></span>
          <div>
            <span class="link-name">WRITING</span>
            <span class="link-desc">Text log entries</span>
          </div>
        </router-link>
      </div>
    </div>

    <p class="hint">// SELECT SECTION FROM SIDEBAR TO NAVIGATE</p>
  </TerminalWindow>
</template>

<script setup lang="ts">
import TerminalWindow from '../components/TerminalWindow.vue'
</script>

<style scoped>
.greeting {
  font-family: var(--font-display);
  font-size: 26px;
  font-weight: 700;
  color: var(--accent);
  margin-bottom: 4px;
  text-shadow: var(--glow);
  letter-spacing: 2px;
}

.intro {
  color: var(--text);
  margin-bottom: 24px;
  line-height: 1.6;
}

.section {
  margin-bottom: 24px;
}

.section-title {
  font-family: var(--font-mono);
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 2px;
  color: var(--text-dim);
  margin-bottom: 12px;
  font-weight: 500;
}

.link-grid {
  display: flex;
  gap: 8px;
}

.link-card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  background: var(--surface-raised);
  border: 1px solid var(--border);
  border-left: 3px solid var(--accent-dim);
  color: var(--text);
  text-decoration: none;
  transition: all 0.1s;
  flex: 1;
}

.link-card:hover {
  background: var(--accent-subtle);
  border-left-color: var(--accent);
  text-decoration: none;
  box-shadow: var(--glow);
}

.card-indicator {
  width: 6px;
  height: 6px;
  background: var(--accent-dim);
  flex-shrink: 0;
  transition: background 0.1s;
}

.link-card:hover .card-indicator {
  background: var(--accent);
  box-shadow: var(--glow);
}

.link-name {
  display: block;
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 14px;
  color: var(--accent);
  letter-spacing: 1px;
}

.link-desc {
  display: block;
  font-size: 10px;
  color: var(--text-dim);
  margin-top: 2px;
  letter-spacing: 0.5px;
}

.hint {
  color: var(--text-dim);
  font-size: 10px;
  letter-spacing: 1px;
}
</style>
