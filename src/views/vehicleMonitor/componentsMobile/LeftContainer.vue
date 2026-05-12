<template>
  <div class="flex h-full w-full flex-col bg-[#232426] text-white">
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
              开始地点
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
              目的地
            </div>
          </div>

          <!-- 地点和时间 -->
          <div class="mb-2 flex items-center justify-between">
            <div class="text-left">
              <div class="text-sm text-gray-400">
                {{ vehicle.origin }}
              </div>
              <div class="text-xs text-gray-400">
                {{ vehicle.estimatedDeparture }}
              </div>
            </div>

            <div class="text-right">
              <div class="text-sm text-gray-400">{{ vehicle.destination }}</div>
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
  />
</template>

<script setup lang="ts">
import {
  VehicleItem,
  vehicleListApi,
} from '@/api/sat-information/vehicleSensorDataController'
import eventbus from '@/utils/eventbus'
import { onMounted, ref } from 'vue'

import VehicleDialog from './VehicleDialog.vue'

// 车辆数据
const vehicleList = ref<VehicleItem[]>([])
// 车辆列表定时器
let refreshTimer: number | null = null

onMounted(() => {
  getVehicleList()
  // 每3秒刷新一次
  refreshTimer = window.setInterval(() => {
    // times++
    getVehicleList()
  }, 3000)
})

onUnmounted(() => {
  currentVehicle.value = {} as VehicleItem
  // 清除定时器
  if (refreshTimer !== null) {
    clearInterval(refreshTimer)
    refreshTimer = null
  }
})

const closeVehicleDialog = () => {
  currentVehicle.value = {} as VehicleItem
}

const getVehicleList = async () => {
  const { status, info } = await vehicleListApi()

  if (status && info) {
    vehicleList.value = info
    if (currentVehicle.value.id) {
      currentVehicle.value =
        info.find((e) => e.id === currentVehicle.value.id) ||
        ({} as VehicleItem)
    }
  }
}

const loading = ref(false)
const currentVehicle = ref<VehicleItem>({} as VehicleItem)
const handleVehicle = async (vehicle: VehicleItem) => {
  currentVehicle.value = vehicle
  if (loading.value) return
  loading.value = true
  try {
    // 直接传递完整的车辆信息
    eventbus.$emit('showVehicle', vehicle)
  } finally {
    loading.value = false
  }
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
