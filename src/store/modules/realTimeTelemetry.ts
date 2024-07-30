import {
  queryAuthedParamGroupItem,
  queryAuthedParamGroupRES,
} from '@/api/sat-basic/types/UserModelTypes'
import EventBus from '@/utils/eventbus'

import { useAppStore } from './app'

export const useRealTimeTelemetryStore = defineStore(
  'realTimeTelemetry',
  () => {
    const app = useAppStore()

    /**
     * 所有星座卫星参数
     */
    const satelliteGroup = ref<queryAuthedParamGroupRES>({})
    const setSatelliteGroup = (data: queryAuthedParamGroupRES) => {
      satelliteGroup.value = data
    }

    /**
     * 当前卫星参数
     */
    const satelliteParam = ref<{ [key: string]: queryAuthedParamGroupItem[] }>(
      {}
    )
    const setSatelliteParam = (data: {
      [key: string]: queryAuthedParamGroupItem[]
    }) => {
      satelliteParam.value = data
    }
    // 自动设定当前卫星参数
    const setSatelliteGroupData = () => {
      if (Object.keys(satelliteGroup.value).length && app.satellite?.id) {
        satelliteParam.value = satelliteGroup.value[app.satellite?.id || '']
      } else {
        return setTimeout(() => {
          setSatelliteGroupData()
        }, 100)
      }
    }
    watch([() => app.satellite?.id], () => {
      setSatelliteGroupData()
    })
    onMounted(() => {
      setSatelliteGroupData()
    })

    /**
     * 用户已选参数 - 包节点
     */
    const packNodes = ref<{ [key: string]: queryAuthedParamGroupItem[] }>({})
    const setPackNodes = (
      label: string,
      nodes: queryAuthedParamGroupItem[]
    ) => {
      packNodes.value[label] = nodes
    }

    /**
     * 用户当前选中的Tba
     */
    const currentTab = ref<string>('')
    const setCurrentTab = (tab: string) => {
      currentTab.value = tab
    }

    /**
     * 曲线分组
     */
    const curveGroup = ref<{ [key: string]: any[] }>({})
    const setCurveGroup = (key: string, value: any) => {
      if (curveGroup.value[key] && Array.isArray(curveGroup.value[key])) {
        curveGroup.value[key].push(value)
        EventBus.$emit('changeGroupLength')
      } else {
        curveGroup.value[key] = [value]
      }
    }

    /**
     * 表头全选按钮缓存
     */
    const checkAll = ref(false)
    const setCheckAll = (value: boolean) => {
      checkAll.value = value
    }

    return {
      satelliteGroup,
      setSatelliteGroup,
      satelliteParam,
      setSatelliteParam,
      packNodes,
      setPackNodes,
      currentTab,
      setCurrentTab,
      curveGroup,
      setCurveGroup,
      checkAll,
      setCheckAll,
    }
  }
)
