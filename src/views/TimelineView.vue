<template>
  <TerminalWindow title="timeline">
    <h2 class="page-title">TIMELINE</h2>
    <p class="page-sub">// ALL CONTENT — CHRONOLOGICAL VIEW</p>

    <div class="timeline-container">
      <div class="timeline-line"></div>

      <!-- NOW marker -->
      <div class="timeline-now">
        <div class="now-dot"></div>
        <span class="now-label">NOW</span>
      </div>

      <template v-for="(node, i) in nodes" :key="node.key">
        <!-- Year divider -->
        <div v-if="node.kind === 'year'" class="timeline-year">
          <span class="year-label">{{ node.year }}</span>
        </div>

        <!-- Content entry -->
        <div v-else class="timeline-entry" :class="node.side">
          <div class="entry-dot" :class="node.type"></div>
          <div class="entry-connector" :class="node.side"></div>
          <router-link :to="node.route" class="entry-card" :class="node.type">
            <span class="entry-type-badge" :class="node.type">{{ node.typeLabel }}</span>
            <span class="entry-name">{{ node.name }}</span>
            <span v-if="node.brief" class="entry-brief">{{ node.brief }}</span>
            <span class="entry-date">{{ node.dateLabel }}</span>
          </router-link>
        </div>
      </template>
    </div>
  </TerminalWindow>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import TerminalWindow from '../components/TerminalWindow.vue'
import { projectsManifest, writingManifest, artManifest } from '../content/manifest'

interface ItemNode {
  kind: 'item'
  key: string
  name: string
  type: 'game' | 'library' | 'writing' | 'art'
  typeLabel: string
  date: Date
  dateLabel: string
  brief?: string
  route: string
  side: 'left' | 'right'
}

interface YearNode {
  kind: 'year'
  key: string
  year: number
}

type TimelineNode = ItemNode | YearNode

function fmtDate(d: Date) {
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
}

const items: Omit<ItemNode, 'side'>[] = []

for (const p of projectsManifest) {
  items.push({
    kind: 'item',
    key: p.category + '-' + p.slug,
    name: p.name,
    type: p.category,
    typeLabel: p.category === 'game' ? 'GAME' : 'LIBRARY',
    date: new Date(p.date),
    dateLabel: fmtDate(new Date(p.date)),
    brief: p.brief,
    route: '/projects',
  })
}

for (const w of writingManifest) {
  items.push({
    kind: 'item',
    key: 'writing-' + w.slug,
    name: w.name,
    type: 'writing',
    typeLabel: 'WRITING',
    date: new Date(w.lastEdit),
    dateLabel: fmtDate(new Date(w.lastEdit)),
    route: '/writing',
  })
}

for (const a of artManifest) {
  items.push({
    kind: 'item',
    key: 'art-' + a.slug,
    name: a.name,
    type: 'art',
    typeLabel: 'ART',
    date: new Date(a.date),
    dateLabel: fmtDate(new Date(a.date)),
    brief: a.brief,
    route: '/art',
  })
}

// Sort newest first
items.sort((a, b) => b.date.getTime() - a.date.getTime())

// Build combined node list with year dividers
const nodes = computed<TimelineNode[]>(() => {
  const result: TimelineNode[] = []
  let lastYear: number | null = null
  let sideIndex = 0

  for (const item of items) {
    const year = item.date.getFullYear()
    if (year !== lastYear) {
      result.push({ kind: 'year', key: 'year-' + year, year })
      lastYear = year
    }
    const side = sideIndex % 2 === 0 ? 'left' : 'right'
    result.push({ ...item, side } as ItemNode)
    sideIndex++
  }

  return result
})
</script>

<style scoped>
.page-title {
  font-family: var(--font-display);
  font-size: 22px;
  font-weight: 700;
  color: var(--accent);
  margin-bottom: 4px;
  text-shadow: var(--glow);
  letter-spacing: 2px;
}

.page-sub {
  font-family: var(--font-mono);
  font-size: 10px;
  color: var(--text-dim);
  letter-spacing: 1px;
  margin-bottom: 24px;
}

/* Container */
.timeline-container {
  position: relative;
  padding: 0 20px 40px;
}

/* Central vertical line */
.timeline-line {
  position: absolute;
  left: 50%;
  top: 0;
  bottom: 0;
  width: 1px;
  background: var(--border-light);
  transform: translateX(-50%);
}

