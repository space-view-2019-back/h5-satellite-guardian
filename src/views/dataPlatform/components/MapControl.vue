<template>
  <ConfirmDialog class="loading-dialog" />

  <!-- 右上角工具集 -->
  <ul
    class="pointer-events-auto absolute right-4 top-36 z-10 flex flex-col rounded-xl bg-[#1A1A1A] bg-opacity-80 p-2"
  >
    <li
      class="mb-2 flex h-auto w-7 flex-col items-center justify-center rounded"
      placeholder="Left"
      v-tooltip.left="`目前，我们正在监测${ais.shipCount}艘船只`"
    >
      <svg-icon icon-class="north" color="#c7c5c5" />
      <span class="text-customGray mt-1 scale-90">
        {{ formatNumber(ais.shipCount) }}
      </span>
    </li>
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
      if (ais.lastShipFilter.geom) return
      handleShipEvent(ais.lastShipFilter)
    })
    // 地图平移
    MapUtil.instance().map!.on('moveend', () => {
      if (ais.lastShipFilter.geom) return
      handleShipEvent(ais.lastShipFilter)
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
      monitorMap()
    }, 500)
  }
}
onMounted(() => {
  monitorMap()
  EventBus.$on('monitorMap', () => {
    monitorMap()
    handleShipEvent(ais.lastShipFilter)
  })
  EventBus.$on('handleShipEvent', () => {
    ais.setDailyStatisticsShipCount(0)
    MapUtil.instance().clearAisShip()
    handleShipEvent(ais.lastShipFilter)
  })
})
onBeforeUnmount(() => {
  EventBus.$off('monitorMap')
  EventBus.$off('handleShipEvent')
})

/**
 * 添加船舶
 * query为过滤面板中的数据
 */
const handleShipEvent = debounce(
  async (filter: AreaShip) => {
    // 在查看轨迹或使用日常统计时，不能从这里添加船舶
    if (
      MapUtil.instance().trackLayers.length > 0 ||
      (ais.isDailyStatistics && ais.dailyStatisticsShipCount !== null)
    ) {
      return
    }
    if (!MapUtil.instance().map) return
    const bounds = MapUtil.instance().map!.getBounds()
    const bbox = [
      bounds.getWest(),
      bounds.getSouth(),
      bounds.getEast(),
      bounds.getNorth(),
    ]
    if (filter.geom) {
      // loading
      confirm.require({
        message: '数据加载中...',
        header: '',
        icon: 'pi pi-spin pi-spinner-dotted',
      })

      try {
        await addShip([0, 0], [0, 0], bbox, filter)
      } finally {
        confirm.close()
      }
    } else {
      const bboxRows2Clos4 = MapUtil.divideBBox(bbox)
      const promises = bboxRows2Clos4.map((item) => {
        const ldPoint: [number, number] = [item[0], item[1]]
        const ruPoint: [number, number] = [item[2], item[3]]
        return addShip(ldPoint, ruPoint, bbox, filter)
      })
      await Promise.all(promises)
    }
  },
  500,
  {
    leading: false,
    trailing: true,
  }
)

const addShip = async (
  ldPoint: [number, number],
  ruPoint: [number, number],
  bbox: number[],
  filter: AreaShip
) => {
  const params: AreaShip = {}
  const zoomValue = Math.min(Math.max(zoom.value, 4), 18)
  if (filter?.geom) {
    Object.assign(params, filter, {
      zoom: zoomValue,
    })
  } else {
    Object.assign(params, filter, {
      zoom: zoomValue,
      ldPoint,
      ruPoint,
    })
  }
  const { status, info } = await AisAPI.queryAreaShip(params)
  if (status) {
    MapUtil.instance().addAisShip(info, bbox, filter)
    if (filter?.geom) {
      ToastUtil.success(`查询成功，查询到${info.length}艘船`)
    }
  }
}
onMounted(() => {
  handleShipEvent(ais.lastShipFilter)
  EventBus.$on('shipFilter', (query: AreaShip) => {
    handleShipEvent(query)
  })
})
onBeforeUnmount(() => {
  MapUtil.instance().clearAisShip()
  EventBus.$off('shipFilter')
  ais.initLastShipFilter()
})

/**
 * 获取船舶总数
 * 每分钟刷新一次船舶总数
 */
const getShip = async () => {
  try {
    const { info } = await AisAPI.shipTotal()
    ais.setShipCount(parseInt(info))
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

  .svg-icon {
    color: #8e8e8e;
  }

  &:hover .svg-icon {
    color: #e7eff9;
  }
}
</style>
