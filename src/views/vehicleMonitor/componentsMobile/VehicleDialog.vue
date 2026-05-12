<template>
  <div>
    <Dialog
      v-model:visible="visible"
      :modal="true"
      :closable="false"
      :pt="dialogPtOptions"
      :style="{
        width: '100%',
        height: '100vh',
        border: 'none',
        maxHeight: '100vh',
      }"
    >
      <template #header>
        <div class="mt-4 flex w-full flex-col">
          <div class="flex h-8 items-center">
            <div
              class="ml-4 flex h-7 w-7 items-center justify-center rounded-lg bg-[#2A2A2A]"
            >
              <svg-icon size="16px" icon-class="filter" />
            </div>
            <div class="ml-4 flex-1">
              <div class="text-sm">车辆信息</div>
            </div>
            <Button
              size="small"
              severity="secondary"
              icon="pi pi-times"
              text
              rounded
              @click="closeDialog"
            />
          </div>
          <div class="mt-2 flex w-full items-start">
            <div class="h-0.5 w-12 bg-[#c7c5c5]"></div>
            <div class="h-px w-auto flex-1 bg-[#5d5d5d]"></div>
            <div class="ml-0.5 h-px w-3 bg-[#60f1ec]"></div>
          </div>
        </div>
      </template>
      <template #default>
        <div class="vehicle-content">
          <!-- 顶部状态信息 -->
          <div class="status-info">
            <div class="status-row">
              <span class="vehicle-name">
                {{ vehicle?.carName }}
              </span>
              <div class="h-3 w-px bg-[#60f1ec]"></div>
              <span class="status-time">
                {{ vehicle?.lastVehicleSensorData?.gpsTime ?? '--' }}
              </span>
            </div>
            <div class="vehicle-info-row">
              <span class="status-label">
                定位{{ vehicle?.lastVehicleSensorData?.gpsDesc }}
              </span>
              <div class="location-info">
                <i class="pi pi-map-marker location-icon"></i>
                <span class="coordinates">
                  {{ formatVehicleCoordinates(vehicle) }}
                </span>
              </div>
            </div>
          </div>

          <!-- 货车图片展示 -->
          <div class="truck-display">
            <img :src="truck" alt="货车" class="truck-image" />
          </div>

          <!-- 参数显示区域 -->
          <div class="params-section">
            <h3 class="section-title">
              参数显示
              <span class="text-sm text-[#999]">
                {{ vehicle?.lastVehicleSensorData?.reportTime ?? '--' }}
              </span>
            </h3>

            <div class="params-grid">
              <!-- 箱内温度 -->
              <div
                class="param-group border-b border-r border-[#1b1c1d]"
                @click="getChartData(['temp1', 'temp2'])"
              >
                <div class="param-header">
                  <span class="param-title">温度</span>
                  <SvgIcon icon-class="water-drops" size="16px" />
                </div>
                <div class="param-values">
                  <div class="param-item">
                    <span class="param-label">笼内</span>
                    <span class="param-value">
                      {{ vehicle?.lastVehicleSensorData?.temp2 ?? '--' }}°C
                    </span>
                  </div>
                  <div class="param-item">
                    <span class="param-label">笼外</span>
                    <span class="param-value">
                      {{ vehicle?.lastVehicleSensorData?.temp1 ?? '--' }}°C
                    </span>
                  </div>
                </div>
              </div>

              <!-- 三轴X轴加速度 -->
              <div
                class="param-group border-b border-[#1b1c1d]"
                @click="getChartData(['accel_axis_x1', 'accel_axis_x2'])"
              >
                <div class="param-header">
                  <span class="param-title">三轴X轴加速度</span>
                  <SvgIcon icon-class="icons_speed" size="16px" />
                </div>
                <div class="param-values">
                  <div class="param-item">
                    <span class="param-label">上层</span>
                    <span class="param-value">
                      {{ vehicle?.lastVehicleSensorData?.accelAxisX1 ?? '--' }}
                    </span>
                  </div>
                  <div class="param-item">
                    <span class="param-label">下层</span>
                    <span class="param-value">
                      {{ vehicle?.lastVehicleSensorData?.accelAxisX2 ?? '--' }}
                    </span>
                  </div>
                </div>
              </div>

              <!-- 箱内湿度 -->
              <div
                class="param-group border-b border-r border-[#1b1c1d]"
                @click="getChartData(['humidity1', 'humidity2'])"
              >
                <div class="param-header">
                  <span class="param-title">湿度</span>
                  <SvgIcon icon-class="温度" size="16px" />
                </div>
                <div class="param-values">
                  <div class="param-item">
                    <span class="param-label">笼内</span>
                    <span class="param-value">
                      {{ vehicle?.lastVehicleSensorData?.humidity2 ?? '--' }}%
                    </span>
                  </div>
                  <div class="param-item">
                    <span class="param-label">笼外</span>
                    <span class="param-value">
                      {{ vehicle?.lastVehicleSensorData?.humidity1 ?? '--' }}%
                    </span>
                  </div>
                </div>
              </div>

              <!-- 三轴Y轴加速度 -->
              <div
                class="param-group border-b border-[#1b1c1d]"
                @click="getChartData(['accel_axis_y1', 'accel_axis_y2'])"
              >
                <div class="param-header">
                  <span class="param-title">三轴Y轴加速度</span>
                  <SvgIcon icon-class="icons_speed" size="16px" />
                </div>
                <div class="param-values">
                  <div class="param-item">
                    <span class="param-label">上层</span>
                    <span class="param-value">
                      {{ vehicle?.lastVehicleSensorData?.accelAxisY1 ?? '--' }}
                    </span>
                  </div>
                  <div class="param-item">
                    <span class="param-label">下层</span>
                    <span class="param-value">
                      {{ vehicle?.lastVehicleSensorData?.accelAxisY2 ?? '--' }}
                    </span>
                  </div>
                </div>
              </div>

              <!-- 洁净度传感器 -->
              <div
                class="param-group border-b border-r border-[#1b1c1d]"
                @click="getChartData(['pm51', 'pm52'])"
              >
                <div class="param-header">
                  <span class="param-title">洁净度传感器</span>
                  <SvgIcon icon-class="传感器" size="16px" />
                </div>
                <div class="param-values">
                  <div class="param-item">
                    <span class="param-label">笼内</span>
                    <span
                      class="param-value"
                      :style="{
                        color: isPMValueHigh(
                          vehicle?.lastVehicleSensorData?.pm51
                        )
                          ? '#ff4444'
                          : '#ffffff',
                      }"
                    >
                      {{ formatPMValue(vehicle?.lastVehicleSensorData?.pm51) }}
                    </span>
                  </div>
                  <div class="param-item">
                    <span class="param-label">笼外</span>
                    <span
                      class="param-value"
                      :style="{
                        color: isPMValueHigh(
                          vehicle?.lastVehicleSensorData?.pm52
                        )
                          ? '#ff4444'
                          : '#ffffff',
                      }"
                    >
                      {{ formatPMValue(vehicle?.lastVehicleSensorData?.pm52) }}
                    </span>
                  </div>
                </div>
              </div>

              <!-- 三轴Z轴加速度 -->
              <div
                class="param-group border-b border-[#1b1c1d]"
                @click="getChartData(['accel_axis_z1', 'accel_axis_z2'])"
              >
                <div class="param-header">
                  <span class="param-title">三轴Z轴加速度</span>
                  <SvgIcon icon-class="icons_speed" size="16px" />
                </div>
                <div class="param-values">
                  <div class="param-item">
                    <span class="param-label">上层</span>
                    <span class="param-value">
                      {{ vehicle?.lastVehicleSensorData?.accelAxisZ1 ?? '--' }}
                    </span>
                  </div>
                  <div class="param-item">
                    <span class="param-label">下层</span>
                    <span class="param-value">
                      {{ vehicle?.lastVehicleSensorData?.accelAxisZ2 ?? '--' }}
                    </span>
                  </div>
                </div>
              </div>

              <!-- 除湿机工作状态 -->
              <div
                class="param-group border-b border-r border-[#1b1c1d]"
                @click="getChartData(['dehumidifier_status'])"
              >
                <div class="param-header">
                  <span class="param-title">除湿机工作状态</span>
                  <SvgIcon icon-class="icons_speed" size="16px" />
                </div>
                <div class="param-values">
                  <div class="param-item">
                    <span class="param-value">
                      {{
                        vehicle?.lastVehicleSensorData?.dehumidifierStatus === 1
                          ? '开机'
                          : vehicle?.lastVehicleSensorData
                                ?.dehumidifierStatus === 0
                            ? '关机'
                            : '--'
                      }}
                    </span>
                  </div>
                </div>
              </div>

              <!-- FFU工作状态 -->
              <div
                class="param-group border-b border-[#1b1c1d]"
                @click="getChartData(['ffu_status'])"
              >
                <div class="param-header">
                  <span class="param-title">FFU工作状态</span>
                  <SvgIcon icon-class="icons_speed" size="16px" />
                </div>
                <div class="param-values">
                  <div class="param-item">
                    <span class="param-value">
                      {{
                        vehicle?.lastVehicleSensorData?.ffuStatus === 1
                          ? '开机'
                          : vehicle?.lastVehicleSensorData.ffuStatus === 0
                            ? '关机'
                            : '--'
                      }}
                    </span>
                  </div>
                </div>
              </div>

              <!-- 蓄电池组电量 -->
              <div
                class="param-group border-r border-[#1b1c1d]"
                @click="getChartData(['battery_level'])"
              >
                <div class="param-header">
                  <span class="param-title">蓄电池组电量</span>
                  <SvgIcon icon-class="icons_speed" size="16px" />
                </div>
                <div class="param-values">
                  <div class="param-item">
                    <span class="param-value">
                      {{ vehicle?.lastVehicleSensorData?.batteryLevel ?? '--' }}
                      %
                    </span>
                  </div>
                </div>
              </div>

              <!-- 供电模式 -->
              <div class="param-group" @click="getChartData(['power_mode'])">
                <div class="param-header">
                  <span class="param-title">供电模式</span>
                  <SvgIcon icon-class="icons_speed" size="16px" />
                </div>
                <div class="param-values">
                  <div class="param-item">
                    <span class="param-value">
                      {{
                        vehicle?.lastVehicleSensorData?.powerMode === 1
                          ? '市电供电'
                          : vehicle?.lastVehicleSensorData.powerMode === 0
                            ? '蓄电池供电'
                            : '--'
                      }}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- 视频监控区域 -->
          <div class="video-section">
            <h3 class="section-title">视频监控</h3>
            <div class="video-container" ref="videoContainer"></div>
            <div v-if="videoError" class="video-error">
              <div>视频加载失败，请检查网络连接</div>
            </div>
          </div>

          <!-- 地图区域 -->
          <div class="map-section">
            <h3 class="section-title">地图位置</h3>
            <div class="mb-2 flex items-center gap-2">
              <span class="text-xs">跟踪车辆</span>
              <ToggleSwitch v-model="isTracking" @change="changeTracking" />
            </div>
            <div class="map-container">
              <div id="map-vehicle-dialog" class="h-full w-full"></div>
            </div>
          </div>
        </div>
      </template>
    </Dialog>

    <!-- 图表弹窗 -->
    <Dialog
      v-model:visible="chartVisible"
      :modal="true"
      :closable="true"
      :style="{ width: '100%', height: '100vh', maxHeight: '100vh' }"
      :header="currentChartConfig.title"
      :pt="{
        root: { class: 'chart-dialog-mobile' },
        content: { class: 'chart-dialog-content-mobile' },
      }"
    >
      <div ref="chartContainer" class="chart-container"></div>
    </Dialog>
  </div>
