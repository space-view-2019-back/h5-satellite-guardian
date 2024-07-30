import Aura from '@primevue/themes/aura'
import 'primeicons/primeicons.css'
import InputGroup from 'primevue/InputGroup'
import InputText from 'primevue/InputText'
import Paginator from 'primevue/Paginator'
import Tag from 'primevue/Tag'
import Breadcrumb from 'primevue/breadcrumb'
import PvButton from 'primevue/button'
import Button from 'primevue/button'
import Checkbox from 'primevue/checkbox'
import Column from 'primevue/column'
import PrimeVue from 'primevue/config'
import ConfirmationService from 'primevue/confirmationservice'
import ConfirmDialog from 'primevue/confirmdialog'
import DataTable from 'primevue/datatable'
import PvDialog from 'primevue/dialog'
import Dialog from 'primevue/dialog'
import Select from 'primevue/select'
import PvSlider from 'primevue/slider'
import Tab from 'primevue/tab'
import TabList from 'primevue/tablist'
import TabPanel from 'primevue/tabpanel'
import TabPanels from 'primevue/tabpanels'
import Tabs from 'primevue/tabs'
import PvToast from 'primevue/toast'
import ToastService from 'primevue/toastservice'
import PvToggleSwitch from 'primevue/toggleswitch'
import type { App } from 'vue'
import 'vxe-table/lib/style.css'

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
  app.component('Button', Button)
  app.component('Select', Select)
  app.component('PvToggleSwitch', PvToggleSwitch)
  app.component('PvToast', PvToast)
  app.component('PvDialog', PvDialog)
  app.component('PvSlider', PvSlider)
  app.component('ConfirmDialog', ConfirmDialog)
  app.component('Column', Column)
  app.component('DataTable', DataTable)
  app.component('Breadcrumb', Breadcrumb)
  app.component('InputText', InputText)
  app.component('Tag', Tag)
  app.component('Tab', Tab)
  app.component('TabList', TabList)
  app.component('TabPanel', TabPanel)
  app.component('TabPanels', TabPanels)
  app.component('Tabs', Tabs)
  app.component('Checkbox', Checkbox)
  app.component('InputGroup', InputGroup)
  app.component('Dialog', Dialog)
  app.component('Paginator', Paginator)
}
