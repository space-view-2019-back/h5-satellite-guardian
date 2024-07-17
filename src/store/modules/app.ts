import {
  Satellite,
  queryAuthedSatelliteGroupRES,
} from '@/api/sat-basic/types/UserModelTypes'
import { TOKEN_KEY } from '@/enums/CacheEnum'
import { resetRouter } from '@/router'

export const useAppStore = defineStore('app', () => {
  // 卫星选择器高度
  const constellationPageHeight = ref(0)
  const setConstellationPageHeight = (height: number) => {
    constellationPageHeight.value = height
  }

  // 当前卫星
  const satellite = ref<Satellite>()
  const setSatellite = (_satellite: Satellite) => {
    satellite.value = _satellite
  }

  // 当前星座
  const constellation = ref<string>('')
  const setConstellation = (_constellation: string) => {
    constellation.value = _constellation
  }

  // 星座卫星参数
  const satelliteGroup = ref<queryAuthedSatelliteGroupRES>({ 其他星座: [] })
  const setSatelliteGroup = (data: queryAuthedSatelliteGroupRES) => {
    satelliteGroup.value = data
  }

  return {
    satelliteGroup,
    setSatelliteGroup,
    satellite,
    setSatellite,
    constellation,
    setConstellation,
    constellationPageHeight,
    setConstellationPageHeight,
  }
})
