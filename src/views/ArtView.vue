<template>
  <TerminalWindow title="art">
    <h2 class="page-title">ART</h2>

    <div v-if="sorted.length === 0" class="empty-state">
      <span class="empty-marker"></span>
      <p class="empty-text">// EMPTY RIGHT NOW</p>
      <p class="empty-sub">VISUAL OUTPUT ARCHIVES PENDING</p>
    </div>

    <DataTable v-else>
      <template #header>
        <th>NAME</th>
        <th>DESCRIPTION</th>
        <th>DATE</th>
      </template>
      <template #body>
        <tr
          v-for="item in sorted"
          :key="item.slug"
          class="clickable-row"
          @click="openViewer(item)"
        >
          <td class="name-cell">{{ item.name }}</td>
          <td class="brief-cell">{{ item.brief }}</td>
          <td class="date-cell">{{ item.date }}</td>
        </tr>
      </template>
    </DataTable>

    <ImageViewer
      :open="viewerOpen"
      :title="activeItem?.name ?? ''"
      :drive-file-id="activeItem?.driveFileId ?? ''"
      :index="activeIndex"
      :total="sorted.length"
      @close="viewerOpen = false"
      @prev="navigate(-1)"
      @next="navigate(1)"
    />
  </TerminalWindow>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import TerminalWindow from '../components/TerminalWindow.vue'
import DataTable from '../components/DataTable.vue'
import ImageViewer from '../components/ImageViewer.vue'
import { artManifest, type ArtEntry } from '../content/manifest'

const sorted = [...artManifest].sort(
  (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
)

const viewerOpen = ref(false)
const activeItem = ref<ArtEntry | null>(null)
const activeIndex = ref(0)

function openViewer(item: ArtEntry) {
  activeItem.value = item
  activeIndex.value = sorted.indexOf(item)
  viewerOpen.value = true
}

function navigate(delta: number) {
  const next = activeIndex.value + delta
  if (next >= 0 && next < sorted.length) {
    activeIndex.value = next
    activeItem.value = sorted[next]
  }
}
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
