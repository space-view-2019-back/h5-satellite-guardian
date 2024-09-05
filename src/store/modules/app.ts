import {
  aisAuthedSatelliteGroup,
  queryAuthedSatelliteGroup,
} from '@/api/sat-basic/UserModel'
import {
  Satellite,
  SatelliteParamCascadeSelect,
  queryAuthedSatelliteGroupRES,
} from '@/api/sat-basic/types/UserModelTypes'
import { TOKEN_KEY } from '@/enums/CacheEnum'
import { PlatformEnum } from '@/enums/PlatformEnum'
import { resetRouter } from '@/router'

export const useAppStore = defineStore('app', () => {
  // 当前平台 satellite-运管系统 dataPlatform-数据平台
  const platform = ref<PlatformEnum>(PlatformEnum.SatelliteGuardian)
  const setPlatform = (value: PlatformEnum) => {
    platform.value = value
  }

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
  // 卫星参数级联选择对象
  const satelliteGroupCascader = ref<SatelliteParamCascadeSelect[]>([])
  // ais卫星参数级联选择对象
  const aisSatelliteGroupCascader = ref<SatelliteParamCascadeSelect[]>([])

  const setSatelliteGroup = (
    data: queryAuthedSatelliteGroupRES,
    type: 'public' | 'ais' = 'public'
  ) => {
    satelliteGroup.value = data
    const _data = Object.keys(data).map((i) => ({
      label: i,
      key: i,
      cIds: data[i].map((j) => j.id),
      children: data[i].map((j) => ({
        label: j.cnName,
        key: `${j.cnName}@${j.id}`,
        id: j.id,
      })),
    }))
    if (type === 'public') {
      satelliteGroupCascader.value = _data
    } else {
      aisSatelliteGroupCascader.value = _data
    }
  }

  // 侧边栏宽度
  const sidebarWidth = ref(0)
  const setSidebarWidth = (width: number) => {
    sidebarWidth.value = width
  }

  // 获取卫星星座信息
  // 获取信息
  function getSatelliteGroup() {
    return new Promise<queryAuthedSatelliteGroupRES>((resolve, reject) => {
      queryAuthedSatelliteGroup()
        .then((data) => {
          if (!data) {
            reject()
            return
          }
          setSatelliteGroup(data.info)
          resolve(data.info)
        })
        .catch((error) => {
          reject(error)
        })
    })
  }
  function getAisSatelliteGroup() {
    return new Promise<queryAuthedSatelliteGroupRES>((resolve, reject) => {
      // ais卫星参数级联选择对象
      aisAuthedSatelliteGroup()
        .then((data) => {
          if (!data) {
            reject()
            return
          }
          setSatelliteGroup(data.info, 'ais')
          resolve(data.info)
        })
        .catch((error) => {
          reject(error)
        })
    })
  }

  return {
    platform,
    setPlatform,
    satelliteGroup,
    setSatelliteGroup,
    getSatelliteGroup,
    getAisSatelliteGroup,
    satellite,
    setSatellite,
    constellation,
    setConstellation,
    constellationPageHeight,
    setConstellationPageHeight,
    sidebarWidth,
    setSidebarWidth,
    satelliteGroupCascader,
    aisSatelliteGroupCascader,
  }
})
