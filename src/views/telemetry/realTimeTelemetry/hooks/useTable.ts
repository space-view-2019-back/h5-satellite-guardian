import { useAppStore } from '@/store/modules/app'
import 'vue'

const app = useAppStore()
/**
 * 获取表格数据
 */
export const useGetTableData = () => {}

/**
 * 获取参数模块高度
 */
export const useParamModelHeight = (): ComputedRef<number> => {
  const appHeight = ref(0)
  onMounted(() => {
    appHeight.value = document.querySelector('.app-main')?.clientHeight || 0
  })
  return computed(() => {
    const chartHeight =
      document.querySelector('.telemetry-frame')?.clientHeight || 0
    document.querySelector('.telemetry-frame')?.clientHeight || 0
    return appHeight.value - (app.constellationPageHeight + chartHeight) - 50
  })
}

/**
 * 获取曲线分组高度
 */
export const useChartGroupHeight = (): ComputedRef<number> => {
  const appHeight = ref(0)
  onMounted(() => {
    appHeight.value = document.querySelector('.app-main')?.clientHeight || 0
  })
  return computed(() => {
    return appHeight.value - app.constellationPageHeight - 37
  })
}

/**
 * 获取表格高度
 */
export const useTableHeight = (): Ref<number> => {
  const appHeight = ref(0)
  const tableHeight = ref(0)

  onMounted(() => {
    appHeight.value = document.querySelector('.app-main')?.clientHeight || 0
  })
  const pTableList = 36
  const tabPanels =
    document.querySelector('.p-tabpanels .table-header')?.clientHeight || 0
  const chartHeight =
    document.querySelector('.telemetry-frame')?.clientHeight || 0
  document.querySelector('.telemetry-frame')?.clientHeight || 0

  const height = computed(() => {
    const _height =
      appHeight.value -
      (app.constellationPageHeight + chartHeight + pTableList + tabPanels) -
      110
    tableHeight.value = _height
    return _height
  })

  let timer: any = 0
  watch([() => height.value], () => {
    clearTimeout(timer)
    timer = setTimeout(() => {
      tableHeight.value = height.value
    }, 100)
  })
  return tableHeight
}