</template>

<script lang="ts" setup>
import {
  GetVehicleSensorDataItem,
  GetVehicleSensorDataQuery,
  VehicleItem,
  type VehicleSensorChartData,
  getVehicleGpsDataApi,
  getVehicleSensorChartDataApi,
} from '@/api/sat-information/vehicleSensorDataController'
import truck from '@/assets/images/truck.png'
import truckIconUrl from '@/assets/images/truck.png'
import EventBus from '@/utils/eventbus'
import '@/utils/leaflet.polylineDecorator'
import MapUtil from '@/utils/mapUtil'
import dayjs from 'dayjs'
import * as echarts from 'echarts'
import * as L from 'leaflet'
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'

const props = defineProps({
  vehicle: {
    type: Object as PropType<VehicleItem | null>,
    required: true,
    default: () => ({}),
  },
})

const dialogPtOptions = {
  mask: {
    class: 'vehicle-dialog-mask-mobile', // 给 p-dialog-mask 添加自定义类
  },
}

const visible = ref(false)
const chartVisible = ref(false)
const chartContainer = ref<HTMLElement>()
let chartInstance: echarts.ECharts | null = null

// 视频播放相关
const videoContainer = ref<HTMLElement>()
let jessibucaPlayer: any = null
const videoError = ref(false)
const videoUrl =
  'wss://test.qxsjcloud.com/rtp/34020000001310000191_34020000001310000191.flv'
