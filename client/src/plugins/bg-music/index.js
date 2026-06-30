import BgMusic from './src/index.vue'

BgMusic.install = (app) => {
  app.component(BgMusic.name, BgMusic)
}

export default BgMusic
