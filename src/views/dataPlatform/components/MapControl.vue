<template>
  <!-- 右上角工具集 -->
  <ul
    class="pointer-events-auto absolute right-4 top-36 z-10 flex flex-col rounded-xl bg-[#1A1A1A] bg-opacity-80 p-2"
  >
    <li
      class="mb-2 flex h-auto w-7 flex-col items-center justify-center rounded"
      placeholder="Left"
      v-tooltip.left="`当前船舶总数${shipTotal}，每分钟刷新一次`"
    >
      <svg-icon icon-class="north" color="#c7c5c5" />
      <span class="text-customGray mt-1 scale-90">
        {{ formatNumber(shipTotal) }}
      </span>
    </li>
    <li
      class="item flex h-7 w-7 cursor-pointer items-center justify-center rounded hover:bg-[#a9dfd8]"
      :class="{
        'bg-[#a9dfd8] bg-opacity-100 text-[#29282d]': isFullscreen,
        'bg-[#29282d] bg-opacity-50': !isFullscreen,
      }"
      placeholder="Left"
      v-tooltip.left="'全屏切换'"
      @click="toggleScreen"
    >
      <svg-icon icon-class="fullScreen" />
    </li>
  </ul>
  <!-- 右下角缩放级别 -->
  <ul class="pointer-events-auto absolute bottom-4 right-4 z-10 flex flex-col">
    <li
      class="mb-px flex h-7 w-7 cursor-pointer select-none flex-col items-center justify-center rounded-t-lg border border-[#565656] border-opacity-30 bg-[#1A1A1A] bg-opacity-80"
      placeholder="Left"
      v-tooltip.left="'放大'"
      @click="zoomMap(1)"
    >
      +
    </li>
    <li
      class="mb-px flex h-7 w-7 select-none flex-col items-center justify-center border border-[#565656] border-opacity-30 bg-[#1A1A1A] bg-opacity-80"
      placeholder="Left"
    >
      {{ zoom }}
    </li>
    <li
      class="flex h-7 w-7 cursor-pointer select-none flex-col items-center justify-center rounded-b-lg border border-[#565656] border-opacity-30 bg-[#1A1A1A] bg-opacity-80"
      placeholder="Left"
      v-tooltip.left="'缩小'"
      @click="zoomMap(-1)"
    >
      -
    </li>
  </ul>
  <!-- 右下角坐标信息 -->
  <ul
    class="pointer-events-auto absolute bottom-10 right-14 z-10 flex flex-col items-end text-[#C7C5C5]"
  >
    <li>{{ mousePosition.longitude }}</li>
    <li>{{ mousePosition.latitude }}</li>
  </ul>
  <!-- 测试按钮 -->
  <!-- <div
    class="pointer-events-auto absolute bottom-[120px] right-2 z-10 flex flex-col items-end gap-2 text-[#C7C5C5]"
  >
    <Button @click="addTest" label="加船" />
    <Button @click="delTest" label="删船" />
  </div> -->
</template>

<script lang="ts" setup>
import AisAPI from '@/api/sat-ais-handle/AisAPI'
import { ShipInfo } from '@/api/sat-ais-handle/types'
import SvgIcon from '@/components/SvgIcon/index.vue'
import MapUtil from '@/utils/mapUtil'
import { debounce } from 'lodash-es'

/**
 * 切换全屏
 */
const { isFullscreen, toggle } = useFullscreen()
const toggleScreen = () => {
  toggle().then(() => {
    MapUtil.instance().map?.invalidateSize()
  })
}

/**
 * 缩放级别
 */
const zoom = ref(4)
const zoomMap = (num: number) => {
  zoom.value += num
  MapUtil.instance().map?.setZoom(zoom.value)
}
/**
 * 鼠标坐标
 */
const mousePosition = ref({
  longitude: '0°0′0″',
  latitude: '0°0′0″',
})
/**
 * 监听地图
 */
const monitorMapZoom = () => {
  if (MapUtil.instance().map) {
    // 监听地图缩放
    MapUtil.instance().map!.on('zoomend', (e) => {
      zoom.value = e.target.getZoom()
      handleShipEvent()
    })
    // 地图平移
    MapUtil.instance().map!.on('moveend', () => {
      handleShipEvent()
    })
    // 监听鼠标移动
    MapUtil.instance().map!.on('mousemove', (e) => {
      const longitude = e.latlng.lng
      const latitude = e.latlng.lat
      mousePosition.value.longitude = MapUtil.decimalToDMS(
        longitude,
        'longitude'
      )
      mousePosition.value.latitude = MapUtil.decimalToDMS(latitude, 'latitude')
    })
  } else {
    setTimeout(() => {
      monitorMapZoom()
    }, 500)
  }
}
onMounted(monitorMapZoom)

/**
 * 添加船舶
 */
const handleShipEvent = debounce(async () => {
  const bounds = MapUtil.instance().map!.getBounds()
  const bbox = [
    bounds.getWest(),
    bounds.getSouth(),
    bounds.getEast(),
    bounds.getNorth(),
  ]
  const ldPoint: [number, number] = [bounds.getWest(), bounds.getSouth()]
  const ruPoint: [number, number] = [bounds.getEast(), bounds.getNorth()]
  await addShip(ldPoint, ruPoint, zoom.value)
}, 300)

function getRandomInRange(min: number, max: number) {
  return Math.floor(Math.random() * (max - min) + min)
}

const addShip = async (
  ldPoint: [number, number],
  ruPoint: [number, number],
  zoom: number
) => {
  const { status, info } = await AisAPI.queryAreaShip(ldPoint, ruPoint, zoom)
  if (status) {
    MapUtil.instance().addAisShip(info)
  }
}
onMounted(handleShipEvent)
onBeforeUnmount(() => {
  MapUtil.instance().clearAisShip()
})

/**
 * 获取船舶总数
 * 每分钟刷新一次船舶总数
 */
const shipTotal = ref(0)
const getShip = async () => {
  try {
    const { info } = await AisAPI.shipTotal()
    shipTotal.value = parseInt(info)
  } catch (error) {
    console.error('获取船舶总数失败:', error)
  }
}
getShip()
const timer = setInterval(getShip, 60 * 1000)
onBeforeUnmount(() => {
  clearInterval(timer)
})
/**
 * 数字转换
 */
const formatNumber = (num: number) => {
  if (num < 99999) {
    return num
  } else {
    return Math.floor(num / 1000) + 'k'
  }
}
</script>

<style lang="scss" scoped>
.item {
  border: 1px solid rgba($color: #565656, $alpha: 20%);

  &:hover .svg-icon {
    color: #29282d;
  }
}

.fff {
  position: absolute;
  right: 100px;
  bottom: 100px;
  z-index: 10;
  width: 20px;
  height: 20px;
  background-color: #ff0;
}
</style>