// 容器计数器，确保每次创建都是新的容器
let containerCounter = 0

// 车辆标记和轨迹相关
let vehicleMarker: L.Marker | null = null
let polylineDecorator: any = null
let line: L.Polyline | null = null

// 轨迹刷新定时器
let trackRefreshTimer: number | null = null

// 记录最后一个轨迹节点
const lastNode = ref<GetVehicleSensorDataItem | null>(null)

// 参数映射配置
const parameterConfig = {
  temp1: {
    label: '笼外温度',
    unit: '°C',
    chartTitle: '箱内温度曲线（笼外温度和笼内温度）',
    yAxisName: '温度 (°C)',
  },
  temp2: {
    label: '笼内温度',
    unit: '°C',
    chartTitle: '箱内温度曲线（笼外温度和笼内温度）',
    yAxisName: '温度 (°C)',
  },
  accel_axis_x1: {
    label: '笼内',
    unit: '',
    chartTitle: '三轴X轴加速度曲线（笼内和笼外）',
    yAxisName: '加速度',
  },
  accel_axis_x2: {
    label: '笼外',
    unit: '',
    chartTitle: '三轴X轴加速度曲线（笼内和笼外）',
    yAxisName: '加速度',
  },
  humidity1: {
    label: '笼外湿度',
    unit: '%',
    chartTitle: '箱内湿度曲线（笼外湿度和笼内湿度）',
    yAxisName: '湿度 (%)',
  },
  humidity2: {
    label: '笼内湿度',
    unit: '%',
    chartTitle: '箱内湿度曲线（笼外湿度和笼内湿度）',
    yAxisName: '湿度 (%)',
  },
  accel_axis_y1: {
    label: '上层',
    unit: '',
    chartTitle: '三轴Y轴加速度曲线（上层和下层）',
    yAxisName: '加速度',
  },
  accel_axis_y2: {
    label: '下层',
    unit: '',
    chartTitle: '三轴Y轴加速度曲线（上层和下层）',
    yAxisName: '加速度',
  },
  pm51: {
    label: '笼内洁净度',
    unit: '',
    chartTitle: '洁净度传感器曲线（笼内洁净度和笼外洁净度）',
    yAxisName: '洁净度',
  },
  pm52: {
    label: '笼外洁净度',
    unit: '',
    chartTitle: '洁净度传感器曲线（笼内洁净度和笼外洁净度）',
    yAxisName: '洁净度',
  },
  accel_axis_z1: {
    label: '上层',
    unit: '',
    chartTitle: '三轴Z轴加速度曲线（上层和下层）',
    yAxisName: '加速度',
  },
  accel_axis_z2: {
    label: '下层',
    unit: '',
    chartTitle: '三轴Z轴加速度曲线（上层和下层）',
    yAxisName: '加速度',
  },
  dehumidifier_status: {
    label: '除湿机工作状态',
    unit: '',
    chartTitle: '除湿机工作状态（0-关机；1-开机）',
    yAxisName: '状态',
  },
  ffu_status: {
    label: 'FFU工作状态',
    unit: '',
    chartTitle: 'FFU工作状态曲线（0-关机；1-开机）',
    yAxisName: '状态',
  },
  battery_level: {
    label: '蓄电池组电量',
    unit: '',
    chartTitle: '蓄电池组电量曲线（0-100%）',
    yAxisName: '电量',
  },
  power_mode: {
    label: '供电模式',
    unit: '',
    chartTitle: '供电模式曲线（0-蓄电池供电；1-市电供电）',
    yAxisName: '模式',
  },
}

