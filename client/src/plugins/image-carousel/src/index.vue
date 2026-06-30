<template>
  <div class="qk-image-carousel">
    <swiper
      v-if="imageSrcList.length > 0"
      class="image-carousel-swiper"
      :modules="modules"
      :autoplay="{ delay: interval, disableOnInteraction: false }"
      :loop="true"
      :pagination="{ clickable: true }"
    >
      <swiper-slide v-for="(item, index) in imageSrcList" :key="index">
        <img class="image-carousel-image" :src="item" alt="">
      </swiper-slide>
    </swiper>
  </div>
</template>

<script setup>
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Autoplay, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'

defineProps({
  imageSrcList: {
    type: Array,
    default: () => [
      'https://picsum.photos/400/250?random=1',
      'https://picsum.photos/400/250?random=2',
      'https://picsum.photos/400/250?random=3'
    ]
  },
  interval: {
    type: Number,
    default: 2500
  }
})

const modules = [Autoplay, Pagination]
</script>

<style lang="scss" scoped>
.qk-image-carousel {
  width: 100%;
  height: 100%;
}
.image-carousel-swiper {
  width: 100%;
  height: 100%;
}
.image-carousel-image {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>
