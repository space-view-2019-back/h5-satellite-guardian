import Aura from '@primevue/themes/aura'
import 'primeicons/primeicons.css'
import PvButton from 'primevue/button'
import PrimeVue from 'primevue/config'
import ConfirmationService from 'primevue/confirmationservice'
import ConfirmDialog from 'primevue/confirmdialog'
import PvDialog from 'primevue/dialog'
import PvSlider from 'primevue/slider'
import PvToast from 'primevue/toast'
import ToastService from 'primevue/toastservice'
import PvToggleSwitch from 'primevue/toggleswitch'
import type { App } from 'vue'

// 全局注册 PrimeVue
export function setupPrimeVue(app: App<Element>) {
  app.use(PrimeVue, {
    theme: {
      preset: Aura,
      options: {
        darkModeSelector: '.dark',
      },
    },
  })
  app.use(ConfirmationService)
  app.use(ToastService)
  app.component('PvButton', PvButton)
  app.component('PvToggleSwitch', PvToggleSwitch)
  app.component('PvToast', PvToast)
  app.component('PvDialog', PvDialog)
  app.component('PvSlider', PvSlider)
  app.component('ConfirmDialog', ConfirmDialog)
}
