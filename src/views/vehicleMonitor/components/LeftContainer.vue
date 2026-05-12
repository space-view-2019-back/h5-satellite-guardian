<template>
  <div
    class="fixed left-0 top-0 z-10 flex h-[100vh] w-[400px] flex-col bg-[rgba(0,0,0,0.8)] text-white"
  >
    <!-- 标题 - 固定不滚动 -->
    <div class="border-b border-gray-600 p-4">
      <h2 class="text-lg font-medium text-white">车辆信息</h2>
    </div>

    <!-- 车辆列表 - 可滚动区域 -->
    <div class="flex-1 overflow-y-auto">
      <div
        v-for="vehicle in vehicleList"
        :key="vehicle.id"
        class="vehicle-item border-b border-gray-600 px-4 py-2"
        @click="handleVehicle(vehicle)"
      >
        <!-- 车辆名称和状态 -->
        <div class="mb-2 flex items-center justify-between">
          <span class="text-base font-medium text-white">
            {{ vehicle.carName }}
          </span>
          <span
            class="rounded px-2 py-1 text-base"
            :class="!vehicle.paused ? 'text-[#fff48c]' : 'text-[#ff4c4c]'"
          >
            {{ vehicle.paused ? '车辆静止' : '运输中' }}
          </span>
        </div>

        <!-- 路线信息 -->
        <div class="route-info">
          <!-- 开始地点 -->
          <div class="mb-2 flex items-center justify-between">
            <div class="rounded bg-[#292d30] px-2 py-1 text-xs text-white">
              {{ vehicle.origin }}
            </div>
            <!-- 中间的连接线和时间 -->
            <div class="mx-0 flex flex-1 items-center justify-center">
              <div class="flex items-center">
                <div class="w-8 border-b border-dashed border-gray-500"></div>
                <div class="mx-2 flex items-center space-x-1">
                  <SvgIcon icon-class="satellite" size="16" />
                  <div class="w-12 border-b border-gray-500"></div>
                  <span
                    class="rounded bg-[#292d30] px-2 py-1 text-xs text-white"
                  >
                    {{
                      calculateDuration(
                        vehicle.estimatedDeparture,
                        vehicle.estimatedArrival
                      )
                    }}
                  </span>
                </div>
                <div class="w-12 border-b border-gray-500"></div>
                <svg
                  t="1765936404630"
                  class="-ml-2 text-gray-500"
                  viewBox="0 0 1024 1024"
                  version="1.1"
                  xmlns="http://www.w3.org/2000/svg"
                  p-id="2411"
                  width="16"
                  height="16"
                >
                  <path
                    d="M707.61856 495.14624l-357.5296-357.5296c-9.30816-9.30688-24.40064-9.30688-33.70752 0-9.30816 9.30816-9.30816 24.40064 0 33.7088L657.056 512 316.38144 852.67456c-9.30816 9.30688-9.30816 24.40064 0 33.7088 4.65408 4.65536 10.75328 6.98112 16.85376 6.98112 6.10048 0 12.19968-2.32576 16.85376-6.98112l357.5296-357.5296C716.92672 519.5456 716.92672 504.4544 707.61856 495.14624z"
                    p-id="2412"
                    fill="currentColor"
                  />
                </svg>
              </div>
            </div>
            <div class="rounded bg-[#292d30] px-2 py-1 text-xs text-white">
              {{ vehicle.destination }}
            </div>
          </div>

          <!-- 地点和时间 -->
          <div class="mb-2 flex items-center justify-between">
            <div class="text-left">
              <div class="text-xs text-gray-400">
                {{ vehicle.estimatedDeparture }}
              </div>
            </div>

            <div class="text-right">
              <div class="text-xs text-gray-400">
                {{ vehicle.estimatedArrival }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <VehicleDialog
    :vehicle="currentVehicle"
    @close-vehicle-dialog="closeVehicleDialog"
    @change-tracking="changeTracking"
  />
</template>

<script setup lang="ts">
import {
  GetVehicleSensorDataItem,
  VehicleItem,
  getVehicleGpsDataApi,
  vehicleListApi,
} from '@/api/sat-information/vehicleSensorDataController'
import truckIconUrl from '@/assets/images/truck.png'
import eventbus from '@/utils/eventbus'
import '@/utils/leaflet.polylineDecorator'
import MapUtil from '@/utils/mapUtil'
import { sleep } from '@/utils/threadUtil'
import * as L from 'leaflet'
import { onMounted, onUnmounted, ref } from 'vue'

import VehicleDialog from './VehicleDialog.vue'

interface TrackNode {
  lat: number
  lon: number
  time: string
  rotationAngle: number
}

// 车辆数据
const vehicleList = ref<VehicleItem[]>([])
let polylineDecorator: any = null // 分割线
let line: L.Polyline | null = null

// 车辆列表定时器
let refreshTimer: number | null = null

// 轨迹刷新定时器
let trackRefreshTimer: number | null = null

// 地图跟踪定时器（用于定时将地图视角跟随当前车辆）
let trackingTimer: number | null = null

// 首次加载标志
let isFirstLoad = true

const changeTracking = (isTracking: boolean) => {
  if (isTracking && currentVehicle.value) {
    // 开启跟踪：先清除旧定时器，再立即执行一次定位，然后每 3 秒刷新一次
    if (trackingTimer !== null) {
      clearInterval(trackingTimer)
      trackingTimer = null
    }

    const centerToCurrentVehicle = () => {
      if (!currentVehicle.value) return
      const marker = markerMap.get(currentVehicle.value.id)
      if (marker) {
        const latLng = marker.getLatLng()
        const bounds = L.latLngBounds(latLng, latLng)
        MapUtil.instance().map?.fitBounds(bounds, {
          padding: [80, 80],
          duration: 0,
          maxZoom: 16,
        })
      }
    }

    // 先执行一次
    centerToCurrentVehicle()
    // 再开启定时刷新（3 秒一次）
    trackingTimer = window.setInterval(centerToCurrentVehicle, 3000)
  } else {
    // 关闭跟踪：取消定时器
    if (trackingTimer !== null) {
      clearInterval(trackingTimer)
      trackingTimer = null
    }
  }
}

// let times = 0

onMounted(() => {
  getVehicleList()
  // 每3秒刷新一次
  refreshTimer = window.setInterval(() => {
    // times++
    getVehicleList()
  }, 3000)
})

onUnmounted(() => {
  // 清除定时器
  if (refreshTimer !== null) {
    clearInterval(refreshTimer)
    refreshTimer = null
  }
  if (trackingTimer !== null) {
    clearInterval(trackingTimer)
    trackingTimer = null
  }
  closeVehicleDialog()
})

const getVehicleList = async () => {
  const { status, info } = await vehicleListApi()
  // 临时模拟出来的
  // info.push({
  //   id: '25121602',
  //   carName: '2号车',
  //   lastSensorDataId: '2003287856498307073',
  //   lastUpdatedAt: '2025-12-23 10:13:39',
  //   vehicleTrainId: '2025121702',
  //   destination: '佛山',
  //   estimatedArrival: '25年12月28日 09时39分',
  //   origin: '广州',
  //   estimatedDeparture: '25年12月17日 09时40分',
  //   paused: true,
  //   lastVehicleSensorData: {
  //     id: '2003287856498307073',
  //     carId: '25121601',
  //     vehicleTrainId: '2025121702',
  //     carName: '1号车',
  //     reportTime: '2025-12-23 10:13:39',
  //     temp1: 21.9,
  //     temp2: 21.4,
  //     humidity1: 65.4,
  //     humidity2: 63.1,
  //     pm51: 23635,
  //     pm52: 44960,
  //     accelAxisX1: 45.559,
  //     accelAxisY1: 27.052,
  //     accelAxisZ1: 58.507,
  //     accelAxisX2: 61.648,
  //     accelAxisY2: 3.379,
  //     accelAxisZ2: 14.96,
  //     gpsCode: '200',
  //     gpsDesc: '成功',
  //     latitude: 22.518994 + Math.random() * 0.001,
  //     longitude: 113.923571 + Math.random() * 0s.001,
  //     createdAt: '2025-12-23 10:13:39',
  //   },
  // })

  if (status && info) {
    // 将API返回的数据转换为组件需要的格式
    vehicleList.value = info
    if (currentVehicle.value.id) {
      currentVehicle.value =
        info.find((v: VehicleItem) => v.id === currentVehicle.value.id) ||
        ({} as VehicleItem)
    }
    // 添加或更新标记
    info.forEach((vehicle: VehicleItem) => {
      addMarker(vehicle)
    })
    // 删除markerMap中不在vehicleList中的车辆标记
    const currentVehicleIds = new Set(info.map((v: VehicleItem) => v.id))
    markerMap.forEach((marker, vehicleId) => {
      if (!currentVehicleIds.has(vehicleId)) {
        marker.remove()
        markerMap.delete(vehicleId)
      }
    })

    // 首次加载时，缩放至所有车辆的范围
    if (isFirstLoad && info.length > 0) {
      const map = MapUtil.instance().map
      if (map) {
        // 收集所有车辆的坐标
        const bounds = L.latLngBounds([])
        info.forEach((vehicle: VehicleItem) => {
          const { latitude, longitude } = vehicle.lastVehicleSensorData
          if (latitude && longitude) {
            bounds.extend([latitude, longitude])
          }
        })
        // 如果边界有效，则缩放地图
        if (bounds.isValid()) {
          map.fitBounds(bounds, {
            padding: [50, 50], // 添加一些内边距
            duration: 1.0, // 动画时长
          })
        }
      }
      isFirstLoad = false
    }
  }
}

const currentVehicle = ref<VehicleItem>({} as VehicleItem)
const handleVehicle = async (vehicle: VehicleItem) => {
  ;(vehicle as any).loading = true
  try {
    currentVehicle.value = vehicle
    eventbus.$emit('showVehicle')
    // 查询历史轨迹
    await getVehicleTrackList(vehicle)

    // 启动轨迹定时刷新（每 3 秒）
    if (trackRefreshTimer !== null) {
      clearInterval(trackRefreshTimer)
      trackRefreshTimer = null
    }
    trackRefreshTimer = window.setInterval(() => {
      getVehicleTrackList(vehicle)
    }, 3000)
    await sleep(1000)
  } finally {
    ;(vehicle as any).loading = false
  }
}

const lastNode = ref<GetVehicleSensorDataItem | null>(null)
const getVehicleTrackList = async (vehicle: VehicleItem) => {
  // info的数据结构为：[{ lat: number, lon: number, time: string }]
  const { status, info } = await getVehicleGpsDataApi({
    vehicleTrainId: vehicle.vehicleTrainId as string,
    startTime: parseChineseDate(vehicle.estimatedDeparture),
    endTime: parseChineseDate(vehicle.estimatedArrival),
    paramKeys: [],
  })

  // const last = info[info.length - 1]

  // for (let i = 0; i < times; i++) {
  //   info.push({
  //     lat: last.lat + (i + 1) * 0.0002,
  //     lon: last.lon + (i + 1) * 0.0002,
  //     time: dayjs(last.time).add(i, 'seconds').format('YYYY-MM-DD HH:mm:ss'),
  //   })
  // }

  if (status && info) {
    if (info.length < 2) {
      // 删除轨迹线
      return
    }
    // 长度不同或者最后一个点不同，代表数据更新了，需要重新绘制轨迹
    if (
      JSON.stringify(lastNode.value) !== JSON.stringify(info[info.length - 1])
    ) {
      // 方案一轨迹
      // drawVehicleTrack(info)
      // lastNode.value = info[info.length - 1]
      // 方案二轨迹

      console.log('info', info)

      drawVehicleTrack2(info)
      lastNode.value = info[info.length - 1]
    }
  }
}

const drawVehicleTrack = (data: GetVehicleSensorDataItem[]) => {
  const trackNodesArr: TrackNode[] = []
  for (let i = 0; i < data.length; i++) {
    const node: TrackNode = {
      lat: data[i].lat,
      lon: data[i].lon,
      time: data[i].time,
      rotationAngle: 0,
    }
    if (!node.lat || !node.lon) continue
    const currentLatLng = L.latLng(node.lat, node.lon)
    if (i < data.length - 1) {
      const next = data[i + 1]
      const nextLatLng = L.latLng(next.lat, next.lon)
      node.rotationAngle = MapUtil.getBearing(currentLatLng, nextLatLng)
    }
    trackNodesArr.push(node)
  }
  MapUtil.instance().drawVehicleTrack(trackNodesArr)
}

const drawVehicleTrack2 = (data: GetVehicleSensorDataItem[]) => {
  const latlngs = data.map((item) => [item.lat, item.lon])

  // 1.添加普通线
  if (line) {
    line.setLatLngs(latlngs as L.LatLngExpression[])
  } else {
    line = L.polyline(latlngs as L.LatLngExpression[], {}).addTo(
      MapUtil.instance().map!
    )
  }

  if (polylineDecorator) {
    // @ts-ignore
    polylineDecorator.setPaths(latlngs)
  } else {
    // @ts-ignore
    polylineDecorator = L.polylineDecorator(line, {
      patterns: [
        {
          offset: 25,
          repeat: 50,
          // @ts-ignore
          symbol: L.Symbol.arrowHead({
            pixelSize: 6,
            polygon: false,
            pathOptions: {
              stroke: true,
              fillOpacity: 0.8,
              weight: 1.5,
              color: '#fff',
            },
          }),
        },
      ],
    }).addTo(MapUtil.instance().map!)
  }

  MapUtil.instance().drawVehicleTrack2(data)
}

// 转换中文日期格式为标准格式
const parseChineseDate = (chineseDate: string): string => {
  if (!chineseDate) return ''

  // 解析格式：25年12月18日 09时39分
  const regex = /(\d{2})年(\d{1,2})月(\d{1,2})日\s*(\d{1,2})时(\d{1,2})分/
  const match = chineseDate.match(regex)

  if (match) {
    const [, year, month, day, hour, minute] = match
    // 假设是20xx年，如果年份小于50则认为是20xx，否则是19xx
    const fullYear = parseInt(year) < 50 ? `20${year}` : `19${year}`
    const paddedMonth = month.padStart(2, '0')
    const paddedDay = day.padStart(2, '0')
    const paddedHour = hour.padStart(2, '0')
    const paddedMinute = minute.padStart(2, '0')

    return `${fullYear}-${paddedMonth}-${paddedDay} ${paddedHour}:${paddedMinute}:00`
  }

  // 如果解析失败，返回空字符串或默认值
  return ''
}

const closeVehicleDialog = () => {
  currentVehicle.value = {} as VehicleItem
  MapUtil.instance().removeVehicleTrack2()
  if (line) {
    line.remove()
    line = null
  }
  if (polylineDecorator) {
    polylineDecorator.remove()
    polylineDecorator = null
  }

  // 关闭地图跟踪定时器
  if (trackingTimer !== null) {
    clearInterval(trackingTimer)
    trackingTimer = null
  }

  // 关闭轨迹刷新定时器
  if (trackRefreshTimer !== null) {
    clearInterval(trackRefreshTimer)
    trackRefreshTimer = null
  }

  if (trackingTimer !== null) {
    clearInterval(trackingTimer)
    trackingTimer = null
  }

  lastNode.value = null
}

// 计算运输时长的辅助函数
const calculateDuration = (departure: string, arrival: string) => {
  try {
    // 解析时间格式 "25年12月17日 09时39分"
    const parseTime = (timeStr: string) => {
      const match = timeStr.match(
        /(\d{2})年(\d{2})月(\d{2})日\s(\d{2})时(\d{2})分/
      )
      if (match) {
        const [, year, month, day, hour, minute] = match
        return new Date(
          2000 + parseInt(year),
          parseInt(month) - 1,
          parseInt(day),
          parseInt(hour),
          parseInt(minute)
        )
      }
      return null
    }

    const departureTime = parseTime(departure)
    const arrivalTime = parseTime(arrival)
    if (departureTime && arrivalTime) {
      const diffMs = arrivalTime.getTime() - departureTime.getTime()
      const diffHours = Math.abs(Math.floor(diffMs / (1000 * 60 * 60)))
      return `${diffHours}H`
    }
  } catch (error) {
    console.error('计算时长失败:', error)
  }
  return '未知'
}

const formatCoordinatesTooltip = (
  lat: number,
  lng: number,
  gpsTime: string
): string => {
  // const latDMS = MapUtil.decimalToDMS(lat, 'latitude')
  // const lngDMS = MapUtil.decimalToDMS(lng, 'longitude')
  return `
      <div style="padding: 4px 8px; font-size: 12px; line-height: 1.5;">
        <div><strong>车辆位置</strong></div>
        <div>经度: ${lng}°</div>
        <div>纬度: ${lat}°</div>
        <div>时间: ${gpsTime}</div>
      </div>
    `
}

const markerMap: Map<string, L.Marker> = new Map()

const addMarker = (vehicle: VehicleItem) => {
  const { latitude, longitude, gpsTime } = vehicle.lastVehicleSensorData

  // 如果标记已存在，更新位置和 tooltip
  if (markerMap.has(vehicle.id)) {
    const marker = markerMap.get(vehicle.id)
    if (marker) {
      marker.setLatLng([latitude, longitude])
      // marker.setLatLng([latitude + times * 0.0002, longitude + times * 0.0002])
      // 更新 tooltip 内容
      const tooltip = marker.getTooltip()
      if (tooltip) {
        tooltip.setContent(
          formatCoordinatesTooltip(latitude, longitude, gpsTime)
        )
      } else {
        // 如果 tooltip 不存在，重新绑定
        marker.bindTooltip(
          formatCoordinatesTooltip(latitude, longitude, gpsTime),
          {
            permanent: false,
            direction: 'top',
            offset: [0, -12],
            className: 'vehicle-marker-tooltip',
          }
        )
      }
    }
    return // 标记已存在，直接返回，不创建新标记
  }

  // 如果标记不存在，创建新标记
  // 使用 DivIcon 创建带脉冲动画的自定义图标
  const marker = L.marker(
    [
      vehicle.lastVehicleSensorData.latitude,
      vehicle.lastVehicleSensorData.longitude,
    ],
    {
      title: vehicle.carName,
      icon: L.divIcon({
        html: `
          <div class="vehicle-marker-container">
            <div class="vehicle-marker-pulse"></div>
            <div class="vehicle-marker-pulse-ring"></div>
            <img src="${truckIconUrl}" class="vehicle-marker-icon" alt="车辆" />
          </div>
        `,
        className: 'custom-vehicle-marker',
        iconSize: [48, 24],
        iconAnchor: [24, 12],
      }),
      zIndexOffset: 1000, // 设置较高的层级，确保显示在轨迹点上方
    }
  )
  marker.bindTooltip(formatCoordinatesTooltip(latitude, longitude, gpsTime), {
    permanent: false,
    direction: 'top',
    offset: [0, -12],
    className: 'vehicle-marker-tooltip',
  })
  marker.addTo(MapUtil.instance().map!)
  markerMap.set(vehicle.id, marker)
}
</script>

<style scoped lang="scss">
.vehicle-item {
  transition: all 0.3s ease;
  cursor: pointer;

  &:hover {
    background-color: #333538;
    border-color: #4a5568;
  }
}

.route-info {
  .h-2.w-2 {
    flex-shrink: 0;
  }
}

/* 滚动条样式 */
::-webkit-scrollbar {
  width: 6px;
}

::-webkit-scrollbar-track {
  background: #2a2c2e;
}

::-webkit-scrollbar-thumb {
  background: #4a5568;
  border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
  background: #5a6578;
}
</style>

<style lang="scss">
/* 车辆标记样式 - 不使用 scoped 以便应用到动态创建的 marker */
.custom-vehicle-marker {
  background: transparent !important;
  border: none !important;
}

.vehicle-marker-container {
  position: relative;
  width: 48px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* 车辆图标本身 */
.vehicle-marker-icon {
  position: relative;
  width: 48px;
  height: 24px;
  z-index: 3;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.6));
}

