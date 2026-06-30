<template>
  <div class="qk-bg-music" :class="{ playing: isPlaying }" @click="handleMusicPlay">
    <audio ref="audioRef" :src="musicSrc" style="display: none;" controls autoplay loop preload="auto"></audio>
    <img class="music-img" :src="imageSrc" alt="bg music">
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps({
  musicSrc: {
    type: String,
    default: ''
  },
  imageSrc: {
    type: String,
    default: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MiA1MiI+PGNpcmNsZSBjeD0iMjYiIGN5PSIyNiIgcj0iMjYiIGZpbGw9IiMzMDkxZmYiLz48cGF0aCBkPSJNMjggMzBhNCA0IDAgMCAxLTQtNFYxNmE0IDQgMCAwIDEgOC0wdjEwek0zNiIgZmlsbD0iI2ZmZiIvPjwvc3ZnPg=='
  }
})

const audioRef = ref(null)
const isPlaying = ref(true)

function handleMusicPlay() {
  if (!props.musicSrc) return
  const audio = audioRef.value
  if (!audio) return
  if (isPlaying.value) {
    audio.pause()
    isPlaying.value = false
  } else {
    audio.play().catch(() => {})
    isPlaying.value = true
  }
}

function handlePlay() {
  isPlaying.value = true
}

function handlePause() {
  isPlaying.value = false
}

onMounted(() => {
  const audio = audioRef.value
  if (!audio || !props.musicSrc) return
  audio.addEventListener('play', handlePlay)
  audio.addEventListener('pause', handlePause)
  audio.play().catch(() => {
    isPlaying.value = false
  })
})

onBeforeUnmount(() => {
  const audio = audioRef.value
  if (!audio) return
  audio.removeEventListener('play', handlePlay)
  audio.removeEventListener('pause', handlePause)
})
</script>

<style lang="scss" scoped>
.qk-bg-music {
  position: relative;
  width: 100%;
  height: 100%;
  padding: 10px;
  border-radius: 50%;
  overflow: hidden;
  cursor: pointer;
  &.playing {
    animation: spin 3s linear infinite;
  }
}

.music-img {
  position: relative;
  display: inline-block;
  width: 100%;
  height: 100%;
}

@keyframes spin {
  from {
    transform: rotate(0);
  }
  to {
    transform: rotate(360deg);
  }
}
</style>
