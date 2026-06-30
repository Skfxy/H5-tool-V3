<template>
  <div class="qk-text">
    {{ text }}
  </div>
</template>

<script setup>
defineProps({
  text: {
    type: String,
    default: '这是一段文字'
  }
})
</script>

<style lang="scss" scoped>
.qk-text {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
