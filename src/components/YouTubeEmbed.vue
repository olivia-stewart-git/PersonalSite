<template>
  <div class="yt-embed">
    <iframe
      :src="embedUrl"
      title="YouTube video player"
      frameborder="0"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowfullscreen
    ></iframe>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  url: string
}>()

const embedUrl = computed(() => {
  const match = props.url.match(/(?:v=|\/embed\/|youtu\.be\/)([a-zA-Z0-9_-]{11})/)
  const id = match ? match[1] : ''
  return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}`
})
</script>

<style scoped>
.yt-embed {
  position: relative;
  width: 100%;
  padding-bottom: 56.25%;
  background: var(--bg);
  border: 1px solid var(--border);
}

.yt-embed iframe {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
</style>
