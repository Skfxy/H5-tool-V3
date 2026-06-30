import ImageCarousel from './src/index.vue'

ImageCarousel.install = (app) => {
  app.component(ImageCarousel.name, ImageCarousel)
}

export default ImageCarousel