// 当前图表配置
const currentChartConfig = ref({
  title: '箱内温度曲线',
  yAxisName: '温度 (°C)',
  paramKeys: [] as string[],
})

const isTracking = ref(false)
let trackingTimer: number | null = null
const changeTracking = () => {
  if (isTracking.value && props.vehicle) {
    // 开启跟踪：先清除旧定时器，再立即执行一次定位，然后每 3 秒刷新一次
    if (trackingTimer !== null) {
      clearInterval(trackingTimer)
      trackingTimer = null
    }

    const centerToCurrentVehicle = () => {
      if (!props.vehicle) return
      if (vehicleMarker) {
        const latLng = vehicleMarker.getLatLng()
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

// 格式化坐标显示 - 为特定车辆格式化坐标
const formatVehicleCoordinates = (vehicle: VehicleItem | null) => {
  if (!vehicle || !vehicle.lastVehicleSensorData) return '-- , --'
  const { latitude, longitude } = vehicle.lastVehicleSensorData
  return `${latitude}N, ${longitude}E`
}

// 格式化PM值，从个位到高位每隔三位添加逗号
const formatPMValue = (value: number | undefined | null): string => {
  if (value === undefined || value === null) return '0'
  return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}

// 判断PM值是否超过阈值
const isPMValueHigh = (value: number | undefined | null): boolean => {
  if (value === undefined || value === null) return false
  return value > 3500000
}

// 获取车辆轨迹数据
const getVehicleTrackList = async () => {
  if (!props.vehicle) return

  const { status, info } = await getVehicleGpsDataApi({
    vehicleTrainId: props.vehicle.vehicleTrainId as string,
    startTime: parseChineseDate(props.vehicle.estimatedDeparture),
    endTime: parseChineseDate(props.vehicle.estimatedArrival),
    paramKeys: [],
  })

  if (status && info) {
    if (info.length < 2) {
      // 轨迹点太少，不绘制
      return
    }

    // 检查数据是否更新
    if (
      JSON.stringify(lastNode.value) !== JSON.stringify(info[info.length - 1])
    ) {
      console.log('更新轨迹，共', info.length, '个点')
      drawVehicleTrack2(info)
      lastNode.value = info[info.length - 1]
    }
  }
}

// 绘制车辆轨迹
const drawVehicleTrack2 = (data: GetVehicleSensorDataItem[]) => {
  const latlngs = data.map((item) => [item.lat, item.lon])

  // 1. 添加或更新轨迹线
  if (line) {
    line.setLatLngs(latlngs as L.LatLngExpression[])
  } else {
    line = L.polyline(latlngs as L.LatLngExpression[], {
      color: '#60f1ec',
      weight: 3,
    }).addTo(MapUtil.instance().map!)
  }

  // 2. 添加或更新箭头装饰器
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

  // 3. 绘制轨迹点
  MapUtil.instance().drawVehicleTrack2(data)
}

// 添加或更新车辆标记
const addOrUpdateVehicleMarker = () => {
  if (!props.vehicle || !props.vehicle.lastVehicleSensorData) return

  const { latitude, longitude, gpsTime } = props.vehicle.lastVehicleSensorData

  // 如果标记已存在，更新位置
  if (vehicleMarker) {
    vehicleMarker.setLatLng([latitude, longitude])
    const tooltip = vehicleMarker.getTooltip()
    if (tooltip) {
      tooltip.setContent(formatCoordinatesTooltip(latitude, longitude, gpsTime))
    }
  } else {
    // 创建新标记 - 使用 DivIcon 创建带脉冲动画的自定义图标
    vehicleMarker = L.marker([latitude, longitude], {
      title: props.vehicle.carName,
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
      zIndexOffset: 1000,
    })
    vehicleMarker.bindTooltip(
      formatCoordinatesTooltip(latitude, longitude, gpsTime),
      {
        permanent: false,
        direction: 'top',
        offset: [0, -12],
        className: 'vehicle-marker-tooltip',
      }
    )
    vehicleMarker.addTo(MapUtil.instance().map!)
  }
}

// 格式化坐标tooltip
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
      <div>纬度: ${lat}°</div>
      <div>经度: ${lng}°</div>
      <div>时间: ${gpsTime}</div>
    </div>
  `
}

const closeDialog = () => {
  visible.value = false

  // 清理轨迹刷新定时器
  if (trackRefreshTimer !== null) {
    clearInterval(trackRefreshTimer)
    trackRefreshTimer = null
  }

  // 清理车辆标记
  if (vehicleMarker) {
    vehicleMarker.remove()
    vehicleMarker = null
  }

  // 清理轨迹线
  if (line) {
    line.remove()
    line = null
  }

  // 清理箭头装饰器
  if (polylineDecorator) {
    polylineDecorator.remove()
    polylineDecorator = null
  }

  // 清理轨迹点
  MapUtil.instance().removeVehicleTrack2()

  // 重置最后节点
  lastNode.value = null

  // 销毁地图实例
  MapUtil.instance().destroyInstance()

  // 销毁视频播放器
  destroyVideoPlayer()
}

// 数据处理函数：将API返回的数据转换为ECharts格式
const processChartData = (
  info: VehicleSensorChartData,
  paramKeys: string[]
) => {
  const series: any[] = []
  const colors = ['#60f1ec', '#ffd700'] // 蓝色和黄色，匹配图片中的颜色

  // 是否为三轴加速度相关图表（x/y/z 任意一轴）
  const isAccelChart = paramKeys.some((key) =>
    [
      'accel_axis_x1',
      'accel_axis_x2',
      'accel_axis_y1',
      'accel_axis_y2',
      'accel_axis_z1',
      'accel_axis_z2',
    ].includes(key)
  )

  // 是否为状态类图表（除湿机、FFU、供电模式）
  const isStatusChart = paramKeys.some((key) =>
    ['dehumidifier_status', 'ffu_status', 'power_mode'].includes(key)
  )

  // 三条水平线的阈值
  const accelThresholds = [0.8, 1, 1.5]

  Object.keys(info).forEach((key, index) => {
    const data = info[key]
    // 按时间排序（从早到晚）
    const sortedData = data.sort(
      (a: any[], b: any[]) =>
        new Date(a[0]).getTime() - new Date(b[0]).getTime()
    )

    // 获取参数配置，如果没有配置则使用默认值
    const config = parameterConfig[key as keyof typeof parameterConfig]
    const label = config ? config.label : key

    const seriesItem: any = {
      name: label,
      type: 'line',
      data: sortedData.map((item: any[]) => [item[0], item[1]]),
      smooth: !isStatusChart, // 状态图表不使用平滑曲线
      step: isStatusChart ? 'end' : false, // 状态图表使用阶梯线
      sampling: 'lttb', // 使用 Largest-Triangle-Three-Buckets 算法进行数据抽稀，适合大数据量
      showSymbol: isStatusChart, // 状态图表显示数据点
      symbolSize: isStatusChart ? 6 : 4,
      lineStyle: {
        color: colors[index % colors.length],
        width: 2,
      },
      itemStyle: {
        color: isStatusChart
          ? (params: any) => {
              // 状态图表：0值用红色，1值用绿色
              return params.value[1] === 0 ? '#ff4444' : '#00ff88'
            }
          : colors[index % colors.length],
      },
    }

    // 仅在三轴加速度图表上添加三条水平参考线，为避免重复只在第一条序列上加
    if (isAccelChart && index === 0) {
      seriesItem.markLine = {
        symbol: 'none',
        label: {
          show: true,
          position: 'end',
          color: '#ff6666',
        },
        lineStyle: {
          type: 'dashed',
          color: '#ff6666',
          width: 1,
        },
        data: accelThresholds.map((value) => ({
          yAxis: value,
          label: {
            formatter: `${value}`,
          },
        })),
      }
    }

    series.push(seriesItem)
  })

  return series
}

// 创建ECharts配置选项
const createChartOptions = (series: any[], paramKeys: string[]) => {
  // 获取第一个参数的配置来确定图表标题和Y轴名称
  const firstParamConfig =
    parameterConfig[paramKeys[0] as keyof typeof parameterConfig]
  const yAxisName = firstParamConfig ? firstParamConfig.yAxisName : '数值'
  const unit = firstParamConfig ? firstParamConfig.unit : ''

  // 是否为状态类图表（除湿机、FFU、供电模式）
  const isStatusChart = paramKeys.some((key) =>
    ['dehumidifier_status', 'ffu_status', 'power_mode'].includes(key)
  )

  // 状态类图表的 Y 轴配置
  const yAxisConfig: any = {
    type: 'value',
    name: yAxisName,
    nameTextStyle: {
      color: '#999999',
    },
    axisLine: {
      lineStyle: {
        color: '#333333',
      },
    },
    axisLabel: {
      color: '#999999',
    },
    splitLine: {
      show: true,
      lineStyle: {
        color: '#333333',
        type: 'dashed',
      },
    },
  }

  // 如果是状态图表，设置固定的 Y 轴范围和自定义标签
  if (isStatusChart) {
    yAxisConfig.min = -0.2
    yAxisConfig.max = 1.2
    yAxisConfig.interval = 1
    yAxisConfig.axisLabel = {
      color: '#999999',
      formatter: (value: number) => {
        if (value === 0) return '关机/蓄电池'
        if (value === 1) return '开机/市电'
        return ''
      },
    }
  }

  return {
    backgroundColor: '#1a1a1a',

    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(0, 0, 0, 0.8)',
      borderColor: '#60f1ec',
      textStyle: {
        color: '#ffffff',
      },
      formatter: (params: any) => {
        let result = `<div style="margin-bottom: 4px;">${params[0].axisValueLabel}</div>`
        params.forEach((param: any) => {
          let displayValue = param.value[1]
          // 状态图表显示文字说明
          if (isStatusChart) {
            const key = paramKeys[0]
            if (key === 'dehumidifier_status' || key === 'ffu_status') {
              displayValue = param.value[1] === 1 ? '开机' : '关机'
            } else if (key === 'power_mode') {
              displayValue = param.value[1] === 1 ? '市电供电' : '蓄电池供电'
            }
          } else {
            displayValue = `${displayValue}${unit}`
          }
          result += `<div style="color: ${param.color};">● ${param.seriesName}: ${displayValue}</div>`
        })
        return result
      },
    },
    legend: {
      data: series.map((s) => s.name),
      right: 'right',
      textStyle: {
        color: '#ffffff',
      },
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '15%',
      containLabel: true,
      backgroundColor: 'transparent',
    },
    // 数据缩放和抽稀配置
    dataZoom: [
      {
        type: 'slider',
        show: true,
        xAxisIndex: [0],
        start: 0,
        end: 100,
        bottom: '5%',
        height: 20,
        textStyle: {
          color: '#999999',
        },
        borderColor: '#333333',
        fillerColor: 'rgba(96, 241, 236, 0.2)',
        handleStyle: {
          color: '#60f1ec',
          borderColor: '#60f1ec',
        },
        moveHandleStyle: {
          color: '#60f1ec',
        },
        emphasis: {
          handleStyle: {
            color: '#60f1ec',
            borderColor: '#60f1ec',
          },
          moveHandleStyle: {
            color: '#60f1ec',
          },
        },
        dataBackground: {
          lineStyle: {
            color: '#333333',
          },
          areaStyle: {
            color: 'rgba(96, 241, 236, 0.1)',
          },
        },
        selectedDataBackground: {
          lineStyle: {
            color: '#60f1ec',
          },
          areaStyle: {
            color: 'rgba(96, 241, 236, 0.2)',
          },
        },
      },
      {
        type: 'inside',
        xAxisIndex: [0],
        start: 0,
        end: 100,
        zoomOnMouseWheel: true,
        moveOnMouseMove: true,
        moveOnMouseWheel: false,
      },
    ],
    xAxis: {
      type: 'time',
      boundaryGap: false,
      axisLine: {
        lineStyle: {
          color: '#333333',
        },
      },
      axisLabel: {
        color: '#999999',
        formatter: (value: number) => {
          return dayjs(value).format('HH:mm')
        },
      },
      splitLine: {
        show: true,
        lineStyle: {
          color: '#333333',
          type: 'dashed',
        },
      },
    },
    yAxis: yAxisConfig,
    series,
  }
}

const getChartData = async (paramKeys: string[]) => {
  if (!props.vehicle) return

  // 更新当前图表配置
  const firstParamConfig =
    parameterConfig[paramKeys[0] as keyof typeof parameterConfig]
  currentChartConfig.value = {
    title: firstParamConfig ? firstParamConfig.chartTitle : '数据曲线',
    yAxisName: firstParamConfig ? firstParamConfig.yAxisName : '数值',
    paramKeys,
  }

  const data = {
    vehicleTrainId: props.vehicle.vehicleTrainId || '',
    startTime:
      parseChineseDate(props.vehicle.estimatedDeparture) ||
      dayjs().subtract(1, 'hour').format('YYYY-MM-DD HH:mm:ss'),
    endTime:
      parseChineseDate(props.vehicle.estimatedArrival) ||
      dayjs().format('YYYY-MM-DD HH:mm:ss'),
    paramKeys,
  }
  // @ts-ignore
  await handleShowChart(data)
}

const handleShowChart = async (data: GetVehicleSensorDataQuery) => {
  const { status, info } = await getVehicleSensorChartDataApi(data)
  if (status && info) {
    // 显示图表弹窗
    chartVisible.value = true

    // 等待DOM更新后初始化图表
    nextTick(() => {
      if (chartContainer.value) {
        // 销毁之前的图表实例
        if (chartInstance) {
          chartInstance.dispose()
        }

        // 创建新的图表实例
        chartInstance = echarts.init(chartContainer.value)

        // 处理数据并设置配置
        const series = processChartData(info, data.paramKeys)
        const options = createChartOptions(series, data.paramKeys)

        // 渲染图表
        chartInstance.setOption(options)

        // 监听窗口大小变化
        window.addEventListener('resize', () => {
          chartInstance?.resize()
        })
      }
    })
  }
}

// 初始化视频播放器
const initVideoPlayer = async () => {
  if (!videoContainer.value) {
    console.error('videoContainer未找到')
    return
  }

  // 检查jessibuca是否已加载
  if (typeof (window as any).Jessibuca === 'undefined') {
    console.error('jessibuca未加载，请检查导入')
    videoError.value = true
    return
  }

  console.log('开始初始化jessibuca播放器，URL:', videoUrl)

  // 重置错误状态
  videoError.value = false

  // 销毁之前的播放器实例
  if (jessibucaPlayer) {
    try {
      jessibucaPlayer.pause()
      jessibucaPlayer.destroy()
    } catch (e) {
      console.warn('销毁播放器时出错:', e)
    }
    jessibucaPlayer = null
  }

  // 清空容器内容，确保容器是干净的
  // jessibuca 会在容器中创建 DOM 元素，需要先清空才能重新创建
  // 等待一小段时间确保 jessibuca 内部清理完成
  if (videoContainer.value) {
    // 完全清空容器，包括所有子元素和属性
    videoContainer.value.innerHTML = ''

    // 等待一帧，确保 DOM 更新完成和 jessibuca 内部清理
    await new Promise((resolve) => setTimeout(resolve, 100))

    // 创建一个新的子元素作为 jessibuca 的容器
    // 这样可以确保每次都是一个新的 DOM 元素，避免 jessibuca 认为容器已被使用
    containerCounter++
    const jessibucaContainer = document.createElement('div')
    jessibucaContainer.id = `jessibuca-container-${containerCounter}-${Date.now()}`
    jessibucaContainer.style.width = '100%'
    jessibucaContainer.style.height = '240px'
    // 设置contain
    videoContainer.value.appendChild(jessibucaContainer)

    // 等待 DOM 更新
    await nextTick()
  }

  try {
    // 创建jessibuca播放器实例（参考demo代码）
    const Jessibuca = (window as any).Jessibuca
    console.log('创建jessibuca播放器，URL:', videoUrl)

    // 使用新创建的子元素作为容器
    const containerElement = videoContainer.value
      ?.firstElementChild as HTMLElement
    if (!containerElement) {
      console.error('无法创建 jessibuca 容器元素')
      videoError.value = true
      return
    }

    jessibucaPlayer = new Jessibuca({
      container: containerElement,
      videoBuffer: 0.2, // 缓存时长
      isResize: false, // 不自动调整大小
      text: '', // 水印文字
      loadingText: '加载中', // 加载中文字
      debug: true, // 开启调试
      showBandwidth: false, // 不显示网速
      operateBtns: {
        fullscreen: false,
        screenshot: false,
        play: false,
        audio: false,
      },
      forceNoOffscreen: true, // 强制不使用离屏渲染
      isNotMute: false, // 静音
    })

    if (!jessibucaPlayer) {
      console.error('创建jessibuca播放器实例失败')
      videoError.value = true
      return
    }

    // 添加事件监听（参考demo代码）
    jessibucaPlayer.onLog = (msg: string) => {
      console.log('jessibuca日志:', msg)
    }

    jessibucaPlayer.onRecord = (status: boolean) => {
      console.log('录制状态:', status)
    }

    jessibucaPlayer.onPause = () => {
      console.log('播放器暂停')
    }

    jessibucaPlayer.onPlay = () => {
      console.log('播放器开始播放')
      videoError.value = false
    }

    jessibucaPlayer.onFullscreen = (flag: boolean) => {
      console.log('全屏状态:', flag)
    }

    jessibucaPlayer.onMute = (flag: boolean) => {
      console.log('静音状态:', flag)
    }

    // 错误处理
    jessibucaPlayer.onError = (error: Error) => {
      console.error('jessibuca播放错误:', error)
      videoError.value = true
    }

    // 开始播放
    console.log('开始播放视频...')
    jessibucaPlayer.play(videoUrl)
  } catch (error) {
    console.error('初始化jessibuca播放器失败:', error)
    videoError.value = true
  }
}

// 销毁视频播放器
const destroyVideoPlayer = () => {
  if (jessibucaPlayer) {
    try {
      jessibucaPlayer.pause()
      jessibucaPlayer.destroy()
    } catch (e) {
      console.warn('销毁jessibuca播放器时出错:', e)
    }
    jessibucaPlayer = null
  }
}

// 监听对话框显示状态，初始化地图
watch(visible, (newVal) => {
  if (newVal) {
    // 对话框打开后，等待DOM更新再初始化地图
    // 视频播放器在 EventBus 回调中初始化，这样可以处理切换车辆的情况
    nextTick(() => {
      setTimeout(() => {
        MapUtil.instance().initMap('map-vehicle-dialog')

        // 添加车辆标记
        addOrUpdateVehicleMarker()
        // 将地图视角定位到车辆位置
        const map = MapUtil.instance().map
        if (
          map &&
          props.vehicle?.lastVehicleSensorData?.latitude &&
          props.vehicle?.lastVehicleSensorData?.longitude
        ) {
          map.setView(
            [
              props.vehicle?.lastVehicleSensorData?.latitude || 0,
              props.vehicle?.lastVehicleSensorData?.longitude || 0,
            ],
            13
          )
        }

        // 获取并绘制轨迹
        getVehicleTrackList()

        // 启动轨迹定时刷新（每3秒）
        if (trackRefreshTimer !== null) {
          clearInterval(trackRefreshTimer)
          trackRefreshTimer = null
        }
        trackRefreshTimer = window.setInterval(() => {
          getVehicleTrackList()
          // 同时更新车辆标记位置（如果车辆位置数据有更新）
          addOrUpdateVehicleMarker()
        }, 3000)
      }, 300)
    })
  } else {
    // 对话框关闭时销毁视频播放器
    destroyVideoPlayer()
  }
})

onMounted(() => {
  EventBus.$on('showVehicle', () => {
    const wasVisible = visible.value
    visible.value = true
    // 无论 dialog 是否已经打开，都重新初始化视频播放器
    // 这样可以处理切换车辆的情况
    nextTick(() => {
      initVideoPlayer()
    })
  })
})

onBeforeUnmount(() => {
  EventBus.$off('showVehicle')

  // 清理轨迹刷新定时器
  if (trackRefreshTimer !== null) {
    clearInterval(trackRefreshTimer)
    trackRefreshTimer = null
  }

  // 清理车辆标记
  if (vehicleMarker) {
    vehicleMarker.remove()
    vehicleMarker = null
  }

  // 清理轨迹线
  if (line) {
    line.remove()
    line = null
  }

  // 清理箭头装饰器
  if (polylineDecorator) {
    polylineDecorator.remove()
    polylineDecorator = null
  }

  // 清理轨迹点
  MapUtil.instance().removeVehicleTrack2()

  // 清理地图实例
  MapUtil.instance().destroyInstance()

  // 清理图表实例
  if (chartInstance) {
    chartInstance.dispose()
    chartInstance = null
  }
  window.removeEventListener('resize', () => {
    chartInstance?.resize()
  })

  // 清理视频播放器
  destroyVideoPlayer()
})

// 暴露方法给父组件使用
defineExpose({
  closeDialog,
})
</script>
<style lang="scss">
.vehicle-dialog-mask-mobile {
  align-items: center !important;
  justify-content: center !important;

  .p-dialog {
    position: relative;
    max-height: 100vh;
    padding: 16px 8px !important;
    background-color: #000000cc !important;
    margin: 0 !important;

    .p-dialog-header {
      padding: 0;
      cursor: move;
      background-color: transparent !important;
    }

    .p-dialog-content {
      padding: 0 !important;
      background-color: transparent !important;

      .p-panel {
        background-color: #262626;
        border: none;

        .p-panel-header {
          .p-panel-header-actions {
            .p-button {
              background: transparent !important;

              i {
                font-size: 12px;
                color: #4a4a4a;
              }
            }
          }
        }
      }
    }
  }
}

// 车辆内容样式
.vehicle-content {
  color: #ffffff;
  font-size: 14px;
  max-height: calc(100vh - 100px);
  overflow-y: auto;

  .vehicle-item {
    padding: 16px 0;

    &:not(:last-child) {
      margin-bottom: 16px;
    }
  }

  // 顶部状态信息
  .status-info {
    display: flex;
    flex-direction: column;
    align-items: center;

    .status-row {
      padding: 4px 24px;
      display: inline-flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      margin-bottom: 8px;
      font-size: 14px;
      background-color: #1e2025;
      border-bottom-left-radius: 8px;
      border-bottom-right-radius: 8px;
      .status-label {
        color: #60f1ec;
        font-weight: 500;
      }

      .status-time {
        color: #c7c5c5;
      }
    }

    .vehicle-info-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;

      .vehicle-name {
        color: #ffffff;
        font-size: 14px;
      }

      .location-info {
        display: flex;
        align-items: center;

        .location-icon {
          color: #60f1ec;
          margin-right: 4px;
          font-size: 12px;
        }

        .coordinates {
          color: #c7c5c5;
          font-size: 14px;
        }
      }
    }
  }

  // 货车图片展示
  .truck-display {
    display: flex;
    justify-content: center;
    align-items: center;

    .truck-image {
      max-width: 100%;
      height: auto;
      max-height: 200px;
    }
  }

  // 参数显示区域
  .params-section {
    margin-bottom: 24px;

    .section-title {
      color: #ffffff;
      font-size: 16px;
      font-weight: 500;
      margin-bottom: 16px;
      margin-top: 0;
    }

    .params-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      border-radius: 8px;
      overflow: hidden;

      .param-group {
        background: #0e0f11;
        padding: 12px;
        cursor: pointer;
        &:hover {
          background: #1c1e23;
        }

        .param-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 12px;

          .param-icon {
            width: 16px;
            height: 16px;
            margin-right: 8px;
            border-radius: 2px;

            &.temperature-icon {
              background: #4a90e2;
            }

            &.humidity-icon {
              background: #50c878;
            }

            &.cleanliness-icon {
              background: #ffd700;
            }

            &.acceleration-icon {
              background: #ff6b6b;
            }
          }

          .param-title {
            color: #ffffff;
            font-size: 14px;
            font-weight: 500;
          }
        }

        .param-values {
          .param-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 8px;

            &:last-child {
              margin-bottom: 0;
            }

            .param-label {
              color: #c7c5c5;
              font-size: 12px;
            }

            .param-value {
              color: #ffffff;
              font-size: 14px;
              font-weight: 500;
            }
          }
        }
      }
    }
  }

  // 视频监控区域
  .video-section {
    margin-bottom: 24px;

    .section-title {
      color: #ffffff;
      font-size: 16px;
      font-weight: 500;
      margin-bottom: 16px;
      margin-top: 0;
    }

    .video-container {
      width: 100%;
      min-height: 240px;
      background: #1a1a1a;
      border-radius: 8px;
      border: 1px solid #333333;
      overflow: hidden;
      position: relative;

      // jessibuca会自动创建video元素并设置样式
      :deep(video) {
        width: 100%;
        height: auto;
        display: block;
      }
    }

    .video-error {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      color: #ff4444;
      font-size: 14px;
      text-align: center;
      background: rgba(0, 0, 0, 0.8);
      padding: 16px 24px;
      border-radius: 4px;
      z-index: 10;
    }
  }

  // 地图区域
  .map-section {
    margin-bottom: 24px;

    .section-title {
      color: #ffffff;
      font-size: 16px;
      font-weight: 500;
      margin-bottom: 16px;
      margin-top: 0;
    }

    .map-container {
      width: 100%;
      height: 300px;
      background: #1a1a1a;
      border-radius: 8px;
      border: 1px solid #333333;
      overflow: hidden;
      position: relative;
    }
  }
}

// 图表弹窗样式
.chart-dialog-mobile {
  .p-dialog-header {
    margin-top: 16px !important;
  }

  .p-dialog-content {
    height: calc(100vh - 80px) !important;
    overflow: hidden !important;
  }
}

.chart-dialog-content-mobile {
  padding: 0.5rem !important;
  height: 100% !important;
  overflow: hidden !important;
}

.chart-container {
  width: 100%;
  height: 90% !important;
  min-height: calc(100vh - 100px) !important;
  background: #1a1a1a;
  border-radius: 8px;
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
