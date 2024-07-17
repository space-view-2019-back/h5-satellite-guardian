<script lang="ts" setup>
import { ThemeEnum } from '@/enums/ThemeEnum'
import router from '@/router'
import { useUserStore } from '@/store'
import { useAppStore } from '@/store/modules/app'
import ToastUtil from '@/utils/toastUtil'
import { ref } from 'vue'
import { useRoute } from 'vue-router'

const appStore = useAppStore()
const userStore = useUserStore()
const route = useRoute()

const value = ref(null)

/** 主题切换 */
const isDark = ref<boolean>(appStore.theme === ThemeEnum.DARK)

const toggleTheme = (val: boolean) => {
  isDark.value = val
  appStore.changeTheme(isDark.value ? ThemeEnum.DARK : ThemeEnum.LIGHT)
}

const logout = () => {
  userStore.logout().then(() => {
    router.push(`/login?redirect=${route.fullPath}`)
  })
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
  <div class="flex flex-col items-center justify-center">
    <PvToast />
    <!-- <ConfirmDialog /> -->
    <span class="m-4">主题切换</span>
    <PvToggleSwitch
      class="m-4 w-24"
      @update:model-value="toggleTheme"
      v-model="isDark"
    />
    <span class="m-8 text-8xl text-slate-950 dark:text-white">
      卫星运管系统2.0
    </span>
    <div class="flex items-center justify-center">
      <PvButton label="Submit" class="m-4 w-24" unstyled />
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
    <div class="mt-4">
      <PvSlider v-model="value" class="h-12 w-56" />
    </div>
    <PvButton
      class="m-4 w-24"
      label="退出登录"
      severity="contrast"
      @click="logout"
    />
  </div>
</template>
@/store/modules/theme
