import { queryAuthedSatelliteGroupRES } from '@/api/sat-basic/types/UserModelTypes'

export const useRealTimeTelemetryStore = defineStore(
  'realTimeTelemetry',
  () => {
    // 星座卫星参数
    const satelliteGroup = ref<queryAuthedSatelliteGroupRES>({ 其他星座: [] })
    const setSatelliteGroup = (data: queryAuthedSatelliteGroupRES) => {
      satelliteGroup.value = data
    }

    return {
      satelliteGroup,
      setSatelliteGroup,
    }
  }
)
