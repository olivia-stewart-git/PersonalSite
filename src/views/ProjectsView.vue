<template>
  <div class="projects-layout">
    <TerminalWindow title="game development">
      <h2 class="page-title">GAMES</h2>
      <DataTable>
        <template #header>
          <th>NAME</th>
          <th>DESCRIPTION</th>
          <th>DATE</th>
        </template>
        <template #body>
          <tr
            v-for="project in games"
            :key="project.slug"
            class="clickable-row"
            @click="openProject(project)"
          >
            <td class="name-cell">{{ project.name }}</td>
            <td class="brief-cell">{{ project.brief }}</td>
            <td class="date-cell">{{ project.date }}</td>
          </tr>
        </template>
      </DataTable>
    </TerminalWindow>

    <TerminalWindow title="libraries & tools">
      <h2 class="page-title">LIBRARIES</h2>
      <DataTable>
        <template #header>
          <th>NAME</th>
          <th>DESCRIPTION</th>
          <th>DATE</th>
        </template>
        <template #body>
          <tr
            v-for="project in libraries"
            :key="project.slug"
            class="clickable-row"
            @click="openProject(project)"
          >
            <td class="name-cell">{{ project.name }}</td>
            <td class="brief-cell">{{ project.brief }}</td>
            <td class="date-cell">{{ project.date }}</td>
          </tr>
        </template>
      </DataTable>
    </TerminalWindow>

    <ProjectDetailViewer
      :open="viewerOpen"
      :project="activeProject"
      :content="activeContent"
      @close="viewerOpen = false"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import TerminalWindow from '../components/TerminalWindow.vue'
import DataTable from '../components/DataTable.vue'
import ProjectDetailViewer from '../components/ProjectDetailViewer.vue'
import { projectsManifest, type ProjectEntry } from '../content/manifest'

const modules = import.meta.glob('../content/projects/*.md', { eager: true, query: '?raw', import: 'default' })

const contentMap = new Map<string, string>()
for (const [path, raw] of Object.entries(modules)) {
  const slug = path.split('/').pop()!.replace(/\.md$/, '')
  contentMap.set(slug, raw as string)
}

const sorted = [...projectsManifest].sort(
  (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
)

const games = computed(() => sorted.filter(p => p.category === 'game'))
const libraries = computed(() => sorted.filter(p => p.category === 'library'))

const viewerOpen = ref(false)
const activeProject = ref<ProjectEntry | null>(null)
const activeContent = ref('')

function openProject(project: ProjectEntry) {
  activeProject.value = project
  activeContent.value = contentMap.get(project.slug) ?? ''
  viewerOpen.value = true
}
</script>

<style scoped>
.projects-layout {
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
}

.page-title {
  font-family: var(--font-display);
  font-size: 22px;
  font-weight: 700;
  color: var(--accent);
  margin-bottom: 16px;
  text-shadow: var(--glow);
  letter-spacing: 2px;
}

.clickable-row {
  cursor: pointer;
}

.name-cell {
  font-family: var(--font-display);
  font-weight: 600;
  color: var(--accent) !important;
  white-space: nowrap;
  letter-spacing: 0.5px;
}

.brief-cell {
  color: var(--text) !important;
  font-size: 11px;
}

.date-cell {
  white-space: nowrap;
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--text-dim) !important;
}
</style>
