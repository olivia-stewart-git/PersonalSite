<template>
  <button class="eva-button" :class="[variant, { block }]" @click="$emit('click')">
    <slot />
  </button>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  variant?: 'default' | 'danger'
  block?: boolean
}>(), {
  variant: 'default',
  block: false,
})

defineEmits<{
  click: []
}>()
</script>

<style scoped>
.eva-button {
  background: none;
  border: 1px solid var(--accent-dim);
  color: var(--accent);
  font-family: var(--font-mono);
  font-size: 9px;
  letter-spacing: 1px;
  padding: 3px 10px;
  cursor: pointer;
  transition: all 0.1s;
  text-transform: uppercase;
}

.eva-button:hover {
  background: var(--accent);
  color: var(--bg);
  box-shadow: var(--glow);
}

.eva-button.danger {
  border-color: var(--red);
  color: var(--red);
}

.eva-button.danger:hover {
  background: var(--red);
  color: var(--bg);
  box-shadow: var(--glow-red);
}

.eva-button.block {
  width: 100%;
}
</style>
