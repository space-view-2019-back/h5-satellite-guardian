import {
  queryAuthedParamGroupItem,
  queryAuthedParamGroupRES,
} from '@/api/sat-basic/types/UserModelTypes'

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
    const packNodes = ref<queryAuthedParamGroupItem[]>([])
    const setPackNodes = (nodes: queryAuthedParamGroupItem[]) => {
      packNodes.value = nodes
    }

    return {
      satelliteGroup,
      setSatelliteGroup,
      satelliteParam,
      setSatelliteParam,
      packNodes,
      setPackNodes,
    }
  }
)
