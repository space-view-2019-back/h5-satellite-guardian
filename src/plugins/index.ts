import { setupRouter } from '@/router'
import { setupStore } from '@/store'
import Tooltip from 'primevue/tooltip'
import type { App } from 'vue'

import { setupPermission } from './permission'
import { setupPrimeVue } from './primeVue'

export default {
  install(app: App<Element>) {
    // 路由(router)
    setupRouter(app)
    // 状态管理(store)
    setupStore(app)
    // PrimeVue
    setupPrimeVue(app)
    // 路由守卫
    setupPermission()
    // Tooltip
    app.directive('tooltip', Tooltip)
  },
}
