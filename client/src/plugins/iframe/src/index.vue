<template>
  <div class="qk-iframe">
    <iframe :src="url" frameborder="0" style="background-color: transparent; width: 100%; min-height: 100%;"></iframe>
  </div>
</template>

<script setup>
defineProps({
  url: {
    type: String,
    default: 'https://www.baidu.com/'
  }
})
</script>

<style lang="scss" scoped>
.qk-iframe {
  width: 100%;
  height: 100%;
  overflow: hidden;
}
</style>
