import zhCN from '@/locales/zh-CN'
import Aura from '@primevue/themes/aura'
import 'primeicons/primeicons.css'
import InputGroup from 'primevue/InputGroup'
import InputText from 'primevue/InputText'
import Paginator from 'primevue/Paginator'
import Tag from 'primevue/Tag'
import TreeSelect from 'primevue/Treeselect'
import Breadcrumb from 'primevue/breadcrumb'
import PvButton from 'primevue/button'
import Button from 'primevue/button'
import ButtonGroup from 'primevue/buttongroup'
import CascadeSelect from 'primevue/cascadeSelect'
import Checkbox from 'primevue/checkbox'
import Column from 'primevue/column'
import PrimeVue from 'primevue/config'
import ConfirmationService from 'primevue/confirmationservice'
import ConfirmDialog from 'primevue/confirmdialog'
import ConfirmPopup from 'primevue/confirmpopup'
import DataTable from 'primevue/datatable'
import DatePicker from 'primevue/datepicker'
import Dialog from 'primevue/dialog'
import FileUpload from 'primevue/fileupload'
import InputGroupAddon from 'primevue/inputgroupaddon'
import InputMask from 'primevue/inputmask'
import InputNumber from 'primevue/inputnumber'
import Panel from 'primevue/panel'
import Popover from 'primevue/popover'
import ProgressBar from 'primevue/progressbar'
import RadioButton from 'primevue/radiobutton'
import Select from 'primevue/select'
import Slider from 'primevue/slider'
import Tab from 'primevue/tab'
import TabList from 'primevue/tablist'
import TabPanel from 'primevue/tabpanel'
import TabPanels from 'primevue/tabpanels'
import Tabs from 'primevue/tabs'
import PvToast from 'primevue/toast'
import ToastService from 'primevue/toastservice'
import ToggleSwitch from 'primevue/toggleswitch'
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
    locale: zhCN,
  })
  app.use(ConfirmationService)
  app.use(ToastService)
  app.component('ConfirmPopup', ConfirmPopup)
  app.component('ProgressBar', ProgressBar)
  app.component('PvButton', PvButton)
  app.component('CascadeSelect', CascadeSelect)
  app.component('Button', Button)
  app.component('Select', Select)
  app.component('ToggleSwitch', ToggleSwitch)
  app.component('PvToast', PvToast)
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
  app.component('ButtonGroup', ButtonGroup)
  app.component('RadioButton', RadioButton)
  app.component('Panel', Panel)
  app.component('DatePicker', DatePicker)
  app.component('Slider', Slider)
  app.component('InputNumber', InputNumber)
  app.component('FileUpload', FileUpload)
  app.component('TreeSelect', TreeSelect)
  app.component('InputGroupAddon', InputGroupAddon)
  app.component('Popover', Popover)
  app.component('InputMask', InputMask)
}
