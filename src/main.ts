import setupPlugins from '@/plugins'
import '@/styles/index.css'
import 'animate.css'
import 'primeicons/primeicons.css'
import 'virtual:svg-icons-register'
import { createApp } from 'vue'

import App from './App.vue'

const app = createApp(App)
app.use(setupPlugins)
app.mount('#app')
