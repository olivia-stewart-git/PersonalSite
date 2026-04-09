<template>
  <div class="data-table">
    <EvaDivider variant="dashed" />
    <table>
      <thead>
        <tr>
          <slot name="header" />
        </tr>
      </thead>
      <tbody>
        <slot name="body" />
      </tbody>
    </table>
    <EvaDivider variant="dashed" />
  </div>
</template>

<script setup lang="ts">
import EvaDivider from './EvaDivider.vue'
</script>

<style scoped>
.data-table {
  width: 100%;
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
  font-family: var(--font-mono);
  font-size: 12px;
}

table :deep(th) {
  font-family: var(--font-display);
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 2px;
  color: var(--accent);
  text-shadow: var(--glow);
  text-align: left;
  padding: 10px 14px;
  border-bottom: 1px solid var(--accent-dim);
  background: var(--surface-raised);
  user-select: none;
}

table :deep(td) {
  padding: 8px 14px;
  color: var(--text);
  border-bottom: 1px solid var(--border);
  transition: background 0.1s;
}

table :deep(tr:hover td) {
  background: var(--accent-subtle);
}

table :deep(tr:last-child td) {
  border-bottom: none;
}

table :deep(a) {
  color: var(--accent);
  text-decoration: none;
}

table :deep(a:hover) {
  color: var(--accent-hover);
  text-shadow: var(--glow);
}
</style>
