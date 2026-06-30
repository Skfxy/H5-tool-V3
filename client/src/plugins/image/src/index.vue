<template>
  <div class="qk-image">
    <img :src="imageSrc" alt="">
  </div>
</template>

<script setup>
defineProps({
  imageSrc: {
    type: String,
    default: 'https://picsum.photos/400/300'
  }
})
</script>

<style lang="scss" scoped>
.qk-image {
  width: 100%;
  height: 100%;
}
img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>
