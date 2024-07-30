<script lang="ts" setup>
import { ThemeEnum } from '@/enums/ThemeEnum'
import router from '@/router'
import { useUserStore } from '@/store'
import { useThemeStore } from '@/store'
import ToastUtil from '@/utils/toastUtil'
import { ref } from 'vue'
import { useRoute } from 'vue-router'

const themeStore = useThemeStore()
const userStore = useUserStore()
const route = useRoute()

const value = ref(null)

/** 主题切换 */
const isDark = ref<boolean>(themeStore.theme === ThemeEnum.DARK)

const toggleTheme = (val: boolean) => {
  isDark.value = val
  themeStore.changeTheme(isDark.value ? ThemeEnum.DARK : ThemeEnum.LIGHT)
}

const logout = () => {
  userStore.logout().then(() => {
    router.push(`/login?redirect=${route.fullPath}`)
  })
}

const handleSbumit = () => {
  ToastUtil.info(`window.screen.width: ${window.screen.width}`)
}
/**
 * 消息弹出测试
 */
const handleToast = () => {
  ToastUtil.info('info')
}
const handleConfirm = () => {
  ToastUtil.info('info')
}
</script>

<template>
  <div class="flex w-full flex-col items-center justify-center">
    <PvToast />
    <span style="font-family: 'Microsoft Yahei'; font-size: 12px">
      卫星运管系统01234satellite(雅黑12)
    </span>
    <span style="font-family: MiSans; font-size: 12px">
      卫星运管系统01234satellite(小米12)
    </span>
    <br />
    <span
      style="font-family: 'Microsoft Yahei'; font-size: 12px; font-weight: 700"
    >
      卫星运管系统01234satellite(雅黑12粗)
    </span>
    <span style="font-family: MiSansB; font-size: 12px">
      卫星运管系统01234satellite(小米12粗)
    </span>
    <br />
    <span style="font-family: 'Microsoft Yahei'; font-size: 16px">
      卫星运管系统01234satellite(雅黑16)
    </span>
    <span style="font-family: MiSans; font-size: 16px">
      卫星运管系统01234satellite(小米16)
    </span>
    <br />
    <span
      style="font-family: 'Microsoft Yahei'; font-size: 16px; font-weight: 700"
    >
      卫星运管系统01234satellite(雅黑16粗)
    </span>
    <span style="font-family: MiSansB; font-size: 16px">
      卫星运管系统01234satellite(小米16粗)
    </span>
    <!-- <span class="MiSansN text-xl">卫星运管系统01234satellite</span>
    <span class="MiSansB" style="font-size: 12px">卫星运管系统01234satellite</span> -->

    <PvToggleSwitch
      class="m-4 w-24"
      @update:model-value="toggleTheme"
      v-model="isDark"
    />
    <div class="flex items-center justify-center">
      <PvButton
        label="Submit"
        class="m-4 w-24"
        unstyled
        @click="handleSbumit"
      />
      <PvButton class="m-4 w-24" label="Primary" />
      <PvButton class="m-4 w-24" label="Secondary" severity="secondary" />
      <PvButton class="m-4 w-24" label="Success" severity="success" />
      <PvButton class="m-4 w-24" label="Info" severity="info" />
      <PvButton class="m-4 w-24" label="Warn" severity="warn" />
      <PvButton
        class="m-4 w-24"
        label="Danger"
        severity="danger"
        @click="handleToast"
      />
      <PvButton
        class="m-4 w-24"
        label="Contrast"
        severity="contrast"
        @click="handleConfirm"
      />
    </div>
    <PvButton
      class="m-4 w-24"
      label="退出登录"
      severity="contrast"
      @click="logout"
    />
  </div>
</template>
