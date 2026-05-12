<template>
  <ConfirmDialog class="loading-dialog" />

  <!-- 右上角工具集 -->
  <ul
    class="pointer-events-auto absolute right-4 top-4 z-10 flex flex-col rounded-xl bg-[#1A1A1A] bg-opacity-80 p-2"
  >
    <li
      class="item flex h-7 w-7 cursor-pointer items-center justify-center rounded hover:bg-[#454448]"
      :class="{
        'bg-[#454448]': isFullscreen,
        'bg-[#333236]': !isFullscreen,
      }"
      placeholder="Left"
      v-tooltip.left="isFullscreen ? '退出全屏' : '全屏'"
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
</template>

<script lang="ts" setup>
import AisAPI from '@/api/sat-ais-handle/AisAPI'
import { AreaShip } from '@/api/sat-ais-handle/types'
import SvgIcon from '@/components/SvgIcon/index.vue'
import { useAisStore } from '@/store'
import EventBus from '@/utils/eventbus'
import MapUtil from '@/utils/mapUtil'
import ToastUtil from '@/utils/toastUtil'
import { debounce } from 'lodash-es'
import { useConfirm } from 'primevue/useconfirm'

const ais = useAisStore()
const confirm = useConfirm()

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
  if (num === -1 && zoom.value === 4) return
  if (num === 1 && zoom.value === 18) return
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
const monitorMap = () => {
  if (MapUtil.instance().map) {
    // 监听地图缩放
    MapUtil.instance().map!.on('zoomend', (e) => {
      zoom.value = e.target.getZoom()
    })
    // 地图平移
    MapUtil.instance().map!.on('moveend', () => {})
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
      monitorMap()
    }, 500)
  }
}
onMounted(() => {
  monitorMap()
})
</script>

<style lang="scss" scoped>
.item {
  border: 1px solid rgba($color: #565656, $alpha: 20%);

  .svg-icon {
    color: #8e8e8e;
  }

  &:hover .svg-icon {
    color: #e7eff9;
  }
}
</style>
