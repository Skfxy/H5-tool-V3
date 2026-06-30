import Text from './text'
import Image from './image'
import ImageCarousel from './image-carousel'
import RectangleBorder from './rectangle-border'
import Iframe from './iframe'
import Button from './button'
import BgMusic from './bg-music'

const components = [
  Text,
  Image,
  ImageCarousel,
  RectangleBorder,
  Iframe,
  Button,
  BgMusic
]

const _qk_register_components_object = {}
components.forEach(item => {
  _qk_register_components_object[item.name] = item
})

const install = (app) => {
  components.forEach(component => {
    app.component(component.name, component)
  })
}

if (typeof window !== 'undefined' && window.Vue) {
  install(window.Vue)
}

export {
  Text,
  Image,
  ImageCarousel,
  RectangleBorder,
  Iframe,
  Button,
  BgMusic,
  _qk_register_components_object
}

export default {
  install
}
