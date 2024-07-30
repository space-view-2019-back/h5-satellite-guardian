import setupPlugins from '@/plugins'
import '@/styles/index.css'
import { autoAnimatePlugin } from '@formkit/auto-animate/vue'
import 'animate.css'
import 'primeicons/primeicons.css'
import 'virtual:svg-icons-register'
import { createApp } from 'vue'
import VxeTable from 'vxe-table'
import 'vxe-table/lib/style.css'

import App from './App.vue'

const app = createApp(App)
app.use(setupPlugins).use(autoAnimatePlugin).use(VxeTable)
app.mount('#app')
