<template>
  <div class="eva-divider" :class="variant"></div>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  variant?: 'hazard' | 'dashed' | 'solid'
}>(), {
  variant: 'hazard',
})
</script>

<style scoped>
.eva-divider {
  width: 100%;
  flex-shrink: 0;
}

.eva-divider.hazard {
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

.eva-divider.dashed {
  background: repeating-linear-gradient(
    90deg,
    var(--accent-dim) 0px,
    var(--accent-dim) 3px,
    transparent 3px,
    transparent 7px
  );
  height: 2px;
  opacity: 0.5;
}

.eva-divider.solid {
  height: 1px;
  background: var(--border);
}
</style>
