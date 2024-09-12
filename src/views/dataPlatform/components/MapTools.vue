<template>
  <ul
    class="absolute right-4 top-4 z-10 flex flex-col gap-2 rounded-xl bg-[#1A1A1A] bg-opacity-80 px-[7px] py-2"
  >
    <li
      class="item flex h-7 w-7 cursor-pointer items-center justify-center rounded hover:bg-[#454448]"
      v-for="(item, index) in toolList"
      :key="item.icon"
      :class="{
        'bg-[#454448]': item.active,
        'bg-[#333236]': !item.active,
        'mb-0': index === toolList.length - 1,
      }"
      placeholder="Left"
      v-tooltip.left="item.name"
      @click="toggleTool(index)"
    >
      <svg-icon
        :class="{
          'text-[#e7eff9]': item.active,
          'text-[#8E8E8E]': !item.active,
        }"
        :size="item.iconSize || '12px'"
        :icon-class="item.icon"
      />
    </li>
  </ul>
  <MapSelectDialog />
  <ShipFilterDialog />
  <DailyStatisticsDialog />
  <ShipInfoDialog />
  <!-- 正下方轨迹 -->
  <TrackBar v-if="isShowTrackBar" />
  <!-- 正上方搜索 -->
  <SearchBar />
</template>

<script lang="ts" setup>
import SvgIcon from '@/components/SvgIcon/index.vue'
import EventBus from '@/utils/eventbus'

import DailyStatisticsDialog from './DailyStatisticsDialog.vue'
import MapSelectDialog from './MapSelectDialog.vue'
import SearchBar from './SearchBar.vue'
import ShipFilterDialog from './ShipFilterDialog.vue'
import ShipInfoDialog from './ShipInfoDialog.vue'
import TrackBar from './TrackBar.vue'

/**
 * 右上角工具集
 */
const toolList = ref([
  {
    name: '地图类型',
    icon: 'map',
    iconSize: '28px',
    eventName: 'handleMapSelect',
    active: false,
  },
  {
    name: '船舶过滤',
    icon: 'filter',
    iconSize: '14px',
    eventName: 'handleShipFilter',
    active: false,
  },
  {
    name: '每日统计',
    icon: 'dataset',
    iconSize: '12px',
    eventName: 'handleDataset',
    active: false,
  },
])

const toggleTool = (index: number) => {
  toolList.value.forEach((e, i) => {
    if (index === i) {
      e.active = !e.active
      EventBus.$emit(e.eventName, e.active)
    } else {
      e.active = false
      EventBus.$emit(e.eventName, false)
    }
  })
}

const isShowTrackBar = ref(false)

onMounted(() => {
  EventBus.$on('closeAll', () => {
    toolList.value.forEach((e) => {
      if (e.active) {
        e.active = false
        EventBus.$emit(e.eventName, false)
      }
    })
  })
  EventBus.$on('showTrackBar', (val: boolean) => {
    isShowTrackBar.value = val
  })
})

onBeforeMount(() => {
  EventBus.$off('closeAll')
  EventBus.$off('showTrackBar')
})
</script>

<style lang="scss" scoped>
.item {
  border: 1px solid rgba($color: #565656, $alpha: 20%);

  &:hover .svg-icon {
    color: #e7eff9;
  }
}
</style>
