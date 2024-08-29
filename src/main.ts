import { useFont } from '@/hooks/useFont'
import setupPlugins from '@/plugins'
import '@/styles/index.scss'
import { autoAnimatePlugin } from '@formkit/auto-animate/vue'
import 'animate.css'
import 'primeicons/primeicons.css'
import 'virtual:svg-icons-register'
import { createApp } from 'vue'
import { VxeTooltip, VxeUI } from 'vxe-pc-ui'
import VxeTable from 'vxe-table'
import 'vxe-table/lib/style.css'

import App from './App.vue'

VxeUI.component(VxeTooltip)

/**
 * 2k及以上分辨率屏幕设置MiSans字体，小于2k设置微软雅黑
 */
const { setFontBasedOnResolution } = useFont()
setFontBasedOnResolution()

const app = createApp(App)
app.use(setupPlugins).use(autoAnimatePlugin).use(VxeTable)
app.mount('#app')
