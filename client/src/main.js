import { createApp } from 'vue'
import { createPinia } from 'pinia'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import 'animate.css'

import App from './App.vue'
import router from './router'
import request from '@/api/httpServer'
import * as API from '@/api/index'
import config from '@/config'
import AES from '@/utils/secret'
import eventBus from '@/eventBus'
import QKUI from '@/plugins/index'
import '@/assets/styles/index.scss'

const app = createApp(App)

for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}

app.use(createPinia())
app.use(router)
app.use(ElementPlus)
app.use(QKUI)

app.config.globalProperties.$http = request
app.config.globalProperties.$api = API
app.config.globalProperties.$config = config
app.config.globalProperties.$AES = AES
app.config.globalProperties.$eventBus = eventBus

app.mount('#app')