/* 脉冲背景光晕 - 固定大小，持续发光 */
.vehicle-marker-pulse {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 60px;
  height: 30px;
  background: radial-gradient(
    circle,
    rgba(96, 241, 236, 0.4) 0%,
    rgba(96, 241, 236, 0) 70%
  );
  border-radius: 50%;
  z-index: 1;
  animation: pulse-glow 2s ease-in-out infinite;
}

/* 脉冲外圈 - 不断扩大并淡出 */
.vehicle-marker-pulse-ring {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 48px;
  height: 24px;
  border: 2px solid rgba(96, 241, 236, 0.8);
  border-radius: 50%;
  z-index: 2;
  animation: pulse-ring 2s ease-out infinite;
}

/* 脉冲光晕动画 - 呼吸效果 */
@keyframes pulse-glow {
  0%,
  100% {
    opacity: 0.6;
    transform: translate(-50%, -50%) scale(1);
  }
  50% {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1.1);
  }
}

/* 脉冲圆环动画 - 扩散效果 */
@keyframes pulse-ring {
  0% {
    transform: translate(-50%, -50%) scale(0.8);
    opacity: 1;
  }
  100% {
    transform: translate(-50%, -50%) scale(1.8);
    opacity: 0;
  }
}

/* Tooltip 样式优化 */
.vehicle-marker-tooltip {
  background-color: rgba(0, 0, 0, 0.9) !important;
  border: 1px solid #60f1ec !important;
  border-radius: 4px !important;
  color: #ffffff !important;
  font-size: 12px !important;
  padding: 8px !important;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.5) !important;
}

.vehicle-marker-tooltip::before {
  border-top-color: #60f1ec !important;
}
</style>
