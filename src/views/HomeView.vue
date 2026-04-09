<template>
  <div class="home-layout">
    <TerminalWindow title="home" class="bento-home">
      <h2 class="greeting">Welcome.</h2>
      <p class="intro">Welcome to my personal site.</p>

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

    <TerminalWindow title="about" class="bento-about">
      <div class="about-content">
        <p class="about-text">
          My name is <span class="highlight">Olivia Stewart</span>. I am a software engineer in Australia currently working for <span class="highlight">Canva</span>.
        </p>
        <p class="about-text">
          I am passionate about all sorts of creative things, primarily game dev. This site is a place for me to put things I've worked on or talk about things I am passionate about!
        </p>
      </div>
    </TerminalWindow>

    <TerminalWindow title="links" class="bento-links">
      <DataTable>
        <template #header>
          <th>NAME</th>
          <th>URL</th>
          <th>DESCRIPTION</th>
        </template>
        <template #body>
          <tr v-for="link in links" :key="link.name">
            <td>{{ link.name }}</td>
            <td><a :href="link.url" target="_blank" rel="noopener noreferrer">{{ link.label }}</a></td>
            <td>{{ link.description }}</td>
          </tr>
        </template>
      </DataTable>
    </TerminalWindow>

    <TerminalWindow v-if="recentItems.length > 0" title="recent updates" class="bento-recent">
      <DataTable>
        <template #header>
          <th>NAME</th>
          <th>TYPE</th>
          <th>DATE</th>
        </template>
        <template #body>
          <tr v-for="item in recentItems" :key="item.key">
            <td><router-link :to="item.route">{{ item.name }}</router-link></td>
            <td class="type-cell">{{ item.type }}</td>
            <td class="date-cell">{{ item.date }}</td>
          </tr>
        </template>
      </DataTable>
    </TerminalWindow>
  </div>
</template>

<script setup lang="ts">
import TerminalWindow from '../components/TerminalWindow.vue'
import DataTable from '../components/DataTable.vue'
import { writingManifest, projectsManifest } from '../content/manifest'

const ONE_MONTH_MS = 30 * 24 * 60 * 60 * 1000
const now = Date.now()

interface RecentItem {
  key: string
  name: string
  type: string
  date: string
  route: string
}

const recentItems: RecentItem[] = [
  ...writingManifest.map(w => ({
    key: 'w-' + w.slug,
    name: w.name,
    type: 'WRITING',
    date: w.lastEdit,
    route: '/writing',
  })),
  ...projectsManifest.map(p => ({
    key: 'p-' + p.slug,
    name: p.name,
    type: p.category === 'game' ? 'GAME' : 'LIBRARY',
    date: p.date,
    route: '/projects',
  })),
]
  .filter(item => now - new Date(item.date).getTime() < ONE_MONTH_MS)
  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

const links = [
  {
    name: 'GitHub',
    url: 'https://github.com/olivia-stewart-git',
    label: 'github.com/olivia-stewart-git',
    description: 'Source code repositories',
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/olivia-stewart-763090267/',
    label: 'linkedin.com/in/olivia-stewart',
    description: 'Professional profile',
  },
  {
    name: 'Itch.io',
    url: 'https://arkleanim.itch.io',
    label: 'arkleanim.itch.io',
    description: 'Game releases & jam entries',
  },
]
</script>

<style scoped>
.home-layout {
  display: grid;
  grid-template-columns: 3fr 2fr;
  grid-template-rows: auto auto;
  gap: 16px;
  width: 100%;
  align-items: start;
}

.bento-home {
  grid-column: 1;
  grid-row: 1;
}

.bento-about {
  grid-column: 2;
  grid-row: 1;
}

.bento-links {
  grid-column: 1;
  grid-row: 2;
}

.bento-recent {
  grid-column: 2;
  grid-row: 2;
}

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
  flex-direction: column;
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

.type-cell {
  font-family: var(--font-mono);
  font-size: 9px;
  letter-spacing: 1px;
  color: var(--text-dim) !important;
}

.date-cell {
  font-family: var(--font-mono);
  font-size: 11px;
  white-space: nowrap;
  color: var(--text-dim) !important;
}

.about-content {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.about-text {
  color: var(--text);
  font-size: 12px;
  line-height: 1.7;
  letter-spacing: 0.3px;
}

.highlight {
  color: var(--accent);
  font-weight: 600;
}
</style>
