import Iframe from './src/index.vue'

Iframe.install = (app) => {
  app.component(Iframe.name, Iframe)
}

export default Iframe
