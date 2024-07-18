<script setup lang="ts">
import { ThemeEnum } from '@/enums/ThemeEnum'
import router from '@/router'
import { useThemeStore, useUserStore } from '@/store'
import { sleep } from '@/utils/threadUtil'
import ToastUtil from '@/utils/toastUtil'
import { ref } from 'vue'
import { LocationQuery, useRoute } from 'vue-router'

const route = useRoute()
const userStore = useUserStore()
const themeStore = useThemeStore()

const loading = ref(false)
const login = async () => {
  loading.value = true
  await sleep(300)
  userStore
    .login()
    .then(() => {
      const { path, queryParams } = parseRedirect()
      router.push({ path: path, query: queryParams })
      ToastUtil.success('登录成功')
    })
    .catch(() => {})
    .finally(() => {
      loading.value = false
    })
}

/** 解析 redirect 字符串 为 path 和  queryParams */
function parseRedirect(): {
  path: string
  queryParams: Record<string, string>
} {
  const query: LocationQuery = route.query
  const redirect = (query.redirect as string) ?? '/'

  const url = new URL(redirect, window.location.origin)
  const path = url.pathname
  const queryParams: Record<string, string> = {}

  url.searchParams.forEach((value, key) => {
    queryParams[key] = value
  })

  return { path, queryParams }
}

/** 主题切换 */

const isDark = ref<boolean>(themeStore.theme === ThemeEnum.DARK)

const toggleTheme = (val: boolean) => {
  isDark.value = val
  themeStore.changeTheme(isDark.value ? ThemeEnum.DARK : ThemeEnum.LIGHT)
}
</script>

<template>
  <div class="flex h-full flex-col items-center">
    <span class="m-4">主题切换</span>
    <PvToggleSwitch
      class="m-4 w-24"
      @update:model-value="toggleTheme"
      v-model="isDark"
    />
    <span class="m-8 text-8xl text-slate-950 dark:text-white">
      卫星运管系统2.0
    </span>
    <h3 class="m-8 text-2xl font-bold text-slate-950 dark:text-white">
      请登录
    </h3>
    <PvButton
      class="m-4 w-24"
      label="登录"
      severity="contrast"
      @click="login"
      :loading="loading"
    />
  </div>
</template>
