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

/**
 * 通过文本赛选元素 类名要精准
 */
export const getElementByText = (
  selector: string,
  text: string
): HTMLElement | null => {
  const elements = document.querySelectorAll(selector)
  for (let i = 0; i < elements.length; i++) {
    if (elements[i].textContent === text) {
      return elements[i] as HTMLElement
    }
  }
  return null
}
