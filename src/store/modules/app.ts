import { ThemeEnum } from '@/enums/ThemeEnum'
import { useStorage } from '@vueuse/core'
import { defineStore } from 'pinia'
import { watch } from 'vue'

// setup
export const useAppStore = defineStore('app', () => {
  // state
  // 主题：light-亮色(默认) dark-暗色
  const theme = useStorage<string>('theme', ThemeEnum.DARK)

  watch(
    theme,
    (newTheme, oldTheme) => {
      if (newTheme !== oldTheme) {
        if (newTheme === ThemeEnum.DARK) {
          document.documentElement.classList.add('dark')
        } else {
          document.documentElement.classList.remove('dark')
        }
      }
    },
    {
      immediate: true, // 立即执行，确保在侦听器创建时执行一次
    }
  )
  // actions
  /**
   * 切换主题
   */
  function changeTheme(val: ThemeEnum) {
    theme.value = val
  }

  return {
    theme,
    changeTheme,
  }
})