/* NOW marker */
.timeline-now {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 24px;
  z-index: 2;
}

.now-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--red);
  border: 2px solid var(--red-bright);
  box-shadow: var(--glow-red);
}

.now-label {
  position: absolute;
  left: calc(50% + 16px);
  font-family: var(--font-mono);
  font-size: 9px;
  font-weight: 700;
  color: var(--red);
  letter-spacing: 2px;
}

/* Year dividers */
.timeline-year {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 20px 0 12px;
  z-index: 2;
}

.year-label {
  background: var(--surface);
  padding: 2px 12px;
  font-family: var(--font-display);
  font-size: 13px;
  font-weight: 700;
  color: var(--accent);
  letter-spacing: 3px;
  text-shadow: var(--glow);
}

/* Entry row */
.timeline-entry {
  position: relative;
  display: flex;
  align-items: flex-start;
  margin-bottom: 16px;
  min-height: 48px;
}

/* Dot on the center line */
.entry-dot {
  position: absolute;
  left: 50%;
  top: 14px;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  transform: translateX(-50%);
  z-index: 2;
  border: 2px solid var(--accent);
  background: var(--surface);
}

.entry-dot.game {
  border-color: var(--accent);
}

.entry-dot.library {
  border-color: var(--yellow);
}

.entry-dot.writing {
  border-color: var(--text-dim);
}

.entry-dot.art {
  border-color: #cc66ff;
}

/* Connector line from dot to card */
.entry-connector {
  position: absolute;
  top: 18px;
  height: 1px;
  z-index: 1;
}

.entry-connector.left {
  right: 50%;
  left: calc(50% - 60px);
  width: 55px;
  background: linear-gradient(to left, var(--border-light), var(--accent-dim));
}

.entry-connector.right {
  left: calc(50% + 5px);
  width: 55px;
  background: linear-gradient(to right, var(--border-light), var(--accent-dim));
}

/* Card */
.entry-card {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 10px 14px;
  background: var(--surface-raised);
  border: 1px solid var(--border);
  text-decoration: none;
  color: var(--text);
  transition: all 0.15s;
  width: calc(50% - 80px);
}

.timeline-entry.left .entry-card {
  margin-right: auto;
  border-right: 2px solid var(--accent-dim);
}

.timeline-entry.right .entry-card {
  margin-left: auto;
  border-left: 2px solid var(--accent-dim);
}

.entry-card:hover {
  background: var(--accent-subtle);
  border-color: var(--accent);
  box-shadow: var(--glow);
}

.entry-card.game:hover {
  border-color: var(--accent);
}

.entry-card.library:hover {
  border-color: var(--yellow);
  box-shadow: 0 0 8px rgba(255, 204, 0, 0.25);
}

.entry-card.writing:hover {
  border-color: var(--text-dim);
  box-shadow: none;
}

.entry-card.art:hover {
  border-color: #cc66ff;
  box-shadow: 0 0 8px rgba(204, 102, 255, 0.25);
}

/* Type badge */
.entry-type-badge {
  font-family: var(--font-mono);
  font-size: 8px;
  letter-spacing: 2px;
  text-transform: uppercase;
  padding: 1px 6px;
  width: fit-content;
}

.entry-type-badge.game {
  color: var(--accent);
  background: rgba(255, 102, 0, 0.1);
  border: 1px solid var(--accent-dim);
}

.entry-type-badge.library {
  color: var(--yellow);
  background: rgba(255, 204, 0, 0.08);
  border: 1px solid rgba(255, 204, 0, 0.3);
}

.entry-type-badge.writing {
  color: var(--text-dim);
  background: rgba(170, 176, 192, 0.06);
  border: 1px solid var(--border);
}

.entry-type-badge.art {
  color: #cc66ff;
  background: rgba(204, 102, 255, 0.08);
  border: 1px solid rgba(204, 102, 255, 0.3);
}

.entry-name {
  font-family: var(--font-display);
  font-size: 13px;
  font-weight: 600;
  color: var(--text);
  letter-spacing: 0.5px;
}

.entry-card:hover .entry-name {
  color: var(--accent);
}

.entry-brief {
  font-size: 10px;
  color: var(--text-dim);
  line-height: 1.4;
  letter-spacing: 0.3px;
}

.entry-date {
  font-family: var(--font-mono);
  font-size: 9px;
  color: var(--text-dim);
  letter-spacing: 0.5px;
  margin-top: 2px;
}
</style>
