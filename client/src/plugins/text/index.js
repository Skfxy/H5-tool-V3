import Text from './src/index.vue'

Text.install = (app) => {
  app.component(Text.name, Text)
}

export default Text
