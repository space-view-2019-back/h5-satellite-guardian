import { AreaShip, TrackNode } from '@/api/sat-ais-handle/types'
import EventBus from '@/utils/eventbus'
import { LatLng } from 'leaflet'
import { cloneDeep } from 'lodash-es'

interface SimplifiedPoints {
  index: number //当前运行到第几段轨迹
  percent: number
  timestamp: string
  isComing: boolean //是否即将到达
}

export const useAisStore = defineStore('ais', () => {
  /**
   * 保存当前缩放层级和中心点，便于删除轨迹时恢复视图
   */
  const zoom = ref(4)
  const setZoom = (val: number) => {
    zoom.value = val
  }

  const center = ref<LatLng>(new LatLng(23.024, 100.506))
  const setCenter = (val: LatLng) => {
    center.value = val
  }

  const timeProgress = ref(0)
  const setTimeProgress = (progress: number) => {
    if (progress >= 0 && progress <= 100) {
      timeProgress.value = progress
    }
  }

  const trackNodesArr = ref<TrackNode[]>([])
  const setTrackNodesArr = (nodes: TrackNode[]) => {
    trackNodesArr.value = nodes
    setSimplifiedPoints(nodes)
  }

  /**
   * 对trackNodesArr进行抽稀，
   * 如果大于10个，则保留10个，否则保留全部
   */
  const simplifiedPoints = ref<SimplifiedPoints[]>([])
  const updateSimplifiedPoints = (val: SimplifiedPoints[]) => {
    simplifiedPoints.value = val
  }

  const setSimplifiedPoints = (pointList: TrackNode[]) => {
    if (pointList.length < 2) return
    const totalDuration =
      pointList[pointList.length - 1].diffInSecondsFromStart!
    // 公共逻辑：根据索引添加百分比和索引
    const addPointData = (index: number) => {
      if (index === 0) return
      const percent = pointList[index].diffInSecondsFromStart! / totalDuration
      simplifiedPoints.value.push({
        index,
        percent,
        timestamp: pointList[index].timestamp || pointList[index].time,
        isComing: false,
      })
    }
    // 1.不抽稀
    pointList.forEach((_, index) => addPointData(index))

    // 2.抽稀
    // simplifiedPoints.value = []

    // const totalCount = pointList.length
    // const targetCount = 15 // 目标抽稀后的点数
    // const step = Math.max(1, Math.floor(totalCount / targetCount)) // 确保step最小为1

    // if (totalCount > targetCount) {
    //   for (let i = 0; i < totalCount; i += step) {
    //     addPointData(i)
    //   }
    //   // 确保最后一个点被添加
    //   if (
    //     simplifiedPoints.value[simplifiedPoints.value.length - 1].index !==
    //     totalCount - 1
    //   ) {
    //     addPointData(totalCount - 1)
    //   }
    // } else {
    //   pointList.forEach((_, index) => addPointData(index))
    // }
  }

  /**
   * 当前运行到第几段轨迹
   */
  const currentIndex = ref(0)
  const setCurrentIndex = (index: number) => {
    currentIndex.value = index
  }

  /**
   * 当前每日统计是否开启
   */
  const isDailyStatistics = ref(false)
  const setIsDailyStatistics = (val: boolean) => {
    isDailyStatistics.value = val
    // 如果之前日常统计数据，且关闭了,监听地图事件
    if (dailyStatisticsShipCount.value !== null && !val) {
      EventBus.$emit('handleShipEvent')
      dailyStatisticsShipCount.value = null
    }
  }

  /**
   * 日常统计船舶总数
   */
  const dailyStatisticsShipCount = ref<number | null>(null)
  const setDailyStatisticsShipCount = (val: number | null) => {
    dailyStatisticsShipCount.value = val
  }
  /**
   * 区域查询船舶总数
   */
  const shipCount = ref(0)
  const setShipCount = (val: number) => {
    shipCount.value = val
  }

  /**
   * 记录上一次船舶过滤的查询条件
   */
  const initFilter = {
    slStart: 0,
    slEnd: 500,
  }
  const lastShipFilter = ref<AreaShip>({
    ...initFilter,
  })
  const setLastShipFilter = (val: AreaShip) => {
    lastShipFilter.value = val
  }
  const initLastShipFilter = () => {
    setLastShipFilter({ ...initFilter })
  }

  return {
    timeProgress,
    setTimeProgress,
    trackNodesArr,
    setTrackNodesArr,
    currentIndex,
    setCurrentIndex,
    simplifiedPoints,
    updateSimplifiedPoints,
    setSimplifiedPoints,
    zoom,
    setZoom,
    center,
    setCenter,
    isDailyStatistics,
    setIsDailyStatistics,
    dailyStatisticsShipCount,
    setDailyStatisticsShipCount,
    shipCount,
    setShipCount,
    initFilter,
    lastShipFilter,
    setLastShipFilter,
    initLastShipFilter,
  }
})
