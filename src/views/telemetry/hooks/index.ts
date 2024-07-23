import { useAppStore } from '@/store/modules/app'
import { computed, onMounted, ref } from 'vue'

const app = useAppStore()

/**
 * 动态宽度
 */
export const useGetWidth = (paddingSize: number = 20) => {
  const appWidth = ref(0)
  const getWidth = () => {
    const width = document.querySelector(`.app-main`)?.clientWidth
    if (!width) {
      return setTimeout(() => {
        getWidth()
      }, 100)
    }
    appWidth.value = width
  }
  onMounted(() => {
    getWidth()
  })

  return computed(() => {
    return appWidth.value - app.sidebarWidth - paddingSize
  })
}
