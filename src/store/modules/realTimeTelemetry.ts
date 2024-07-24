import { queryAuthedParamGroupRES } from '@/api/sat-basic/types/UserModelTypes'

export const useRealTimeTelemetryStore = defineStore(
  'realTimeTelemetry',
  () => {
    // 星座卫星参数
    const satelliteGroup = ref<queryAuthedParamGroupRES>({})
    const setSatelliteGroup = (data: queryAuthedParamGroupRES) => {
      satelliteGroup.value = data
    }

    return {
      satelliteGroup,
      setSatelliteGroup,
    }
  }
)
