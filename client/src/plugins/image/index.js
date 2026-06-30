import Image from './src/index.vue'

Image.install = (app) => {
  app.component(Image.name, Image)
}

export default Image
